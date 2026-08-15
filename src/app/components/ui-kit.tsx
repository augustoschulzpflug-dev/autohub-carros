import {
  createContext,
  useContext,
  useState,
  useEffect,
  useCallback,
  type ReactNode,
  type ButtonHTMLAttributes,
  type InputHTMLAttributes,
} from "react";
import { Link } from "react-router";
import { ChevronRight, Loader2, X, CheckCircle2, AlertTriangle, Info, XCircle } from "lucide-react";

/* ============================================================
   AUTOHUB Design System — reusable primitives with variants
   ============================================================ */

function cx(...parts: Array<string | false | null | undefined>) {
  return parts.filter(Boolean).join(" ");
}

/* ---------- Decorative background glow orbs ---------- */
export function GlowField() {
  return (
    <div className="pointer-events-none absolute inset-0 overflow-hidden">
      <div className="glow-orb h-[420px] w-[420px] -left-40 -top-32" style={{ background: "#3B6EFF" }} />
      <div className="glow-orb h-[360px] w-[360px] right-0 top-24" style={{ background: "#00D4FF", opacity: 0.28 }} />
      <div className="glow-orb h-[300px] w-[300px] left-1/3 bottom-0" style={{ background: "#8B7BFF", opacity: 0.22 }} />
    </div>
  );
}

/* ---------- Glass Card ---------- */
export function GlassCard({
  children,
  className,
  hover = false,
  as: As = "div",
  ...rest
}: {
  children: ReactNode;
  className?: string;
  hover?: boolean;
  as?: any;
} & Record<string, any>) {
  return (
    <As
      className={cx("glass rounded-2xl", hover && "card-hover", className)}
      {...rest}
    >
      {children}
    </As>
  );
}

/* ---------- Section / Page heading ---------- */
export function SectionHeading({
  eyebrow,
  title,
  description,
  right,
}: {
  eyebrow?: string;
  title: ReactNode;
  description?: ReactNode;
  right?: ReactNode;
}) {
  return (
    <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
      <div>
        {eyebrow && (
          <div className="mb-2 inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.18em] text-[var(--accent)]">
            <span className="h-1.5 w-1.5 rounded-full bg-[var(--accent)]" />
            {eyebrow}
          </div>
        )}
        <h1 className="text-gradient">{title}</h1>
        {description && <p className="mt-2 max-w-2xl text-muted-foreground">{description}</p>}
      </div>
      {right && <div className="shrink-0">{right}</div>}
    </div>
  );
}

/* ---------- Button ---------- */
type ButtonVariant = "primary" | "secondary" | "ghost" | "danger";
type ButtonSize = "sm" | "md" | "lg";

const btnBase =
  "relative inline-flex items-center justify-center gap-2 rounded-xl font-semibold transition-all duration-200 focus:outline-none focus-visible:ring-2 focus-visible:ring-[var(--ring)] focus-visible:ring-offset-2 focus-visible:ring-offset-[var(--background)] disabled:cursor-not-allowed disabled:opacity-45 active:scale-[0.98]";

const btnVariants: Record<ButtonVariant, string> = {
  primary:
    "text-white accent-gradient shadow-[0_10px_30px_-10px_rgba(59,110,255,0.7)] hover:shadow-[0_14px_40px_-10px_rgba(0,212,255,0.65)]",
  secondary:
    "glass-strong text-foreground hover:border-[var(--border-strong)] hover:bg-white/[0.06]",
  ghost:
    "text-muted-foreground hover:bg-white/[0.05] hover:text-foreground",
  danger:
    "text-white bg-[var(--destructive)] hover:brightness-110 shadow-[0_10px_30px_-12px_rgba(255,77,94,0.7)]",
};

const btnSizes: Record<ButtonSize, string> = {
  sm: "h-9 px-3.5 text-sm",
  md: "h-11 px-5 text-sm",
  lg: "h-12 px-7 text-base",
};

export function Button({
  variant = "primary",
  size = "md",
  loading = false,
  icon,
  children,
  className,
  disabled,
  ...rest
}: {
  variant?: ButtonVariant;
  size?: ButtonSize;
  loading?: boolean;
  icon?: ReactNode;
} & ButtonHTMLAttributes<HTMLButtonElement>) {
  return (
    <button
      className={cx(btnBase, btnVariants[variant], btnSizes[size], className)}
      disabled={disabled || loading}
      {...rest}
    >
      {loading ? <Loader2 size={16} className="animate-spin" /> : icon}
      {children}
    </button>
  );
}

/* ---------- Badge (severity + status variants) ---------- */
type BadgeTone = "neutral" | "primary" | "accent" | "high" | "medium" | "low" | "success" | "warning" | "danger";

