import { CheckCircle2, AlertCircle, X } from 'lucide-react';

export interface ToastState {
  id: number;
  type: 'success' | 'error';
  message: string;
}

interface ToastProps {
  toast: ToastState | null;
  onDismiss: () => void;
}

export function Toast({ toast, onDismiss }: ToastProps) {
  if (!toast) return null;

  const isSuccess = toast.type === 'success';
  return (
    <div
      role="status"
      aria-live="polite"
      className="fixed top-20 right-4 z-50 max-w-md w-[calc(100%-2rem)] sm:w-auto"
    >
      <div
        className={`flex items-start gap-3 px-4 py-3.5 rounded-lg shadow-lg border text-sm ${
          isSuccess
            ? 'bg-white border-[#16845B]/40 text-[#102B50]'
            : 'bg-white border-red-300 text-red-900'
        }`}
      >
        {isSuccess ? (
          <CheckCircle2 className="w-5 h-5 text-[#16845B] shrink-0 mt-0.5" aria-hidden="true" />
        ) : (
          <AlertCircle className="w-5 h-5 text-red-600 shrink-0 mt-0.5" aria-hidden="true" />
        )}
        <div className="flex-1">
          <p className="font-semibold text-xs uppercase tracking-wider mb-0.5">
            {isSuccess ? 'Confirmed' : 'Action Required'}
          </p>
          <p className="text-sm leading-snug">{toast.message}</p>
        </div>
        <button
          type="button"
          onClick={onDismiss}
          aria-label="Close notification"
          className="text-slate-400 hover:text-slate-700 p-1 rounded focus-visible:outline-2 focus-visible:outline-[#102B50]"
        >
          <X className="w-4 h-4" />
        </button>
      </div>
    </div>
  );
}
