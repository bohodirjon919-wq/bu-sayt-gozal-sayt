import {
  Award,
  BrainCircuit,
  FileCheck2,
  Flame,
  Lock,
  Sparkles,
  Target,
  Zap,
} from 'lucide-react';
import { useLearning } from '../context/LearningContext';
import { LEARNING_CHALLENGES } from '../data/demoData';

const ICON_MAP = {
  Sparkles,
  Target,
  BrainCircuit,
  FileCheck2,
  Flame,
  Award,
};

export default function AchievementsPage() {
  const { xp, level, levelProgress, streakDays, unlockedAchievements } = useLearning();
  const unlockedCount = unlockedAchievements.filter((a) => a.unlocked).length;

  return (
    <div className="space-y-6 animate-fade-up">
      <div>
        <h1 className="text-2xl font-extrabold text-slate-900 dark:text-white flex items-center gap-2.5">
          <Award className="w-6 h-6 text-indigo-600 dark:text-indigo-400" />
          Achievements & Challenges
        </h1>
        <p className="text-sm text-slate-500 dark:text-slate-400 mt-1">
          Earn XP, unlock badges, and complete daily learning challenges
        </p>
      </div>

      {/* Level & Streak Summary */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <div className="md:col-span-2 rounded-2xl bg-gradient-to-r from-indigo-600 via-blue-600 to-purple-600 p-6 text-white shadow-lg">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-xs font-semibold uppercase tracking-wider text-indigo-100">
                Current Rank
              </p>
              <h2 className="text-2xl font-extrabold mt-1">Level {level} Scholar</h2>
            </div>
            <div className="text-right">
              <p className="text-2xl font-extrabold">{xp.toLocaleString()} XP</p>
              <p className="text-xs text-indigo-100">{levelProgress}% to Level {level + 1}</p>
            </div>
          </div>
          <div className="mt-4 h-3 rounded-full bg-white/20 overflow-hidden">
            <div
              className="h-full rounded-full bg-white transition-all duration-500"
              style={{ width: `${levelProgress}%` }}
            />
          </div>
        </div>

        <div className="rounded-2xl bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800 p-6 flex items-center gap-4 shadow-sm">
          <div className="w-14 h-14 rounded-2xl bg-amber-500/10 flex items-center justify-center text-amber-500 shrink-0">
            <Flame className="w-7 h-7 fill-amber-500" />
          </div>
          <div>
            <p className="text-xs font-semibold text-slate-500 dark:text-slate-400">
              Daily Learning Streak
            </p>
            <p className="text-2xl font-extrabold text-slate-900 dark:text-white">
              {streakDays} Days
            </p>
            <p className="text-xs text-emerald-600 dark:text-emerald-400 font-medium">
              {unlockedCount}/{unlockedAchievements.length} badges unlocked
            </p>
          </div>
        </div>
      </div>

      {/* Learning Challenges */}
      <div className="rounded-2xl bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800 p-6 shadow-sm">
        <h2 className="text-base font-bold text-slate-900 dark:text-white flex items-center gap-2 mb-4">
          <Zap className="w-4 h-4 text-amber-500" />
          Active Learning Challenges
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {LEARNING_CHALLENGES.map((ch) => {
            const pct = Math.min(100, Math.round((ch.progress / ch.target) * 100));
            return (
              <div
                key={ch.id}
                className="p-4 rounded-2xl bg-slate-50 dark:bg-slate-800/60 border border-slate-200/70 dark:border-slate-700/70 space-y-3"
              >
                <div className="flex items-start justify-between gap-2">
                  <h3 className="text-sm font-bold text-slate-900 dark:text-white">{ch.title}</h3>
                  <span className="shrink-0 px-2 py-0.5 rounded-full text-[11px] font-bold bg-indigo-500/10 text-indigo-600 dark:text-indigo-300">
                    +{ch.xp} XP
                  </span>
                </div>
                <p className="text-xs text-slate-500 dark:text-slate-400">{ch.description}</p>
                <div>
                  <div className="flex justify-between text-[11px] font-semibold mb-1 text-slate-600 dark:text-slate-300">
                    <span>Progress</span>
                    <span>
                      {ch.progress}/{ch.target}
                    </span>
                  </div>
                  <div className="h-2 rounded-full bg-slate-200 dark:bg-slate-700 overflow-hidden">
                    <div
                      className="h-full rounded-full bg-gradient-to-r from-indigo-500 to-purple-500"
                      style={{ width: `${pct}%` }}
                    />
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Achievement Badges */}
      <div>
        <h2 className="text-base font-bold text-slate-900 dark:text-white mb-4">
          Achievement Badges
        </h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {unlockedAchievements.map((ach) => {
            const Icon = ICON_MAP[ach.icon] || Award;
            return (
              <div
                key={ach.id}
                className={`rounded-2xl border p-5 transition-all ${
                  ach.unlocked
                    ? 'bg-white dark:bg-slate-900 border-indigo-500/30 shadow-sm'
                    : 'bg-slate-50/70 dark:bg-slate-900/50 border-slate-200/70 dark:border-slate-800 opacity-75'
                }`}
              >
                <div className="flex items-start justify-between gap-3">
                  <div
                    className={`w-12 h-12 rounded-2xl flex items-center justify-center ${
                      ach.unlocked
                        ? 'bg-gradient-to-br from-indigo-500 to-purple-600 text-white shadow-md shadow-indigo-500/20'
                        : 'bg-slate-200 dark:bg-slate-800 text-slate-400'
                    }`}
                  >
                    {ach.unlocked ? <Icon className="w-6 h-6" /> : <Lock className="w-5 h-5" />}
                  </div>
                  <span
                    className={`px-2.5 py-1 rounded-full text-[11px] font-bold ${
                      ach.unlocked
                        ? 'bg-emerald-500/10 text-emerald-600 dark:text-emerald-400'
                        : 'bg-slate-200/70 dark:bg-slate-800 text-slate-500'
                    }`}
                  >
                    {ach.unlocked ? `Unlocked • +${ach.xpReward} XP` : `+${ach.xpReward} XP`}
                  </span>
                </div>
                <h3 className="text-base font-bold text-slate-900 dark:text-white mt-4">
                  {ach.title}
                </h3>
                <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">
                  {ach.description}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
