import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowUpRight } from "lucide-react";
import { getProject, projects } from "@/content/projects";
import { Tag } from "@/components/ui/Chip";

type PageProps = {
  params: Promise<{ slug: string }>;
};

export function generateStaticParams() {
  return projects.map((project) => ({ slug: project.slug }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const project = getProject(slug);
  if (!project) return {};

  return {
    title: project.title,
    description: project.summary,
  };
}

export default async function CaseStudyPage({ params }: PageProps) {
  const { slug } = await params;
  const project = getProject(slug);
  if (!project) notFound();

  return (
    <main id="main" className="pb-20 pt-10 md:pt-14">
      <div className="container-page">
        <Link
          href="/work"
          data-cursor="link"
          className="inline-flex items-center gap-2 text-sm font-medium text-ink-2 transition-colors hover:text-ink"
        >
          <ArrowLeft size={14} />
          All work
        </Link>

        <article className="mt-12">
          <header className="max-w-[900px]">
            <div className="flex flex-wrap gap-2">
              {project.tags.map((tag) => (
                <Tag key={tag}>{tag}</Tag>
              ))}
            </div>
            <h1 className="text-h2 mt-6 text-ink">{project.title}</h1>
            <p className="mt-5 max-w-[680px] text-base leading-7 text-ink-2">
              {project.summary}
            </p>
            <a
              href={project.externalUrl}
              target="_blank"
              rel="noreferrer"
              data-cursor="link"
              className="group mt-4 inline-flex items-center gap-1.5 text-[14.3px] font-medium text-accent transition-colors hover:text-ink"
            >
              View original
              <ArrowUpRight
                size={13}
                className="transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
              />
            </a>
          </header>

          <div className="mt-10 grid gap-6 border-y border-line py-6 sm:grid-cols-3">
            <div>
              <p className="label-mono">Year</p>
              <p className="mt-2 text-sm font-medium text-ink">{project.year}</p>
            </div>
            <div>
              <p className="label-mono">Role</p>
              <p className="mt-2 text-sm font-medium text-ink">{project.role}</p>
            </div>
            <div>
              <p className="label-mono">Stack</p>
              <p className="mt-2 text-sm font-medium text-ink">
                {project.stack.join(" · ")}
              </p>
            </div>
          </div>

          <div className="mt-10 overflow-hidden rounded-[20px] border border-line bg-[#080c13] shadow-[var(--shadow-card)]">
            <Image
              src={project.preview}
              alt={project.previewAlt}
              width={1152}
              height={720}
              priority
              unoptimized={project.preview.endsWith(".svg")}
              sizes="(min-width: 1200px) 1200px, 100vw"
              className="h-auto w-full"
            />
          </div>

          <div className="mt-16 grid gap-12 lg:grid-cols-[260px_minmax(0,720px)] lg:justify-between">
            <div>
              <p className="eyebrow">Case study</p>
              <p className="mt-3 text-sm leading-6 text-ink-2">
                A short walkthrough of the problem, the cleaning decisions, and
                what the analysis made visible.
              </p>
            </div>

            <div className="space-y-12">
              <section aria-labelledby="problem">
                <h2 id="problem" className="text-h3 text-ink">
                  The problem
                </h2>
                <p className="mt-4 text-[16.5px] leading-7 text-ink-2">
                  {project.caseStudy.problem}
                </p>
              </section>

              <section aria-labelledby="approach">
                <h2 id="approach" className="text-h3 text-ink">
                  The approach
                </h2>
                <ol className="mt-4 space-y-4">
                  {project.caseStudy.approach.map((item, index) => (
                    <li key={item} className="flex gap-4 text-[16.5px] leading-7 text-ink-2">
                      <span className="mt-1 font-mono text-[11px] font-medium tracking-[0.1em] text-accent">
                        0{index + 1}
                      </span>
                      <span>{item}</span>
                    </li>
                  ))}
                </ol>
              </section>

              <section aria-labelledby="outcome">
                <h2 id="outcome" className="text-h3 text-ink">
                  The outcome
                </h2>
                <p className="mt-4 text-[16.5px] leading-7 text-ink-2">
                  {project.caseStudy.outcome}
                </p>
                <div className="mt-6 rounded-2xl border border-line bg-surface p-6">
                  <p className="text-2xl font-semibold tracking-[-0.02em] text-accent-2">
                    {project.impact.value}
                  </p>
                  <p className="mt-2 text-xs leading-5 text-ink-3">
                    {project.impact.label}
                  </p>
                </div>
              </section>

              <section aria-labelledby="reflection">
                <h2 id="reflection" className="text-h3 text-ink">
                  What I&apos;d keep
                </h2>
                <p className="mt-4 text-[16.5px] leading-7 text-ink-2">
                  {project.caseStudy.reflection}
                </p>
              </section>
            </div>
          </div>
        </article>

        <div className="mt-20 flex flex-col items-start justify-between gap-6 border-t border-line pt-10 sm:flex-row sm:items-center">
          <div>
            <p className="label-mono">Next</p>
            <p className="mt-2 text-lg font-semibold text-ink">
              Have a similar data problem?
            </p>
          </div>
          <Link
            href="/#contact"
            data-cursor="link"
            className="group inline-flex items-center gap-2 text-sm font-semibold text-accent transition-colors hover:text-ink"
          >
            Start a conversation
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
