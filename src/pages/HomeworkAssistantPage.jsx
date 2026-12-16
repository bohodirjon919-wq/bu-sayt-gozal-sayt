import {
  CheckCircle2,
  Circle,
  ImagePlus,
  Loader2,
  NotebookPen,
  Sparkles,
  Trash2,
} from 'lucide-react';
import { useState } from 'react';
import { useLearning } from '../context/LearningContext';
import { SUBJECTS } from '../data/demoData';
import { solveHomework } from '../services/aiService';

export default function HomeworkAssistantPage() {
  const { homeworkHistory, addHomeworkEntry, toggleHomeworkComplete } = useLearning();
  const [subject, setSubject] = useState('Mathematics');
  const [question, setQuestion] = useState('');
  const [imagePreview, setImagePreview] = useState('');
  const [loading, setLoading] = useState(false);
  const [activeId, setActiveId] = useState(homeworkHistory[0]?.id || null);

  const handleImageChange = (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => setImagePreview(String(reader.result || ''));
    reader.readAsDataURL(file);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!question.trim() && !imagePreview) return;
    setLoading(true);
    try {
      const { solution } = await solveHomework({
        question,
        subject,
        imageDataUrl: imagePreview,
      });
      const newId = addHomeworkEntry({
        subject,
        question: question.trim() || 'Uploaded homework image problem',
        imageDataUrl: imagePreview,
        solution,
      });
      setActiveId(newId);
      setQuestion('');
      setImagePreview('');
    } finally {
      setLoading(false);
    }
  };

  const activeEntry =
    homeworkHistory.find((h) => h.id === activeId) || homeworkHistory[0] || null;

  return (
    <div className="space-y-6 animate-fade-up">
      <div>
        <h1 className="text-2xl font-extrabold text-slate-900 dark:text-white flex items-center gap-2.5">
          <NotebookPen className="w-6 h-6 text-indigo-600 dark:text-indigo-400" />
          AI Homework Assistant
        </h1>
        <p className="text-sm text-slate-500 dark:text-slate-400 mt-1">
          Enter a homework question or upload a photo to get step-by-step explanations and extra practice
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-5 gap-6">
        {/* Input Panel */}
        <form
          onSubmit={handleSubmit}
          className="lg:col-span-2 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800 p-5 sm:p-6 shadow-sm space-y-4 h-fit"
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
              Homework Question
            </label>
            <textarea
              rows={4}
              value={question}
              onChange={(e) => setQuestion(e.target.value)}
              placeholder="Paste your math problem, physics question, or essay prompt..."
              className="w-full p-3.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800/60 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500"
            />
          </div>

          <div>
            <label className="block text-xs font-semibold text-slate-600 dark:text-slate-300 mb-1.5">
              Upload Homework Image (Optional)
            </label>
            <label className="flex items-center justify-center gap-2 p-4 rounded-xl border-2 border-dashed border-slate-300 dark:border-slate-700 hover:border-indigo-500 cursor-pointer text-xs font-semibold text-slate-600 dark:text-slate-300 transition-colors">
              <ImagePlus className="w-4 h-4 text-indigo-500" />
              <span>{imagePreview ? 'Change uploaded image' : 'Choose image file (PNG, JPG)'}</span>
              <input
                type="file"
                accept="image/*"
                onChange={handleImageChange}
                className="hidden"
              />
            </label>

            {imagePreview && (
              <div className="mt-3 relative rounded-xl overflow-hidden border border-slate-200 dark:border-slate-700">
                <img src={imagePreview} alt="Homework preview" className="max-h-40 w-full object-cover" />
                <button
                  type="button"
                  onClick={() => setImagePreview('')}
                  className="absolute top-2 right-2 p-1.5 rounded-lg bg-slate-950/70 text-white hover:bg-rose-600"
                  aria-label="Remove image"
                >
                  <Trash2 className="w-3.5 h-3.5" />
                </button>
              </div>
            )}
          </div>

          <button
            type="submit"
            disabled={loading || (!question.trim() && !imagePreview)}
            className="w-full py-3 px-4 rounded-xl bg-gradient-to-r from-indigo-600 to-purple-600 hover:from-indigo-500 hover:to-purple-500 text-white font-semibold text-sm shadow-md shadow-indigo-500/20 flex items-center justify-center gap-2 disabled:opacity-50 transition-all"
          >
            {loading ? (
              <>
                <Loader2 className="w-4 h-4 animate-spin" />
                Solving Step-by-Step...
              </>
            ) : (
              <>
                <Sparkles className="w-4 h-4" />
                Explain & Solve (+30 XP)
              </>
            )}
          </button>
        </form>

        {/* Solution & Assignment Tracker */}
        <div className="lg:col-span-3 space-y-6">
          {activeEntry ? (
            <div className="rounded-2xl bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800 p-6 shadow-sm space-y-5">
              <div className="flex flex-wrap items-start justify-between gap-3">
                <div>
                  <span className="px-2.5 py-1 rounded-full text-xs font-semibold bg-indigo-50 dark:bg-indigo-500/15 text-indigo-600 dark:text-indigo-300">
                    {activeEntry.subject}
                  </span>
                  <h2 className="text-lg font-bold text-slate-900 dark:text-white mt-2">
                    {activeEntry.question}
                  </h2>
                </div>

                <button
                  onClick={() => toggleHomeworkComplete(activeEntry.id)}
                  className={`inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs font-semibold transition-all ${
                    activeEntry.completed
                      ? 'bg-emerald-500/10 text-emerald-700 dark:text-emerald-300 border border-emerald-500/25'
                      : 'bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-200 hover:bg-indigo-50'
                  }`}
                >
                  {activeEntry.completed ? (
                    <CheckCircle2 className="w-4 h-4 text-emerald-500" />
                  ) : (
                    <Circle className="w-4 h-4" />
                  )}
                  {activeEntry.completed ? 'Assignment Completed' : 'Mark Completed'}
                </button>
              </div>

              {activeEntry.imageDataUrl && (
                <img
                  src={activeEntry.imageDataUrl}
                  alt="Uploaded assignment"
                  className="max-h-48 rounded-xl border border-slate-200 dark:border-slate-700 object-contain"
                />
              )}

              <p className="text-sm text-slate-600 dark:text-slate-300">
                {activeEntry.solution.summary}
              </p>

              <div className="space-y-3">
                {activeEntry.solution.steps.map((step, i) => (
                  <div
                    key={i}
                    className="p-4 rounded-xl bg-slate-50 dark:bg-slate-800/60 border border-slate-200/60 dark:border-slate-700/60"
                  >
                    <p className="text-sm font-bold text-slate-900 dark:text-white">{step.title}</p>
                    <p className="text-sm text-slate-600 dark:text-slate-300 mt-1">{step.detail}</p>
                  </div>
                ))}
              </div>

              <div className="p-4 rounded-xl bg-emerald-50/80 dark:bg-emerald-500/10 border border-emerald-500/20">
                <p className="text-xs font-bold uppercase tracking-wider text-emerald-700 dark:text-emerald-300">
                  Final Answer / Takeaway
                </p>
                <p className="text-sm font-semibold text-slate-900 dark:text-white mt-1">
                  {activeEntry.solution.finalAnswer}
                </p>
              </div>

              {activeEntry.solution.practiceQuestions?.length > 0 && (
                <div className="space-y-2">
                  <p className="text-xs font-bold uppercase tracking-wider text-indigo-600 dark:text-indigo-400">
                    Additional Practice Questions
                  </p>
                  <ul className="list-disc list-inside space-y-1 text-sm text-slate-700 dark:text-slate-300">
                    {activeEntry.solution.practiceQuestions.map((pq, idx) => (
                      <li key={idx}>{pq}</li>
                    ))}
                  </ul>
                </div>
              )}
            </div>
          ) : null}

          {/* Assignment History */}
          <div className="rounded-2xl bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800 p-5 shadow-sm">
            <h3 className="text-sm font-bold text-slate-900 dark:text-white mb-3">
              Homework Assignments ({homeworkHistory.length})
            </h3>
            <div className="space-y-2">
              {homeworkHistory.map((item) => (
                <button
                  key={item.id}
                  onClick={() => setActiveId(item.id)}
                  className={`w-full text-left p-3 rounded-xl border flex items-center justify-between gap-3 transition-all ${
                    activeEntry?.id === item.id
                      ? 'border-indigo-500 bg-indigo-50/60 dark:bg-indigo-500/15'
                      : 'border-slate-200/70 dark:border-slate-800 hover:bg-slate-50 dark:hover:bg-slate-800/60'
                  }`}
                >
                  <div className="min-w-0">
                    <p className="text-xs font-semibold text-slate-900 dark:text-white truncate">
                      {item.question}
                    </p>
                    <p className="text-[11px] text-slate-500 dark:text-slate-400">
                      {item.subject}
                    </p>
                  </div>
                  <span
                    className={`shrink-0 text-[11px] font-semibold px-2.5 py-1 rounded-full ${
                      item.completed
                        ? 'bg-emerald-500/10 text-emerald-600 dark:text-emerald-400'
                        : 'bg-amber-500/10 text-amber-600 dark:text-amber-400'
                    }`}
                  >
                    {item.completed ? 'Done' : 'Pending'}
                  </span>
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
