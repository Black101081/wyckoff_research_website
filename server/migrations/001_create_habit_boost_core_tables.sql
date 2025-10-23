-- 001_create_habit_boost_core_tables.sql
-- Phase 1 MVP schema for Habit Boost application
-- This migration creates the core tables required for authentication,
-- habit tracking, social interactions, boosts, points, and token management.

BEGIN;

-- Ensure required extensions are available for UUID generation and case-insensitive text.
CREATE EXTENSION IF NOT EXISTS "pgcrypto";
CREATE EXTENSION IF NOT EXISTS "citext";

-- Utility function to keep updated_at columns synchronized with the last modification time.
CREATE OR REPLACE FUNCTION set_updated_at()
RETURNS TRIGGER AS $$
BEGIN
  NEW.updated_at := NOW();
  RETURN NEW;
END;
$$ LANGUAGE plpgsql;

-- =============================================================
-- Users table
-- Stores authentication credentials and profile metadata for each user.
-- =============================================================
CREATE TABLE IF NOT EXISTS users (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  email CITEXT NOT NULL UNIQUE,
  password_hash TEXT NOT NULL,
  username CITEXT NOT NULL UNIQUE,
  full_name VARCHAR(100),
  avatar_url TEXT,
  bio TEXT,
  timezone VARCHAR(50) NOT NULL DEFAULT 'UTC',
  push_token TEXT,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  CHECK (char_length(password_hash) >= 60),
  CHECK (char_length(username) BETWEEN 3 AND 50)
);

COMMENT ON TABLE users IS 'Core user directory with authentication credentials and profile metadata.';
COMMENT ON COLUMN users.email IS 'Unique email used for login. Case-insensitive thanks to CITEXT.';
COMMENT ON COLUMN users.password_hash IS 'BCrypt (or similar) password hash.';
COMMENT ON COLUMN users.push_token IS 'Last known push notification token for mobile messaging.';

CREATE INDEX IF NOT EXISTS idx_users_created_at ON users (created_at DESC);

DROP TRIGGER IF EXISTS trg_users_updated_at ON users;
CREATE TRIGGER trg_users_updated_at
BEFORE UPDATE ON users
FOR EACH ROW
EXECUTE FUNCTION set_updated_at();

-- =============================================================
-- Habits table
-- Tracks habit definitions created by users.
-- =============================================================
CREATE TABLE IF NOT EXISTS habits (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID NOT NULL,
  title VARCHAR(100) NOT NULL,
  description TEXT,
  cadence JSONB NOT NULL,
  start_date DATE NOT NULL,
  reminder_time TIME,
  visibility VARCHAR(20) NOT NULL DEFAULT 'friends',
  streak_count INT NOT NULL DEFAULT 0,
  longest_streak INT NOT NULL DEFAULT 0,
  icon TEXT,
  color VARCHAR(20),
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  CHECK (visibility IN ('private', 'friends', 'public')),
  CHECK (streak_count >= 0),
  CHECK (longest_streak >= 0),
  CHECK (jsonb_typeof(cadence) = 'object')
);

COMMENT ON TABLE habits IS 'Habits defined by users including cadence, visibility, and streak tracking.';
COMMENT ON COLUMN habits.cadence IS 'JSON structure describing the recurrence pattern (frequency, days, etc.).';
COMMENT ON COLUMN habits.visibility IS 'Controls who can view the habit: private, friends, or public.';

ALTER TABLE habits
  ADD CONSTRAINT fk_habits_user
  FOREIGN KEY (user_id) REFERENCES users(id)
  ON DELETE CASCADE;

CREATE INDEX IF NOT EXISTS idx_habits_user_id ON habits (user_id);
CREATE INDEX IF NOT EXISTS idx_habits_visibility ON habits (visibility);
CREATE INDEX IF NOT EXISTS idx_habits_created_at ON habits (created_at DESC);

DROP TRIGGER IF EXISTS trg_habits_updated_at ON habits;
CREATE TRIGGER trg_habits_updated_at
BEFORE UPDATE ON habits
FOR EACH ROW
EXECUTE FUNCTION set_updated_at();

-- =============================================================
-- Habit Check-ins table
-- Records daily completion evidence for each habit.
-- =============================================================
CREATE TABLE IF NOT EXISTS habit_checkins (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  habit_id UUID NOT NULL,
  user_id UUID NOT NULL,
  checkin_date DATE NOT NULL,
  note TEXT,
  image_url TEXT,
  completed BOOLEAN NOT NULL DEFAULT TRUE,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  CHECK (checkin_date >= DATE '2000-01-01')
);

COMMENT ON TABLE habit_checkins IS 'User-submitted entries logging the completion status of a habit for a day.';
COMMENT ON COLUMN habit_checkins.note IS 'Optional reflection or note about the check-in.';
COMMENT ON COLUMN habit_checkins.image_url IS 'Optional proof image for the check-in stored externally.';

ALTER TABLE habit_checkins
  ADD CONSTRAINT fk_checkins_habit
  FOREIGN KEY (habit_id) REFERENCES habits(id)
  ON DELETE CASCADE;

ALTER TABLE habit_checkins
  ADD CONSTRAINT fk_checkins_user
  FOREIGN KEY (user_id) REFERENCES users(id)
  ON DELETE CASCADE;

ALTER TABLE habit_checkins
  ADD CONSTRAINT uq_habit_checkins_unique_day
  UNIQUE (habit_id, checkin_date);

CREATE INDEX IF NOT EXISTS idx_habit_checkins_habit_date
  ON habit_checkins (habit_id, checkin_date DESC);
CREATE INDEX IF NOT EXISTS idx_habit_checkins_user_date
  ON habit_checkins (user_id, checkin_date DESC);

