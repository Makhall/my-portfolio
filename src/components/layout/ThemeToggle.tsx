"use client";

import { useSyncExternalStore } from "react";
import { flushSync } from "react-dom";
import { useTheme } from "next-themes";
import { Moon, Sun } from "lucide-react";
import { cn } from "@/lib/cn";
import { usePrefersReducedMotion } from "@/hooks/usePrefersReducedMotion";

const emptySubscribe = () => () => {};

type ViewTransitionDocument = Document & {
  startViewTransition?: (callback: () => void) => {
    ready: Promise<void>;
  };
};

export function ThemeToggle({ className }: { className?: string }) {
  const { resolvedTheme, setTheme } = useTheme();
  const reduced = usePrefersReducedMotion();
  const mounted = useSyncExternalStore(
    emptySubscribe,
    () => true,
    () => false,
  );
  const isDark = mounted ? resolvedTheme === "dark" : true;

  const toggle = (event: React.MouseEvent<HTMLButtonElement>) => {
    const next = isDark ? "light" : "dark";
    const doc = document as ViewTransitionDocument;

    if (reduced || !doc.startViewTransition) {
      setTheme(next);
      return;
    }

    const rect = event.currentTarget.getBoundingClientRect();
    const fromKeyboard = event.detail === 0;
    const x = fromKeyboard ? rect.left + rect.width / 2 : event.clientX;
    const y = fromKeyboard ? rect.top + rect.height / 2 : event.clientY;
    const radius = Math.hypot(
      Math.max(x, window.innerWidth - x),
      Math.max(y, window.innerHeight - y),
    );

    const transition = doc.startViewTransition(() => {
      flushSync(() => setTheme(next));
    });

    transition.ready
      .then(() => {
        document.documentElement.animate(
          [
            { clipPath: `circle(0px at ${x}px ${y}px)` },
            { clipPath: `circle(${radius}px at ${x}px ${y}px)` },
          ],
          {
            duration: 420,
            easing: "cubic-bezier(0.16, 1, 0.3, 1)",
            pseudoElement: "::view-transition-new(root)",
          } as KeyframeAnimationOptions & { pseudoElement: string },
        );
      })
      .catch(() => {
        // If the transition is interrupted, the theme still changes.
      });
  };

  return (
    <button
      type="button"
      aria-label={isDark ? "Switch to light theme" : "Switch to dark theme"}
      aria-pressed={isDark}
      data-cursor="link"
      onClick={toggle}
      className={cn(
        "relative inline-flex h-[34px] w-[64px] shrink-0 self-center items-center overflow-hidden rounded-full border border-line bg-[var(--btn-2-bg)] transition-colors duration-200 hover:border-line-strong",
        className,
      )}
    >
      <span
        aria-hidden="true"
        className={cn(
          "absolute left-[2px] top-[2px] flex size-[28px] items-center justify-center rounded-full border transition-[transform,background-color,border-color] duration-300 ease-[cubic-bezier(0.16,1,0.3,1)]",
          isDark
            ? "translate-x-[30px] border-white/10 bg-[#1a2234]"
            : "translate-x-0 border-black/10 bg-white shadow-sm",
        )}
      >
        <Sun
          size={13}
          strokeWidth={1.9}
          className={cn(
            "absolute text-[#f5a524] transition-opacity duration-200",
            isDark ? "opacity-0" : "opacity-100",
          )}
        />
        <Moon
          size={12}
          strokeWidth={1.8}
          className={cn(
            "absolute text-[#b9c6ff] transition-opacity duration-200",
            isDark ? "opacity-100" : "opacity-0",
          )}
        />
      </span>
    </button>
  );
}
