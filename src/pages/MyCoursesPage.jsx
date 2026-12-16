import { Compass } from 'lucide-react';
import { useState } from 'react';
import { Link } from 'react-router-dom';
import CourseCard from '../components/ui/CourseCard';
import { useLearning } from '../context/LearningContext';
import { COURSES } from '../data/demoData';

export default function MyCoursesPage() {
  const { enrolledCourseIds, completedLessonIds } = useLearning();
  const [tab, setTab] = useState('all');

  const enrolled = COURSES.filter((c) => enrolledCourseIds.includes(c.id));

  const filtered = enrolled.filter((course) => {
    const done = course.lessons.every((l) => completedLessonIds.includes(l.id));
    if (tab === 'completed') return done;
    if (tab === 'in-progress') return !done;
    return true;
  });

  return (
    <div className="space-y-6 animate-fade-up">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-2xl font-extrabold text-slate-900 dark:text-white">
            My Courses
          </h1>
          <p className="text-sm text-slate-500 dark:text-slate-400">
            Track your enrolled courses, complete lessons, and claim certificates
          </p>
        </div>

        <div className="inline-flex p-1 rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800">
          {[
            { id: 'all', label: `All (${enrolled.length})` },
            { id: 'in-progress', label: 'In Progress' },
            { id: 'completed', label: 'Completed' },
          ].map((item) => (
            <button
              key={item.id}
              onClick={() => setTab(item.id)}
              className={`px-3.5 py-1.5 rounded-lg text-xs font-semibold transition-all ${
                tab === item.id
                  ? 'bg-indigo-600 text-white shadow-sm'
                  : 'text-slate-600 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white'
              }`}
            >
              {item.label}
            </button>
          ))}
        </div>
      </div>

      {filtered.length === 0 ? (
        <div className="rounded-2xl bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800 p-12 text-center space-y-4">
          <p className="text-base font-bold text-slate-800 dark:text-slate-200">
            No courses in this view yet
          </p>
          <p className="text-sm text-slate-500 dark:text-slate-400">
            Explore our catalog and enroll in your next favorite subject.
          </p>
          <Link
            to="/explore"
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-gradient-to-r from-indigo-600 to-blue-600 text-white text-sm font-semibold shadow-sm"
          >
            <Compass className="w-4 h-4" />
            Browse Courses
          </Link>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-5">
          {filtered.map((course) => {
            const completedCount = course.lessons.filter((l) =>
              completedLessonIds.includes(l.id)
            ).length;
            return (
              <CourseCard
                key={course.id}
                course={course}
                isEnrolled
                completedLessonsCount={completedCount}
              />
            );
          })}
        </div>
      )}
    </div>
  );
}
