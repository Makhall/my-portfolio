"use client";

import Link from "next/link";
import { useRef } from "react";
import { cn } from "@/lib/cn";
import { usePointerFine } from "@/hooks/usePointerFine";
import { usePrefersReducedMotion } from "@/hooks/usePrefersReducedMotion";

function clamp(value: number, min: number, max: number) {
  return Math.min(Math.max(value, min), max);
}

export function TiltCard({
  href,
  children,
  className,
  ariaLabel,
}: {
  href: string;
  children: React.ReactNode;
  className?: string;
  ariaLabel?: string;
}) {
  const fine = usePointerFine();
  const reduced = usePrefersReducedMotion();
  const ref = useRef<HTMLAnchorElement>(null);
  const rect = useRef<DOMRect | null>(null);
  const enabled = fine && !reduced;

  const onEnter = () => {
    if (!enabled || !ref.current) return;
    rect.current = ref.current.getBoundingClientRect();
    ref.current.style.transition = "transform 80ms linear";
  };

  const onMove = (event: React.PointerEvent<HTMLAnchorElement>) => {
    if (!enabled || !ref.current) return;
    const bounds = rect.current ?? ref.current.getBoundingClientRect();
    const px = clamp((event.clientX - bounds.left) / bounds.width - 0.5, -0.5, 0.5);
    const py = clamp((event.clientY - bounds.top) / bounds.height - 0.5, -0.5, 0.5);
    const rotateX = -py * 6;
    const rotateY = px * 6;

    ref.current.style.transform = `perspective(900px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) translateY(-4px)`;
    ref.current.style.setProperty(
      "--spot-x",
      `${event.clientX - bounds.left}px`,
    );
    ref.current.style.setProperty(
      "--spot-y",
      `${event.clientY - bounds.top}px`,
    );
  };

  const onLeave = () => {
    if (!ref.current) return;
    ref.current.style.transition = "transform 300ms var(--ease-out)";
    ref.current.style.transform =
      "perspective(900px) rotateX(0deg) rotateY(0deg) translateY(0)";
    rect.current = null;
  };

  return (
    <Link
      ref={ref}
      href={href}
      aria-label={ariaLabel}
      className={cn("group relative block [transform-style:preserve-3d]", className)}
      data-cursor="view"
      onPointerEnter={onEnter}
      onPointerMove={onMove}
      onPointerLeave={onLeave}
      onFocus={() => {
        if (!ref.current) return;
        ref.current.style.transition = "transform 220ms var(--ease-out)";
      }}
    >
      {children}
    </Link>
  );
}
