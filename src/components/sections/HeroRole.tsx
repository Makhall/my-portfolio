"use client";

import { site } from "@/content/site";
import { usePrefersReducedMotion } from "@/hooks/usePrefersReducedMotion";
import { useTypewriter } from "@/hooks/useTypewriter";

export function HeroRole() {
  const reduced = usePrefersReducedMotion();
  const typed = useTypewriter(site.roles, !reduced);
  const role = reduced ? site.roles[0] : typed;

  return (
    <p
      aria-label={`Roles: ${site.roles.join(", ")}`}
      className="mt-5 flex items-center gap-2 font-mono text-[14.3px] text-ink-2"
    >
      <span className="text-accent-2" aria-hidden="true">
        &gt;
      </span>
      <span className="text-ink-3" aria-hidden="true">
        I am a
      </span>
      <span className="text-ink" aria-hidden="true">
        {role}
      </span>
      <span
        aria-hidden="true"
        className="ml-0.5 inline-block h-[15px] w-[2px] animate-pulse bg-accent-2"
      />
    </p>
  );
}
