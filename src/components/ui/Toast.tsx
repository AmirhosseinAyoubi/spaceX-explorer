"use client";

import {
  createContext,
  useCallback,
  useContext,
  useState,
  useRef,
  type ReactNode,
} from "react";
import clsx from "clsx";
import { XMarkIcon } from "@heroicons/react/24/outline";
import {
  CheckCircleIcon,
  ExclamationTriangleIcon,
  InformationCircleIcon,
  XCircleIcon,
} from "@heroicons/react/24/solid";
import { IconButton } from "./IconButton";
import { Text } from "./Typography";

type ToastVariant = "success" | "error" | "warning" | "info";

interface Toast {
  id: string;
  message: string;
  variant: ToastVariant;
}

interface ToastContextValue {
  toast: (message: string, variant?: ToastVariant) => void;
  success: (message: string) => void;
  error: (message: string) => void;
  warning: (message: string) => void;
  info: (message: string) => void;
}

const ToastContext = createContext<ToastContextValue | null>(null);

const TOAST_DURATION = 5000;

const variantConfig: Record<
  ToastVariant,
  { icon: typeof CheckCircleIcon; containerClass: string }
> = {
  success: {
    icon: CheckCircleIcon,
    containerClass: "border-success/30 bg-success/10",
  },
  error: {
    icon: XCircleIcon,
    containerClass: "border-danger/30 bg-danger/10",
  },
  warning: {
    icon: ExclamationTriangleIcon,
    containerClass: "border-warning/30 bg-warning/10",
  },
  info: {
    icon: InformationCircleIcon,
    containerClass: "border-brand/30 bg-brand/10",
  },
};

const variantIconColor: Record<ToastVariant, string> = {
  success: "text-success",
  error: "text-danger",
  warning: "text-warning",
  info: "text-brand",
};

function ToastItem({
  toast: t,
  onDismiss,
}: {
  toast: Toast;
  onDismiss: (id: string) => void;
}) {
  const { icon: Icon, containerClass } = variantConfig[t.variant];

  return (
    <div
      role="alert"
      aria-live="assertive"
      className={clsx(
        "flex items-start gap-3 rounded-lg border px-4 py-3 shadow-lg backdrop-blur-sm",
        "animate-in slide-in-from-right duration-300",
        containerClass,
      )}
    >
      <Icon
        className={clsx("h-5 w-5 shrink-0 mt-0.5", variantIconColor[t.variant])}
        aria-hidden="true"
      />
      <Text size="sm" className="flex-1">
        {t.message}
      </Text>
      <IconButton
        icon={<XMarkIcon />}
        label="Dismiss"
        size="sm"
        variant="ghost"
        onClick={() => onDismiss(t.id)}
      />
    </div>
  );
}

export function ToastProvider({ children }: { children: ReactNode }) {
  const [toasts, setToasts] = useState<Toast[]>([]);
  const counterRef = useRef(0);

  const dismiss = useCallback((id: string) => {
    setToasts((prev) => prev.filter((t) => t.id !== id));
  }, []);

  const addToast = useCallback(
    (message: string, variant: ToastVariant = "info") => {
      const id = `toast-${++counterRef.current}`;
      setToasts((prev) => [...prev, { id, message, variant }]);
      setTimeout(() => dismiss(id), TOAST_DURATION);
    },
    [dismiss],
  );

  const value: ToastContextValue = {
    toast: addToast,
    success: useCallback((m: string) => addToast(m, "success"), [addToast]),
    error: useCallback((m: string) => addToast(m, "error"), [addToast]),
    warning: useCallback((m: string) => addToast(m, "warning"), [addToast]),
    info: useCallback((m: string) => addToast(m, "info"), [addToast]),
  };

  return (
    <ToastContext.Provider value={value}>
      {children}
      <div
        aria-label="Notifications"
        className="fixed bottom-4 right-4 z-[100] flex flex-col gap-2 w-full max-w-sm"
      >
        {toasts.map((t) => (
          <ToastItem key={t.id} toast={t} onDismiss={dismiss} />
        ))}
      </div>
    </ToastContext.Provider>
  );
}

export function useToast(): ToastContextValue {
  const ctx = useContext(ToastContext);
  if (!ctx) {
    throw new Error("useToast must be used within a ToastProvider");
  }
  return ctx;
}
