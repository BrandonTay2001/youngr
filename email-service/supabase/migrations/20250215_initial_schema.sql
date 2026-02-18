-- Youngr Email Service — Initial Schema
-- Creates tables for users, meals, exercises, articles, daily_plans, user_streaks, perceived_age_history, and brain_teasers

------------------------------------------------------------
-- 1. users
------------------------------------------------------------
CREATE TABLE users (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  email TEXT UNIQUE NOT NULL,
  first_name TEXT,
  current_age INTEGER,
  perceived_age INTEGER,
  potential_perceived_age INTEGER,
  subscription_status TEXT DEFAULT 'trial'
    CHECK (subscription_status IN ('trial', 'active', 'cancelled', 'expired')),
  segment TEXT DEFAULT 'General',
  created_at TIMESTAMPTZ DEFAULT NOW()
);

------------------------------------------------------------
-- 2. meals
------------------------------------------------------------
CREATE TABLE meals (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  name TEXT NOT NULL,
  ingredients JSONB NOT NULL,       -- string[]
  benefit TEXT,
  meal_type TEXT NOT NULL CHECK (meal_type IN ('breakfast', 'lunch', 'dinner')),
  segment TEXT DEFAULT 'General',
  created_at TIMESTAMPTZ DEFAULT NOW()
);

------------------------------------------------------------
-- 3. exercises
------------------------------------------------------------
CREATE TABLE exercises (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  name TEXT NOT NULL,
  description TEXT,
  duration TEXT,
  category TEXT NOT NULL CHECK (category IN ('morning_stretch', 'core_strength', 'evening_relaxation', 'face_yoga')),
  segment TEXT DEFAULT 'General',
  created_at TIMESTAMPTZ DEFAULT NOW()
);

------------------------------------------------------------
-- 4. articles (Knowledge Vault archive)
------------------------------------------------------------
CREATE TABLE articles (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  title TEXT NOT NULL,
  summary TEXT,
  content TEXT,
  segment TEXT DEFAULT 'General',
  published_at TIMESTAMPTZ DEFAULT NOW()
);

------------------------------------------------------------
-- 5. daily_plans
------------------------------------------------------------
CREATE TABLE daily_plans (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  date DATE NOT NULL,
  segment TEXT DEFAULT 'General',
  breakfast_id UUID REFERENCES meals(id),
  lunch_id UUID REFERENCES meals(id),
  dinner_id UUID REFERENCES meals(id),
  article_id UUID REFERENCES articles(id),
  skincare_tip TEXT,
  supplement_tip TEXT,
  created_at TIMESTAMPTZ DEFAULT NOW(),
  UNIQUE (date, segment)
);

------------------------------------------------------------
-- 6. daily_plan_exercises (join table: daily_plans <-> exercises)
------------------------------------------------------------
CREATE TABLE daily_plan_exercises (
  daily_plan_id UUID REFERENCES daily_plans(id) ON DELETE CASCADE,
  exercise_id UUID REFERENCES exercises(id) ON DELETE CASCADE,
  sort_order INTEGER DEFAULT 0,
  PRIMARY KEY (daily_plan_id, exercise_id)
);

------------------------------------------------------------
-- 7. user_streaks
------------------------------------------------------------
CREATE TABLE user_streaks (
  user_id UUID REFERENCES users(id) ON DELETE CASCADE,
  current_streak INTEGER DEFAULT 0,
  checklist JSONB,
  last_completed_date DATE,
  PRIMARY KEY (user_id)
);

------------------------------------------------------------
-- 8. perceived_age_history
------------------------------------------------------------
CREATE TABLE perceived_age_history (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID REFERENCES users(id) ON DELETE CASCADE,
  perceived_age INTEGER,
  recorded_at TIMESTAMPTZ DEFAULT NOW()
);

------------------------------------------------------------
-- 9. brain_teasers
------------------------------------------------------------
CREATE TABLE brain_teasers (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  name TEXT NOT NULL,
  description TEXT,
  url TEXT,
  created_at TIMESTAMPTZ DEFAULT NOW()
);

------------------------------------------------------------
-- 10. Indexes
------------------------------------------------------------
CREATE INDEX idx_users_subscription_status ON users(subscription_status);
CREATE INDEX idx_users_segment ON users(segment);
CREATE INDEX idx_daily_plans_date ON daily_plans(date);
CREATE INDEX idx_daily_plans_segment ON daily_plans(segment);
CREATE INDEX idx_meals_meal_type ON meals(meal_type);
CREATE INDEX idx_meals_segment ON meals(segment);
CREATE INDEX idx_exercises_category ON exercises(category);
CREATE INDEX idx_exercises_segment ON exercises(segment);
CREATE INDEX idx_articles_segment ON articles(segment);
CREATE INDEX idx_perceived_age_history_user_id ON perceived_age_history(user_id);

------------------------------------------------------------
-- 11. Row Level Security (wide-open for now)
------------------------------------------------------------
ALTER TABLE users ENABLE ROW LEVEL SECURITY;
ALTER TABLE meals ENABLE ROW LEVEL SECURITY;
ALTER TABLE exercises ENABLE ROW LEVEL SECURITY;
ALTER TABLE articles ENABLE ROW LEVEL SECURITY;
ALTER TABLE daily_plans ENABLE ROW LEVEL SECURITY;
ALTER TABLE daily_plan_exercises ENABLE ROW LEVEL SECURITY;
ALTER TABLE user_streaks ENABLE ROW LEVEL SECURITY;
ALTER TABLE perceived_age_history ENABLE ROW LEVEL SECURITY;
ALTER TABLE brain_teasers ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Allow all" ON users FOR ALL USING (true) WITH CHECK (true);
CREATE POLICY "Allow all" ON meals FOR ALL USING (true) WITH CHECK (true);
CREATE POLICY "Allow all" ON exercises FOR ALL USING (true) WITH CHECK (true);
CREATE POLICY "Allow all" ON articles FOR ALL USING (true) WITH CHECK (true);
CREATE POLICY "Allow all" ON daily_plans FOR ALL USING (true) WITH CHECK (true);
CREATE POLICY "Allow all" ON daily_plan_exercises FOR ALL USING (true) WITH CHECK (true);
CREATE POLICY "Allow all" ON user_streaks FOR ALL USING (true) WITH CHECK (true);
CREATE POLICY "Allow all" ON perceived_age_history FOR ALL USING (true) WITH CHECK (true);
CREATE POLICY "Allow all" ON brain_teasers FOR ALL USING (true) WITH CHECK (true);
