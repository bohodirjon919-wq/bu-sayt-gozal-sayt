import { Crown, Flame, Medal, Trophy } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { useLearning } from '../context/LearningContext';
import { LEADERBOARD_STUDENTS } from '../data/demoData';

export default function LeaderboardPage() {
  const { user } = useAuth();
  const { xp, level, streakDays } = useLearning();

  const combined = [
    ...LEADERBOARD_STUDENTS.map((s) => ({ ...s, isCurrentUser: false })),
    {
      id: 'current-user',
      name: `${user?.fullName || 'You'} (You)`,
      xp,
      level,
      streak: streakDays,
      badge: 'Active Scholar',
      avatarColor: 'from-indigo-600 to-purple-600',
      isCurrentUser: true,
    },
  ].sort((a, b) => b.xp - a.xp);

  const myRank = combined.findIndex((s) => s.isCurrentUser) + 1;

  return (
    <div className="space-y-6 animate-fade-up">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-extrabold text-slate-900 dark:text-white flex items-center gap-2.5">
            <Trophy className="w-6 h-6 text-amber-500" />
            Global Student Leaderboard
          </h1>
          <p className="text-sm text-slate-500 dark:text-slate-400 mt-1">
            Compete with fellow learners by completing lessons, quizzes, and daily streaks
          </p>
        </div>

        <div className="px-4 py-2 rounded-2xl bg-indigo-50 dark:bg-indigo-500/15 border border-indigo-500/20 text-sm font-bold text-indigo-700 dark:text-indigo-300">
          Your Current Rank: #{myRank}
        </div>
      </div>

      <div className="rounded-2xl bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800 shadow-sm overflow-hidden">
        <div className="divide-y divide-slate-100 dark:divide-slate-800">
          {combined.map((student, idx) => {
            const rank = idx + 1;
            return (
              <div
                key={student.id}
                className={`p-4 sm:px-6 flex items-center justify-between gap-4 transition-colors ${
                  student.isCurrentUser
                    ? 'bg-indigo-50/70 dark:bg-indigo-500/10'
                    : 'hover:bg-slate-50/80 dark:hover:bg-slate-800/40'
                }`}
              >
                <div className="flex items-center gap-4 min-w-0">
                  <div className="w-8 text-center font-extrabold text-sm shrink-0">
                    {rank === 1 ? (
                      <Crown className="w-5 h-5 text-amber-500 mx-auto" />
                    ) : rank === 2 ? (
                      <Medal className="w-5 h-5 text-slate-400 mx-auto" />
                    ) : rank === 3 ? (
                      <Medal className="w-5 h-5 text-amber-700 mx-auto" />
                    ) : (
                      <span className="text-slate-500 dark:text-slate-400">#{rank}</span>
                    )}
                  </div>

                  <div
                    className={`w-10 h-10 rounded-full bg-gradient-to-br ${student.avatarColor} text-white font-bold text-sm flex items-center justify-center shrink-0`}
                  >
                    {student.name[0]}
                  </div>

                  <div className="min-w-0">
                    <p className="text-sm font-bold text-slate-900 dark:text-white truncate">
                      {student.name}
                    </p>
                    <p className="text-xs text-slate-500 dark:text-slate-400">
                      Level {student.level} • {student.badge}
                    </p>
                  </div>
                </div>

                <div className="flex items-center gap-4 sm:gap-6 shrink-0">
                  <div className="hidden sm:inline-flex items-center gap-1 text-xs font-semibold text-amber-600 dark:text-amber-400">
                    <Flame className="w-3.5 h-3.5 fill-amber-500 text-amber-500" />
                    {student.streak}d
                  </div>
                  <div className="text-right">
                    <p className="text-sm font-extrabold text-indigo-600 dark:text-indigo-400">
                      {student.xp.toLocaleString()} XP
                    </p>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
