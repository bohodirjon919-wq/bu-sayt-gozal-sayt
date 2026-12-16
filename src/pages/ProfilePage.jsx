import { Award, BookOpen, CheckCircle2, Clock, Sparkles, Trophy } from 'lucide-react';
import { Link } from 'react-router-dom';
import Avatar from '../components/ui/Avatar';
import { useAuth } from '../context/AuthContext';
import { useLearning } from '../context/LearningContext';
import { COURSES } from '../data/demoData';

export default function ProfilePage() {
  const { user } = useAuth();
  const {
    xp,
    level,
    totalLearningHours,
    completedLessonIds,
    completedCoursesCount,
    quizHistory,
    unlockedAchievements,
  } = useLearning();

  const completedCourses = COURSES.filter((c) =>
    c.lessons.every((l) => completedLessonIds.includes(l.id))
  );
  const unlockedBadges = unlockedAchievements.filter((a) => a.unlocked);

  return (
    <div className="space-y-6 animate-fade-up">
      {/* Profile Header */}
      <div className="rounded-3xl bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800 p-6 sm:p-8 shadow-sm flex flex-col sm:flex-row sm:items-center justify-between gap-6">
        <div className="flex items-center gap-5">
          <Avatar name={user?.fullName} src={user?.avatarUrl} size="xl" />
          <div>
            <div className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-indigo-50 dark:bg-indigo-500/15 text-indigo-600 dark:text-indigo-300 text-xs font-semibold mb-1.5">
              <Sparkles className="w-3 h-3" />
              Level {level} Scholar
            </div>
            <h1 className="text-2xl font-extrabold text-slate-900 dark:text-white">
              {user?.fullName || 'Student'}
            </h1>
            <p className="text-sm text-slate-500 dark:text-slate-400">
              {user?.email} • {user?.gradeLevel || 'Self-Paced Learner'}
            </p>
            {user?.bio && (
              <p className="text-xs text-slate-600 dark:text-slate-300 mt-2 max-w-xl">
                {user.bio}
              </p>
            )}
          </div>
        </div>

        <Link
          to="/settings"
          className="px-4 py-2.5 rounded-xl border border-slate-200 dark:border-slate-700 text-sm font-semibold hover:bg-slate-50 dark:hover:bg-slate-800 transition-colors self-start sm:self-center"
        >
          Edit Profile & Settings
        </Link>
      </div>

      {/* Learning Statistics */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        {[
          { label: 'Total XP', value: xp.toLocaleString(), icon: Trophy },
          { label: 'Study Hours', value: `${totalLearningHours}h`, icon: Clock },
          { label: 'Lessons Done', value: completedLessonIds.length, icon: CheckCircle2 },
          { label: 'Courses Completed', value: completedCoursesCount, icon: BookOpen },
        ].map((stat) => {
          const Icon = stat.icon;
          return (
            <div
              key={stat.label}
              className="rounded-2xl bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800 p-5 shadow-sm"
            >
              <Icon className="w-5 h-5 text-indigo-500 mb-2" />
              <p className="text-2xl font-extrabold text-slate-900 dark:text-white">
                {stat.value}
              </p>
              <p className="text-xs text-slate-500 dark:text-slate-400">{stat.label}</p>
            </div>
          );
        })}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Achievements & Completed Courses */}
        <div className="rounded-2xl bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800 p-6 shadow-sm space-y-5">
          <h2 className="text-base font-bold text-slate-900 dark:text-white flex items-center gap-2">
            <Award className="w-4 h-4 text-purple-500" />
            Unlocked Achievements ({unlockedBadges.length})
          </h2>

          {unlockedBadges.length === 0 ? (
            <p className="text-sm text-slate-500 dark:text-slate-400">
              Complete lessons or quizzes to unlock your first badge!
            </p>
          ) : (
            <div className="flex flex-wrap gap-2">
              {unlockedBadges.map((b) => (
                <span
                  key={b.id}
                  className="px-3 py-1.5 rounded-xl bg-indigo-50 dark:bg-indigo-500/15 text-indigo-700 dark:text-indigo-300 text-xs font-semibold"
                >
                  {b.title}
                </span>
              ))}
            </div>
          )}

          <div className="pt-4 border-t border-slate-100 dark:border-slate-800">
            <h3 className="text-sm font-bold text-slate-900 dark:text-white mb-2">
              Completed Courses
            </h3>
            {completedCourses.length === 0 ? (
              <p className="text-xs text-slate-500 dark:text-slate-400">
                Finish all lessons in a course to earn a completion certificate.
              </p>
            ) : (
              <ul className="space-y-2">
                {completedCourses.map((c) => (
                  <li key={c.id}>
                    <Link
                      to={`/courses/${c.id}`}
                      className="text-sm font-semibold text-indigo-600 dark:text-indigo-400 hover:underline"
                    >
                      {c.title}
                    </Link>
                  </li>
                ))}
              </ul>
            )}
          </div>
        </div>

        {/* Recent Quiz Results */}
        <div className="rounded-2xl bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800 p-6 shadow-sm">
          <h2 className="text-base font-bold text-slate-900 dark:text-white mb-4">
            Recent Quiz Results
          </h2>
          {quizHistory.length === 0 ? (
            <p className="text-sm text-slate-500 dark:text-slate-400">No quizzes taken yet.</p>
          ) : (
            <div className="space-y-3">
              {quizHistory.slice(0, 5).map((q) => (
                <div
                  key={q.id}
                  className="p-3.5 rounded-xl bg-slate-50 dark:bg-slate-800/60 flex items-center justify-between"
                >
                  <div>
                    <p className="text-sm font-bold text-slate-900 dark:text-white">{q.subject}</p>
                    <p className="text-xs text-slate-500 dark:text-slate-400">
                      {q.difficulty} • {q.correctAnswers}/{q.totalQuestions} correct
                    </p>
                  </div>
                  <span className="px-3 py-1 rounded-full text-xs font-bold bg-indigo-500/10 text-indigo-600 dark:text-indigo-300">
                    {q.scorePercent}%
                  </span>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
