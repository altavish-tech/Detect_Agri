import express from 'express';
import multer from 'multer';
import { authenticateToken, requireRole } from '../middleware/auth.js';
import {
  uploadVideo,
  uploadThumbnail,
  deleteVideo,
  deleteThumbnail,
  validateVideoFile,
  validateThumbnailFile,
  USE_LOCAL_STORAGE
} from '../services/storageService.js';

const router = express.Router();

// Configure multer for memory storage
const storage = multer.memoryStorage();
const upload = multer({
  storage,
  limits: {
    fileSize: 500 * 1024 * 1024 // 500MB
  }
});

/**
 * GET /api/videos/categories
 * Get all video categories
 */
router.get('/categories', (req, res) => {
  try {
    const db = req.app.get('db');

    const categories = db.prepare(`
      SELECT vc.*, COUNT(ev.id) as video_count
      FROM video_categories vc
      LEFT JOIN educational_videos ev ON vc.id = ev.category_id AND ev.is_published = 1
      WHERE vc.is_active = 1
      GROUP BY vc.id
      ORDER BY vc.display_order ASC
    `).all();

    res.json({ success: true, categories });
  } catch (error) {
    console.error('Error fetching categories:', error);
    res.status(500).json({ success: false, error: 'Failed to fetch categories' });
  }
});

/**
 * GET /api/videos
 * Get all published videos (for students)
 */
router.get('/', (req, res) => {
  try {
    const db = req.app.get('db');
    const { category, crop, disease, videoType, search, difficulty } = req.query;

    let query = `
      SELECT ev.*, vc.category_name, vc.category_slug
      FROM educational_videos ev
      JOIN video_categories vc ON ev.category_id = vc.id
      WHERE ev.is_published = 1
    `;
    const params = [];

    if (category) {
      query += ' AND vc.category_slug = ?';
      params.push(category);
    }

    if (crop) {
      query += ' AND ev.crop_name = ?';
      params.push(crop);
    }

    if (disease) {
      query += ' AND ev.disease_pest_name LIKE ?';
      params.push(`%${disease}%`);
    }

    if (videoType) {
      query += ' AND ev.video_type = ?';
      params.push(videoType);
    }

    if (difficulty) {
      query += ' AND ev.difficulty_level = ?';
      params.push(difficulty);
    }

    if (search) {
      query += ' AND (ev.title LIKE ? OR ev.description LIKE ?)';
      params.push(`%${search}%`, `%${search}%`);
    }

    query += ' ORDER BY ev.created_at DESC';

    const videos = db.prepare(query).all(...params);

    // Parse JSON fields
    videos.forEach(v => {
      if (v.learning_objectives) {
        try {
          v.learning_objectives = JSON.parse(v.learning_objectives);
        } catch (e) {
          v.learning_objectives = [];
        }
      }
      if (v.tags) {
        try {
          v.tags = JSON.parse(v.tags);
        } catch (e) {
          v.tags = [];
        }
      }
    });

    res.json({ success: true, videos });
  } catch (error) {
    console.error('Error fetching videos:', error);
    res.status(500).json({ success: false, error: 'Failed to fetch videos' });
  }
});

/**
 * GET /api/videos/:id
 * Get single video details
 */
router.get('/:id', (req, res) => {
  try {
    const db = req.app.get('db');
    const { id } = req.params;

    const video = db.prepare(`
      SELECT ev.*, vc.category_name, vc.category_slug,
             u.name as uploader_name
      FROM educational_videos ev
      JOIN video_categories vc ON ev.category_id = vc.id
      LEFT JOIN users u ON ev.uploaded_by = u.id
      WHERE ev.id = ? AND ev.is_published = 1
    `).get(id);

    if (!video) {
      return res.status(404).json({ success: false, error: 'Video not found' });
    }

    // Parse JSON fields
    if (video.learning_objectives) {
      try {
        video.learning_objectives = JSON.parse(video.learning_objectives);
      } catch (e) {
        video.learning_objectives = [];
      }
    }
    if (video.tags) {
      try {
        video.tags = JSON.parse(video.tags);
      } catch (e) {
        video.tags = [];
      }
    }

    // Increment view count
    db.prepare('UPDATE educational_videos SET view_count = view_count + 1 WHERE id = ?').run(id);

    res.json({ success: true, video });
  } catch (error) {
    console.error('Error fetching video:', error);
    res.status(500).json({ success: false, error: 'Failed to fetch video' });
  }
});

/**
 * POST /api/videos/upload
 * Upload new video (Admin only)
 */
