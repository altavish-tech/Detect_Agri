import express from 'express';
import { authenticateToken, requireRole } from '../middleware/auth.js';

const router = express.Router();

/**
 * GET /api/learning/diseases
 * Get all diseases from library
 */
router.get('/diseases', async (req, res) => {
  try {
    const db = req.app.get('db');
    const { crop, category, search } = req.query;

    let query = 'SELECT * FROM disease_library WHERE is_published = 1';
    const params = [];

    if (crop) {
      query += ' AND crop_name = ?';
      params.push(crop);
    }

    if (category) {
      query += ' AND category = ?';
      params.push(category);
    }

    if (search) {
      query += ' AND (disease_name LIKE ? OR symptoms LIKE ?)';
      params.push(`%${search}%`, `%${search}%`);
    }

    query += ' ORDER BY disease_name ASC';

    const diseases = db.prepare(query).all(...params);

    // Parse JSON fields
    diseases.forEach(d => {
      if (d.gallery_images) {
        try {
          d.gallery_images = JSON.parse(d.gallery_images);
        } catch (e) {
          d.gallery_images = [];
        }
      }
    });

    res.json({ success: true, diseases });
  } catch (error) {
    console.error('Error fetching diseases:', error);
    res.status(500).json({ success: false, error: 'Failed to fetch diseases' });
  }
});

/**
 * GET /api/learning/diseases/:id
 * Get single disease details
 */
router.get('/diseases/:id', async (req, res) => {
  try {
    const db = req.app.get('db');
    const { id } = req.params;

    const disease = db.prepare('SELECT * FROM disease_library WHERE id = ?').get(id);

    if (!disease) {
      return res.status(404).json({ success: false, error: 'Disease not found' });
    }

    // Parse JSON fields
    if (disease.gallery_images) {
      try {
        disease.gallery_images = JSON.parse(disease.gallery_images);
      } catch (e) {
        disease.gallery_images = [];
      }
    }

    // Get progression stages
    const progressions = db.prepare(`
      SELECT * FROM disease_progression
      WHERE disease_id = ?
      ORDER BY stage_number ASC
    `).all(id);

    disease.progressions = progressions;

    // Increment view count
    db.prepare('UPDATE disease_library SET view_count = view_count + 1 WHERE id = ?').run(id);

    res.json({ success: true, disease });
  } catch (error) {
    console.error('Error fetching disease:', error);
    res.status(500).json({ success: false, error: 'Failed to fetch disease' });
  }
});

/**
 * GET /api/learning/pests
 * Get all pests from library
 */
router.get('/pests', async (req, res) => {
  try {
    const db = req.app.get('db');
    const { type, search } = req.query;

    let query = 'SELECT * FROM pest_library WHERE is_published = 1';
    const params = [];

    if (type) {
      query += ' AND pest_type = ?';
      params.push(type);
    }

    if (search) {
      query += ' AND (pest_name LIKE ? OR damage_symptoms LIKE ?)';
      params.push(`%${search}%`, `%${search}%`);
    }

    query += ' ORDER BY pest_name ASC';

    const pests = db.prepare(query).all(...params);

    // Parse JSON fields
    pests.forEach(p => {
      if (p.affected_crops) {
        try {
          p.affected_crops = JSON.parse(p.affected_crops);
        } catch (e) {
          p.affected_crops = [];
        }
      }
      if (p.gallery_images) {
        try {
          p.gallery_images = JSON.parse(p.gallery_images);
        } catch (e) {
          p.gallery_images = [];
        }
      }
    });

    res.json({ success: true, pests });
  } catch (error) {
    console.error('Error fetching pests:', error);
    res.status(500).json({ success: false, error: 'Failed to fetch pests' });
  }
});

/**
 * GET /api/learning/pests/:id
 * Get single pest details
 */
