import { cn } from "@/lib/cn";

type BadgeProps = {
  children: React.ReactNode;
  className?: string;
  tone?: "default" | "accent";
};

export function Badge({ children, className, tone = "default" }: BadgeProps) {
  return (
    <span
      className={cn(
        "inline-flex items-center gap-2 rounded-full border px-3.5 py-2 text-xs font-medium",
        tone === "accent"
          ? "border-[color-mix(in_srgb,var(--accent-2)_30%,transparent)] bg-[color-mix(in_srgb,var(--accent-2)_8%,transparent)] text-[var(--accent-2)]"
          : "border-line bg-surface text-ink-2 shadow-[var(--shadow-card)]",
        className,
      )}
    >
      <span className="relative flex size-1.5">
        <span className="relative inline-flex size-1.5 rounded-full bg-success shadow-[0_0_8px_var(--success)]" />
      </span>
      {children}
    </span>
  );
}
