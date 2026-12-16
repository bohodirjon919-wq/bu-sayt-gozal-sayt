import {
  CheckCircle2,
  FileQuestion,
  History,
  Loader2,
  RotateCcw,
  Sparkles,
  XCircle,
} from 'lucide-react';
import { useState } from 'react';
import { useLearning } from '../context/LearningContext';
import { SUBJECTS } from '../data/demoData';
import { generateAiQuiz } from '../services/aiService';

export default function QuizGeneratorPage() {
  const { quizHistory, recordQuizResult } = useLearning();
  const [subject, setSubject] = useState('Mathematics');
  const [difficulty, setDifficulty] = useState('Medium');
  const [count, setCount] = useState(4);

  const [questions, setQuestions] = useState([]);
  const [answers, setAnswers] = useState({});
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleGenerate = async (e) => {
    e.preventDefault();
    setLoading(true);
    setSubmitted(false);
    setAnswers({});
    try {
      const res = await generateAiQuiz({ subject, difficulty, count });
      setQuestions(res.questions || []);
    } finally {
      setLoading(false);
    }
  };

  const handleSelectOption = (qIndex, optIndex) => {
    if (submitted) return;
    setAnswers((prev) => ({ ...prev, [qIndex]: optIndex }));
  };

  const handleSubmitQuiz = () => {
    if (submitted || questions.length === 0) return;
    let correct = 0;
    questions.forEach((q, idx) => {
      if (answers[idx] === q.correctIndex) correct += 1;
    });
    const scorePercent = Math.round((correct / questions.length) * 100);
    setSubmitted(true);
    recordQuizResult({
      subject,
      difficulty,
      totalQuestions: questions.length,
      correctAnswers: correct,
      scorePercent,
    });
  };

  const correctCount = questions.reduce(
    (acc, q, idx) => (answers[idx] === q.correctIndex ? acc + 1 : acc),
    0
  );
  const scorePercent = questions.length
    ? Math.round((correctCount / questions.length) * 100)
    : 0;

  return (
    <div className="space-y-6 animate-fade-up">
      <div>
        <h1 className="text-2xl font-extrabold text-slate-900 dark:text-white flex items-center gap-2.5">
          <FileQuestion className="w-6 h-6 text-indigo-600 dark:text-indigo-400" />
          AI Quiz Generator
        </h1>
        <p className="text-sm text-slate-500 dark:text-slate-400 mt-1">
          Create custom multiple-choice practice quizzes with instant explanations and XP rewards
        </p>
      </div>

      {/* Generator Form */}
      <form
        onSubmit={handleGenerate}
        className="rounded-2xl bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800 p-5 sm:p-6 shadow-sm grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 items-end"
      >
        <div>
          <label className="block text-xs font-semibold text-slate-600 dark:text-slate-300 mb-1.5">
            Subject
          </label>
          <select
            value={subject}
            onChange={(e) => setSubject(e.target.value)}
            className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800/60 text-sm font-medium focus:outline-none focus:ring-2 focus:ring-indigo-500"
          >
            {SUBJECTS.map((s) => (
              <option key={s} value={s}>
                {s}
              </option>
            ))}
          </select>
        </div>

        <div>
          <label className="block text-xs font-semibold text-slate-600 dark:text-slate-300 mb-1.5">
            Difficulty Level
          </label>
          <select
            value={difficulty}
            onChange={(e) => setDifficulty(e.target.value)}
            className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800/60 text-sm font-medium focus:outline-none focus:ring-2 focus:ring-indigo-500"
          >
            <option value="Easy">Easy</option>
            <option value="Medium">Medium</option>
            <option value="Hard">Hard</option>
          </select>
        </div>

        <div>
          <label className="block text-xs font-semibold text-slate-600 dark:text-slate-300 mb-1.5">
            Number of Questions
          </label>
          <select
            value={count}
            onChange={(e) => setCount(Number(e.target.value))}
            className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800/60 text-sm font-medium focus:outline-none focus:ring-2 focus:ring-indigo-500"
          >
            <option value={3}>3 Questions</option>
            <option value={4}>4 Questions</option>
            <option value={5}>5 Questions</option>
          </select>
        </div>

        <button
          type="submit"
          disabled={loading}
          className="w-full py-2.5 px-5 rounded-xl bg-gradient-to-r from-indigo-600 to-purple-600 hover:from-indigo-500 hover:to-purple-500 text-white font-semibold text-sm shadow-md shadow-indigo-500/20 flex items-center justify-center gap-2 transition-all disabled:opacity-60"
        >
          {loading ? (
            <>
              <Loader2 className="w-4 h-4 animate-spin" />
              Generating...
            </>
          ) : (
            <>
              <Sparkles className="w-4 h-4" />
              Generate Quiz
            </>
          )}
        </button>
      </form>

      {/* Active Quiz */}
      {questions.length > 0 && (
        <div className="space-y-4">
          {submitted && (
            <div className="rounded-2xl bg-gradient-to-r from-indigo-600 to-purple-600 p-6 text-white flex flex-wrap items-center justify-between gap-4 shadow-lg">
              <div>
                <p className="text-xs font-semibold uppercase tracking-wider text-indigo-100">
                  Quiz Complete
                </p>
                <h2 className="text-2xl font-extrabold mt-0.5">
                  Your Score: {scorePercent}% ({correctCount}/{questions.length} correct)
                </h2>
              </div>
              <button
                onClick={handleGenerate}
                className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-white text-indigo-700 text-sm font-semibold hover:bg-indigo-50 transition-colors"
              >
                <RotateCcw className="w-4 h-4" />
                Try New Quiz
              </button>
            </div>
          )}

          {questions.map((q, qIdx) => {
            const selected = answers[qIdx];
            return (
              <div
                key={q.id || qIdx}
                className="rounded-2xl bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800 p-5 sm:p-6 shadow-sm space-y-4"
              >
                <div className="flex items-start justify-between gap-3">
                  <h3 className="text-base font-bold text-slate-900 dark:text-white">
                    {qIdx + 1}. {q.question}
                  </h3>
                  <span className="shrink-0 px-2.5 py-1 rounded-full text-[11px] font-semibold bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300">
                    {q.difficulty || difficulty}
                  </span>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                  {q.options.map((opt, oIdx) => {
                    const isPicked = selected === oIdx;
                    const isCorrectOpt = oIdx === q.correctIndex;

                    let style =
                      'border-slate-200 dark:border-slate-700 hover:border-indigo-400 bg-slate-50/70 dark:bg-slate-800/40';
                    if (submitted) {
                      if (isCorrectOpt) {
                        style =
                          'border-emerald-500 bg-emerald-50 dark:bg-emerald-500/15 text-emerald-800 dark:text-emerald-200';
                      } else if (isPicked && !isCorrectOpt) {
                        style =
                          'border-rose-500 bg-rose-50 dark:bg-rose-500/15 text-rose-800 dark:text-rose-200';
                      }
                    } else if (isPicked) {
                      style =
                        'border-indigo-600 bg-indigo-50 dark:bg-indigo-500/20 text-indigo-800 dark:text-indigo-200';
                    }

                    return (
                      <button
                        key={oIdx}
                        type="button"
                        onClick={() => handleSelectOption(qIdx, oIdx)}
                        className={`text-left p-3.5 rounded-xl border text-sm font-medium flex items-center justify-between gap-2 transition-all ${style}`}
                      >
                        <span>{opt}</span>
                        {submitted && isCorrectOpt && (
                          <CheckCircle2 className="w-4 h-4 text-emerald-500 shrink-0" />
                        )}
                        {submitted && isPicked && !isCorrectOpt && (
                          <XCircle className="w-4 h-4 text-rose-500 shrink-0" />
                        )}
                      </button>
                    );
                  })}
                </div>

                {submitted && (
                  <div className="p-3.5 rounded-xl bg-indigo-50/70 dark:bg-indigo-500/10 border border-indigo-500/15 text-xs sm:text-sm text-slate-700 dark:text-slate-200">
                    <strong className="text-indigo-700 dark:text-indigo-300">Explanation: </strong>
                    {q.explanation}
                  </div>
                )}
              </div>
            );
          })}

          {!submitted && (
            <div className="flex justify-end">
              <button
                type="button"
                onClick={handleSubmitQuiz}
                disabled={Object.keys(answers).length < questions.length}
                className="px-6 py-3 rounded-xl bg-gradient-to-r from-indigo-600 to-blue-600 text-white font-semibold text-sm shadow-md disabled:opacity-50 transition-all"
              >
                Submit Quiz ({Object.keys(answers).length}/{questions.length} answered)
              </button>
            </div>
          )}
        </div>
      )}

      {/* Quiz History */}
      <div className="rounded-2xl bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800 p-6 shadow-sm">
        <h2 className="text-base font-bold text-slate-900 dark:text-white flex items-center gap-2 mb-4">
          <History className="w-4 h-4 text-indigo-500" />
          Saved Quiz History
        </h2>

        {quizHistory.length === 0 ? (
          <p className="text-sm text-slate-500 dark:text-slate-400">
            No quizzes completed yet. Generate your first quiz above!
          </p>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-left text-sm">
              <thead>
                <tr className="border-b border-slate-200 dark:border-slate-800 text-xs text-slate-500 dark:text-slate-400">
                  <th className="pb-3 font-semibold">Subject</th>
                  <th className="pb-3 font-semibold">Difficulty</th>
                  <th className="pb-3 font-semibold">Score</th>
                  <th className="pb-3 font-semibold">XP Earned</th>
                  <th className="pb-3 font-semibold">Date</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
                {quizHistory.map((item) => (
                  <tr key={item.id}>
                    <td className="py-3 font-semibold text-slate-900 dark:text-white">
                      {item.subject}
                    </td>
                    <td className="py-3 text-slate-600 dark:text-slate-300">{item.difficulty}</td>
                    <td className="py-3">
                      <span
                        className={`px-2.5 py-1 rounded-full text-xs font-bold ${
                          item.scorePercent >= 80
                            ? 'bg-emerald-500/10 text-emerald-600 dark:text-emerald-400'
                            : 'bg-amber-500/10 text-amber-600 dark:text-amber-400'
                        }`}
                      >
                        {item.scorePercent}% ({item.correctAnswers}/{item.totalQuestions})
                      </span>
                    </td>
                    <td className="py-3 font-semibold text-indigo-600 dark:text-indigo-400">
                      +{item.xpEarned} XP
                    </td>
                    <td className="py-3 text-xs text-slate-500 dark:text-slate-400">
                      {new Date(item.date).toLocaleDateString()}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
}
