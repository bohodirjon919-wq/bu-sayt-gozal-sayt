-- Smart Education Database Schema (PostgreSQL / Supabase)
-- Includes Users, Courses, Lessons, Enrollments, Quiz Questions, Quiz Results,
-- Homework, Achievements, Learning Progress, and Chat History.

create extension if not exists "uuid-ossp";

-- 1. Users (extends Supabase auth.users)
create table if not exists public.users (
  id uuid primary key references auth.users(id) on delete cascade,
  full_name text not null,
  email text unique not null,
  avatar_url text,
  grade_level text default 'University / Self-Paced',
  preferred_language text default 'English',
  xp integer default 0,
  streak_days integer default 1,
  daily_goal_minutes integer default 45,
  total_learning_minutes integer default 0,
  created_at timestamptz default now(),
  updated_at timestamptz default now()
);

-- 2. Courses
create table if not exists public.courses (
  id uuid primary key default uuid_generate_v4(),
  slug text unique not null,
  title text not null,
  description text not null,
  category text not null,
  level text not null check (level in ('Beginner', 'Intermediate', 'Advanced')),
  instructor text not null,
  duration_hours numeric(5,2) not null,
  rating numeric(3,2) default 4.8,
  thumbnail_url text,
  created_at timestamptz default now()
);

-- 3. Lessons
create table if not exists public.lessons (
  id uuid primary key default uuid_generate_v4(),
  course_id uuid not null references public.courses(id) on delete cascade,
  title text not null,
  lesson_type text not null check (lesson_type in ('video', 'text')),
  duration_minutes integer not null,
  video_url text,
  content_markdown text,
  order_index integer not null,
  created_at timestamptz default now()
);

-- 4. Enrollments
create table if not exists public.enrollments (
  id uuid primary key default uuid_generate_v4(),
  user_id uuid not null references public.users(id) on delete cascade,
  course_id uuid not null references public.courses(id) on delete cascade,
  progress_percent integer default 0,
  completed_at timestamptz,
  enrolled_at timestamptz default now(),
  unique(user_id, course_id)
);

-- 5. Learning Progress (per-lesson completion & daily study logs)
create table if not exists public.learning_progress (
  id uuid primary key default uuid_generate_v4(),
  user_id uuid not null references public.users(id) on delete cascade,
  course_id uuid not null references public.courses(id) on delete cascade,
  lesson_id uuid not null references public.lessons(id) on delete cascade,
  is_completed boolean default false,
  minutes_spent integer default 0,
  completed_at timestamptz,
  unique(user_id, lesson_id)
);

-- 6. Quiz Questions
create table if not exists public.quiz_questions (
  id uuid primary key default uuid_generate_v4(),
  subject text not null,
  difficulty text not null check (difficulty in ('Easy', 'Medium', 'Hard')),
  question_text text not null,
  options jsonb not null,
  correct_index integer not null,
  explanation text not null,
  created_at timestamptz default now()
);

-- 7. Quiz Results
create table if not exists public.quiz_results (
  id uuid primary key default uuid_generate_v4(),
  user_id uuid not null references public.users(id) on delete cascade,
  subject text not null,
  difficulty text not null,
  total_questions integer not null,
  correct_answers integer not null,
  score_percent integer not null,
  xp_earned integer default 0,
  details jsonb,
  created_at timestamptz default now()
);

-- 8. Homework Assignments
create table if not exists public.homework (
  id uuid primary key default uuid_generate_v4(),
  user_id uuid not null references public.users(id) on delete cascade,
  subject text not null,
  question_text text not null,
  image_url text,
  ai_solution jsonb not null,
  is_completed boolean default false,
  created_at timestamptz default now()
);

-- 9. Achievements
create table if not exists public.achievements (
  id uuid primary key default uuid_generate_v4(),
  code text unique not null,
  title text not null,
  description text not null,
  xp_reward integer not null,
  icon_name text not null
);

create table if not exists public.user_achievements (
  id uuid primary key default uuid_generate_v4(),
  user_id uuid not null references public.users(id) on delete cascade,
  achievement_id uuid not null references public.achievements(id) on delete cascade,
  unlocked_at timestamptz default now(),
  unique(user_id, achievement_id)
);

-- 10. Chat History (AI Personal Tutor)
create table if not exists public.chat_history (
  id uuid primary key default uuid_generate_v4(),
  user_id uuid not null references public.users(id) on delete cascade,
  subject text default 'General',
  language text default 'English',
  role text not null check (role in ('user', 'assistant')),
  content text not null,
  created_at timestamptz default now()
);