router.get('/pests/:id', async (req, res) => {
  try {
    const db = req.app.get('db');
    const { id } = req.params;

    const pest = db.prepare('SELECT * FROM pest_library WHERE id = ?').get(id);

    if (!pest) {
      return res.status(404).json({ success: false, error: 'Pest not found' });
    }

    // Parse JSON fields
    if (pest.affected_crops) {
      try {
        pest.affected_crops = JSON.parse(pest.affected_crops);
      } catch (e) {
        pest.affected_crops = [];
      }
    }
    if (pest.gallery_images) {
      try {
        pest.gallery_images = JSON.parse(pest.gallery_images);
      } catch (e) {
        pest.gallery_images = [];
      }
    }

    // Increment view count
    db.prepare('UPDATE pest_library SET view_count = view_count + 1 WHERE id = ?').run(id);

    res.json({ success: true, pest });
  } catch (error) {
    console.error('Error fetching pest:', error);
    res.status(500).json({ success: false, error: 'Failed to fetch pest' });
  }
});

/**
 * GET /api/learning/vr-experiences
 * Get all VR experiences
 */
router.get('/vr-experiences', async (req, res) => {
  try {
    const db = req.app.get('db');
    const { type, difficulty } = req.query;

    let query = 'SELECT * FROM vr_experiences WHERE is_published = 1';
    const params = [];

    if (type) {
      query += ' AND experience_type = ?';
      params.push(type);
    }

    if (difficulty) {
      query += ' AND difficulty_level = ?';
      params.push(difficulty);
    }

    query += ' ORDER BY title ASC';

    const experiences = db.prepare(query).all(...params);

    // Parse JSON fields
    experiences.forEach(exp => {
      if (exp.learning_objectives) {
        try {
          exp.learning_objectives = JSON.parse(exp.learning_objectives);
        } catch (e) {
          exp.learning_objectives = [];
        }
      }
    });

    res.json({ success: true, experiences });
  } catch (error) {
    console.error('Error fetching VR experiences:', error);
    res.status(500).json({ success: false, error: 'Failed to fetch VR experiences' });
  }
});

/**
 * GET /api/learning/vr-experiences/:id
 * Get single VR experience
 */
router.get('/vr-experiences/:id', async (req, res) => {
  try {
    const db = req.app.get('db');
    const { id } = req.params;

    const experience = db.prepare('SELECT * FROM vr_experiences WHERE id = ?').get(id);

    if (!experience) {
      return res.status(404).json({ success: false, error: 'VR experience not found' });
    }

    // Parse JSON fields
    if (experience.learning_objectives) {
      try {
        experience.learning_objectives = JSON.parse(experience.learning_objectives);
      } catch (e) {
        experience.learning_objectives = [];
      }
    }

    // Increment view count
    db.prepare('UPDATE vr_experiences SET view_count = view_count + 1 WHERE id = ?').run(id);

    res.json({ success: true, experience });
  } catch (error) {
    console.error('Error fetching VR experience:', error);
    res.status(500).json({ success: false, error: 'Failed to fetch VR experience' });
  }
});

/**
 * GET /api/learning/quiz-topics
 * Get all quiz topics
 */
router.get('/quiz-topics', async (req, res) => {
  try {
    const db = req.app.get('db');
    const { category, difficulty } = req.query;

    let query = 'SELECT * FROM quiz_topics WHERE is_published = 1';
    const params = [];

    if (category) {
      query += ' AND topic_category = ?';
      params.push(category);
    }

    if (difficulty) {
      query += ' AND difficulty_level = ?';
      params.push(difficulty);
    }

    query += ' ORDER BY topic_name ASC';

    const topics = db.prepare(query).all(...params);

    res.json({ success: true, topics });
  } catch (error) {
    console.error('Error fetching quiz topics:', error);
    res.status(500).json({ success: false, error: 'Failed to fetch quiz topics' });
  }
});

/**
 * GET /api/learning/quiz-topics/:id/questions
 * Get questions for a quiz topic
 */
router.get('/quiz-topics/:id/questions', async (req, res) => {
  try {
    const db = req.app.get('db');
    const { id } = req.params;

    // Get topic
    const topic = db.prepare('SELECT * FROM quiz_topics WHERE id = ?').get(id);

    if (!topic) {
      return res.status(404).json({ success: false, error: 'Quiz topic not found' });
    }

    // Get questions (include correct_answer and explanation for results)
    const questions = db.prepare(`
      SELECT id, topic_id, question_text, question_type, option_a, option_b, option_c, option_d, image_url, correct_answer, explanation
      FROM quiz_questions
      WHERE topic_id = ?
      ORDER BY RANDOM()
    `).all(id);

    res.json({ success: true, topic, questions });
  } catch (error) {
    console.error('Error fetching quiz questions:', error);
    res.status(500).json({ success: false, error: 'Failed to fetch quiz questions' });
  }
});