router.post('/upload', authenticateToken, requireRole('admin'), upload.fields([
  { name: 'video', maxCount: 1 },
  { name: 'thumbnail', maxCount: 1 }
]), async (req, res) => {
  try {
    const db = req.app.get('db');
    const userId = req.user.id;

    // Validate video file
    if (!req.files || !req.files.video) {
      return res.status(400).json({ success: false, error: 'Video file is required' });
    }

    const videoFile = req.files.video[0];
    const thumbnailFile = req.files.thumbnail ? req.files.thumbnail[0] : null;

    // Validate files
    const videoValidation = validateVideoFile(videoFile);
    if (!videoValidation.valid) {
      return res.status(400).json({ success: false, errors: videoValidation.errors });
    }

    if (thumbnailFile) {
      const thumbnailValidation = validateThumbnailFile(thumbnailFile);
      if (!thumbnailValidation.valid) {
        return res.status(400).json({ success: false, errors: thumbnailValidation.errors });
      }
    }

    // Parse form data
    const {
      title,
      description,
      short_description,
      category_id,
      crop_name,
      disease_pest_name,
      video_type,
      difficulty_level,
      language,
      learning_objectives,
      tags,
      duration
    } = req.body;

    // Log upload start
    const uploadLog = db.prepare(`
      INSERT INTO video_upload_logs (uploaded_by, original_filename, file_size, upload_status, storage_provider)
      VALUES (?, ?, ?, 'processing', ?)
    `).run(userId, videoFile.originalname, videoFile.size, USE_LOCAL_STORAGE ? 'local' : 'supabase');

    const logId = uploadLog.lastInsertRowid;

    try {
      // Upload video
      const videoUpload = await uploadVideo(videoFile, { category: category_id });

      // Upload thumbnail if provided
      let thumbnailUpload = null;
      if (thumbnailFile) {
        thumbnailUpload = await uploadThumbnail(thumbnailFile, { videoId: logId });
      }

      // Insert video record
      const videoResult = db.prepare(`
        INSERT INTO educational_videos (
          title, description, short_description, category_id, crop_name, disease_pest_name,
          video_type, video_url, thumbnail_url, storage_provider, storage_path,
          duration, file_size, difficulty_level, language,
          learning_objectives, tags, uploaded_by, is_published
        ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, 0)
      `).run(
        title, description, short_description || '', category_id, crop_name || null, disease_pest_name || null,
        video_type, videoUpload.url, thumbnailUpload?.url || null, videoUpload.provider, videoUpload.path,
        duration || null, videoUpload.size, difficulty_level || 'Beginner', language || 'en',
        learning_objectives || null, tags || null, userId
      );

      const videoId = videoResult.lastInsertRowid;

      // Update upload log
      db.prepare(`
        UPDATE video_upload_logs
        SET video_id = ?, upload_status = 'completed', storage_path = ?, upload_completed_at = CURRENT_TIMESTAMP
        WHERE id = ?
      `).run(videoId, videoUpload.path, logId);

      res.json({
        success: true,
        message: 'Video uploaded successfully',
        video_id: videoId,
        video_url: videoUpload.url,
        thumbnail_url: thumbnailUpload?.url
      });

    } catch (uploadError) {
      // Update log on failure
      db.prepare(`
        UPDATE video_upload_logs
        SET upload_status = 'failed', error_message = ?
        WHERE id = ?
      `).run(uploadError.message, logId);

      throw uploadError;
    }

  } catch (error) {
    console.error('Error uploading video:', error);
    res.status(500).json({ success: false, error: 'Failed to upload video' });
  }
});

/**
 * PUT /api/videos/:id
 * Update video details (Admin only)
 */
router.put('/:id', authenticateToken, requireRole('admin'), async (req, res) => {
  try {
    const db = req.app.get('db');
    const { id } = req.params;

    const video = db.prepare('SELECT * FROM educational_videos WHERE id = ?').get(id);
    if (!video) {
      return res.status(404).json({ success: false, error: 'Video not found' });
    }

    const {
      title,
      description,
      short_description,
      category_id,
      crop_name,
      disease_pest_name,
      difficulty_level,
      learning_objectives,
      tags
    } = req.body;

    db.prepare(`
      UPDATE educational_videos
      SET title = ?, description = ?, short_description = ?, category_id = ?,
          crop_name = ?, disease_pest_name = ?, difficulty_level = ?,
          learning_objectives = ?, tags = ?, updated_at = CURRENT_TIMESTAMP
      WHERE id = ?
    `).run(
      title || video.title,
      description || video.description,
      short_description !== undefined ? short_description : video.short_description,
      category_id || video.category_id,
      crop_name !== undefined ? crop_name : video.crop_name,
      disease_pest_name !== undefined ? disease_pest_name : video.disease_pest_name,
      difficulty_level || video.difficulty_level,
      learning_objectives !== undefined ? learning_objectives : video.learning_objectives,
      tags !== undefined ? tags : video.tags,
      id
    );

    res.json({ success: true, message: 'Video updated successfully' });

  } catch (error) {
    console.error('Error updating video:', error);
    res.status(500).json({ success: false, error: 'Failed to update video' });
  }
});

