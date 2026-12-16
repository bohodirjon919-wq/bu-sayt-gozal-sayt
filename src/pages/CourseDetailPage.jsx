import {
  ArrowLeft,
  Award,
  CheckCircle2,
  Circle,
  Clock,
  FileText,
  PlayCircle,
  Sparkles,
} from 'lucide-react';
import { useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import CertificateModal from '../components/ui/CertificateModal';
import { useAuth } from '../context/AuthContext';
import { useLearning } from '../context/LearningContext';
import { COURSES } from '../data/demoData';

export default function CourseDetailPage() {
  const { courseId } = useParams();
  const { user } = useAuth();
  const { completedLessonIds, toggleLessonComplete } = useLearning();

  const course = COURSES.find((c) => c.id === courseId);
  const [activeLessonId, setActiveLessonId] = useState(course?.lessons[0]?.id || '');
  const [showCertificate, setShowCertificate] = useState(false);

  if (!course) {
    return (
      <div className="rounded-2xl bg-white dark:bg-slate-900 p-10 text-center border border-slate-200 dark:border-slate-800">
        <p className="text-lg font-bold">Course not found</p>
        <Link to="/explore" className="text-sm text-indigo-600 hover:underline mt-2 inline-block">
          Back to Explore Courses
        </Link>
      </div>
    );
  }

  const activeLesson =
    course.lessons.find((l) => l.id === activeLessonId) || course.lessons[0];
  const completedCount = course.lessons.filter((l) =>
    completedLessonIds.includes(l.id)
  ).length;
  const progressPercent = Math.round((completedCount / course.lessons.length) * 100);
  const isCourseCompleted = progressPercent === 100;
  const isLessonDone = completedLessonIds.includes(activeLesson.id);

  return (
    <div className="space-y-6 animate-fade-up">
      {/* Top Bar */}
      <div className="flex flex-wrap items-center justify-between gap-4">
        <Link
          to="/my-courses"
          className="inline-flex items-center gap-1.5 text-sm font-semibold text-slate-600 dark:text-slate-300 hover:text-indigo-600 dark:hover:text-indigo-400"
        >
          <ArrowLeft className="w-4 h-4" />
          Back to My Courses
        </Link>

        {isCourseCompleted && (
          <button
            onClick={() => setShowCertificate(true)}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-gradient-to-r from-emerald-500 to-teal-500 text-white text-sm font-semibold shadow-md shadow-emerald-500/20 hover:brightness-105 transition-all"
          >
            <Award className="w-4 h-4" />
            View Completion Certificate
          </button>
        )}
      </div>

      {/* Course Header & Progress */}
      <div className={`rounded-3xl bg-gradient-to-r ${course.gradient} p-6 sm:p-8 text-white shadow-lg`}>
        <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-6">
          <div className="space-y-2 max-w-2xl">
            <span className="inline-block px-3 py-1 rounded-full bg-white/20 backdrop-blur-md text-xs font-semibold">
              {course.category} • {course.level}
            </span>
            <h1 className="text-2xl sm:text-3xl font-extrabold">{course.title}</h1>
            <p className="text-sm text-white/90">{course.description}</p>
            <p className="text-xs text-white/80 pt-1">
              Instructor: <strong>{course.instructor}</strong> • {course.durationHours} hours total
            </p>
          </div>

          <div className="w-full lg:w-72 rounded-2xl bg-slate-950/25 backdrop-blur-md p-4 border border-white/15">
            <div className="flex items-center justify-between text-xs font-semibold mb-2">
              <span>Course Progress</span>
              <span>{progressPercent}%</span>
            </div>
            <div className="h-2.5 rounded-full bg-white/20 overflow-hidden">
              <div
                className="h-full rounded-full bg-white transition-all duration-500"
                style={{ width: `${progressPercent}%` }}
              />
            </div>
            <p className="text-xs text-white/80 mt-2">
              {completedCount} of {course.lessons.length} lessons completed
            </p>
          </div>
        </div>
      </div>

      {/* Main Player + Curriculum */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Lesson Viewer */}
        <div className="lg:col-span-2 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800 overflow-hidden shadow-sm">
          <div className="p-5 sm:p-6 border-b border-slate-100 dark:border-slate-800 flex flex-wrap items-center justify-between gap-3">
            <div>
              <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-indigo-600 dark:text-indigo-400 uppercase tracking-wider">
                {activeLesson.type === 'video' ? (
                  <PlayCircle className="w-3.5 h-3.5" />
                ) : (
                  <FileText className="w-3.5 h-3.5" />
                )}
                {activeLesson.type === 'video' ? 'Video Lesson' : 'Reading Lesson'} •{' '}
                {activeLesson.durationMinutes} min
              </span>
              <h2 className="text-xl font-bold text-slate-900 dark:text-white mt-1">
                {activeLesson.title}
              </h2>
            </div>

            <button
              onClick={() => toggleLessonComplete(course.id, activeLesson.id)}
              className={`inline-flex items-center gap-2 px-4 py-2.5 rounded-xl text-sm font-semibold transition-all ${
                isLessonDone
                  ? 'bg-emerald-500/10 text-emerald-700 dark:text-emerald-300 border border-emerald-500/25'
                  : 'bg-gradient-to-r from-indigo-600 to-blue-600 text-white shadow-sm hover:from-indigo-500 hover:to-blue-500'
              }`}
            >
              <CheckCircle2 className="w-4 h-4" />
              {isLessonDone ? 'Completed' : 'Mark as Completed (+50 XP)'}
            </button>
          </div>

          <div className="p-5 sm:p-6 space-y-6">
            {activeLesson.type === 'video' ? (
              <>
                <div className="aspect-video w-full rounded-2xl overflow-hidden bg-slate-950 border border-slate-800">
                  <iframe
                    src={activeLesson.videoUrl}
                    title={activeLesson.title}
                    className="w-full h-full"
                    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                    allowFullScreen
                  />
                </div>
                <div className="space-y-3">
                  <h3 className="text-sm font-bold text-slate-900 dark:text-white">
                    Lesson Overview
                  </h3>
                  <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                    {activeLesson.summary}
                  </p>
                  {activeLesson.keyPoints && (
                    <div className="rounded-2xl bg-slate-50 dark:bg-slate-800/60 p-4 space-y-2">
                      <p className="text-xs font-bold uppercase tracking-wider text-indigo-600 dark:text-indigo-400">
                        Key Takeaways
                      </p>
                      <ul className="space-y-1.5 text-sm text-slate-700 dark:text-slate-200 list-disc list-inside">
                        {activeLesson.keyPoints.map((pt, i) => (
                          <li key={i}>{pt}</li>
                        ))}
                      </ul>
                    </div>
                  )}
                </div>
              </>
            ) : (
              <div className="space-y-4">
                {activeLesson.content?.map((para, idx) => (
                  <p
                    key={idx}
                    className="text-sm sm:text-base text-slate-700 dark:text-slate-200 leading-relaxed"
                  >
                    {para}
                  </p>
                ))}

                {activeLesson.example && (
                  <div className="rounded-2xl border border-indigo-500/20 bg-indigo-50/70 dark:bg-indigo-500/10 p-4">
                    <p className="text-xs font-bold text-indigo-700 dark:text-indigo-300 flex items-center gap-1.5 mb-1.5">
                      <Sparkles className="w-3.5 h-3.5" />
                      Worked Example
                    </p>
                    <p className="text-sm font-mono text-slate-800 dark:text-slate-100">
                      {activeLesson.example}
                    </p>
                  </div>
                )}
              </div>
            )}
          </div>
        </div>

        {/* Lesson List Sidebar */}
        <div className="rounded-2xl bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800 p-5 h-fit shadow-sm">
          <h3 className="text-base font-bold text-slate-900 dark:text-white mb-4">
            Course Curriculum
          </h3>
          <div className="space-y-2">
            {course.lessons.map((lesson, idx) => {
              const done = completedLessonIds.includes(lesson.id);
              const isCurrent = lesson.id === activeLesson.id;
              return (
                <button
                  key={lesson.id}
                  onClick={() => setActiveLessonId(lesson.id)}
                  className={`w-full text-left p-3.5 rounded-xl border transition-all flex items-start gap-3 ${
                    isCurrent
                      ? 'border-indigo-500 bg-indigo-50/70 dark:bg-indigo-500/15'
                      : 'border-slate-200/70 dark:border-slate-800 hover:bg-slate-50 dark:hover:bg-slate-800/60'
                  }`}
                >
                  {done ? (
                    <CheckCircle2 className="w-5 h-5 text-emerald-500 shrink-0 mt-0.5" />
                  ) : (
                    <Circle className="w-5 h-5 text-slate-300 dark:text-slate-600 shrink-0 mt-0.5" />
                  )}
                  <div className="min-w-0 flex-1">
                    <p className="text-xs font-semibold text-slate-900 dark:text-white">
                      {idx + 1}. {lesson.title}
                    </p>
                    <p className="text-[11px] text-slate-500 dark:text-slate-400 mt-1 flex items-center gap-2">
                      <span className="capitalize">{lesson.type}</span>
                      <span>•</span>
                      <span className="inline-flex items-center gap-1">
                        <Clock className="w-3 h-3" />
                        {lesson.durationMinutes}m
                      </span>
                    </p>
                  </div>
                </button>
              );
            })}
          </div>
        </div>
      </div>

      <CertificateModal
        isOpen={showCertificate}
        onClose={() => setShowCertificate(false)}
        course={course}
        studentName={user?.fullName}
      />
    </div>
  );
}
