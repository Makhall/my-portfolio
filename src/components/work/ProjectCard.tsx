import Image from "next/image";
import { ArrowUpRight } from "lucide-react";
import type { Project } from "@/types/content";
import { TiltCard } from "@/components/fx/TiltCard";
import { Tag } from "@/components/ui/Chip";

export function ProjectCard({ project }: { project: Project }) {
  return (
    <TiltCard
      href={project.href}
      ariaLabel={`Read the ${project.title} case study`}
      className="h-full"
    >
      <article className="project-card card-surface flex h-full flex-col overflow-hidden transition-[border-color,box-shadow] duration-300 group-hover:border-line-strong group-hover:shadow-[var(--shadow-float)]">
        <div className="project-card-preview relative aspect-[8/5] w-full shrink-0 overflow-hidden bg-[#080c13]">
          <Image
            src={project.preview}
            alt={project.previewAlt}
            width={1152}
            height={720}
            sizes="(min-width: 768px) 50vw, 84vw"
            unoptimized={project.preview.endsWith(".svg")}
            loading="eager"
            className="project-preview h-full w-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.02]"
          />
          <span className="spotlight" aria-hidden="true" />
        </div>

        <div className="project-card-body flex flex-1 flex-col p-6">
          <div className="project-card-body-reveal">
            <div className="project-card-body-inner">
              <div className="project-card-body-content">
                <div className="project-card-tags flex flex-wrap gap-2">
                  {project.tags.map((tag) => (
                    <Tag key={tag}>{tag}</Tag>
                  ))}
                </div>

                <h3 className="project-card-title mt-4 text-[23.1px] font-semibold leading-[29.7px] tracking-[-0.02em] text-ink">
                  {project.title}
                </h3>

                <div className="project-card-detail">
                  <div className="project-card-detail-inner">
                    <p className="project-card-summary mt-3 text-[14.3px] leading-[23.1px] text-ink-2">
                      {project.summary}
                    </p>

                    <div className="project-card-impact mt-6">
                      <p className="text-base font-semibold text-accent-2">
                        {project.impact.value}
                      </p>
                      <p className="mt-1 text-[12.1px] leading-4 text-ink-3">
                        {project.impact.label}
                      </p>
                    </div>

                    <div className="project-card-foot mt-auto pt-6">
                      <div className="project-card-rule mb-4 h-px bg-line" />
                      <div className="flex items-center justify-between">
                        <span className="project-card-cta text-[14.3px] font-medium text-ink">
                          Read case study
                        </span>
                        <ArrowUpRight
                          size={15}
                          className="text-accent-2 transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                        />
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </article>
    </TiltCard>
  );
}
