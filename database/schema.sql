-- PostgreSQL foundation schema for the Coding Learning Platform.
-- Apply only after selecting and configuring a managed PostgreSQL provider.
-- Payment card numbers, CVV values and raw payment credentials are never stored here.

CREATE EXTENSION IF NOT EXISTS pgcrypto;

CREATE TABLE IF NOT EXISTS users (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  email TEXT NOT NULL UNIQUE,
  display_name TEXT NOT NULL,
  -- Identity is issued by the selected external auth provider; passwords are never stored here.
  auth_provider TEXT,
  auth_subject TEXT,
  account_role TEXT NOT NULL DEFAULT 'student' CHECK (account_role IN ('student','admin')),
  account_status TEXT NOT NULL DEFAULT 'active' CHECK (account_status IN ('active','suspended','pending')),

  country_code CHAR(2),
  preferred_language TEXT NOT NULL DEFAULT 'en' CHECK (preferred_language IN ('en','si')),
  coding_level TEXT CHECK (coding_level IN ('complete_beginner','beginner','intermediate','advanced')),
  learning_goals TEXT[] NOT NULL DEFAULT '{}',
  daily_goal_minutes INTEGER NOT NULL DEFAULT 30 CHECK (daily_goal_minutes BETWEEN 5 AND 240),
  email_verified_at TIMESTAMPTZ,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  CONSTRAINT users_auth_identity_pair CHECK (
    (auth_provider IS NULL AND auth_subject IS NULL) OR
    (auth_provider IS NOT NULL AND auth_subject IS NOT NULL)
  ),
  CONSTRAINT users_auth_identity_unique UNIQUE (auth_provider, auth_subject)
);

