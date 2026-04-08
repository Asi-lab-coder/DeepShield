/*
  # DeepShield Platform Schema

  1. New Tables
    - `courses`
      - `id` (uuid, primary key)
      - `title` (text)
      - `description` (text)
      - `category` (text)
      - `level` (text)
      - `duration` (text)
      - `lessons_count` (integer)
      - `icon` (text)
      - `created_at` (timestamp)
      
    - `lessons`
      - `id` (uuid, primary key)
      - `course_id` (uuid, foreign key)
      - `title` (text)
      - `content` (text)
      - `order_index` (integer)
      - `duration` (text)
      - `created_at` (timestamp)
      
    - `case_studies`
      - `id` (uuid, primary key)
      - `title` (text)
      - `description` (text)
      - `category` (text)
      - `impact` (text)
      - `content` (text)
      - `date` (date)
      - `read_time` (text)
      - `created_at` (timestamp)
      
    - `user_progress`
      - `id` (uuid, primary key)
      - `user_id` (uuid)
      - `course_id` (uuid, foreign key)
      - `lesson_id` (uuid, foreign key)
      - `completed` (boolean)
      - `completed_at` (timestamp)
      - `created_at` (timestamp)
      
    - `certificates`
      - `id` (uuid, primary key)
      - `user_id` (uuid)
      - `course_id` (uuid, foreign key)
      - `certificate_number` (text, unique)
      - `issued_at` (timestamp)
      - `verification_hash` (text)
      - `created_at` (timestamp)
      
    - `analysis_reports`
      - `id` (uuid, primary key)
      - `user_id` (uuid)
      - `file_name` (text)
      - `file_type` (text)
      - `file_size` (bigint)
      - `is_authentic` (boolean)
      - `confidence_score` (numeric)
      - `identity_risk_score` (numeric)
      - `analysis_details` (jsonb)
      - `report_hash` (text)
      - `created_at` (timestamp)
      
  2. Security
    - Enable RLS on all tables
    - Add policies for authenticated users
*/

-- Courses table
CREATE TABLE IF NOT EXISTS courses (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  title text NOT NULL,
  description text NOT NULL,
  category text NOT NULL,
  level text NOT NULL,
  duration text NOT NULL,
  lessons_count integer DEFAULT 0,
  icon text DEFAULT '📚',
  created_at timestamptz DEFAULT now()
);

ALTER TABLE courses ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Anyone can view courses"
  ON courses FOR SELECT
  TO authenticated, anon
  USING (true);

-- Lessons table
CREATE TABLE IF NOT EXISTS lessons (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  course_id uuid REFERENCES courses(id) ON DELETE CASCADE,
  title text NOT NULL,
  content text NOT NULL,
  order_index integer NOT NULL,
  duration text NOT NULL,
  created_at timestamptz DEFAULT now()
);

ALTER TABLE lessons ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Anyone can view lessons"
  ON lessons FOR SELECT
  TO authenticated, anon
  USING (true);

-- Case studies table
CREATE TABLE IF NOT EXISTS case_studies (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  title text NOT NULL,
  description text NOT NULL,
  category text NOT NULL,
  impact text NOT NULL,
  content text NOT NULL,
  date date NOT NULL,
  read_time text NOT NULL,
  created_at timestamptz DEFAULT now()
);

ALTER TABLE case_studies ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Anyone can view case studies"
  ON case_studies FOR SELECT
  TO authenticated, anon
  USING (true);

-- User progress table
CREATE TABLE IF NOT EXISTS user_progress (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id uuid NOT NULL,
  course_id uuid REFERENCES courses(id) ON DELETE CASCADE,
  lesson_id uuid REFERENCES lessons(id) ON DELETE CASCADE,
  completed boolean DEFAULT false,
  completed_at timestamptz,
  created_at timestamptz DEFAULT now(),
  UNIQUE(user_id, lesson_id)
);

ALTER TABLE user_progress ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Users can view own progress"
  ON user_progress FOR SELECT
  TO authenticated
  USING (user_id::text = auth.uid()::text);

CREATE POLICY "Users can insert own progress"
  ON user_progress FOR INSERT
  TO authenticated
  WITH CHECK (user_id::text = auth.uid()::text);