const badgeTones: Record<BadgeTone, string> = {
  neutral: "bg-white/[0.06] text-muted-foreground border-white/10",
  primary: "bg-[rgba(59,110,255,0.14)] text-[#9FC0FF] border-[rgba(59,110,255,0.3)]",
  accent: "bg-[rgba(0,212,255,0.12)] text-[#7EE9FF] border-[rgba(0,212,255,0.3)]",
  high: "bg-[rgba(255,77,94,0.14)] text-[#FF98A2] border-[rgba(255,77,94,0.32)]",
  medium: "bg-[rgba(255,176,32,0.14)] text-[#FFD27A] border-[rgba(255,176,32,0.32)]",
  low: "bg-[rgba(34,211,154,0.14)] text-[#7FE8C6] border-[rgba(34,211,154,0.32)]",
  success: "bg-[rgba(34,211,154,0.14)] text-[#7FE8C6] border-[rgba(34,211,154,0.32)]",
  warning: "bg-[rgba(255,176,32,0.14)] text-[#FFD27A] border-[rgba(255,176,32,0.32)]",
  danger: "bg-[rgba(255,77,94,0.14)] text-[#FF98A2] border-[rgba(255,77,94,0.32)]",
};

export function Badge({
  tone = "neutral",
  children,
  icon,
  className,
}: {
  tone?: BadgeTone;
  children: ReactNode;
  icon?: ReactNode;
  className?: string;
}) {
  return (
    <span
      className={cx(
        "inline-flex items-center gap-1.5 rounded-full border px-2.5 py-1 text-xs font-semibold",
        badgeTones[tone],
        className
      )}
    >
      {icon}
      {children}
    </span>
  );
}

/* ---------- KPI / Stat card ---------- */
export function StatCard({
  label,
  value,
  sub,
  icon,
  trend,
}: {
  label: string;
  value: ReactNode;
  sub?: ReactNode;
  icon?: ReactNode;
  trend?: { value: string; positive?: boolean };
}) {
  return (
    <GlassCard hover className="p-5">
      <div className="flex items-start justify-between">
        <p className="text-sm text-muted-foreground">{label}</p>
        {icon && (
          <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-[rgba(59,110,255,0.12)] text-[var(--primary)]">
            {icon}
          </span>
        )}
      </div>
      <div className="mt-3 text-3xl font-bold tracking-tight">{value}</div>
      <div className="mt-1 flex items-center gap-2">
        {sub && <span className="text-xs text-muted-foreground">{sub}</span>}
        {trend && (
          <span className={cx("text-xs font-semibold", trend.positive ? "text-[var(--success)]" : "text-[var(--destructive)]")}>
            {trend.positive ? "▲" : "▼"} {trend.value}
          </span>
        )}
      </div>
    </GlassCard>
  );
}

/* ---------- Progress bar ---------- */
export function Progress({ value, tone = "primary", label }: { value: number; tone?: "primary" | "success" | "warning" | "danger"; label?: string }) {
  const colors: Record<string, string> = {
    primary: "linear-gradient(90deg,#3B6EFF,#00D4FF)",
    success: "linear-gradient(90deg,#22D39A,#00D4FF)",
    warning: "linear-gradient(90deg,#FFB020,#FF7A45)",
    danger: "linear-gradient(90deg,#FF4D5E,#FF7A45)",
  };
  return (
    <div>
      {label && (
        <div className="mb-1.5 flex items-center justify-between text-xs text-muted-foreground">
          <span>{label}</span>
          <span className="font-mono font-semibold text-foreground">{Math.round(value)}%</span>
        </div>
      )}
      <div className="h-2 w-full overflow-hidden rounded-full bg-white/[0.06]">
        <div
          className="h-full rounded-full transition-all duration-700"
          style={{ width: `${Math.min(100, Math.max(0, value))}%`, background: colors[tone] }}
        />
      </div>
    </div>
  );
}

