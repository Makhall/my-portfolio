import { cn } from "@/lib/cn";

type SectionHeadingProps = {
  eyebrow: string;
  title: string;
  intro?: string;
  className?: string;
  align?: "left" | "split";
};

export function SectionHeading({
  eyebrow,
  title,
  intro,
  className,
  align = "split",
}: SectionHeadingProps) {
  return (
    <div
      className={cn(
        "flex flex-col gap-8 md:flex-row md:items-end md:justify-between",
        className,
      )}
    >
      <div className="max-w-[640px]">
        <p className="eyebrow">{eyebrow}</p>
        <h2 className="text-h2 mt-6 text-ink">{title}</h2>
      </div>
      {intro ? (
        <p
          className={cn(
            "max-w-[420px] text-sm leading-6 text-ink-2",
            align === "left" && "max-w-[500px]",
          )}
        >
          {intro}
        </p>
      ) : null}
    </div>
  );
}
