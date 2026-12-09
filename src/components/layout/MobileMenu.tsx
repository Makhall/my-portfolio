"use client";

import { useEffect, useRef, type RefObject } from "react";
import { usePathname } from "next/navigation";
import { ArrowUpRight } from "lucide-react";
import { navItems, site } from "@/content/site";
import { Button } from "@/components/ui/Button";
import { cn } from "@/lib/cn";

export function MobileMenu({
  open,
  closing,
  onClose,
  triggerRef,
}: {
  open: boolean;
  closing: boolean;
  onClose: () => void;
  triggerRef: RefObject<HTMLButtonElement | null>;
}) {
  const dialogRef = useRef<HTMLDivElement>(null);
  const pathname = usePathname();
  const isHome = pathname === "/";

  useEffect(() => {
    if (!open) return;

    const dialog = dialogRef.current;
    const trigger = triggerRef.current;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const firstLink = dialog?.querySelector<HTMLElement>("a[href]");
    firstLink?.focus();

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        event.preventDefault();
        onClose();
        return;
      }

      if (event.key !== "Tab" || !dialog) return;

      const dialogFocusables = Array.from(
        dialog.querySelectorAll<HTMLElement>(
          'a[href], button:not([disabled]), input, textarea, select, [tabindex]:not([tabindex="-1"])',
        ),
      );
      const headerFocusables = Array.from(
        document.querySelectorAll<HTMLElement>(
          'header a[href], header button:not([disabled])',
        ),
      ).filter((element) => !dialog.contains(element));

      const focusables = [...dialogFocusables, ...headerFocusables];
      if (focusables.length === 0) return;
      const first = focusables[0];
      const last = focusables[focusables.length - 1];

      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus();
      }
    };

    document.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      document.removeEventListener("keydown", onKeyDown);
      trigger?.focus();
    };
  }, [onClose, open, triggerRef]);

  if (!open) return null;

  return (
    <div
      ref={dialogRef}
      role="dialog"
      aria-modal="true"
      aria-label="Mobile navigation"
      className={cn(
        "menu-overlay fixed inset-0 z-[60] flex flex-col bg-bg pt-16 lg:hidden",
        closing && "menu-closing",
      )}
    >
      <div className="menu-panel flex min-h-0 flex-1 flex-col overflow-y-auto">
        <nav aria-label="Mobile" className="container-page flex min-h-full flex-col justify-between py-8">
          <div className="flex flex-col">
            {navItems.map((item, index) => (
              <a
                key={item.href}
                href={isHome ? item.href : `/${item.href}`}
                onClick={onClose}
                data-cursor="link"
                style={{ animationDelay: `${60 + index * 40}ms` }}
                className="menu-link group flex items-center justify-between border-b border-line py-5 text-[30.8px] font-semibold tracking-[-0.03em] text-ink"
              >
                <span className="flex items-baseline gap-4">
                  <span className="font-mono text-[11px] font-medium tracking-[0.14em] text-ink-3">
                    0{index + 1}
                  </span>
                  {item.label}
                </span>
                <ArrowUpRight
                  size={18}
                  className="text-ink-3 transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-accent"
                />
              </a>
            ))}
          </div>

          <div
            className="menu-link mt-10 flex flex-col gap-4"
            style={{ animationDelay: `${60 + navItems.length * 40}ms` }}
          >
            <Button
              href={site.resume}
              variant="primary"
              download
              className="w-full"
              onClick={onClose}
            >
              Download CV
              <ArrowUpRight size={16} className="btn-arrow" />
            </Button>
            <a
              href={`mailto:${site.email}`}
              className="text-center text-sm text-ink-2 transition-colors hover:text-ink"
            >
              {site.email}
            </a>
          </div>
        </nav>
      </div>
    </div>
  );
}
