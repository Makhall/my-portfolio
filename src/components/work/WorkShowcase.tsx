"use client";

import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { projects } from "@/content/projects";
import { ProjectCard } from "@/components/work/ProjectCard";
import { Reveal } from "@/components/fx/Reveal";
import { CarouselArrows, CarouselDots } from "@/components/ui/Carousel";
import { useCarousel } from "@/hooks/useCarousel";

export function WorkShowcase() {
  const { ref, canPrev, canNext, active, prev, next, goTo } = useCarousel(
    projects.length,
  );

  return (
    <>
      <div className="mt-12 flex items-center justify-between gap-4">
        <p className="eyebrow">Selected work</p>
        <CarouselArrows
          canPrev={canPrev}
          canNext={canNext}
          onPrev={prev}
          onNext={next}
          prevLabel="Previous project"
          nextLabel="Next project"
        />
      </div>

      <div className="mt-6 flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
        <h1 className="text-h2 max-w-[700px] text-ink">
          Projects built on clean data.
        </h1>
        <p className="max-w-[420px] text-sm leading-6 text-ink-2">
          Four analytics projects covering cleaning, ETL, exploratory analysis,
          and dashboards. Each case study includes the problem, the decisions,
          and the outcome.
        </p>
      </div>

      <div
        ref={ref}
        role="region"
        aria-label="All projects"
        className="no-scrollbar mt-10 -mx-[20px] flex snap-x snap-mandatory gap-4 overflow-x-auto overscroll-x-contain scroll-px-[20px] px-[20px] pb-2 md:mx-0 md:grid md:grid-cols-2 md:gap-6 md:overflow-visible md:px-0 md:pb-0"
      >
        {projects.map((project, index) => (
          <Reveal
            key={project.slug}
            delay={index * 60}
            className="h-full w-[84vw] max-w-[380px] shrink-0 snap-start md:w-auto md:max-w-none"
          >
            <ProjectCard project={project} />
          </Reveal>
        ))}
      </div>

      <CarouselDots
        count={projects.length}
        active={active}
        onSelect={goTo}
        label="project"
      />

      <div className="mt-16 border-t border-line pt-10">
        <Link
          href="/#contact"
          data-cursor="link"
          className="group inline-flex items-center gap-2 text-sm font-semibold text-accent transition-colors hover:text-ink"
        >
          Have a data problem worth solving? Let&apos;s talk
          <ArrowUpRight
            size={15}
            className="transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
          />
        </Link>
      </div>
    </>
  );
}
