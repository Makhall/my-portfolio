"use client";

import { ChevronLeft, ChevronRight } from "lucide-react";
import { cn } from "@/lib/cn";

type CarouselArrowsProps = {
  canPrev: boolean;
  canNext: boolean;
  onPrev: () => void;
  onNext: () => void;
  prevLabel: string;
  nextLabel: string;
  className?: string;
};

export function CarouselArrows({
  canPrev,
  canNext,
  onPrev,
  onNext,
  prevLabel,
  nextLabel,
  className,
}: CarouselArrowsProps) {
  const buttonClass =
    "flex size-11 items-center justify-center rounded-full border border-line bg-[var(--glass)] text-ink transition-[border-color,background-color,opacity,transform] duration-200 hover:border-line-strong hover:bg-[var(--glass-strong)] active:scale-95 disabled:pointer-events-none disabled:opacity-35";

  return (
    <div className={cn("flex items-center gap-2 md:hidden", className)}>
      <button
        type="button"
        aria-label={prevLabel}
        data-cursor="link"
        disabled={!canPrev}
        onClick={onPrev}
        className={buttonClass}
      >
        <ChevronLeft size={18} strokeWidth={1.8} />
      </button>
      <button
        type="button"
        aria-label={nextLabel}
        data-cursor="link"
        disabled={!canNext}
        onClick={onNext}
        className={buttonClass}
      >
        <ChevronRight size={18} strokeWidth={1.8} />
      </button>
    </div>
  );
}

type CarouselDotsProps = {
  count: number;
  active: number;
  onSelect: (index: number) => void;
  label: string;
};

export function CarouselDots({
  count,
  active,
  onSelect,
  label,
}: CarouselDotsProps) {
  return (
    <div
      role="group"
      aria-label={`${label} pagination`}
      className="mt-4 flex items-center justify-center gap-1 md:hidden"
    >
      {Array.from({ length: count }, (_, index) => {
        const isActive = index === active;
        return (
          <button
            key={index}
            type="button"
            aria-label={`Go to ${label} ${index + 1}`}
            aria-current={isActive ? "true" : undefined}
            data-cursor="link"
            onClick={() => onSelect(index)}
            className="flex size-6 items-center justify-center rounded-full"
          >
            <span
              className={cn(
                "block h-2 rounded-full transition-all duration-200",
                isActive ? "w-5 bg-accent" : "w-2 bg-line-strong",
              )}
            />
          </button>
        );
      })}
    </div>
  );
}
