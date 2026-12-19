import { CheckCircle2, Info, X } from 'lucide-react';

export interface ToastMessage {
  id: number;
  text: string;
  tone?: 'success' | 'info';
}

interface ToastProps {
  toast: ToastMessage | null;
  onDismiss: () => void;
}

export function Toast({ toast, onDismiss }: ToastProps) {
  if (!toast) return null;
  const isInfo = toast.tone === 'info';

  return (
    <div className="fixed bottom-5 right-5 z-50 animate-slide-up">
      <div className="flex items-center gap-3 rounded-xl border border-slate-700 bg-slate-900 px-4 py-3 text-sm font-medium text-white shadow-xl">
        {isInfo ? (
          <Info className="h-4 w-4 shrink-0 text-orange-400" />
        ) : (
          <CheckCircle2 className="h-4 w-4 shrink-0 text-emerald-400" />
        )}
        <span>{toast.text}</span>
        <button
          onClick={onDismiss}
          className="ml-1 rounded-md p-0.5 text-slate-400 transition hover:bg-slate-800 hover:text-white"
          aria-label="Dismiss notification"
        >
          <X className="h-4 w-4" />
        </button>
      </div>
    </div>
  );
}
