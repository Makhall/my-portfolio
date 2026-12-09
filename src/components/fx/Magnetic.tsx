"use client";

import { useRef } from "react";
import { cn } from "@/lib/cn";
import { usePointerFine } from "@/hooks/usePointerFine";
import { usePrefersReducedMotion } from "@/hooks/usePrefersReducedMotion";

function clamp(value: number, min: number, max: number) {
  return Math.min(Math.max(value, min), max);
}

export function Magnetic({
  children,
  className,
  strength = 0.25,
  max = 8,
}: {
  children: React.ReactNode;
  className?: string;
  strength?: number;
  max?: number;
}) {
  const fine = usePointerFine();
  const reduced = usePrefersReducedMotion();
  const ref = useRef<HTMLSpanElement>(null);

  const enabled = fine && !reduced;

  const onEnter = () => {
    if (!enabled || !ref.current) return;
    ref.current.style.transition = "transform 80ms linear";
  };

  const onMove = (event: React.PointerEvent<HTMLSpanElement>) => {
    if (!enabled || !ref.current) return;
    const rect = event.currentTarget.getBoundingClientRect();
    const x = clamp(
      (event.clientX - (rect.left + rect.width / 2)) * strength,
      -max,
      max,
    );
    const y = clamp(
      (event.clientY - (rect.top + rect.height / 2)) * strength,
      -max,
      max,
    );
    ref.current.style.transform = `translate3d(${x}px, ${y}px, 0)`;
  };

  const onLeave = () => {
    if (!ref.current) return;
    ref.current.style.transition = "transform 220ms var(--ease-out)";
    ref.current.style.transform = "translate3d(0, 0, 0)";
  };

  return (
    <span
      ref={ref}
      className={cn("inline-flex will-change-transform", className)}
      onPointerEnter={onEnter}
      onPointerMove={onMove}
      onPointerLeave={onLeave}
    >
      {children}
    </span>
  );
}