-- =============================================================
-- Friendships table
-- Maintains friend relationships and their lifecycle between users.
-- =============================================================
CREATE TABLE IF NOT EXISTS friendships (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  requester_id UUID NOT NULL,
  addressee_id UUID NOT NULL,
  status VARCHAR(20) NOT NULL DEFAULT 'pending',
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  CHECK (requester_id <> addressee_id),
  CHECK (status IN ('pending', 'accepted', 'blocked'))
);

COMMENT ON TABLE friendships IS 'Pending and accepted friendship relationships between users.';
COMMENT ON COLUMN friendships.status IS 'Current state of the request lifecycle (pending, accepted, blocked).';

ALTER TABLE friendships
  ADD CONSTRAINT fk_friendships_requester
  FOREIGN KEY (requester_id) REFERENCES users(id)
  ON DELETE CASCADE;

ALTER TABLE friendships
  ADD CONSTRAINT fk_friendships_addressee
  FOREIGN KEY (addressee_id) REFERENCES users(id)
  ON DELETE CASCADE;

ALTER TABLE friendships
  ADD CONSTRAINT uq_friendships_requester_addressee
  UNIQUE (requester_id, addressee_id);

CREATE UNIQUE INDEX IF NOT EXISTS uq_friendships_pair
ON friendships (LEAST(requester_id, addressee_id), GREATEST(requester_id, addressee_id));
COMMENT ON INDEX uq_friendships_pair IS 'Ensures requester/addressee pairs are unique regardless of ordering.';

CREATE INDEX IF NOT EXISTS idx_friendships_requester_status
  ON friendships (requester_id, status);
CREATE INDEX IF NOT EXISTS idx_friendships_addressee_status
  ON friendships (addressee_id, status);

DROP TRIGGER IF EXISTS trg_friendships_updated_at ON friendships;
CREATE TRIGGER trg_friendships_updated_at
BEFORE UPDATE ON friendships
FOR EACH ROW
EXECUTE FUNCTION set_updated_at();

-- =============================================================
-- Boosts table
-- Stores encouragement messages sent between users, optionally anonymous.
-- =============================================================
CREATE TABLE IF NOT EXISTS boosts (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  sender_id UUID,
  recipient_id UUID NOT NULL,
  habit_id UUID,
  message TEXT NOT NULL,
  anonymous BOOLEAN NOT NULL DEFAULT TRUE,
  delivered BOOLEAN NOT NULL DEFAULT FALSE,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  delivered_at TIMESTAMPTZ,
  CHECK (char_length(message) BETWEEN 1 AND 500)
);

COMMENT ON TABLE boosts IS 'Encouragements sent to motivate users. Can be anonymous or attributed.';
COMMENT ON COLUMN boosts.anonymous IS 'When TRUE the recipient does not see the sender identity.';

ALTER TABLE boosts
  ADD CONSTRAINT fk_boosts_sender
  FOREIGN KEY (sender_id) REFERENCES users(id)
  ON DELETE SET NULL;

ALTER TABLE boosts
  ADD CONSTRAINT fk_boosts_recipient
  FOREIGN KEY (recipient_id) REFERENCES users(id)
  ON DELETE CASCADE;

ALTER TABLE boosts
  ADD CONSTRAINT fk_boosts_habit
  FOREIGN KEY (habit_id) REFERENCES habits(id)
  ON DELETE CASCADE;

ALTER TABLE boosts
  ADD CONSTRAINT chk_boosts_sender_when_not_anonymous
  CHECK (anonymous OR sender_id IS NOT NULL);

CREATE INDEX IF NOT EXISTS idx_boosts_recipient_delivery
  ON boosts (recipient_id, delivered, created_at DESC);
CREATE INDEX IF NOT EXISTS idx_boosts_sender_created
  ON boosts (sender_id, created_at DESC);

-- =============================================================
-- Points table
-- Ledger of gamification points earned by users.
-- =============================================================
CREATE TABLE IF NOT EXISTS points (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID NOT NULL,
  source VARCHAR(50) NOT NULL,
  points INT NOT NULL,
  metadata JSONB,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  CHECK (points <> 0)
);

COMMENT ON TABLE points IS 'Ledger of points earned or spent by users for gamification mechanics.';
COMMENT ON COLUMN points.source IS 'Reason the points were awarded (checkin, streak, boost_received, etc.).';

ALTER TABLE points
  ADD CONSTRAINT fk_points_user
  FOREIGN KEY (user_id) REFERENCES users(id)
  ON DELETE CASCADE;

CREATE INDEX IF NOT EXISTS idx_points_user_created
  ON points (user_id, created_at DESC);
CREATE INDEX IF NOT EXISTS idx_points_source
  ON points (source);

-- =============================================================
-- Refresh tokens table
-- Stores long-lived refresh tokens for JWT authentication.
-- =============================================================
CREATE TABLE IF NOT EXISTS refresh_tokens (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID NOT NULL,
  token TEXT NOT NULL UNIQUE,
  expires_at TIMESTAMPTZ NOT NULL,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

COMMENT ON TABLE refresh_tokens IS 'Persistent refresh tokens issued to users for JWT rotation.';
COMMENT ON COLUMN refresh_tokens.token IS 'Secure, opaque refresh token (store hashed in application).';

ALTER TABLE refresh_tokens
  ADD CONSTRAINT fk_refresh_tokens_user
  FOREIGN KEY (user_id) REFERENCES users(id)
  ON DELETE CASCADE;

CREATE INDEX IF NOT EXISTS idx_refresh_tokens_user_expires
  ON refresh_tokens (user_id, expires_at DESC);

COMMIT;
