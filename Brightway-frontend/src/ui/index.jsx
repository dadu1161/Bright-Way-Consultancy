import { Link } from "react-router-dom";

const cx = (...parts) => parts.filter(Boolean).join(" ");

const BUTTON_STYLES = {
  primary: "bg-amber text-ink hover:brightness-95",
  dark: "bg-ink text-paper hover:bg-ink-2",
  outline: "border-[1.5px] border-ink text-ink hover:bg-ink hover:text-paper",
  ghost: "text-ink hover:bg-sand",
};

export function Button({ as: As = "button", variant = "primary", className, ...props }) {
  const base =
    "inline-flex min-h-[44px] items-center justify-center gap-2 rounded-md px-5 py-2.5 text-[15px] font-semibold transition disabled:cursor-not-allowed disabled:opacity-50";
  const extra = As === "button" ? { type: props.type || "button" } : {};
  return <As {...extra} {...props} className={cx(base, BUTTON_STYLES[variant], className)} />;
}

export function LinkButton({ to, variant = "primary", className, ...props }) {
  return <Button as={Link} to={to} variant={variant} className={className} {...props} />;
}

export function Field({ label, hint, error, htmlFor, children }) {
  return (
    <div className="flex flex-col gap-1.5">
      <label htmlFor={htmlFor} className="text-sm font-semibold">
        {label}
      </label>
      {children}
      {hint && !error && <span className="text-xs text-muted">{hint}</span>}
      {error && (
        <span className="text-xs font-medium text-red-700" role="alert">
          {error}
        </span>
      )}
    </div>
  );
}

const CONTROL =
  "w-full min-h-[44px] rounded-md border border-line bg-white px-3.5 py-2.5 text-[15px] text-ink placeholder:text-muted/70 focus:border-amber";

export const Input = ({ className, ...props }) => <input {...props} className={cx(CONTROL, className)} />;
export const Textarea = ({ className, ...props }) => <textarea rows={4} {...props} className={cx(CONTROL, className)} />;
export const Select = ({ className, children, ...props }) => (
  <select {...props} className={cx(CONTROL, className)}>
    {children}
  </select>
);

export function Card({ className, ...props }) {
  return <div {...props} className={cx("rounded-xl border border-line bg-white p-6", className)} />;
}

const BADGE_TONES = {
  neutral: "bg-sand text-ink",
  info: "bg-blue-50 text-blue-900",
  good: "bg-green-50 text-green-900",
  bad: "bg-red-50 text-red-900",
  amber: "bg-amber/20 text-amber-dark",
};

export function Badge({ tone = "neutral", children }) {
  return (
    <span className={cx("inline-flex items-center rounded-full px-2.5 py-1 text-xs font-semibold", BADGE_TONES[tone])}>
      {children}
    </span>
  );
}

const NOTICE_TONES = {
  info: "border-line bg-sand text-ink",
  error: "border-red-200 bg-red-50 text-red-900",
  success: "border-green-200 bg-green-50 text-green-900",
};

export function Notice({ tone = "info", title, children }) {
  return (
    <div role={tone === "error" ? "alert" : "status"} className={cx("rounded-lg border px-4 py-3 text-sm", NOTICE_TONES[tone])}>
      {title && <p className="font-semibold">{title}</p>}
      <div>{children}</div>
    </div>
  );
}

export function Spinner({ label = "Loading" }) {
  return (
    <div className="flex items-center gap-3 py-10 text-muted" role="status">
      <span className="h-5 w-5 animate-spin rounded-full border-2 border-line border-t-amber" />
      <span className="text-sm">{label}…</span>
    </div>
  );
}

export function EmptyState({ title, children, action }) {
  return (
    <div className="rounded-xl border border-dashed border-line bg-white px-6 py-12 text-center">
      <h3 className="text-xl font-semibold">{title}</h3>
      {children && <p className="mx-auto mt-2 max-w-md text-muted">{children}</p>}
      {action && <div className="mt-5 flex justify-center">{action}</div>}
    </div>
  );
}

export function PageHeader({ title, children }) {
  return (
    <div className="mb-8">
      <h1 className="text-4xl font-bold tracking-tight md:text-5xl">{title}</h1>
      {children && <p className="mt-3 max-w-2xl text-lg text-muted">{children}</p>}
    </div>
  );
}

export function Logo({ light = false }) {
  return (
    <span className="inline-flex items-center gap-2.5">
      <svg width="28" height="28" viewBox="0 0 32 32" aria-hidden="true">
        <path d="M4 26L16 4l12 22z" fill="#E39B1B" />
        <path d="M16 14l5 12H11z" fill={light ? "#14213D" : "#FBF8F2"} />
      </svg>
      <span className="font-display text-[22px] font-bold tracking-tight">BrightWay</span>
    </span>
  );
}