CREATE TABLE IF NOT EXISTS courses (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  slug TEXT NOT NULL UNIQUE,
  title_en TEXT NOT NULL,
  title_si TEXT NOT NULL,
  description_en TEXT NOT NULL DEFAULT '',
  description_si TEXT NOT NULL DEFAULT '',
  category TEXT NOT NULL,
  level TEXT NOT NULL CHECK (level IN ('Beginner','Intermediate','Advanced')),
  access_tier TEXT NOT NULL CHECK (access_tier IN ('free','premium')),
  published BOOLEAN NOT NULL DEFAULT false,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

CREATE TABLE IF NOT EXISTS lessons (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  course_id UUID NOT NULL REFERENCES courses(id) ON DELETE CASCADE,
  slug TEXT NOT NULL,
  position INTEGER NOT NULL CHECK (position > 0),
  title_en TEXT NOT NULL,
  title_si TEXT NOT NULL,
  content_en JSONB NOT NULL DEFAULT '[]'::jsonb,
  content_si JSONB NOT NULL DEFAULT '[]'::jsonb,
  published BOOLEAN NOT NULL DEFAULT false,
  UNIQUE(course_id, slug),
  UNIQUE(course_id, position),
  -- Composite key lets quizzes enforce that their lesson belongs to the same course.
  UNIQUE(course_id, id)
);

CREATE TABLE IF NOT EXISTS quizzes (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  course_id UUID NOT NULL REFERENCES courses(id) ON DELETE CASCADE,
  lesson_id UUID,
  title_en TEXT NOT NULL,
  title_si TEXT NOT NULL,
  is_final BOOLEAN NOT NULL DEFAULT false,
  CONSTRAINT quizzes_lesson_matches_course
    FOREIGN KEY (course_id, lesson_id)
    REFERENCES lessons(course_id, id) ON DELETE CASCADE
);

CREATE TABLE IF NOT EXISTS quiz_questions (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  quiz_id UUID NOT NULL REFERENCES quizzes(id) ON DELETE CASCADE,
  position INTEGER NOT NULL,
  prompt_en TEXT NOT NULL,
  prompt_si TEXT NOT NULL,
  options JSONB NOT NULL CHECK (
    jsonb_typeof(options) = 'array' AND jsonb_array_length(options) >= 2
  ),
  answer_key TEXT NOT NULL CHECK (char_length(btrim(answer_key)) > 0),
  explanation_en TEXT NOT NULL DEFAULT '',
  explanation_si TEXT NOT NULL DEFAULT '',
  CHECK (position > 0),
  UNIQUE(quiz_id, position)
);

CREATE TABLE IF NOT EXISTS user_lesson_progress (
  user_id UUID NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  lesson_id UUID NOT NULL REFERENCES lessons(id) ON DELETE CASCADE,
  status TEXT NOT NULL DEFAULT 'not_started' CHECK (status IN ('not_started','in_progress','completed')),
  completed_at TIMESTAMPTZ,
  updated_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  PRIMARY KEY(user_id, lesson_id)
);

CREATE TABLE IF NOT EXISTS quiz_attempts (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  quiz_id UUID NOT NULL REFERENCES quizzes(id) ON DELETE CASCADE,
  score NUMERIC(5,2) NOT NULL CHECK (score BETWEEN 0 AND 100),
  -- Keep learner submissions as a JSON object; score is calculated by trusted server code.
  answers JSONB NOT NULL DEFAULT '{}'::jsonb CHECK (jsonb_typeof(answers) = 'object'),
  submitted_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

CREATE TABLE IF NOT EXISTS challenges (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  course_id UUID REFERENCES courses(id) ON DELETE SET NULL,
  slug TEXT NOT NULL UNIQUE,
  title_en TEXT NOT NULL,
  title_si TEXT NOT NULL,
  difficulty TEXT NOT NULL CHECK (difficulty IN ('beginner','intermediate','advanced')),
  statement_en TEXT NOT NULL,
  statement_si TEXT NOT NULL,
  starter_files JSONB NOT NULL DEFAULT '{}'::jsonb,
  test_config JSONB NOT NULL DEFAULT '{}'::jsonb,
  published BOOLEAN NOT NULL DEFAULT false
);

CREATE TABLE IF NOT EXISTS challenge_submissions (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  challenge_id UUID NOT NULL REFERENCES challenges(id) ON DELETE CASCADE,
  source_files JSONB NOT NULL,
  status TEXT NOT NULL CHECK (status IN ('queued','running','passed','failed','timeout','rejected')),
  score NUMERIC(5,2) CHECK (score BETWEEN 0 AND 100),
  created_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

CREATE TABLE IF NOT EXISTS subscriptions (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  plan_code TEXT NOT NULL,
  status TEXT NOT NULL CHECK (status IN ('pending','active','failed','expired','cancelled','refunded')),
  provider_customer_ref TEXT,
  provider_subscription_ref TEXT,
  starts_at TIMESTAMPTZ,
  ends_at TIMESTAMPTZ,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

CREATE TABLE IF NOT EXISTS payments (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  subscription_id UUID REFERENCES subscriptions(id) ON DELETE SET NULL,
  provider TEXT NOT NULL,
  provider_transaction_ref TEXT UNIQUE,
  amount_minor BIGINT NOT NULL CHECK (amount_minor >= 0),
  currency CHAR(3) NOT NULL,
  status TEXT NOT NULL CHECK (status IN ('pending','verified','failed','refunded')),
  verified_at TIMESTAMPTZ,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

-- Access is granted only by trusted server-side verification, never by a browser flag.
CREATE TABLE IF NOT EXISTS user_entitlements (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  scope_type TEXT NOT NULL CHECK (scope_type IN ('plan','course')),
  scope_key TEXT NOT NULL,
  source TEXT NOT NULL CHECK (source IN ('subscription','verified_payment','admin_grant','promotion')),
  status TEXT NOT NULL DEFAULT 'active' CHECK (status IN ('pending','active','expired','revoked')),
  starts_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  ends_at TIMESTAMPTZ,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  CHECK (ends_at IS NULL OR ends_at > starts_at)
);

-- Store webhook identifiers for idempotency; do not persist card data or raw secrets.
CREATE TABLE IF NOT EXISTS payment_webhook_events (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  provider TEXT NOT NULL,
  provider_event_ref TEXT NOT NULL,
  event_type TEXT NOT NULL,
  processing_status TEXT NOT NULL DEFAULT 'received'
    CHECK (processing_status IN ('received','processed','ignored','failed')),
  payment_id UUID REFERENCES payments(id) ON DELETE SET NULL,
  received_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  processed_at TIMESTAMPTZ,
  UNIQUE(provider, provider_event_ref)
);

CREATE TABLE IF NOT EXISTS notification_preferences (
  user_id UUID NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  category TEXT NOT NULL,
  enabled BOOLEAN NOT NULL DEFAULT true,
  PRIMARY KEY(user_id, category)
);

CREATE TABLE IF NOT EXISTS notifications (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  category TEXT NOT NULL,
  title TEXT NOT NULL,
  body TEXT NOT NULL,
  read_at TIMESTAMPTZ,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

-- Future authenticated feedback inbox. No email, IP address or user-agent is copied here.
-- Keep access disabled until server-side authorization and RLS policies are implemented.
CREATE TABLE IF NOT EXISTS feedback_entries (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID REFERENCES users(id) ON DELETE SET NULL,
  category TEXT NOT NULL CHECK (category IN ('suggestion','issue','content','other')),
  message TEXT NOT NULL CHECK (char_length(btrim(message)) BETWEEN 1 AND 1200),
  status TEXT NOT NULL DEFAULT 'new' CHECK (status IN ('new','reviewed','resolved','archived')),
  reviewed_by UUID REFERENCES users(id) ON DELETE SET NULL,
  reviewed_at TIMESTAMPTZ,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  CHECK (
    (status = 'new' AND reviewed_at IS NULL) OR
    (status <> 'new' AND reviewed_at IS NOT NULL)
  )
);

CREATE TABLE IF NOT EXISTS bookmarks (
  user_id UUID NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  lesson_id UUID NOT NULL REFERENCES lessons(id) ON DELETE CASCADE,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  PRIMARY KEY(user_id, lesson_id)
);

CREATE TABLE IF NOT EXISTS learning_notes (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  lesson_id UUID REFERENCES lessons(id) ON DELETE SET NULL,
  title TEXT NOT NULL DEFAULT '',
  body TEXT NOT NULL DEFAULT '',
  updated_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

CREATE TABLE IF NOT EXISTS saved_projects (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  title TEXT NOT NULL,
  files JSONB NOT NULL DEFAULT '{}'::jsonb,
  updated_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

CREATE TABLE IF NOT EXISTS achievements (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  code TEXT NOT NULL UNIQUE,
  title_en TEXT NOT NULL,
  title_si TEXT NOT NULL,
  description_en TEXT NOT NULL DEFAULT '',
  description_si TEXT NOT NULL DEFAULT ''
);

CREATE TABLE IF NOT EXISTS user_achievements (
  user_id UUID NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  achievement_id UUID NOT NULL REFERENCES achievements(id) ON DELETE CASCADE,
  awarded_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  PRIMARY KEY(user_id, achievement_id)
);

CREATE TABLE IF NOT EXISTS audit_logs (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  actor_user_id UUID REFERENCES users(id) ON DELETE SET NULL,
  action TEXT NOT NULL,
  target_type TEXT,
  target_id TEXT,
  metadata JSONB NOT NULL DEFAULT '{}'::jsonb,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

CREATE INDEX IF NOT EXISTS idx_lessons_course_position ON lessons(course_id, position);
CREATE INDEX IF NOT EXISTS idx_notifications_user_created ON notifications(user_id, created_at DESC);
CREATE INDEX IF NOT EXISTS idx_subscriptions_user_status ON subscriptions(user_id, status);
CREATE INDEX IF NOT EXISTS idx_attempts_user_submitted ON quiz_attempts(user_id, submitted_at DESC);
-- Supports the future paginated, read-only admin assessment results list.
CREATE INDEX IF NOT EXISTS idx_attempts_quiz_submitted ON quiz_attempts(quiz_id, submitted_at DESC);
CREATE INDEX IF NOT EXISTS idx_submissions_user_created ON challenge_submissions(user_id, created_at DESC);
CREATE INDEX IF NOT EXISTS idx_feedback_status_created ON feedback_entries(status, created_at DESC);
CREATE INDEX IF NOT EXISTS idx_feedback_user_created ON feedback_entries(user_id, created_at DESC);

-- Supports bounded administrator student lists and chronological audit review.
CREATE INDEX IF NOT EXISTS idx_users_created_at ON users(created_at DESC);
CREATE INDEX IF NOT EXISTS idx_audit_logs_created ON audit_logs(created_at DESC);
CREATE INDEX IF NOT EXISTS idx_audit_logs_actor_created ON audit_logs(actor_user_id, created_at DESC);

CREATE INDEX IF NOT EXISTS idx_users_role_status ON users(account_role, account_status);
CREATE INDEX IF NOT EXISTS idx_entitlements_user_status ON user_entitlements(user_id, status, starts_at, ends_at);
CREATE INDEX IF NOT EXISTS idx_payments_user_created ON payments(user_id, created_at DESC);
CREATE INDEX IF NOT EXISTS idx_webhook_events_status ON payment_webhook_events(processing_status, received_at);
