"use client";

import { useEffect, useRef } from "react";
import { usePointerFine } from "@/hooks/usePointerFine";
import { usePrefersReducedMotion } from "@/hooks/usePrefersReducedMotion";

type CursorMode = "default" | "link" | "view" | "text";

export function CustomCursor() {
  const fine = usePointerFine();
  const reduced = usePrefersReducedMotion();
  const rootRef = useRef<HTMLDivElement>(null);
  const dotRef = useRef<HTMLDivElement>(null);
  const followRef = useRef<HTMLDivElement>(null);
  const target = useRef({ x: 0, y: 0 });
  const ring = useRef({ x: 0, y: 0 });
  const raf = useRef<number | null>(null);
  const visible = useRef(false);

  useEffect(() => {
    if (!fine || reduced) return;
    const root = rootRef.current;
    const dot = dotRef.current;
    const follow = followRef.current;
    if (!root || !dot || !follow) return;

    document.documentElement.classList.add("has-custom-cursor");

    const setMode = (mode: CursorMode) => {
      root.dataset.mode = mode;
    };

    const show = (showCursor: boolean) => {
      visible.current = showCursor;
      root.dataset.visible = String(showCursor);
    };

    const onMove = (event: PointerEvent) => {
      const x = event.clientX;
      const y = event.clientY;
      target.current = { x, y };

      dot.style.transform = `translate3d(${x}px, ${y}px, 0) translate(-50%, -50%)`;

      const element = event.target instanceof Element ? event.target : null;
      const interactive = element?.closest<HTMLElement>("[data-cursor]");
      const textField = element?.closest(
        "input, textarea, select, [contenteditable='true']",
      );

      if (textField) setMode("text");
      else if (interactive?.dataset.cursor === "view") setMode("view");
      else if (interactive) setMode("link");
      else setMode("default");

      show(!textField);
    };

    const onLeave = () => show(false);
    const onEnter = () => show(true);

    const tick = () => {
      ring.current.x += (target.current.x - ring.current.x) * 0.18;
      ring.current.y += (target.current.y - ring.current.y) * 0.18;
      follow.style.transform = `translate3d(${ring.current.x}px, ${ring.current.y}px, 0)`;
      raf.current = requestAnimationFrame(tick);
    };

    window.addEventListener("pointermove", onMove, { passive: true });
    window.addEventListener("blur", onLeave);
    document.addEventListener("pointerleave", onLeave);
    document.addEventListener("pointerenter", onEnter);
    raf.current = requestAnimationFrame(tick);

    return () => {
      document.documentElement.classList.remove("has-custom-cursor");
      window.removeEventListener("pointermove", onMove);
      window.removeEventListener("blur", onLeave);
      document.removeEventListener("pointerleave", onLeave);
      document.removeEventListener("pointerenter", onEnter);
      if (raf.current) cancelAnimationFrame(raf.current);
    };
  }, [fine, reduced]);

  if (!fine || reduced) return null;

  return (
    <div ref={rootRef} aria-hidden="true" className="custom-cursor" data-visible="false" data-mode="default">
      <div ref={dotRef} className="cursor-dot" />
      <div ref={followRef} className="cursor-follow">
        <div className="cursor-ring" />
        <span className="cursor-label">VIEW</span>
      </div>
    </div>
  );
}
