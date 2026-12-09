"use client";

import { useEffect, useRef } from "react";
import { cn } from "@/lib/cn";
import { usePrefersReducedMotion } from "@/hooks/usePrefersReducedMotion";

export function Parallax({
  children,
  className,
  strength = 0.02,
}: {
  children: React.ReactNode;
  className?: string;
  strength?: number;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const reduced = usePrefersReducedMotion();

  useEffect(() => {
    if (reduced) return;
    if (!window.matchMedia("(min-width: 1024px)").matches) return;

    let frame: number | null = null;
    const update = () => {
      const node = ref.current;
      if (!node) return;
      const offset = Math.max(-12, Math.min(12, window.scrollY * strength));
      node.style.transform = `translate3d(0, ${offset}px, 0)`;
      frame = null;
    };

    const onScroll = () => {
      if (frame !== null) return;
      frame = requestAnimationFrame(update);
    };

    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", onScroll);
      if (frame) cancelAnimationFrame(frame);
    };
  }, [reduced, strength]);

  return (
    <div ref={ref} className={cn("will-change-transform", className)} aria-hidden="true">
      {children}
    </div>
  );
}
