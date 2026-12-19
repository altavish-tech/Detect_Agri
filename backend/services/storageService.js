/**
 * Storage Service for Video and Media Management
 * Supports multiple storage providers (Supabase, Cloudinary, AWS S3)
 */

import { createClient } from '@supabase/supabase-js';
import fs from 'fs';
import path from 'path';

// Initialize Supabase client
const supabaseUrl = process.env.SUPABASE_URL || '';
const supabaseKey = process.env.SUPABASE_SERVICE_KEY || '';

let supabase = null;
if (supabaseUrl && supabaseKey) {
  supabase = createClient(supabaseUrl, supabaseKey);
}

// Storage configuration
const STORAGE_CONFIG = {
  supabase: {
    bucket: 'agridetect-videos',
    thumbnailBucket: 'agridetect-thumbnails',
    maxFileSize: 500 * 1024 * 1024, // 500MB
    allowedVideoTypes: ['video/mp4', 'video/webm', 'video/quicktime'],
    allowedImageTypes: ['image/jpeg', 'image/png', 'image/webp']
  },
  local: {
    videoDir: './uploads/videos',
    thumbnailDir: './uploads/thumbnails',
    maxFileSize: 500 * 1024 * 1024
  }
};

// Fallback to local storage if Supabase not configured
const USE_LOCAL_STORAGE = !supabase;

/**
 * Initialize storage buckets (Supabase)
 */
export async function initializeStorageBuckets() {
  if (!supabase) {
    console.log('⚠️  Supabase not configured, using local storage');
    return;
  }

  try {
    // Check if buckets exist
    const { data: buckets } = await supabase.storage.listBuckets();

    const videoBucketExists = buckets?.some(b => b.name === STORAGE_CONFIG.supabase.bucket);
    const thumbnailBucketExists = buckets?.some(b => b.name === STORAGE_CONFIG.supabase.thumbnailBucket);

    // Create video bucket if it doesn't exist
    if (!videoBucketExists) {
      await supabase.storage.createBucket(STORAGE_CONFIG.supabase.bucket, {
        public: true,
        fileSizeLimit: STORAGE_CONFIG.supabase.maxFileSize
      });
      console.log(`✅ Created storage bucket: ${STORAGE_CONFIG.supabase.bucket}`);
    }

    // Create thumbnail bucket if it doesn't exist
    if (!thumbnailBucketExists) {
      await supabase.storage.createBucket(STORAGE_CONFIG.supabase.thumbnailBucket, {
        public: true,
        fileSizeLimit: 10 * 1024 * 1024 // 10MB for thumbnails
      });
      console.log(`✅ Created storage bucket: ${STORAGE_CONFIG.supabase.thumbnailBucket}`);
    }
  } catch (error) {
    console.error('Error initializing storage buckets:', error);
  }
}

/**
 * Upload video to storage
 */
export async function uploadVideo(file, metadata = {}) {
  const filename = generateFilename(file.originalname, 'video');
  const filePath = `videos/${metadata.category || 'general'}/${filename}`;

  if (USE_LOCAL_STORAGE) {
    return uploadVideoLocal(file, filePath);
  }

  try {
    // Upload to Supabase Storage
    const { data, error } = await supabase.storage
      .from(STORAGE_CONFIG.supabase.bucket)
      .upload(filePath, file.buffer, {
        contentType: file.mimetype,
        cacheControl: '3600',
        upsert: false
      });

    if (error) throw error;

    // Get public URL
    const { data: urlData } = supabase.storage
      .from(STORAGE_CONFIG.supabase.bucket)
      .getPublicUrl(filePath);

    return {
      success: true,
      url: urlData.publicUrl,
      path: filePath,
      provider: 'supabase',
      size: file.size
    };
  } catch (error) {
    console.error('Error uploading video:', error);
    throw new Error('Failed to upload video');
  }
}

/**
 * Upload thumbnail to storage
 */
export async function uploadThumbnail(file, metadata = {}) {
  const filename = generateFilename(file.originalname, 'thumbnail');
  const filePath = `thumbnails/${metadata.videoId || 'temp'}/${filename}`;

  if (USE_LOCAL_STORAGE) {
    return uploadThumbnailLocal(file, filePath);
  }

  try {
    const { data, error } = await supabase.storage
      .from(STORAGE_CONFIG.supabase.thumbnailBucket)
      .upload(filePath, file.buffer, {
        contentType: file.mimetype,
        cacheControl: '3600',
        upsert: true
      });

    if (error) throw error;

    const { data: urlData } = supabase.storage
      .from(STORAGE_CONFIG.supabase.thumbnailBucket)
      .getPublicUrl(filePath);

    return {
      success: true,
      url: urlData.publicUrl,
      path: filePath,
      provider: 'supabase',
      size: file.size
    };
  } catch (error) {
    console.error('Error uploading thumbnail:', error);
    throw new Error('Failed to upload thumbnail');
  }
}

/**
 * Delete video from storage
 */
