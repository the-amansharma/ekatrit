import type { ButtonHTMLAttributes, ReactNode } from "react";
import { cn } from "@/lib/utils";

export function Paper({
  children,
  className,
  tone = "paper",
}: {
  children: ReactNode;
  className?: string;
  tone?: "paper" | "plaque" | "memorial";
}) {
  return (
    <section
      className={cn(
        "relative z-[2] overflow-hidden rounded-[var(--radius)] p-[clamp(1.15rem,4.5vw,1.55rem)] @container",
        tone === "paper" && "bg-card shadow-soft",
        tone === "plaque" && "plaque",
        tone === "memorial" && "memorial",
        className,
      )}
    >
      {tone === "plaque" && (
        <span aria-hidden className="shimmer-sweep pointer-events-none absolute inset-0" />
      )}
      <div className="relative z-[1]">{children}</div>
    </section>
  );
}

export function FieldLabel({ children }: { children: ReactNode }) {
  return (
    <label className="text-[11px] font-medium uppercase tracking-[0.14em] text-muted-foreground">
      {children}
    </label>
  );
}

export function Chip({
  active,
  children,
  onClick,
}: {
  active?: boolean;
  children: ReactNode;
  onClick?: () => void;
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      className={cn(
        "hit shrink-0 rounded-md px-4 text-sm font-medium transition-colors",
        active ? "bg-primary text-primary-foreground" : "bg-card text-muted-foreground shadow-soft",
      )}
    >
      {children}
    </button>
  );
}

export function PillButton({
  className,
  children,
  ...props
}: ButtonHTMLAttributes<HTMLButtonElement>) {
  return (
    <button
      className={cn(
        "hit inline-flex items-center justify-center rounded-[1.05rem] bg-primary px-6 text-sm font-semibold text-primary-foreground shadow-soft",
        className,
      )}
      {...props}
    >
      {children}
    </button>
  );
}
