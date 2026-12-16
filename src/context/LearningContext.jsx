import { createContext, useContext, useEffect, useMemo, useState } from 'react';
import { ACHIEVEMENTS, COURSES } from '../data/demoData';

const LearningContext = createContext(null);

const STORAGE_LEARNING_KEY = 'smart_edu_learning_state';

const INITIAL_LEARNING_STATE = {
  enrolledCourseIds: ['course-calc-101', 'course-react-js', 'course-ai-ml'],
  completedLessonIds: ['calc-l1', 'react-l1', 'react-l2'],
  xp: 1650,
  streakDays: 6,
  dailyGoalMinutes: 45,
  todayMinutes: 32,
  totalLearningHours: 24.5,
  quizHistory: [
    {
      id: 'q-init-1',
      subject: 'Mathematics',
      difficulty: 'Medium',
      totalQuestions: 4,
      correctAnswers: 4,
      scorePercent: 100,
      xpEarned: 120,
      date: '2026-12-14T16:20:00Z',
    },
    {
      id: 'q-init-2',
      subject: 'Programming',
      difficulty: 'Easy',
      totalQuestions: 3,
      correctAnswers: 2,
      scorePercent: 67,
      xpEarned: 60,
      date: '2026-12-12T11:10:00Z',
    },
  ],
  homeworkHistory: [
    {
      id: 'hw-init-1',
      subject: 'Mathematics',
      question: 'Find the derivative of f(x) = 3x⁴ - 5x² + 7x - 2',
      completed: true,
      createdAt: '2026-12-15T14:00:00Z',
      solution: {
        summary: 'Apply the Power Rule term by term to differentiate the polynomial.',
        steps: [
          { title: '1. Differentiate each term', detail: '3(4x³) - 5(2x) + 7(1) - 0' },
          { title: '2. Simplify', detail: '12x³ - 10x + 7' },
        ],
        finalAnswer: "f'(x) = 12x³ - 10x + 7",
        practiceQuestions: ['Find the derivative of g(x) = 5x³ + 4x - 9.'],
      },
    },
  ],
  chatHistory: [
    {
      id: 'msg-welcome',
      role: 'assistant',
      subject: 'General',
      language: 'English',
      content:
        'Hi there! I’m your **Smart Education AI Tutor**. Ask me to explain any concept step by step, walk through math or physics problems, debug code, or give you practice exercises in multiple languages!',
      timestamp: '2026-12-16T09:00:00Z',
    },
  ],
  recentActivities: [
    {
      id: 'act-1',
      title: 'Completed "Mastering useState & useEffect"',
      meta: 'Modern React & UI Architecture • +50 XP',
      time: '2 hours ago',
      type: 'lesson',
    },
    {
      id: 'act-2',
      title: 'Scored 100% on Mathematics Quiz',
      meta: 'Medium Difficulty • +120 XP',
      time: 'Yesterday',
      type: 'quiz',
    },
    {
      id: 'act-3',
      title: 'Solved Calculus Homework with AI',
      meta: 'Polynomial Derivatives • +40 XP',
      time: '2 days ago',
      type: 'homework',
    },
  ],
};