export async function deleteVideo(storagePath, provider = 'supabase') {
  if (provider === 'local' || USE_LOCAL_STORAGE) {
    return deleteVideoLocal(storagePath);
  }

  try {
    const { error } = await supabase.storage
      .from(STORAGE_CONFIG.supabase.bucket)
      .remove([storagePath]);

    if (error) throw error;

    return { success: true };
  } catch (error) {
    console.error('Error deleting video:', error);
    return { success: false, error: error.message };
  }
}

/**
 * Delete thumbnail from storage
 */
export async function deleteThumbnail(storagePath, provider = 'supabase') {
  if (provider === 'local' || USE_LOCAL_STORAGE) {
    return deleteThumbnailLocal(storagePath);
  }

  try {
    const { error } = await supabase.storage
      .from(STORAGE_CONFIG.supabase.thumbnailBucket)
      .remove([storagePath]);

    if (error) throw error;

    return { success: true };
  } catch (error) {
    console.error('Error deleting thumbnail:', error);
    return { success: false, error: error.message };
  }
}

/**
 * Get signed URL for private video
 */
export async function getSignedUrl(storagePath, expiresIn = 3600) {
  if (USE_LOCAL_STORAGE) {
    return { url: `/uploads/${storagePath}` };
  }

  try {
    const { data, error } = await supabase.storage
      .from(STORAGE_CONFIG.supabase.bucket)
      .createSignedUrl(storagePath, expiresIn);

    if (error) throw error;

    return { url: data.signedUrl };
  } catch (error) {
    console.error('Error creating signed URL:', error);
    throw new Error('Failed to create signed URL');
  }
}

// ============================================================================
// LOCAL STORAGE FALLBACK FUNCTIONS
// ============================================================================

function uploadVideoLocal(file, filePath) {
  const fullPath = path.join(STORAGE_CONFIG.local.videoDir, filePath);
  const dir = path.dirname(fullPath);

  // Create directory if it doesn't exist
  if (!fs.existsSync(dir)) {
    fs.mkdirSync(dir, { recursive: true });
  }

  // Write file
  fs.writeFileSync(fullPath, file.buffer);

  return {
    success: true,
    url: `/uploads/videos/${filePath}`,
    path: filePath,
    provider: 'local',
    size: file.size
  };
}

function uploadThumbnailLocal(file, filePath) {
  const fullPath = path.join(STORAGE_CONFIG.local.thumbnailDir, filePath);
  const dir = path.dirname(fullPath);

  if (!fs.existsSync(dir)) {
    fs.mkdirSync(dir, { recursive: true });
  }

  fs.writeFileSync(fullPath, file.buffer);

  return {
    success: true,
    url: `/uploads/thumbnails/${filePath}`,
    path: filePath,
    provider: 'local',
    size: file.size
  };
}

function deleteVideoLocal(storagePath) {
  try {
    const fullPath = path.join(STORAGE_CONFIG.local.videoDir, storagePath);
    if (fs.existsSync(fullPath)) {
      fs.unlinkSync(fullPath);
    }
    return { success: true };
  } catch (error) {
    return { success: false, error: error.message };
  }
}

function deleteThumbnailLocal(storagePath) {
  try {
    const fullPath = path.join(STORAGE_CONFIG.local.thumbnailDir, storagePath);
    if (fs.existsSync(fullPath)) {
      fs.unlinkSync(fullPath);
    }
    return { success: true };
  } catch (error) {
    return { success: false, error: error.message };
  }
}

// ============================================================================
// HELPER FUNCTIONS
// ============================================================================

function generateFilename(originalName, type = 'video') {
  const timestamp = Date.now();
  const randomString = Math.random().toString(36).substring(2, 8);
  const ext = path.extname(originalName);
  return `${type}-${timestamp}-${randomString}${ext}`;
}

/**
 * Validate video file
 */
export function validateVideoFile(file) {
  const errors = [];

  // Check file type
  if (!STORAGE_CONFIG.supabase.allowedVideoTypes.includes(file.mimetype)) {
    errors.push('Invalid video format. Allowed: MP4, WebM, MOV');
  }

  // Check file size
  if (file.size > STORAGE_CONFIG.supabase.maxFileSize) {
    errors.push(`File size exceeds maximum limit of ${STORAGE_CONFIG.supabase.maxFileSize / (1024 * 1024)}MB`);
  }

  return {
    valid: errors.length === 0,
    errors
  };
}

/**
 * Validate thumbnail file
 */
export function validateThumbnailFile(file) {
  const errors = [];

  if (!STORAGE_CONFIG.supabase.allowedImageTypes.includes(file.mimetype)) {
    errors.push('Invalid image format. Allowed: JPEG, PNG, WebP');
  }

  if (file.size > 10 * 1024 * 1024) {
    errors.push('Thumbnail size exceeds 10MB limit');
  }

  return {
    valid: errors.length === 0,
    errors
  };
}

export { USE_LOCAL_STORAGE, STORAGE_CONFIG };
