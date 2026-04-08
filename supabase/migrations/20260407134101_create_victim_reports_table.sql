-- Create Victim Reports Table
-- This table stores victim support reports submitted through the Victim Portal

CREATE TABLE IF NOT EXISTS victim_reports (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id uuid REFERENCES auth.users(id),
  user_name text NOT NULL,
  user_email text NOT NULL,
  user_phone text,
  abuse_type text NOT NULL,
  description text,
  urgency_level text,
  incident_date date,
  content_locations text,
  evidence_count integer DEFAULT 0,
  preferred_contact text,
  consent_given boolean DEFAULT false,
  report_id text UNIQUE NOT NULL,
  status text DEFAULT 'pending',
  created_at timestamptz DEFAULT now(),
  updated_at timestamptz DEFAULT now()
);

-- Enable RLS
ALTER TABLE victim_reports ENABLE ROW LEVEL SECURITY;

-- Policy for users to insert their own reports
CREATE POLICY "Users can insert own victim reports"
  ON victim_reports
  FOR INSERT
  TO authenticated
  WITH CHECK (auth.uid() = user_id);

-- Policy for users to read their own reports
CREATE POLICY "Users can read own victim reports"
  ON victim_reports
  FOR SELECT
  TO authenticated
  USING (auth.uid() = user_id);

-- Policy for users to update their own reports
CREATE POLICY "Users can update own victim reports"
  ON victim_reports
  FOR UPDATE
  TO authenticated
  USING (auth.uid() = user_id)
  WITH CHECK (auth.uid() = user_id);

-- Create index for faster lookups
CREATE INDEX IF NOT EXISTS idx_victim_reports_user_id ON victim_reports(user_id);
CREATE INDEX IF NOT EXISTS idx_victim_reports_report_id ON victim_reports(report_id);
CREATE INDEX IF NOT EXISTS idx_victim_reports_created_at ON victim_reports(created_at DESC);