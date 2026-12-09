import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft, ArrowUpRight } from "lucide-react";
import { projects } from "@/content/projects";
import { Reveal } from "@/components/fx/Reveal";
import { ProjectCard } from "@/components/work/ProjectCard";

export const metadata: Metadata = {
  title: "Work",
  description:
    "Selected case studies: fintech infrastructure, developer observability, and design systems.",
};

export default function WorkPage() {
  return (
    <main id="main" className="section">
      <div className="container-page">
        <Link
          href="/"
          data-cursor="link"
          className="inline-flex items-center gap-2 text-sm font-medium text-ink-2 transition-colors hover:text-ink"
        >
          <ArrowLeft size={14} />
          Back home
        </Link>

        <p className="eyebrow mt-12">Selected work</p>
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

        <div className="mt-12 grid gap-6 md:grid-cols-2">
          {projects.map((project, index) => (
            <Reveal key={project.slug} delay={index * 60} className="h-full">
              <ProjectCard project={project} />
            </Reveal>
          ))}
        </div>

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
      </div>
    </main>
  );
}
