import { CheckCircle2, Info, X } from 'lucide-react';
import { useLearning } from '../../context/LearningContext';

export default function ToastContainer() {
  const { toasts, dismissToast } = useLearning();

  if (!toasts.length) return null;

  return (
    <div className="fixed bottom-5 right-5 z-50 flex flex-col gap-2.5 max-w-sm w-full pointer-events-none px-4 sm:px-0">
      {toasts.map((toast) => (
        <div
          key={toast.id}
          className="pointer-events-auto animate-fade-up flex items-center gap-3 rounded-2xl border border-slate-200/80 dark:border-slate-700/80 bg-white/95 dark:bg-slate-900/95 backdrop-blur-md px-4 py-3 shadow-lg shadow-slate-900/10"
        >
          {toast.type === 'info' ? (
            <Info className="w-5 h-5 text-blue-500 shrink-0" />
          ) : (
            <CheckCircle2 className="w-5 h-5 text-emerald-500 shrink-0" />
          )}
          <p className="text-sm font-medium text-slate-800 dark:text-slate-100 flex-1">
            {toast.message}
          </p>
          <button
            onClick={() => dismissToast(toast.id)}
            className="text-slate-400 hover:text-slate-600 dark:hover:text-slate-200 transition-colors"
            aria-label="Dismiss notification"
          >
            <X className="w-4 h-4" />
          </button>
        </div>
      ))}
    </div>
  );
}