CREATE POLICY "Users can update own progress"
  ON user_progress FOR UPDATE
  TO authenticated
  USING (user_id::text = auth.uid()::text)
  WITH CHECK (user_id::text = auth.uid()::text);

-- Certificates table
CREATE TABLE IF NOT EXISTS certificates (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id uuid NOT NULL,
  course_id uuid REFERENCES courses(id) ON DELETE CASCADE,
  certificate_number text UNIQUE NOT NULL,
  issued_at timestamptz DEFAULT now(),
  verification_hash text NOT NULL,
  created_at timestamptz DEFAULT now()
);

ALTER TABLE certificates ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Users can view own certificates"
  ON certificates FOR SELECT
  TO authenticated
  USING (user_id::text = auth.uid()::text);

CREATE POLICY "Anyone can verify certificates"
  ON certificates FOR SELECT
  TO anon
  USING (true);

-- Analysis reports table
CREATE TABLE IF NOT EXISTS analysis_reports (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id uuid NOT NULL,
  file_name text NOT NULL,
  file_type text NOT NULL,
  file_size bigint NOT NULL,
  is_authentic boolean NOT NULL,
  confidence_score numeric(5,2) NOT NULL,
  identity_risk_score numeric(5,2) NOT NULL,
  analysis_details jsonb DEFAULT '{}'::jsonb,
  report_hash text NOT NULL,
  created_at timestamptz DEFAULT now()
);

ALTER TABLE analysis_reports ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Users can view own reports"
  ON analysis_reports FOR SELECT
  TO authenticated
  USING (user_id::text = auth.uid()::text);

CREATE POLICY "Users can insert own reports"
  ON analysis_reports FOR INSERT
  TO authenticated
  WITH CHECK (user_id::text = auth.uid()::text);

-- Insert sample courses
INSERT INTO courses (title, description, category, level, duration, lessons_count, icon) VALUES
('Deepfake Fundamentals', 'Understanding the basics of AI-generated fake content and detection methods', 'basics', 'Beginner', '2 hours', 8, '🎭'),
('Advanced Detection Techniques', 'Learn professional deepfake detection methods used by experts', 'detection', 'Intermediate', '3 hours', 12, '🔍'),
('Legal Framework & Rights', 'Understanding your legal options when targeted by deepfakes', 'legal', 'Advanced', '2.5 hours', 10, '⚖️'),
('Digital Identity Protection', 'Best practices for protecting your online presence and digital assets', 'prevention', 'Beginner', '1.5 hours', 6, '🛡️');

-- Insert sample case studies
INSERT INTO case_studies (title, description, category, impact, content, date, read_time) VALUES
('Celebrity Deepfake Scam Ring Busted', 
 'How investigators tracked down a network creating fake celebrity endorsements',
 'Investigation',
 'High',
 'In 2024, a sophisticated deepfake operation was uncovered that had been creating fake celebrity endorsement videos for scam products. The investigation revealed how the perpetrators used AI to generate convincing videos of celebrities promoting fraudulent investment schemes. Law enforcement agencies used advanced digital forensics and collaboration with AI companies to trace the origin of these videos. The case resulted in multiple arrests and set new precedents for prosecuting deepfake-related crimes.',
 '2024-12-15',
 '8 min'),
 
('Revenge Porn Deepfake Case Study',
 'Legal proceedings and victim support in a landmark deepfake abuse case',
 'Legal',
 'Critical',
 'This landmark case involved a victim whose face was superimposed onto explicit content without consent. The case highlighted the devastating psychological impact of deepfake abuse and led to stronger legislation. The victim successfully sued for damages and the perpetrator faced criminal charges under newly enacted deepfake laws. This case study examines the legal strategies used and the support systems that helped the victim through the process.',
 '2024-12-10',
 '12 min'),
 
('Political Deepfake During Elections',
 'How deepfake videos were used to manipulate public opinion during a major election',
 'Politics',
 'High',
 'During a crucial election period, deepfake videos of a political candidate making controversial statements went viral on social media. The videos were sophisticated enough to fool many viewers initially. This case study explores how fact-checkers, journalists, and AI detection tools worked together to identify and debunk the fakes. It also examines the lasting impact on public trust and election security measures implemented afterward.',
 '2024-12-05',
 '10 min');