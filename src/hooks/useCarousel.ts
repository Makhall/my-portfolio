"use client";

import { useCallback, useEffect, useState } from "react";
import { usePrefersReducedMotion } from "@/hooks/usePrefersReducedMotion";

function clamp(value: number, min: number, max: number) {
  return Math.min(Math.max(value, min), max);
}

export function useCarousel(count: number) {
  const [node, setNode] = useState<HTMLDivElement | null>(null);
  const [canPrev, setCanPrev] = useState(false);
  const [canNext, setCanNext] = useState(false);
  const [active, setActive] = useState(0);
  const reduced = usePrefersReducedMotion();

  const ref = useCallback((element: HTMLDivElement | null) => {
    setNode(element);
  }, []);

  const update = useCallback(() => {
    if (!node) return;

    const max = node.scrollWidth - node.clientWidth;
    const x = node.scrollLeft;
    const first = node.firstElementChild as HTMLElement | null;
    const step = first ? first.getBoundingClientRect().width + 16 : 1;

    setCanPrev(x > 4);
    setCanNext(x < max - 4);
    setActive(clamp(Math.round(x / step), 0, Math.max(0, count - 1)));
  }, [count, node]);

  useEffect(() => {
    if (!node) return;

    let frame: number | null = null;
    const schedule = () => {
      if (frame !== null) return;
      frame = requestAnimationFrame(() => {
        update();
        frame = null;
      });
    };

    const initial = requestAnimationFrame(update);
    node.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", schedule, { passive: true });

    let observer: ResizeObserver | null = null;
    if ("ResizeObserver" in window) {
      observer = new ResizeObserver(schedule);
      observer.observe(node);
    }

    return () => {
      cancelAnimationFrame(initial);
      if (frame !== null) cancelAnimationFrame(frame);
      node.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", schedule);
      observer?.disconnect();
    };
  }, [node, update]);

  const stepSize = () => {
    const first = node?.firstElementChild as HTMLElement | null;
    return first ? first.getBoundingClientRect().width + 16 : 320;
  };

  const scrollToIndex = (index: number) => {
    if (!node) return;
    const target = clamp(index, 0, Math.max(0, count - 1));
    node.scrollTo({
      left: target * stepSize(),
      behavior: reduced ? "auto" : "smooth",
    });
  };

  const prev = () => {
    if (!node) return;
    const current = Math.round(node.scrollLeft / stepSize());
    scrollToIndex(current - 1);
  };

  const next = () => {
    if (!node) return;
    const current = Math.round(node.scrollLeft / stepSize());
    scrollToIndex(current + 1);
  };

  return { ref, canPrev, canNext, active, prev, next, goTo: scrollToIndex };
}
