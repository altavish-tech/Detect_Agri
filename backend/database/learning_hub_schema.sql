-- Agricultural Learning Hub Database Schema

-- Disease Library
CREATE TABLE IF NOT EXISTS disease_library (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    disease_name TEXT NOT NULL,
    crop_name TEXT NOT NULL,
    scientific_name TEXT,
    category TEXT NOT NULL CHECK(category IN ('Fungal', 'Bacterial', 'Viral', 'Nematode', 'Physiological')),
    severity TEXT CHECK(severity IN ('Low', 'Moderate', 'High', 'Critical')),

    -- Symptoms
    symptoms TEXT NOT NULL,
    visual_symptoms TEXT,

    -- Causes
    causes TEXT NOT NULL,
    pathogen_name TEXT,

    -- Environmental Conditions
    favorable_temperature TEXT,
    favorable_humidity TEXT,
    favorable_conditions TEXT,

    -- Prevention
    prevention_methods TEXT NOT NULL,
    cultural_practices TEXT,

    -- Management
    management_methods TEXT NOT NULL,
    chemical_control TEXT,
    biological_control TEXT,
    ipm_strategy TEXT,

    -- Media
    thumbnail_image TEXT,
    gallery_images TEXT, -- JSON array

    -- Metadata
    is_published INTEGER DEFAULT 1,
    view_count INTEGER DEFAULT 0,
    created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
    updated_at DATETIME DEFAULT CURRENT_TIMESTAMP
);

-- Disease Progression Stages
CREATE TABLE IF NOT EXISTS disease_progression (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    disease_id INTEGER NOT NULL,
    stage_number INTEGER NOT NULL,
    stage_name TEXT NOT NULL CHECK(stage_name IN ('Healthy', 'Initial', 'Moderate', 'Severe', 'Critical')),
    description TEXT NOT NULL,
    symptoms TEXT NOT NULL,
    image_url TEXT,
    days_after_infection INTEGER,
    created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (disease_id) REFERENCES disease_library(id) ON DELETE CASCADE
);

-- Pest Library
CREATE TABLE IF NOT EXISTS pest_library (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    pest_name TEXT NOT NULL,
    scientific_name TEXT,
    pest_type TEXT NOT NULL CHECK(pest_type IN ('Insect', 'Mite', 'Nematode', 'Rodent', 'Bird', 'Other')),

    -- Identification
    identification_features TEXT NOT NULL,
    life_cycle TEXT,

    -- Affected Crops
    affected_crops TEXT NOT NULL, -- JSON array

    -- Damage
    damage_symptoms TEXT NOT NULL,
    damage_level TEXT CHECK(damage_level IN ('Minor', 'Moderate', 'Severe', 'Devastating')),

    -- Management
    prevention_methods TEXT NOT NULL,
    control_methods TEXT NOT NULL,
    biological_control TEXT,
    chemical_control TEXT,

    -- Media
    thumbnail_image TEXT,
    gallery_images TEXT, -- JSON array

    -- Metadata
    is_published INTEGER DEFAULT 1,
    view_count INTEGER DEFAULT 0,
    created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
    updated_at DATETIME DEFAULT CURRENT_TIMESTAMP
);

-- VR Field Experiences
CREATE TABLE IF NOT EXISTS vr_experiences (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    title TEXT NOT NULL,
    description TEXT NOT NULL,
    experience_type TEXT NOT NULL CHECK(experience_type IN ('Field Visit', 'Disease Detection', 'Pest Management', 'Harvesting', 'IPM Demo')),

    -- Content
    video_url TEXT,
    video_duration INTEGER, -- seconds
    thumbnail_url TEXT,

    -- Learning Objectives
    learning_objectives TEXT NOT NULL, -- JSON array

    -- Difficulty
    difficulty_level TEXT CHECK(difficulty_level IN ('Beginner', 'Intermediate', 'Advanced')),

    -- Metadata
    is_published INTEGER DEFAULT 1,
    view_count INTEGER DEFAULT 0,
    average_rating REAL DEFAULT 0,
    created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
    updated_at DATETIME DEFAULT CURRENT_TIMESTAMP
);

-- Quiz Topics
CREATE TABLE IF NOT EXISTS quiz_topics (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    topic_name TEXT NOT NULL,
    topic_category TEXT NOT NULL CHECK(topic_category IN ('Disease Identification', 'Pest Management', 'IPM Strategies', 'Crop Nutrition', 'General Knowledge')),
    description TEXT NOT NULL,
    difficulty_level TEXT CHECK(difficulty_level IN ('Beginner', 'Intermediate', 'Advanced')),
    total_questions INTEGER NOT NULL,
    passing_score INTEGER DEFAULT 60,
    time_limit INTEGER, -- minutes
    is_published INTEGER DEFAULT 1,
    created_at DATETIME DEFAULT CURRENT_TIMESTAMP
);