export function LearningProvider({ children }) {
  const [state, setState] = useState(() => {
    try {
      const saved = localStorage.getItem(STORAGE_LEARNING_KEY);
      return saved ? { ...INITIAL_LEARNING_STATE, ...JSON.parse(saved) } : INITIAL_LEARNING_STATE;
    } catch {
      return INITIAL_LEARNING_STATE;
    }
  });

  const [toasts, setToasts] = useState([]);

  useEffect(() => {
    localStorage.setItem(STORAGE_LEARNING_KEY, JSON.stringify(state));
  }, [state]);

  const notify = (message, type = 'success') => {
    const id = `${Date.now()}-${Math.random()}`;
    setToasts((prev) => [...prev, { id, message, type }]);
    setTimeout(() => {
      setToasts((prev) => prev.filter((t) => t.id !== id));
    }, 3400);
  };

  const dismissToast = (id) => {
    setToasts((prev) => prev.filter((t) => t.id !== id));
  };

  const addActivity = (title, meta, type = 'lesson') => {
    return {
      id: `act-${Date.now()}`,
      title,
      meta,
      time: 'Just now',
      type,
    };
  };

  const enrollCourse = (courseId) => {
    const course = COURSES.find((c) => c.id === courseId);
    if (!course) return;
    setState((prev) => {
      if (prev.enrolledCourseIds.includes(courseId)) return prev;
      return {
        ...prev,
        enrolledCourseIds: [...prev.enrolledCourseIds, courseId],
        xp: prev.xp + 25,
        recentActivities: [
          addActivity(`Enrolled in "${course.title}"`, `${course.category} • +25 XP`, 'lesson'),
          ...prev.recentActivities.slice(0, 9),
        ],
      };
    });
    notify(`Enrolled in ${course.title} (+25 XP)`);
  };

  const toggleLessonComplete = (courseId, lessonId) => {
    const course = COURSES.find((c) => c.id === courseId);
    const lesson = course?.lessons.find((l) => l.id === lessonId);
    if (!course || !lesson) return;

    setState((prev) => {
      const alreadyDone = prev.completedLessonIds.includes(lessonId);
      const nextCompleted = alreadyDone
        ? prev.completedLessonIds.filter((id) => id !== lessonId)
        : [...prev.completedLessonIds, lessonId];

      const xpDelta = alreadyDone ? -50 : 50;
      const minsDelta = alreadyDone ? 0 : lesson.durationMinutes;

      return {
        ...prev,
        enrolledCourseIds: prev.enrolledCourseIds.includes(courseId)
          ? prev.enrolledCourseIds
          : [...prev.enrolledCourseIds, courseId],
        completedLessonIds: nextCompleted,
        xp: Math.max(0, prev.xp + xpDelta),
        todayMinutes: prev.todayMinutes + minsDelta,
        totalLearningHours: +(prev.totalLearningHours + minsDelta / 60).toFixed(1),
        recentActivities: alreadyDone
          ? prev.recentActivities
          : [
              addActivity(`Completed "${lesson.title}"`, `${course.title} • +50 XP`, 'lesson'),
              ...prev.recentActivities.slice(0, 9),
            ],
      };
    });

    if (!state.completedLessonIds.includes(lessonId)) {
      notify(`Lesson completed! +50 XP earned`);
    }
  };

  const recordQuizResult = ({ subject, difficulty, totalQuestions, correctAnswers, scorePercent }) => {
    const xpEarned = Math.max(20, correctAnswers * 30);
    const entry = {
      id: `quiz-${Date.now()}`,
      subject,
      difficulty,
      totalQuestions,
      correctAnswers,
      scorePercent,
      xpEarned,
      date: new Date().toISOString(),
    };

    setState((prev) => ({
      ...prev,
      xp: prev.xp + xpEarned,
      todayMinutes: prev.todayMinutes + 10,
      totalLearningHours: +(prev.totalLearningHours + 0.2).toFixed(1),
      quizHistory: [entry, ...prev.quizHistory],
      recentActivities: [
        addActivity(`Scored ${scorePercent}% on ${subject} Quiz`, `${difficulty} • +${xpEarned} XP`, 'quiz'),
        ...prev.recentActivities.slice(0, 9),
      ],
    }));

    notify(`Quiz saved! You earned +${xpEarned} XP`);
  };

  const addHomeworkEntry = ({ subject, question, imageDataUrl, solution }) => {
    const entry = {
      id: `hw-${Date.now()}`,
      subject,
      question,
      imageDataUrl: imageDataUrl || null,
      solution,
      completed: false,
      createdAt: new Date().toISOString(),
    };
    setState((prev) => ({
      ...prev,
      xp: prev.xp + 30,
      homeworkHistory: [entry, ...prev.homeworkHistory],
      recentActivities: [
        addActivity(`Analyzed ${subject} Homework`, `AI Step-by-Step • +30 XP`, 'homework'),
        ...prev.recentActivities.slice(0, 9),
      ],
    }));
    notify('Step-by-step homework solution ready (+30 XP)');
    return entry.id;
  };

  const toggleHomeworkComplete = (id) => {
    setState((prev) => ({
      ...prev,
      homeworkHistory: prev.homeworkHistory.map((h) =>
        h.id === id ? { ...h, completed: !h.completed } : h
      ),
    }));
  };

  const appendChatMessages = (messages) => {
    setState((prev) => ({
      ...prev,
      chatHistory: [...prev.chatHistory, ...messages],
      xp: prev.xp + 10,
    }));
  };

  const clearChatHistory = () => {
    setState((prev) => ({
      ...prev,
      chatHistory: [INITIAL_LEARNING_STATE.chatHistory[0]],
    }));
    notify('Chat history cleared', 'info');
  };

  const setDailyGoalMinutes = (minutes) => {
    setState((prev) => ({ ...prev, dailyGoalMinutes: minutes }));
    notify(`Daily goal updated to ${minutes} mins`);
  };

  const level = Math.floor(state.xp / 350) + 1;
  const levelProgress = Math.round(((state.xp % 350) / 350) * 100);

  const completedCoursesCount = useMemo(() => {
    return COURSES.filter((course) =>
      course.lessons.every((l) => state.completedLessonIds.includes(l.id))
    ).length;
  }, [state.completedLessonIds]);

  const unlockedAchievements = useMemo(() => {
    const stats = {
      completedLessons: state.completedLessonIds.length,
      highScoreQuizzes: state.quizHistory.filter((q) => q.scorePercent >= 80).length,
      tutorMessages: state.chatHistory.filter((m) => m.role === 'user').length,
      completedHomework: state.homeworkHistory.filter((h) => h.completed).length,
      streakDays: state.streakDays,
      completedCourses: completedCoursesCount,
    };
    return ACHIEVEMENTS.map((a) => ({
      ...a,
      unlocked: a.requirement(stats),
    }));
  }, [state, completedCoursesCount]);

  return (
    <LearningContext.Provider
      value={{
        ...state,
        level,
        levelProgress,
        completedCoursesCount,
        unlockedAchievements,
        toasts,
        notify,
        dismissToast,
        enrollCourse,
        toggleLessonComplete,
        recordQuizResult,
        addHomeworkEntry,
        toggleHomeworkComplete,
        appendChatMessages,
        clearChatHistory,
        setDailyGoalMinutes,
      }}
    >
      {children}
    </LearningContext.Provider>
  );
}

export function useLearning() {
  const ctx = useContext(LearningContext);
  if (!ctx) throw new Error('useLearning must be used inside LearningProvider');
  return ctx;
}
