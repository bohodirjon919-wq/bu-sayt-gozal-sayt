# Smart Education — AI-Powered Learning Platform

Smart Education is a modern, responsive EdTech SaaS web application built with React, Tailwind CSS, Lucide Icons, React Router, and a Supabase + AI API integration layer (with full local Demo Mode fallback).

## Features
- **Modern Student Dashboard:** Welcome banner, learning hours, courses in progress, completed lessons, weekly study progress chart, daily learning goals, recent activity feed, and recommended courses.
- **AI Personal Tutor:** Interactive chat interface with subject selection, multilingual responses (English, Spanish, French, German, Uzbek), quick prompts, and persistent message history.
- **Courses System:** Browse & search courses by category/level, enroll, watch video lessons, read text lessons, mark lessons completed, track progress, and view/print completion certificates.
- **AI Quiz Generator:** Generate multiple-choice quizzes by subject, difficulty, and question count with instant scoring, explanations, and saved quiz history.
- **AI Homework Assistant:** Submit homework questions or upload worksheet images for step-by-step explanations, practice questions, and assignment completion tracking.
- **Gamification & Profile:** XP points, levels, daily streaks, achievement badges, learning challenges, global leaderboard, student profile, and Light/Dark Mode.

## Environment Variables
Copy `.env.example` to `.env.local`:
- `VITE_SUPABASE_URL` & `VITE_SUPABASE_ANON_KEY` (optional; app runs in full Demo Mode if omitted)
- `OPENAI_API_KEY` (configure on Vercel / server-side only for `/api/ai`; never expose secret keys in frontend code)

## Database Schema
See `supabase/schema.sql` for the complete PostgreSQL schema covering `users`, `courses`, `lessons`, `enrollments`, `learning_progress`, `quiz_questions`, `quiz_results`, `homework`, `achievements`, and `chat_history`.
