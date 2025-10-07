/*
  # Quiz Results Table

  ## Purpose
  Stores user quiz results and tracks learning progress across different levels and categories.

  ## Tables Created
  
  ### `quiz_results`
  Stores individual quiz attempt results
  - `id` (uuid, primary key) - Unique identifier for each quiz result
  - `level` (text) - Quiz level (a1, a2)
  - `score` (integer) - Number of correct answers out of 20
  - `total_questions` (integer) - Total questions in quiz (always 20)
  - `completed_at` (timestamptz) - When the quiz was completed
  - `created_at` (timestamptz) - When the record was created

  ## Security
  - Enable RLS on `quiz_results` table
  - Public insert policy allows anyone to record quiz results
  - Public select policy allows anyone to view results (for leaderboard functionality)

  ## Notes
  1. No user authentication required - this is a public learning app
  2. Quiz results are stored anonymously for statistics and tracking
  3. Future enhancement could add user_id field if authentication is added
*/

CREATE TABLE IF NOT EXISTS quiz_results (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  level text NOT NULL CHECK (level IN ('a1', 'a2')),
  score integer NOT NULL CHECK (score >= 0 AND score <= 20),
  total_questions integer NOT NULL DEFAULT 20,
  completed_at timestamptz DEFAULT now(),
  created_at timestamptz DEFAULT now()
);

ALTER TABLE quiz_results ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Anyone can insert quiz results"
  ON quiz_results
  FOR INSERT
  TO public
  WITH CHECK (true);

CREATE POLICY "Anyone can view quiz results"
  ON quiz_results
  FOR SELECT
  TO public
  USING (true);