import {
  ArrowRight,
  BookOpen,
  Bot,
  CheckCircle2,
  Clock,
  Flame,
  Sparkles,
  Target,
  TrendingUp,
} from 'lucide-react';
import { Link } from 'react-router-dom';
import CourseCard from '../components/ui/CourseCard';
import { useAuth } from '../context/AuthContext';
import { useLearning } from '../context/LearningContext';
import { COURSES, WEEKLY_STUDY_DATA } from '../data/demoData';

export default function DashboardPage() {
  const { user } = useAuth();
  const {
    enrolledCourseIds,
    completedLessonIds,
    totalLearningHours,
    dailyGoalMinutes,
    todayMinutes,
    xp,
    streakDays,
    recentActivities,
    enrollCourse,
  } = useLearning();

  const enrolledCourses = COURSES.filter((c) => enrolledCourseIds.includes(c.id));
  const recommendedCourses = COURSES.filter((c) => !enrolledCourseIds.includes(c.id)).slice(0, 3);
  const goalPercent = Math.min(100, Math.round((todayMinutes / dailyGoalMinutes) * 100));
  const maxMinutes = Math.max(...WEEKLY_STUDY_DATA.map((d) => d.minutes));

  const stats = [
    {
      label: 'Total Learning Hours',
      value: `${totalLearningHours}h`,
      sub: '+3.2h this week',
      icon: Clock,
      color: 'from-indigo-500 to-blue-500',
    },
    {
      label: 'Courses in Progress',
      value: enrolledCourses.length,
      sub: `${COURSES.length} total available`,
      icon: BookOpen,
      color: 'from-blue-500 to-cyan-500',
    },
    {
      label: 'Completed Lessons',
      value: completedLessonIds.length,
      sub: 'Keep up the momentum',
      icon: CheckCircle2,
      color: 'from-emerald-500 to-teal-500',
    },
    {
      label: 'Total XP & Streak',
      value: `${xp.toLocaleString()} XP`,
      sub: `${streakDays}-day learning streak`,
      icon: Flame,
      color: 'from-purple-500 to-fuchsia-500',
    },
  ];

  return (
    <div className="space-y-6 animate-fade-up">
      {/* Welcome Banner */}
      <div className="relative overflow-hidden rounded-3xl bg-gradient-to-r from-indigo-600 via-blue-600 to-purple-600 p-6 sm:p-8 text-white shadow-xl shadow-indigo-500/15">
        <div className="relative z-10 flex flex-col lg:flex-row lg:items-center lg:justify-between gap-6">
          <div className="space-y-2 max-w-2xl">
            <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/15 backdrop-blur-md text-xs font-semibold">
              <Sparkles className="w-3.5 h-3.5" />
              <span>Personalized AI Learning Hub</span>
            </div>
            <h1 className="text-2xl sm:text-3xl font-extrabold tracking-tight">
              Welcome back, {user?.fullName?.split(' ')[0] || 'Scholar'}!
            </h1>
            <p className="text-sm sm:text-base text-indigo-100">
              You’ve studied <strong>{todayMinutes} minutes</strong> today—just{' '}
              {Math.max(0, dailyGoalMinutes - todayMinutes)} minutes away from hitting your daily goal.
            </p>
          </div>

          <div className="flex flex-wrap gap-3">
            <Link
              to="/tutor"
              className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-white text-indigo-700 font-semibold text-sm hover:bg-indigo-50 transition-all shadow-md"
            >
              <Bot className="w-4 h-4" />
              Ask AI Tutor
            </Link>
            <Link
              to="/quiz"
              className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-white/15 hover:bg-white/25 backdrop-blur-md text-white font-semibold text-sm border border-white/20 transition-all"
            >
              Generate AI Quiz
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </div>

      {/* KPI Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4">
        {stats.map((item) => {
          const Icon = item.icon;
          return (
            <div
              key={item.label}
              className="rounded-2xl bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800 p-5 shadow-sm hover:shadow-md transition-shadow"
            >
              <div className="flex items-center justify-between">
                <span className="text-xs font-semibold text-slate-500 dark:text-slate-400">
                  {item.label}
                </span>
                <div
                  className={`w-9 h-9 rounded-xl bg-gradient-to-br ${item.color} flex items-center justify-center text-white shadow-sm`}
                >
                  <Icon className="w-4 h-4" />
                </div>
              </div>
              <p className="text-2xl font-extrabold text-slate-900 dark:text-white mt-3">
                {item.value}
              </p>
              <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">{item.sub}</p>
            </div>
          );
        })}
      </div>

      {/* Progress Chart + Daily Goal + Recent Activity */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Weekly Learning Progress Chart */}
        <div className="lg:col-span-2 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800 p-6 shadow-sm">
          <div className="flex items-center justify-between mb-6">
            <div>
              <h2 className="text-base font-bold text-slate-900 dark:text-white flex items-center gap-2">
                <TrendingUp className="w-4 h-4 text-indigo-500" />
                Weekly Learning Progress
              </h2>
              <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
                Study minutes & XP earned over the last 7 days
              </p>
            </div>
            <span className="px-3 py-1 rounded-full text-xs font-semibold bg-indigo-50 dark:bg-indigo-500/15 text-indigo-600 dark:text-indigo-300">
              347 mins total
            </span>
          </div>

          <div className="h-52 flex items-end justify-between gap-2 sm:gap-4 pt-4">
            {WEEKLY_STUDY_DATA.map((d) => {
              const heightPct = Math.round((d.minutes / maxMinutes) * 100);
              return (
                <div key={d.day} className="flex-1 flex flex-col items-center gap-2 group h-full justify-end">
                  <div className="text-[11px] font-semibold text-slate-500 dark:text-slate-400 opacity-0 group-hover:opacity-100 transition-opacity">
                    {d.minutes}m
                  </div>
                  <div className="w-full max-w-[44px] bg-slate-100 dark:bg-slate-800 rounded-xl h-36 flex items-end overflow-hidden p-1">
                    <div
                      className="w-full rounded-lg bg-gradient-to-t from-indigo-600 via-blue-500 to-purple-500 transition-all duration-500 group-hover:brightness-110"
                      style={{ height: `${heightPct}%` }}
                    />
                  </div>
                  <span className="text-xs font-semibold text-slate-600 dark:text-slate-300">
                    {d.day}
                  </span>
                </div>
              );
            })}
          </div>
        </div>

        {/* Daily Goals & Recent Activity */}
        <div className="space-y-6">
          {/* Daily Learning Goal */}
          <div className="rounded-2xl bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800 p-6 shadow-sm">
            <div className="flex items-center justify-between mb-3">
              <h2 className="text-base font-bold text-slate-900 dark:text-white flex items-center gap-2">
                <Target className="w-4 h-4 text-purple-500" />
                Daily Learning Goal
              </h2>
              <Link
                to="/settings"
                className="text-xs font-semibold text-indigo-600 dark:text-indigo-400 hover:underline"
              >
                Adjust
              </Link>
            </div>
            <div className="flex items-baseline justify-between text-sm mb-2">
              <span className="font-bold text-slate-900 dark:text-white">
                {todayMinutes} / {dailyGoalMinutes} mins
              </span>
              <span className="text-xs font-semibold text-emerald-600 dark:text-emerald-400">
                {goalPercent}%
              </span>
            </div>
            <div className="h-2.5 rounded-full bg-slate-100 dark:bg-slate-800 overflow-hidden">
              <div
                className="h-full rounded-full bg-gradient-to-r from-indigo-500 via-purple-500 to-pink-500 transition-all duration-500"
                style={{ width: `${goalPercent}%` }}
              />
            </div>
            <p className="text-xs text-slate-500 dark:text-slate-400 mt-3">
              Complete one more lesson or a quick 5-question AI quiz to reach 100% today!
            </p>
          </div>

          {/* Recent Activities */}
          <div className="rounded-2xl bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800 p-6 shadow-sm">
            <h2 className="text-base font-bold text-slate-900 dark:text-white mb-4">
              Recent Activities
            </h2>
            <div className="space-y-3.5">
              {recentActivities.slice(0, 4).map((act) => (
                <div key={act.id} className="flex items-start gap-3">
                  <span className="w-2 h-2 rounded-full bg-indigo-500 mt-1.5 shrink-0" />
                  <div className="min-w-0 flex-1">
                    <p className="text-xs font-semibold text-slate-800 dark:text-slate-200 truncate">
                      {act.title}
                    </p>
                    <p className="text-[11px] text-slate-500 dark:text-slate-400">
                      {act.meta} • {act.time}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Recommended Courses */}
      <div>
        <div className="flex items-center justify-between mb-4">
          <div>
            <h2 className="text-lg font-bold text-slate-900 dark:text-white">
              Recommended For You
            </h2>
            <p className="text-xs text-slate-500 dark:text-slate-400">
              Curated courses based on your learning goals
            </p>
          </div>
          <Link
            to="/explore"
            className="text-sm font-semibold text-indigo-600 dark:text-indigo-400 hover:underline inline-flex items-center gap-1"
          >
            Explore all
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-5">
          {(recommendedCourses.length > 0 ? recommendedCourses : enrolledCourses.slice(0, 3)).map(
            (course) => {
              const completedCount = course.lessons.filter((l) =>
                completedLessonIds.includes(l.id)
              ).length;
              return (
                <CourseCard
                  key={course.id}
                  course={course}
                  isEnrolled={enrolledCourseIds.includes(course.id)}
                  completedLessonsCount={completedCount}
                  onEnroll={enrollCourse}
                />
              );
            }
          )}
        </div>
      </div>
    </div>
  );
}
