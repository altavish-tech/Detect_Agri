-- Video Management System for Agricultural Learning

-- Video Categories
CREATE TABLE IF NOT EXISTS video_categories (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    category_name TEXT NOT NULL UNIQUE,
    category_slug TEXT NOT NULL UNIQUE,
    description TEXT,
    icon TEXT,
    display_order INTEGER DEFAULT 0,
    is_active INTEGER DEFAULT 1,
    created_at DATETIME DEFAULT CURRENT_TIMESTAMP
);

-- Educational Videos
CREATE TABLE IF NOT EXISTS educational_videos (
    id INTEGER PRIMARY KEY AUTOINCREMENT,

    -- Basic Information
    title TEXT NOT NULL,
    description TEXT NOT NULL,
    short_description TEXT,

    -- Categorization
    category_id INTEGER NOT NULL,
    crop_name TEXT,
    disease_pest_name TEXT,

    -- Video Type
    video_type TEXT NOT NULL CHECK(video_type IN ('normal', 'vr_360')),

    -- Storage URLs
    video_url TEXT NOT NULL,
    thumbnail_url TEXT,
    storage_provider TEXT DEFAULT 'supabase',
    storage_path TEXT,

    -- Metadata
    duration INTEGER, -- seconds
    file_size INTEGER, -- bytes
    video_format TEXT, -- mp4, webm, etc.
    resolution TEXT, -- 1080p, 4K, etc.

    -- Educational Details
    difficulty_level TEXT CHECK(difficulty_level IN ('Beginner', 'Intermediate', 'Advanced')),
    language TEXT DEFAULT 'en',
    learning_objectives TEXT, -- JSON array
    tags TEXT, -- JSON array

    -- Publishing
    is_published INTEGER DEFAULT 0,
    published_at DATETIME,
    published_by INTEGER,

    -- Statistics
    view_count INTEGER DEFAULT 0,
    average_rating REAL DEFAULT 0,
    total_ratings INTEGER DEFAULT 0,

    -- Admin
    uploaded_by INTEGER NOT NULL,
    created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
    updated_at DATETIME DEFAULT CURRENT_TIMESTAMP,

    FOREIGN KEY (category_id) REFERENCES video_categories(id) ON DELETE RESTRICT,
    FOREIGN KEY (uploaded_by) REFERENCES users(id),
    FOREIGN KEY (published_by) REFERENCES users(id)
);

-- Video Watch Progress
CREATE TABLE IF NOT EXISTS video_watch_progress (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    student_id INTEGER NOT NULL,
    video_id INTEGER NOT NULL,

    -- Progress
    last_position INTEGER DEFAULT 0, -- seconds
    watch_percentage REAL DEFAULT 0, -- 0-100
    completed INTEGER DEFAULT 0,

    -- Tracking
    first_watched_at DATETIME DEFAULT CURRENT_TIMESTAMP,
    last_watched_at DATETIME DEFAULT CURRENT_TIMESTAMP,
    total_watch_time INTEGER DEFAULT 0, -- seconds
    watch_count INTEGER DEFAULT 1,

    FOREIGN KEY (student_id) REFERENCES students(id) ON DELETE CASCADE,
    FOREIGN KEY (video_id) REFERENCES educational_videos(id) ON DELETE CASCADE,
    UNIQUE(student_id, video_id)
);

-- Video Ratings
CREATE TABLE IF NOT EXISTS video_ratings (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    student_id INTEGER NOT NULL,
    video_id INTEGER NOT NULL,
    rating INTEGER NOT NULL CHECK(rating BETWEEN 1 AND 5),
    review TEXT,
    created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
    updated_at DATETIME DEFAULT CURRENT_TIMESTAMP,

    FOREIGN KEY (student_id) REFERENCES students(id) ON DELETE CASCADE,
    FOREIGN KEY (video_id) REFERENCES educational_videos(id) ON DELETE CASCADE,
    UNIQUE(student_id, video_id)
);