/**
 * PUT /api/videos/:id/publish
 * Publish/Unpublish video (Admin only)
 */
router.put('/:id/publish', authenticateToken, requireRole('admin'), (req, res) => {
  try {
    const db = req.app.get('db');
    const { id } = req.params;
    const { is_published } = req.body;

    db.prepare(`
      UPDATE educational_videos
      SET is_published = ?, published_at = CASE WHEN ? = 1 THEN CURRENT_TIMESTAMP ELSE NULL END, published_by = ?
      WHERE id = ?
    `).run(is_published ? 1 : 0, is_published ? 1 : 0, req.user.id, id);

    res.json({ success: true, message: `Video ${is_published ? 'published' : 'unpublished'} successfully` });

  } catch (error) {
    console.error('Error publishing video:', error);
    res.status(500).json({ success: false, error: 'Failed to publish video' });
  }
});

/**
 * DELETE /api/videos/:id
 * Delete video (Admin only)
 */
router.delete('/:id', authenticateToken, requireRole('admin'), async (req, res) => {
  try {
    const db = req.app.get('db');
    const { id } = req.params;

    const video = db.prepare('SELECT * FROM educational_videos WHERE id = ?').get(id);
    if (!video) {
      return res.status(404).json({ success: false, error: 'Video not found' });
    }

    // Delete from storage
    if (video.storage_path) {
      await deleteVideo(video.storage_path, video.storage_provider);
    }

    // Delete thumbnail from storage
    if (video.thumbnail_url && video.storage_path) {
      const thumbnailPath = video.storage_path.replace('videos/', 'thumbnails/');
      await deleteThumbnail(thumbnailPath, video.storage_provider);
    }

    // Delete from database
    db.prepare('DELETE FROM educational_videos WHERE id = ?').run(id);

    res.json({ success: true, message: 'Video deleted successfully' });

  } catch (error) {
    console.error('Error deleting video:', error);
    res.status(500).json({ success: false, error: 'Failed to delete video' });
  }
});

/**
 * POST /api/videos/:id/progress
 * Update watch progress (Student only)
 */
router.post('/:id/progress', authenticateToken, requireRole('student'), (req, res) => {
  try {
    const db = req.app.get('db');
    const { id: videoId } = req.params;
    const { position, completed } = req.body;
    const studentId = req.user.id;

    // Check if progress exists
    const existing = db.prepare(`
      SELECT * FROM video_watch_progress WHERE student_id = ? AND video_id = ?
    `).get(studentId, videoId);

    if (existing) {
      // Update progress
      db.prepare(`
        UPDATE video_watch_progress
        SET last_position = ?, watch_percentage = ?, completed = ?,
            last_watched_at = CURRENT_TIMESTAMP, watch_count = watch_count + 1
        WHERE student_id = ? AND video_id = ?
      `).run(position, Math.min((position / existing.duration) * 100, 100), completed ? 1 : 0, studentId, videoId);
    } else {
      // Create progress
      db.prepare(`
        INSERT INTO video_watch_progress (student_id, video_id, last_position, watch_percentage, completed)
        VALUES (?, ?, ?, ?, ?)
      `).run(studentId, videoId, position, 0, completed ? 1 : 0);
    }

    res.json({ success: true, message: 'Progress updated' });

  } catch (error) {
    console.error('Error updating progress:', error);
    res.status(500).json({ success: false, error: 'Failed to update progress' });
  }
});

/**
 * GET /api/videos/:id/progress
 * Get watch progress (Student only)
 */
router.get('/:id/progress', authenticateToken, requireRole('student'), (req, res) => {
  try {
    const db = req.app.get('db');
    const { id: videoId } = req.params;
    const studentId = req.user.id;

    const progress = db.prepare(`
      SELECT * FROM video_watch_progress WHERE student_id = ? AND video_id = ?
    `).get(studentId, videoId);

    res.json({ success: true, progress: progress || null });

  } catch (error) {
    console.error('Error fetching progress:', error);
    res.status(500).json({ success: false, error: 'Failed to fetch progress' });
  }
});

/**
 * GET /api/videos/admin/all
 * Get all videos including unpublished (Admin only)
 */
router.get('/admin/all', authenticateToken, requireRole('admin'), (req, res) => {
  try {
    const db = req.app.get('db');

    const videos = db.prepare(`
      SELECT ev.*, vc.category_name, u.name as uploader_name
      FROM educational_videos ev
      JOIN video_categories vc ON ev.category_id = vc.id
      LEFT JOIN users u ON ev.uploaded_by = u.id
      ORDER BY ev.created_at DESC
    `).all();

    res.json({ success: true, videos });

  } catch (error) {
    console.error('Error fetching admin videos:', error);
    res.status(500).json({ success: false, error: 'Failed to fetch videos' });
  }
});

export default router;
