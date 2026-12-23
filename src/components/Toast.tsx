import { AlertTriangle, CheckCircle2, Info, X } from 'lucide-react';
import type { ToastMessage } from '../types/battlecard';

interface ToastStackProps {
  toasts: ToastMessage[];
  onDismiss: (id: string) => void;
}

export function ToastStack({ toasts, onDismiss }: ToastStackProps) {
  if (toasts.length === 0) return null;

  return (
    <div
      className="pointer-events-none fixed bottom-5 right-5 z-50 flex flex-col gap-2"
      aria-live="polite"
    >
      {toasts.map((toast) => {
        const toneStyles =
          toast.tone === 'success'
            ? {
                icon: <CheckCircle2 className="h-4 w-4 shrink-0 text-signal-verified" />,
                border: 'border-[#BBF7D0]',
              }
            : toast.tone === 'warning'
              ? {
                  icon: <AlertTriangle className="h-4 w-4 shrink-0 text-signal-material" />,
                  border: 'border-[#FDE68A]',
                }
              : {
                  icon: <Info className="h-4 w-4 shrink-0 text-signal-info" />,
                  border: 'border-[#BAE6FD]',
                };

        return (
          <div
            key={toast.id}
            className={`pointer-events-auto animate-toast-rise flex min-w-[280px] max-w-sm items-start gap-2.5 rounded-control border bg-surface px-3.5 py-2.5 ${toneStyles.border}`}
            style={{ boxShadow: '0 4px 12px rgba(15, 23, 42, 0.08)' }}
          >
            <div className="mt-0.5">{toneStyles.icon}</div>
            <div className="min-w-0 flex-1">
              <p className="text-[13px] font-medium text-ink-primary">{toast.title}</p>
              {toast.description ? (
                <p className="mt-0.5 text-[12px] text-ink-secondary">{toast.description}</p>
              ) : null}
            </div>
            <button
              type="button"
              onClick={() => onDismiss(toast.id)}
              className="rounded-pill p-0.5 text-ink-muted transition hover:bg-subtle hover:text-ink-primary"
              aria-label="Dismiss notification"
            >
              <X className="h-3.5 w-3.5" />
            </button>
          </div>
        );
      })}
    </div>
  );
}

