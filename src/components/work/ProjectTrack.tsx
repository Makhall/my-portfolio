"use client";

import { useState } from "react";
import { projects } from "@/content/projects";
import { ProjectCard } from "@/components/work/ProjectCard";
import { Reveal } from "@/components/fx/Reveal";
import { cn } from "@/lib/cn";

type ProjectTrackProps = {
  trackRef: React.Ref<HTMLDivElement>;
  ariaLabel: string;
  className?: string;
};

export function ProjectTrack({
  trackRef,
  ariaLabel,
  className,
}: ProjectTrackProps) {
  const [active, setActive] = useState<number | null>(null);

  return (
    <div
      ref={trackRef}
      role="region"
      aria-label={ariaLabel}
      data-active={active ?? undefined}
      onPointerLeave={() => setActive(null)}
      className={cn(
        "work-deck no-scrollbar -mx-[20px] flex snap-x snap-mandatory gap-4 overflow-x-auto overscroll-x-contain scroll-px-[20px] px-[20px] pb-2 md:mx-0 md:grid md:grid-cols-2 md:gap-6 md:overflow-visible md:px-0 md:pb-0",
        className,
      )}
    >
      {projects.map((project, index) => (
        <Reveal
          key={project.slug}
          delay={index * 60}
          className="work-slot h-full w-[84vw] max-w-[380px] shrink-0 snap-start md:w-auto md:max-w-none"
        >
          <div
            className="work-fan-card h-full"
            data-active={active === index ? "true" : "false"}
            onPointerEnter={() => setActive(index)}
          >
            <ProjectCard project={project} />
          </div>
        </Reveal>
      ))}
    </div>
  );
}
