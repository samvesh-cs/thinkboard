
import { useEffect } from "react";
import {
  CheckCircle2,
  AlertCircle,
  Info,
  X,
} from "lucide-react";

const toastStyles = {
  success: {
    icon: CheckCircle2,
    iconColor: "text-primary",
    borderColor: "border-l-primary",
  },
  error: {
    icon: AlertCircle,
    iconColor: "text-destructive",
    borderColor: "border-l-destructive",
  },
  info: {
    icon: Info,
    iconColor: "text-blue-400",
    borderColor: "border-l-blue-400",
  },
};

function Toast({
  message,
  description,
  type = "success",
  duration = 3000,
  onClose,
}) {
  const style = toastStyles[type] || toastStyles.success;
  const Icon = style.icon;

  useEffect(() => {
    const timer = setTimeout(() => {
      onClose();
    }, duration);

    return () => clearTimeout(timer);
  }, [duration, onClose]);

  return (
    <div
      role={type === "error" ? "alert" : "status"}
      className={`fixed right-5 top-5 z-50 flex w-[calc(100%-2.5rem)] max-w-sm items-start gap-3 rounded-lg border border-border border-l-4 ${style.borderColor} bg-card p-4 text-foreground shadow-xl animate-in slide-in-from-top-2 fade-in duration-200`}
    >
      <Icon className={`mt-0.5 size-5 shrink-0 ${style.iconColor}`} />

      <div className="min-w-0 flex-1">
        <p className="text-sm font-semibold">
          {message}
        </p>

        {description && (
          <p className="mt-1 text-sm text-muted-foreground">
            {description}
          </p>
        )}
      </div>

      <button
        type="button"
        onClick={onClose}
        aria-label="Close notification"
        className="shrink-0 rounded-md p-1 text-muted-foreground hover:bg-accent hover:text-foreground"
      >
        <X className="size-4" />
      </button>
    </div>
  );
}

export default Toast;
