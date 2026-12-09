"use client";

import { useEffect, useState } from "react";
import { usePrefersReducedMotion } from "@/hooks/usePrefersReducedMotion";

const PROGRESS_MS = 1000;
const TOTAL_MS = 1500;

export function PageLoadOverlay() {
  const reduced = usePrefersReducedMotion();
  const [progress, setProgress] = useState(0);
  const [done, setDone] = useState(false);

  useEffect(() => {
    if (reduced) return;

    const root = document.documentElement;
    const previousOverflow = root.style.overflow;
    root.style.overflow = "hidden";

    const startedAt = performance.now();
    let frame = 0;

    const tick = (now: number) => {
      const elapsed = now - startedAt;
      const next = Math.min(100, Math.round((elapsed / PROGRESS_MS) * 100));
      setProgress(next);

      if (elapsed < TOTAL_MS) {
        frame = requestAnimationFrame(tick);
        return;
      }

      root.style.overflow = previousOverflow;
      setDone(true);
    };

    frame = requestAnimationFrame(tick);

    return () => {
      cancelAnimationFrame(frame);
      root.style.overflow = previousOverflow;
    };
  }, [reduced]);

  if (reduced || done) return null;

  const status =
    progress < 35
      ? "Loading portfolio"
      : progress < 75
        ? "Preparing view"
        : "Ready";

  return (
    <div className="page-loader" aria-hidden="true">
      <div className="page-loader-grid" />
      <div className="page-loader-glow" />

      <div className="page-loader-inner">
        <p className="text-[58px] font-bold leading-none tracking-[-0.06em] text-ink">
          SQM
        </p>

        <div className="mt-10 w-[260px] max-w-[70vw]">
          <div className="flex items-center justify-between gap-4">
            <span className="font-mono text-[10px] font-medium uppercase tracking-[0.18em] text-ink-3">
              {status}
            </span>
            <span className="font-mono text-[10px] tabular-nums text-accent">
              {String(progress).padStart(2, "0")}%
            </span>
          </div>

          <div className="mt-3 h-[2px] overflow-hidden rounded-full bg-[var(--line-strong)]">
            <div
              className="h-full rounded-full origin-left gradient-brand transition-[width] duration-100 ease-linear"
              style={{ width: `${progress}%` }}
            />
          </div>
        </div>
      </div>

      <div className="page-loader-edge" />
    </div>
  );
}
