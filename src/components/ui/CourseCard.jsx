import { ArrowRight, BookOpen, CheckCircle2, Clock, Star, Users } from 'lucide-react';
import { Link } from 'react-router-dom';

export default function CourseCard({
  course,
  isEnrolled,
  completedLessonsCount = 0,
  onEnroll,
}) {
  const totalLessons = course.lessons.length;
  const progressPercent =
    totalLessons > 0 ? Math.round((completedLessonsCount / totalLessons) * 100) : 0;
  const isCompleted = progressPercent === 100;

  return (
    <div className="group flex flex-col rounded-2xl bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800 shadow-sm hover:shadow-xl hover:shadow-indigo-500/5 hover:-translate-y-0.5 transition-all duration-300 overflow-hidden">
      <div className={`relative h-36 bg-gradient-to-br ${course.gradient} p-5 flex flex-col justify-between`}>
        <div className="flex items-center justify-between">
          <span className="px-2.5 py-1 rounded-full text-xs font-semibold bg-white/20 backdrop-blur-md text-white">
            {course.category}
          </span>
          <span className="px-2.5 py-1 rounded-full text-xs font-medium bg-slate-950/25 backdrop-blur-md text-white">
            {course.level}
          </span>
        </div>

        <div className="flex items-center justify-between text-white/90 text-xs font-medium">
          <span className="inline-flex items-center gap-1">
            <Clock className="w-3.5 h-3.5" />
            {course.durationHours}h
          </span>
          <span className="inline-flex items-center gap-1">
            <Star className="w-3.5 h-3.5 fill-amber-300 text-amber-300" />
            {course.rating}
          </span>
        </div>
      </div>

      <div className="flex-1 p-5 flex flex-col">
        <h3 className="text-base font-bold text-slate-900 dark:text-white group-hover:text-indigo-600 dark:group-hover:text-indigo-400 transition-colors line-clamp-1">
          {course.title}
        </h3>
        <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">
          By {course.instructor}
        </p>
        <p className="text-sm text-slate-600 dark:text-slate-300 mt-3 line-clamp-2 flex-1">
          {course.description}
        </p>

        <div className="mt-4 pt-4 border-t border-slate-100 dark:border-slate-800">
          {isEnrolled ? (
            <div className="space-y-3">
              <div>
                <div className="flex items-center justify-between text-xs mb-1.5">
                  <span className="font-medium text-slate-600 dark:text-slate-300">
                    {completedLessonsCount}/{totalLessons} lessons
                  </span>
                  <span className="font-semibold text-indigo-600 dark:text-indigo-400">
                    {progressPercent}%
                  </span>
                </div>
                <div className="h-2 rounded-full bg-slate-100 dark:bg-slate-800 overflow-hidden">
                  <div
                    className={`h-full rounded-full transition-all duration-500 ${
                      isCompleted
                        ? 'bg-gradient-to-r from-emerald-500 to-teal-500'
                        : 'bg-gradient-to-r from-indigo-500 to-purple-500'
                    }`}
                    style={{ width: `${progressPercent}%` }}
                  />
                </div>
              </div>

              <Link
                to={`/courses/${course.id}`}
                className="w-full inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl text-sm font-semibold text-white bg-gradient-to-r from-indigo-600 to-blue-600 hover:from-indigo-500 hover:to-blue-500 transition-all shadow-sm"
              >
                {isCompleted ? (
                  <>
                    <CheckCircle2 className="w-4 h-4" />
                    Review & Certificate
                  </>
                ) : (
                  <>
                    Continue Learning
                    <ArrowRight className="w-4 h-4" />
                  </>
                )}
              </Link>
            </div>
          ) : (
            <div className="flex items-center justify-between gap-3">
              <div className="flex items-center gap-3 text-xs text-slate-500 dark:text-slate-400">
                <span className="inline-flex items-center gap-1">
                  <BookOpen className="w-3.5 h-3.5" />
                  {totalLessons} lessons
                </span>
                <span className="inline-flex items-center gap-1">
                  <Users className="w-3.5 h-3.5" />
                  {course.studentsCount.toLocaleString()}
                </span>
              </div>

              <button
                onClick={() => onEnroll?.(course.id)}
                className="px-4 py-2 rounded-xl text-xs font-semibold text-indigo-600 dark:text-indigo-300 bg-indigo-50 dark:bg-indigo-500/15 hover:bg-indigo-600 hover:text-white dark:hover:bg-indigo-500 transition-all"
              >
                Enroll Free
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