/* ---------- Input ---------- */
export function Input({ icon, className, ...rest }: { icon?: ReactNode } & InputHTMLAttributes<HTMLInputElement>) {
  return (
    <div className="relative">
      {icon && <span className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 text-muted-foreground">{icon}</span>}
      <input
        className={cx(
          "h-11 w-full rounded-xl border border-border bg-[var(--input)] text-foreground placeholder:text-muted-foreground",
          "px-4 transition-all focus:outline-none focus:border-[rgba(59,110,255,0.5)] focus:ring-2 focus:ring-[rgba(59,110,255,0.25)]",
          icon && "pl-10",
          className
        )}
        {...rest}
      />
    </div>
  );
}

/* ---------- Tabs ---------- */
export function Tabs({
  tabs,
  active,
  onChange,
}: {
  tabs: { id: string; label: string; icon?: ReactNode }[];
  active: string;
  onChange: (id: string) => void;
}) {
  return (
    <div className="inline-flex flex-wrap gap-1 rounded-2xl border border-border bg-white/[0.03] p-1">
      {tabs.map((t) => {
        const isActive = t.id === active;
        return (
          <button
            key={t.id}
            onClick={() => onChange(t.id)}
            className={cx(
              "inline-flex items-center gap-2 rounded-xl px-4 py-2 text-sm font-semibold transition-all",
              isActive
                ? "accent-gradient text-white shadow-[0_8px_24px_-10px_rgba(59,110,255,0.7)]"
                : "text-muted-foreground hover:text-foreground hover:bg-white/[0.04]"
            )}
          >
            {t.icon}
            {t.label}
          </button>
        );
      })}
    </div>
  );
}

/* ---------- Breadcrumbs ---------- */
export function Breadcrumbs({ items }: { items: { label: string; to?: string }[] }) {
  return (
    <nav className="mb-6 flex items-center gap-1.5 text-sm text-muted-foreground">
      {items.map((item, i) => (
        <span key={i} className="flex items-center gap-1.5">
          {item.to ? (
            <Link to={item.to} className="transition-colors hover:text-foreground">
              {item.label}
            </Link>
          ) : (
            <span className="text-foreground">{item.label}</span>
          )}
          {i < items.length - 1 && <ChevronRight size={14} className="opacity-50" />}
        </span>
      ))}
    </nav>
  );
}

/* ---------- Toggle switch ---------- */
export function Toggle({ checked, onChange, label }: { checked: boolean; onChange: (v: boolean) => void; label?: string }) {
  return (
    <button
      type="button"
      role="switch"
      aria-checked={checked}
      onClick={() => onChange(!checked)}
      className="inline-flex items-center gap-3"
    >
      <span
        className={cx(
          "relative h-6 w-11 rounded-full transition-colors",
          checked ? "accent-gradient" : "bg-[var(--switch-background)]"
        )}
      >
        <span
          className={cx(
            "absolute top-0.5 h-5 w-5 rounded-full bg-white shadow transition-transform",
            checked ? "translate-x-[22px]" : "translate-x-0.5"
          )}
        />
      </span>
      {label && <span className="text-sm text-foreground">{label}</span>}
    </button>
  );
}

/* ---------- Modal ---------- */
export function Modal({
  open,
  onClose,
  title,
  children,
  footer,
}: {
  open: boolean;
  onClose: () => void;
  title?: ReactNode;
  children: ReactNode;
  footer?: ReactNode;
}) {
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && onClose();
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open, onClose]);

  if (!open) return null;
  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
      <div className="absolute inset-0 bg-black/70 backdrop-blur-sm" onClick={onClose} />
      <div className="glass-strong relative z-10 w-full max-w-lg rounded-2xl p-6 shadow-2xl">
        {title && (
          <div className="mb-4 flex items-center justify-between">
            <h3>{title}</h3>
            <button onClick={onClose} className="rounded-lg p-1 text-muted-foreground transition-colors hover:bg-white/10 hover:text-foreground">
              <X size={18} />
            </button>
          </div>
        )}
        <div>{children}</div>
        {footer && <div className="mt-6 flex justify-end gap-3">{footer}</div>}
      </div>
    </div>
  );
}

/* ---------- Tooltip ---------- */
export function Tooltip({ label, children }: { label: string; children: ReactNode }) {
  return (
    <span className="group/tt relative inline-flex">
      {children}
      <span className="pointer-events-none absolute bottom-full left-1/2 z-50 mb-2 -translate-x-1/2 whitespace-nowrap rounded-lg border border-border bg-[var(--background-elevated)] px-2.5 py-1 text-xs text-foreground opacity-0 shadow-xl transition-opacity group-hover/tt:opacity-100">
        {label}
      </span>
    </span>
  );
}

/* ---------- Toast system ---------- */
type Toast = { id: number; message: string; tone: "success" | "error" | "info" | "warning" };
const ToastCtx = createContext<{ push: (t: Omit<Toast, "id">) => void }>({ push: () => {} });
export const useToast = () => useContext(ToastCtx);

const toastIcons = {
  success: <CheckCircle2 size={18} className="text-[var(--success)]" />,
  error: <XCircle size={18} className="text-[var(--destructive)]" />,
  info: <Info size={18} className="text-[var(--primary)]" />,
  warning: <AlertTriangle size={18} className="text-[var(--warning)]" />,
};

export function ToastProvider({ children }: { children: ReactNode }) {
  const [toasts, setToasts] = useState<Toast[]>([]);
  const push = useCallback((t: Omit<Toast, "id">) => {
    const id = Date.now() + Math.random();
    setToasts((prev) => [...prev, { ...t, id }]);
    setTimeout(() => setToasts((prev) => prev.filter((x) => x.id !== id)), 4000);
  }, []);
  return (
    <ToastCtx.Provider value={{ push }}>
      {children}
      <div className="fixed bottom-6 right-6 z-[200] flex flex-col gap-2">
        {toasts.map((t) => (
          <div
            key={t.id}
            className="glass-strong flex items-center gap-3 rounded-xl px-4 py-3 text-sm shadow-2xl animate-[slideIn_0.2s_ease]"
          >
            {toastIcons[t.tone]}
            <span className="text-foreground">{t.message}</span>
          </div>
        ))}
      </div>
    </ToastCtx.Provider>
  );
}

/* ---------- Avatar ---------- */
export function Avatar({ name, className }: { name: string; className?: string }) {
  const initials = name
    .split(/\s+/)
    .map((w) => w[0])
    .slice(0, 2)
    .join("")
    .toUpperCase();
  return (
    <span
      className={cx(
        "inline-flex items-center justify-center rounded-full accent-gradient text-sm font-bold text-white",
        className || "h-10 w-10"
      )}
    >
      {initials}
    </span>
  );
}
