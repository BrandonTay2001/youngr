-- Add preparation_steps column to meals table
ALTER TABLE meals ADD COLUMN preparation_steps JSONB;  -- string[]
