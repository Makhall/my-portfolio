"use client";

import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { projects } from "@/content/projects";
import { ProjectTrack } from "@/components/work/ProjectTrack";
import { CarouselArrows, CarouselDots } from "@/components/ui/Carousel";
import { useCarousel } from "@/hooks/useCarousel";

export function SelectedWork() {
  const { ref, canPrev, canNext, active, prev, next, goTo } = useCarousel(
    projects.length,
  );

  return (
    <section id="work" className="section border-t border-line">
      <div className="container-page">
        <div className="flex flex-col gap-8 md:flex-row md:items-end md:justify-between">
          <div className="max-w-[640px]">
            <p className="eyebrow">02 — Selected work</p>
            <h2 className="text-h2 mt-6 text-ink">Data work, end to end.</h2>
          </div>

          <div className="max-w-[420px]">
            <p className="text-sm leading-6 text-ink-2">
              Four projects across cleaning, pipelines, and dashboards. Each one
              shows the problem, the cleaning decisions, and the outcome.
            </p>
            <div className="mt-4 flex items-center justify-between gap-4">
              <Link
                href="/work"
                data-cursor="link"
                className="group inline-flex items-center gap-2 text-[14.3px] font-semibold text-accent transition-colors hover:text-ink"
              >
                View all projects
                <ArrowRight
                  size={14}
                  className="transition-transform duration-200 group-hover:translate-x-1"
                />
              </Link>
              <CarouselArrows
                canPrev={canPrev}
                canNext={canNext}
                onPrev={prev}
                onNext={next}
                prevLabel="Previous project"
                nextLabel="Next project"
              />
            </div>
          </div>
        </div>

        <ProjectTrack
          trackRef={ref}
          ariaLabel="Selected work projects"
          className="mt-12"
        />

        <CarouselDots
          count={projects.length}
          active={active}
          onSelect={goTo}
          label="project"
        />
      </div>
    </section>
  );
}