-- Video Playlists (Future feature)
CREATE TABLE IF NOT EXISTS video_playlists (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    playlist_name TEXT NOT NULL,
    description TEXT,
    created_by INTEGER NOT NULL,
    is_public INTEGER DEFAULT 1,
    video_ids TEXT, -- JSON array
    created_at DATETIME DEFAULT CURRENT_TIMESTAMP,

    FOREIGN KEY (created_by) REFERENCES users(id)
);

-- Video Upload Logs
CREATE TABLE IF NOT EXISTS video_upload_logs (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    video_id INTEGER,
    uploaded_by INTEGER NOT NULL,

    -- Upload Details
    original_filename TEXT NOT NULL,
    file_size INTEGER,
    upload_status TEXT CHECK(upload_status IN ('pending', 'processing', 'completed', 'failed')),
    error_message TEXT,

    -- Storage Info
    storage_provider TEXT,
    storage_path TEXT,

    upload_started_at DATETIME DEFAULT CURRENT_TIMESTAMP,
    upload_completed_at DATETIME,

    FOREIGN KEY (video_id) REFERENCES educational_videos(id) ON DELETE SET NULL,
    FOREIGN KEY (uploaded_by) REFERENCES users(id)
);

-- Video Comments (Optional)
CREATE TABLE IF NOT EXISTS video_comments (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    video_id INTEGER NOT NULL,
    student_id INTEGER NOT NULL,
    comment_text TEXT NOT NULL,
    parent_comment_id INTEGER, -- For replies
    is_approved INTEGER DEFAULT 1,
    created_at DATETIME DEFAULT CURRENT_TIMESTAMP,

    FOREIGN KEY (video_id) REFERENCES educational_videos(id) ON DELETE CASCADE,
    FOREIGN KEY (student_id) REFERENCES students(id) ON DELETE CASCADE,
    FOREIGN KEY (parent_comment_id) REFERENCES video_comments(id) ON DELETE CASCADE
);

-- Indexes for Performance
CREATE INDEX IF NOT EXISTS idx_videos_category ON educational_videos(category_id);
CREATE INDEX IF NOT EXISTS idx_videos_published ON educational_videos(is_published);
CREATE INDEX IF NOT EXISTS idx_videos_crop ON educational_videos(crop_name);
CREATE INDEX IF NOT EXISTS idx_videos_disease ON educational_videos(disease_pest_name);
CREATE INDEX IF NOT EXISTS idx_videos_type ON educational_videos(video_type);

CREATE INDEX IF NOT EXISTS idx_watch_progress_student ON video_watch_progress(student_id);
CREATE INDEX IF NOT EXISTS idx_watch_progress_video ON video_watch_progress(video_id);
CREATE INDEX IF NOT EXISTS idx_watch_progress_completed ON video_watch_progress(completed);

CREATE INDEX IF NOT EXISTS idx_ratings_video ON video_ratings(video_id);
CREATE INDEX IF NOT EXISTS idx_comments_video ON video_comments(video_id);
CREATE INDEX IF NOT EXISTS idx_upload_logs_status ON video_upload_logs(upload_status);

-- Seed Default Categories
INSERT OR IGNORE INTO video_categories (category_name, category_slug, description, icon, display_order) VALUES
('Crop Disease Experiences', 'crop-diseases', 'Visual documentation of various crop diseases and their symptoms', 'coronavirus', 1),
('Pest Damage Experiences', 'pest-damage', 'Real-world pest infestations and damage patterns', 'bug_report', 2),
('Healthy vs Infected Crops', 'healthy-vs-infected', 'Side-by-side comparison of healthy and diseased plants', 'compare', 3),
('Disease Progression', 'disease-progression', 'Time-lapse progression of diseases from initial to severe stages', 'timeline', 4),
('Field Experiences', 'field-experiences', '360° VR tours of real agricultural fields and farms', 'landscape', 5),
('IPM Demonstrations', 'ipm-demos', 'Integrated Pest Management techniques and demonstrations', 'eco', 6),
('Expert Lectures', 'expert-lectures', 'Educational lectures by agricultural experts', 'school', 7);
