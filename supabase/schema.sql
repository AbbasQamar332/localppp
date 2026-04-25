-- ========================================
-- SUPABASE SCHEMA FOR PORTFOLIO
-- ========================================

-- Enable UUID extension
CREATE EXTENSION IF NOT EXISTS "uuid-ossp";

-- ========================================
-- HERO TABLE
-- ========================================
CREATE TABLE IF NOT EXISTS hero (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    name VARCHAR(100) NOT NULL DEFAULT 'Befikir Shimelis',
    subtitle VARCHAR(200) NOT NULL DEFAULT 'Software Engineering Student, AASTU.',
    gpa VARCHAR(10) DEFAULT '3.9 GPA',
    photo_url TEXT DEFAULT 'assets/your-photo.jpg',
    typing_phrases TEXT[] DEFAULT ARRAY['I build digital experiences.', 'I love solving problems.', 'I write clean code.'],
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- ========================================
-- SKILLS TABLE
-- ========================================
CREATE TABLE IF NOT EXISTS skills (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    name VARCHAR(50) NOT NULL,
    icon_url TEXT NOT NULL,
    category VARCHAR(50) DEFAULT 'tech',
    display_order INTEGER DEFAULT 0,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- ========================================
-- PROJECTS TABLE
-- ========================================
CREATE TABLE IF NOT EXISTS projects (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    title VARCHAR(100) NOT NULL,
    description TEXT NOT NULL,
    image_url TEXT NOT NULL,
    live_url TEXT,
    github_url TEXT NOT NULL,
    display_order INTEGER DEFAULT 0,
    is_active BOOLEAN DEFAULT TRUE,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- ========================================
-- TIMELINE ITEMS TABLE
-- ========================================
CREATE TABLE IF NOT EXISTS timeline_items (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    project_id UUID REFERENCES projects(id) ON DELETE CASCADE,
    title VARCHAR(200) NOT NULL,
    description TEXT NOT NULL,
    milestone_date DATE,
    display_order INTEGER DEFAULT 0,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- ========================================
-- TIMELINE IMPACTS TABLE
-- ========================================
CREATE TABLE IF NOT EXISTS timeline_impacts (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    project_id UUID REFERENCES projects(id) ON DELETE CASCADE,
    title VARCHAR(200) NOT NULL,
    summary TEXT NOT NULL,
    metrics TEXT[] DEFAULT ARRAY[],
    next_steps TEXT[] DEFAULT ARRAY[],
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- ========================================
-- HOBBIES TABLE
-- ========================================
CREATE TABLE IF NOT EXISTS hobbies (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    title VARCHAR(100) NOT NULL,
    description TEXT NOT NULL,
    image_url TEXT NOT NULL,
    display_order INTEGER DEFAULT 0,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- ========================================
-- SOCIAL LINKS TABLE
-- ========================================
CREATE TABLE IF NOT EXISTS social_links (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    platform VARCHAR(50) NOT NULL,
    url TEXT NOT NULL,
    icon_url TEXT,
    display_order INTEGER DEFAULT 0,
    is_active BOOLEAN DEFAULT TRUE,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- ========================================
-- MUSIC TABLE
-- ========================================
CREATE TABLE IF NOT EXISTS music (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    title VARCHAR(200) NOT NULL DEFAULT 'Für Elise',
    artist VARCHAR(200) NOT NULL DEFAULT 'Beethoven',
    audio_url TEXT DEFAULT 'assets/music.mp3',
    is_playing BOOLEAN DEFAULT FALSE,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- ========================================
-- SITE SETTINGS TABLE
-- ========================================
CREATE TABLE IF NOT EXISTS site_settings (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    recruiter_mode BOOLEAN DEFAULT FALSE,
    resume_url TEXT DEFAULT 'assets/resume.pdf',
    theme_color VARCHAR(20) DEFAULT '#7317cf',
    spotify_color VARCHAR(20) DEFAULT '#1db954',
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- ========================================
-- ADMINS TABLE
-- ========================================
CREATE TABLE IF NOT EXISTS admins (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    username VARCHAR(50) UNIQUE NOT NULL,
    password_hash TEXT NOT NULL,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- ========================================
-- ROW LEVEL SECURITY POLICIES
-- ========================================

-- Enable RLS on all tables
ALTER TABLE hero ENABLE ROW LEVEL SECURITY;
ALTER TABLE skills ENABLE ROW LEVEL SECURITY;
ALTER TABLE projects ENABLE ROW LEVEL SECURITY;
ALTER TABLE timeline_items ENABLE ROW LEVEL SECURITY;
ALTER TABLE timeline_impacts ENABLE ROW LEVEL SECURITY;
ALTER TABLE hobbies ENABLE ROW LEVEL SECURITY;
ALTER TABLE social_links ENABLE ROW LEVEL SECURITY;
ALTER TABLE music ENABLE ROW LEVEL SECURITY;
ALTER TABLE site_settings ENABLE ROW LEVEL SECURITY;

-- Public read policies (allow anonymous reads)
CREATE POLICY "Public read hero" ON hero FOR SELECT USING (true);
CREATE POLICY "Public read skills" ON skills FOR SELECT USING (true);
CREATE POLICY "Public read projects" ON projects FOR SELECT USING (true);
CREATE POLICY "Public read timeline_items" ON timeline_items FOR SELECT USING (true);
CREATE POLICY "Public read timeline_impacts" ON timeline_impacts FOR SELECT USING (true);
CREATE POLICY "Public read hobbies" ON hobbies FOR SELECT USING (true);
CREATE POLICY "Public read social_links" ON social_links FOR SELECT USING (true);
CREATE POLICY "Public read music" ON music FOR SELECT USING (true);
CREATE POLICY "Public read site_settings" ON site_settings FOR SELECT USING (true);

-- Insert default data
INSERT INTO hero (name, subtitle, gpa, photo_url) 
VALUES ('Befikir Shimelis', 'Software Engineering Student, AASTU.', '3.9 GPA', 'assets/your-photo.jpg')
ON CONFLICT DO NOTHING;

INSERT INTO site_settings (recruiter_mode, resume_url) 
VALUES (FALSE, 'assets/resume.pdf')
ON CONFLICT DO NOTHING;

INSERT INTO music (title, artist, audio_url) 
VALUES ('Für Elise', 'Beethoven', 'assets/music.mp3')
ON CONFLICT DO NOTHING;

-- Insert default skills
INSERT INTO skills (name, icon_url, display_order) VALUES
('JavaScript', 'assets/icons/javascript.svg', 1),
('Python', 'assets/icons/python.svg', 2),
('React', 'assets/icons/react.svg', 3),
('Node.js', 'assets/icons/nodejs.svg', 4),
('Firebase', 'assets/icons/firebase.svg', 5),
('C++', 'assets/icons/cplusplus.svg', 6),
('Bash', 'assets/icons/bash.svg', 7),
('Linux', 'assets/icons/linux.svg', 8)
ON CONFLICT DO NOTHING;

-- Insert default projects
INSERT INTO projects (title, description, image_url, live_url, github_url, display_order) VALUES
('Archive', 'Community-powered library of books and past exams for students.', 'assets/project1.jpg', 'https://aastu-archive.web.app', 'https://github.com/squidward404', 1),
('AASTU-SOCIAL', 'An in-campus social media website (Version 2 is under development).', 'assets/project2.jpg', 'https://aastu-social.web.app', 'https://github.com/squidward404', 2),
('WIFI-Crasher', 'WiFi security testing suite written in Python. Built for ethical hacking learning.', 'assets/project3.jpg', NULL, 'https://github.com/squidward404/wifi-crasher', 3)
ON CONFLICT DO NOTHING;

-- Insert default hobbies
INSERT INTO hobbies (title, description, image_url, display_order) VALUES
('Drawing', 'If I am not working, I love to draw.', 'assets/drawing1.jpg', 1),
('Football', 'I enjoy playing football in my free time.', 'assets/drawing2.jpg', 2),
('Hiking', 'I love exploring nature and going on hiking trips.', 'assets/drawing3.jpg', 3)
ON CONFLICT DO NOTHING;

-- Insert default social links
INSERT INTO social_links (platform, url, display_order) VALUES
('GitHub', 'https://github.com/squidward404', 1),
('Telegram', 'https://t.me/A_t_o_m_ic', 2),
('Gmail', 'mailto:befikirshimelis20@gmail.com', 3)
ON CONFLICT DO NOTHING;