/**
 * POST /api/learning/quiz-attempt
 * Submit quiz attempt
 */
router.post('/quiz-attempt', authenticateToken, requireRole('student'), async (req, res) => {
  try {
    const db = req.app.get('db');
    const { topic_id, answers, time_taken } = req.body;
    const student_id = req.user.id;

    // Get correct answers
    const questions = db.prepare(`
      SELECT id, correct_answer FROM quiz_questions WHERE topic_id = ?
    `).all(topic_id);

    // Calculate score
    let correct_answers = 0;
    questions.forEach(q => {
      if (answers[q.id] === q.correct_answer) {
        correct_answers++;
      }
    });

    const total_questions = questions.length;
    const score = Math.round((correct_answers / total_questions) * 100);

    // Get topic details
    const topic = db.prepare('SELECT passing_score FROM quiz_topics WHERE id = ?').get(topic_id);
    const passed = score >= topic.passing_score ? 1 : 0;

    // Store attempt
    const result = db.prepare(`
      INSERT INTO quiz_attempts (student_id, topic_id, score, total_questions, correct_answers, time_taken, answers, passed)
      VALUES (?, ?, ?, ?, ?, ?, ?, ?)
    `).run(student_id, topic_id, score, total_questions, correct_answers, time_taken, JSON.stringify(answers), passed);

    // Update student progress
    db.prepare(`
      UPDATE student_progress
      SET quizzes_completed = quizzes_completed + ?,
          total_quizzes_attempted = total_quizzes_attempted + 1,
          average_score = (SELECT AVG(score) FROM quiz_attempts WHERE student_id = ?)
      WHERE student_id = ?
    `).run(passed, student_id, student_id);

    // Log activity
    db.prepare(`
      INSERT INTO learning_activity (student_id, activity_type, entity_id, entity_name, duration, score)
      VALUES (?, 'quiz_complete', ?, (SELECT topic_name FROM quiz_topics WHERE id = ?), ?, ?)
    `).run(student_id, topic_id, topic_id, time_taken, score);

    res.json({
      success: true,
      attempt_id: result.lastInsertRowid,
      score,
      correct_answers,
      total_questions,
      passed,
      message: passed ? 'Congratulations! You passed!' : 'Keep learning and try again!'
    });
  } catch (error) {
    console.error('Error submitting quiz attempt:', error);
    res.status(500).json({ success: false, error: 'Failed to submit quiz attempt' });
  }
});

/**
 * GET /api/learning/progress
 * Get student learning progress
 */
router.get('/progress', authenticateToken, requireRole('student'), async (req, res) => {
  try {
    const db = req.app.get('db');
    const student_id = req.user.id;

    // Get or create progress record
    let progress = db.prepare('SELECT * FROM student_progress WHERE student_id = ?').get(student_id);

    if (!progress) {
      db.prepare('INSERT INTO student_progress (student_id) VALUES (?)').run(student_id);
      progress = db.prepare('SELECT * FROM student_progress WHERE student_id = ?').get(student_id);
    }

    // Get recent activity
    const recentActivity = db.prepare(`
      SELECT * FROM learning_activity
      WHERE student_id = ?
      ORDER BY activity_date DESC
      LIMIT 10
    `).all(student_id);

    // Get quiz history
    const quizHistory = db.prepare(`
      SELECT qa.*, qt.topic_name, qt.topic_category
      FROM quiz_attempts qa
      JOIN quiz_topics qt ON qa.topic_id = qt.id
      WHERE qa.student_id = ?
      ORDER BY qa.attempt_date DESC
      LIMIT 5
    `).all(student_id);

    res.json({
      success: true,
      progress,
      recentActivity,
      quizHistory
    });
  } catch (error) {
    console.error('Error fetching progress:', error);
    res.status(500).json({ success: false, error: 'Failed to fetch progress' });
  }
});

export default router;
