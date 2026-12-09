"use client";

import { usePathname } from "next/navigation";
import { useActiveSection } from "@/hooks/useActiveSection";
import { cn } from "@/lib/cn";

const sections = [
  { id: "top", label: "Intro" },
  { id: "about", label: "About" },
  { id: "work", label: "Work" },
  { id: "experience", label: "Experience" },
  { id: "education", label: "Education" },
  { id: "contact", label: "Contact" },
];

export function SectionIndex() {
  const pathname = usePathname();
  const active = useActiveSection();

  if (pathname !== "/") return null;

  return (
    <nav
      aria-label="Section index"
      className="fixed right-6 top-1/2 z-40 hidden -translate-y-1/2 flex-col items-end gap-1 min-[1440px]:flex"
    >
      {sections.map((section, index) => {
        const isActive = active === section.id;
        return (
          <a
            key={section.id}
            href={`#${section.id}`}
            aria-label={`Go to ${section.label}`}
            aria-current={isActive ? "location" : undefined}
            data-cursor="link"
            className="group flex h-6 items-center gap-2"
          >
            <span
              className={cn(
                "font-mono text-[8.8px] tracking-[0.12em] transition-opacity duration-200",
                isActive
                  ? "text-accent opacity-100"
                  : "text-ink-3 opacity-60 group-hover:opacity-100",
              )}
            >
              {String(index + 1).padStart(2, "0")}
            </span>
            <span
              className={cn(
                "h-px transition-all duration-200",
                isActive
                  ? "w-6 bg-accent"
                  : "w-3 bg-line-strong group-hover:w-5 group-hover:bg-ink-3",
              )}
            />
          </a>
        );
      })}
    </nav>
  );
}
