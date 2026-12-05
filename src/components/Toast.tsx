import { useCallback, useState } from 'react';
import { AlertTriangle, CheckCircle2, Info, X, XCircle, type LucideIcon } from 'lucide-react';

export type ToastKind = 'success' | 'error' | 'warning' | 'info';

interface ToastItem {
  id: number;
  kind: ToastKind;
  message: string;
}

const TOAST_STYLES: Record<ToastKind, { icon: LucideIcon; classes: string; iconClass: string }> = {
  success: {
    icon: CheckCircle2,
    classes: 'border-emerald-200 bg-emerald-50 text-emerald-800',
    iconClass: 'text-emerald-500',
  },
  error: {
    icon: XCircle,
    classes: 'border-red-200 bg-red-50 text-red-800',
    iconClass: 'text-red-500',
  },
  warning: {
    icon: AlertTriangle,
    classes: 'border-amber-200 bg-amber-50 text-amber-800',
    iconClass: 'text-amber-500',
  },
  info: {
    icon: Info,
    classes: 'border-blue-200 bg-blue-50 text-blue-800',
    iconClass: 'text-blue-500',
  },
};

const TOAST_DURATION_MS = 4000;
let nextToastId = 1;

export function useToasts() {
  const [toasts, setToasts] = useState<ToastItem[]>([]);

  const dismiss = useCallback((id: number) => {
    setToasts((prev) => prev.filter((t) => t.id !== id));
  }, []);

  const show = useCallback(
    (kind: ToastKind, message: string) => {
      const id = nextToastId++;
      setToasts((prev) => [...prev, { id, kind, message }]);
      window.setTimeout(() => dismiss(id), TOAST_DURATION_MS);
    },
    [dismiss]
  );

  return { toasts, show, dismiss };
}

export function ToastContainer({
  toasts,
  onDismiss,
}: {
  toasts: ToastItem[];
  onDismiss: (id: number) => void;
}) {
  if (toasts.length === 0) return null;
  return (
    <div
      aria-live="polite"
      className="fixed bottom-4 right-4 z-[60] flex w-[calc(100%-2rem)] max-w-sm flex-col gap-2 sm:w-96"
      data-testid="toast-container"
    >
      {toasts.map(({ id, kind, message }) => {
        const { icon: Icon, classes, iconClass } = TOAST_STYLES[kind];
        return (
          <div
            key={id}
            role="status"
            data-testid={`toast-${kind}`}
            className={`flex items-start gap-2.5 rounded-xl border px-4 py-3 text-sm shadow-lg ${classes}`}
          >
            <Icon className={`mt-0.5 h-4.5 w-4.5 shrink-0 ${iconClass}`} />
            <p className="flex-1">{message}</p>
            <button
              type="button"
              data-testid={`toast-${kind}-close`}
              aria-label={`Dismiss ${kind} toast`}
              onClick={() => onDismiss(id)}
              className="rounded p-0.5 opacity-60 transition-opacity hover:opacity-100"
            >
              <X className="h-4 w-4" />
            </button>
          </div>
        );
      })}
    </div>
  );
}
