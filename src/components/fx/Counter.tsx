"use client";

import { useEffect, useRef, useState } from "react";
import { useInViewOnce } from "@/hooks/useInViewOnce";
import { usePrefersReducedMotion } from "@/hooks/usePrefersReducedMotion";

function format(value: number, decimals: number) {
  return value.toFixed(decimals);
}

export function Counter({
  value,
  decimals = 0,
  prefix = "",
  suffix = "",
  className,
}: {
  value: number;
  decimals?: number;
  prefix?: string;
  suffix?: string;
  className?: string;
}) {
  const finalValue = `${prefix}${format(value, decimals)}${suffix}`;
  const [display, setDisplay] = useState(finalValue);
  const reduced = usePrefersReducedMotion();
  const { ref, inView } = useInViewOnce<HTMLSpanElement>({ threshold: 0.4 });
  const raf = useRef<number | null>(null);

  useEffect(() => {
    if (!inView) return;

    if (reduced) {
      return;
    }

    const duration = 1200;
    const start = performance.now();
    const from = 0;
    const to = value;

    const tick = (now: number) => {
      const progress = Math.min((now - start) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      const current = from + (to - from) * eased;
      setDisplay(`${prefix}${format(current, decimals)}${suffix}`);

      if (progress < 1) {
        raf.current = requestAnimationFrame(tick);
      } else {
        setDisplay(finalValue);
      }
    };

    raf.current = requestAnimationFrame(tick);
    return () => {
      if (raf.current) cancelAnimationFrame(raf.current);
    };
  }, [decimals, finalValue, inView, prefix, reduced, suffix, value]);

  return (
    <span
      ref={ref}
      className={className}
      aria-label={finalValue}
      style={{ fontVariantNumeric: "tabular-nums" }}
    >
      <span aria-hidden="true">{display}</span>
    </span>
  );
}
