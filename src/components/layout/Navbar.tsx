"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { usePathname } from "next/navigation";
import { Download } from "lucide-react";
import { navItems, site } from "@/content/site";
import { ThemeToggle } from "@/components/layout/ThemeToggle";
import { MobileMenu } from "@/components/layout/MobileMenu";
import { Button } from "@/components/ui/Button";
import { Magnetic } from "@/components/fx/Magnetic";
import { cn } from "@/lib/cn";
import { track } from "@/lib/analytics";
import { usePrefersReducedMotion } from "@/hooks/usePrefersReducedMotion";
import { useActiveSection } from "@/hooks/useActiveSection";

export function Navbar() {
  const pathname = usePathname();
  const isHome = pathname === "/";
  const active = useActiveSection();
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [menuClosing, setMenuClosing] = useState(false);
  const menuButtonRef = useRef<HTMLButtonElement>(null);
  const closingRef = useRef(false);
  const reducedMotion = usePrefersReducedMotion();

  const closeMenu = useCallback(() => {
    if (reducedMotion) {
      setMenuOpen(false);
      setMenuClosing(false);
      closingRef.current = false;
      return;
    }

    if (closingRef.current) return;
    closingRef.current = true;
    setMenuClosing(true);
    window.setTimeout(() => {
      setMenuOpen(false);
      setMenuClosing(false);
      closingRef.current = false;
    }, 220);
  }, [reducedMotion]);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <>
      <header
        className={cn(
          "sticky top-0 border-b transition-colors duration-300",
          menuOpen ? "z-[70]" : "z-50",
          scrolled || menuOpen
            ? "border-line bg-[color-mix(in_srgb,var(--bg)_84%,transparent)] backdrop-blur-xl"
            : "border-transparent bg-transparent",
        )}
      >
        <div className="container-page relative flex h-16 items-center justify-between lg:h-[88px]">
          <a
            href={isHome ? "#top" : "/#top"}
            aria-label={`${site.name} — home`}
            data-cursor="link"
            onClick={() => {
              if (menuOpen) closeMenu();
            }}
            className="group relative flex h-8 shrink-0 items-center"
          >
            <span
              aria-hidden="true"
              className="text-[18.7px] font-bold tracking-[-0.03em] text-ink transition-[opacity,transform] duration-300 ease-out group-hover:-translate-y-1 group-hover:opacity-0 group-focus-visible:-translate-y-1 group-focus-visible:opacity-0"
            >
              {site.initials}
            </span>
            <span
              aria-hidden="true"
              className="absolute left-0 top-1/2 translate-y-[calc(-50%+4px)] whitespace-nowrap font-mono text-[11.5px] font-medium uppercase tracking-[0.18em] text-ink-2 opacity-0 transition-[opacity,transform] duration-300 ease-out group-hover:translate-y-[-50%] group-hover:opacity-100 group-focus-visible:translate-y-[-50%] group-focus-visible:opacity-100"
            >
              {site.name}
            </span>
          </a>

          <nav
            aria-label="Primary"
            className="absolute left-1/2 top-1/2 hidden -translate-x-1/2 -translate-y-1/2 items-center gap-[30px] whitespace-nowrap lg:flex"
          >
            {navItems.map((item) => {
              const isActive = isHome && active === item.href.slice(1);
              return (
                <a
                  key={item.href}
                  href={isHome ? item.href : `/${item.href}`}
                  aria-current={isActive ? "location" : undefined}
                  data-cursor="link"
                  className={cn(
                    "relative text-sm font-medium transition-colors duration-200",
                    isActive ? "text-ink" : "text-ink-2 hover:text-ink",
                  )}
                >
                  {item.label}
                  <span
                    aria-hidden="true"
                    className={cn(
                      "absolute -bottom-2 left-0 h-px w-full origin-left gradient-brand transition-transform duration-300",
                      isActive ? "scale-x-100" : "scale-x-0",
                    )}
                  />
                </a>
              );
            })}
          </nav>

          <div className="hidden items-center gap-4 lg:flex">
            <ThemeToggle />
            <Magnetic>
              <Button
                href={site.resume}
                variant="secondary"
                download
                className="h-10 min-h-10 border-transparent bg-ink px-5 text-[14.3px] text-white hover:bg-ink/90 dark:border-line dark:bg-[var(--btn-2-bg)] dark:text-ink dark:hover:bg-[var(--glass-strong)]"
                onClick={() => track("resume_download", { source: "nav" })}
              >
                Resume
                <Download size={13} strokeWidth={1.8} className="text-white/70 dark:text-ink-2" />
              </Button>
            </Magnetic>
          </div>

          <div className="flex items-center gap-3 lg:hidden">
            <ThemeToggle />
            <button
              ref={menuButtonRef}
              type="button"
              aria-label={menuOpen ? "Close menu" : "Open menu"}
              aria-expanded={menuOpen}
              aria-controls="mobile-menu"
              data-cursor="link"
              onClick={() => setMenuOpen((value) => !value)}
              className="flex size-11 items-center justify-center rounded-xl border border-line text-ink-2 transition-[background-color,color,transform] duration-200 hover:bg-[var(--glass)] hover:text-ink active:scale-95"
            >
              <span aria-hidden="true" className="relative block h-[14px] w-5">
                <span
                  className={cn(
                    "absolute left-0 top-0 h-[1.5px] w-5 rounded-full bg-current transition-all duration-200 ease-out",
                    menuOpen && "translate-y-[6px] rotate-45",
                  )}
                />
                <span
                  className={cn(
                    "absolute left-0 top-[6px] h-[1.5px] w-5 rounded-full bg-current transition-all duration-200 ease-out",
                    menuOpen && "scale-x-0 opacity-0",
                  )}
                />
                <span
                  className={cn(
                    "absolute left-0 top-[12px] h-[1.5px] w-5 rounded-full bg-current transition-all duration-200 ease-out",
                    menuOpen && "-translate-y-[6px] -rotate-45",
                  )}
                />
              </span>
            </button>
          </div>
        </div>
      </header>

      <div id="mobile-menu">
        <MobileMenu
          open={menuOpen}
          closing={menuClosing}
          onClose={closeMenu}
          triggerRef={menuButtonRef}
        />
      </div>
    </>
  );
}