-- Quiz Questions
CREATE TABLE IF NOT EXISTS quiz_questions (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    topic_id INTEGER NOT NULL,
    question_text TEXT NOT NULL,
    question_type TEXT DEFAULT 'multiple_choice' CHECK(question_type IN ('multiple_choice', 'true_false', 'fill_blank')),

    -- Options (for multiple choice)
    option_a TEXT,
    option_b TEXT,
    option_c TEXT,
    option_d TEXT,

    -- Correct Answer
    correct_answer TEXT NOT NULL,

    -- Explanation
    explanation TEXT,

    -- Media
    image_url TEXT,

    created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (topic_id) REFERENCES quiz_topics(id) ON DELETE CASCADE
);

-- Student Learning Progress
CREATE TABLE IF NOT EXISTS student_progress (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    student_id INTEGER NOT NULL,

    -- Disease Library Progress
    diseases_studied INTEGER DEFAULT 0,
    disease_views TEXT, -- JSON array of disease IDs

    -- Pest Library Progress
    pests_studied INTEGER DEFAULT 0,
    pest_views TEXT, -- JSON array of pest IDs

    -- VR Progress
    vr_completed INTEGER DEFAULT 0,
    vr_views TEXT, -- JSON array of VR IDs

    -- Quiz Progress
    quizzes_completed INTEGER DEFAULT 0,
    total_quizzes_attempted INTEGER DEFAULT 0,
    average_score REAL DEFAULT 0,

    -- Overall Stats
    total_learning_hours REAL DEFAULT 0,
    current_streak INTEGER DEFAULT 0,
    last_active_date DATE,

    -- Achievements
    achievements TEXT, -- JSON array

    created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
    updated_at DATETIME DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (student_id) REFERENCES students(id) ON DELETE CASCADE
);

-- Quiz Attempts
CREATE TABLE IF NOT EXISTS quiz_attempts (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    student_id INTEGER NOT NULL,
    topic_id INTEGER NOT NULL,

    -- Attempt Details
    score INTEGER NOT NULL,
    total_questions INTEGER NOT NULL,
    correct_answers INTEGER NOT NULL,
    time_taken INTEGER, -- seconds

    -- Answers
    answers TEXT NOT NULL, -- JSON object with question_id: selected_answer

    -- Result
    passed INTEGER NOT NULL,

    attempt_date DATETIME DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (student_id) REFERENCES students(id) ON DELETE CASCADE,
    FOREIGN KEY (topic_id) REFERENCES quiz_topics(id) ON DELETE CASCADE
);

-- VR Experience Views
CREATE TABLE IF NOT EXISTS vr_views (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    student_id INTEGER NOT NULL,
    vr_id INTEGER NOT NULL,

    -- Viewing Details
    completed INTEGER DEFAULT 0,
    watch_time INTEGER DEFAULT 0, -- seconds
    rating INTEGER CHECK(rating BETWEEN 1 AND 5),

    viewed_at DATETIME DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (student_id) REFERENCES students(id) ON DELETE CASCADE,
    FOREIGN KEY (vr_id) REFERENCES vr_experiences(id) ON DELETE CASCADE
);

-- Learning Activity Log
CREATE TABLE IF NOT EXISTS learning_activity (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    student_id INTEGER NOT NULL,
    activity_type TEXT NOT NULL CHECK(activity_type IN ('disease_view', 'pest_view', 'vr_watch', 'quiz_attempt', 'quiz_complete')),
    entity_id INTEGER, -- disease_id, pest_id, vr_id, or topic_id
    entity_name TEXT,

    -- Details
    duration INTEGER, -- seconds
    score INTEGER,

    activity_date DATETIME DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (student_id) REFERENCES students(id) ON DELETE CASCADE
);

-- Indexes for performance
CREATE INDEX IF NOT EXISTS idx_disease_library_crop ON disease_library(crop_name);
CREATE INDEX IF NOT EXISTS idx_disease_library_category ON disease_library(category);
CREATE INDEX IF NOT EXISTS idx_disease_library_published ON disease_library(is_published);

CREATE INDEX IF NOT EXISTS idx_pest_library_type ON pest_library(pest_type);
CREATE INDEX IF NOT EXISTS idx_pest_library_published ON pest_library(is_published);

CREATE INDEX IF NOT EXISTS idx_quiz_attempts_student ON quiz_attempts(student_id);
CREATE INDEX IF NOT EXISTS idx_quiz_attempts_topic ON quiz_attempts(topic_id);

CREATE INDEX IF NOT EXISTS idx_student_progress_student ON student_progress(student_id);
CREATE INDEX IF NOT EXISTS idx_learning_activity_student ON learning_activity(student_id);
CREATE INDEX IF NOT EXISTS idx_learning_activity_date ON learning_activity(activity_date);
