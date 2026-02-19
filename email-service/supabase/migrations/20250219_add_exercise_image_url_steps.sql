-- Add image_url and steps columns to exercises table
ALTER TABLE exercises ADD COLUMN image_url TEXT;
ALTER TABLE exercises ADD COLUMN steps JSONB;  -- string[]
