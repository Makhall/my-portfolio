import Image from "next/image";
import { ArrowUpRight } from "lucide-react";
import { about, capabilities } from "@/content/about";
import { focus, skills } from "@/content/skills";
import { site } from "@/content/site";
import { Reveal } from "@/components/fx/Reveal";
import { Chip } from "@/components/ui/Chip";

export function About() {
  return (
    <section id="about" className="section border-t border-line">
      <div className="container-page">
        <Reveal>
          <p className="eyebrow">01 — About</p>
          <h2 className="text-h2 mt-6 max-w-[820px] text-ink">
            I transform <span className="text-gradient">messy data</span> into
            actionable intelligence.
          </h2>
        </Reveal>

        <div className="mt-12 grid gap-10 lg:grid-cols-[420px_minmax(0,1fr)] lg:gap-14">
          <Reveal>
            <div className="relative aspect-[4/5] max-h-[560px] overflow-hidden rounded-[20px] border border-line bg-surface">
              <Image
                src={about.image}
                alt={about.imageAlt}
                fill
                sizes="(min-width: 1024px) 420px, 100vw"
                className="object-cover object-top"
              />
              <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#071018] via-[#071018cc] to-transparent p-6 pt-24">
                <p className="font-mono text-[9.9px] font-medium tracking-[0.16em] text-accent-2">
                  DATA ANALYST
                </p>
                <p className="mt-2 text-2xl font-semibold tracking-[-0.02em] text-white">
                  {site.name}
                </p>
                <p className="mt-1 text-xs text-white/60">
                  {site.location} · {site.timezone}
                </p>
              </div>
            </div>
          </Reveal>

          <Reveal delay={80}>
            <div className="max-w-[620px] space-y-5 text-[16.5px] leading-[28.6px] text-ink-2">
              {about.paragraphs.map((paragraph) => (
                <p key={paragraph}>{paragraph}</p>
              ))}
            </div>

            <div className="mt-8 grid gap-3 sm:grid-cols-2">
              {capabilities.map((capability) => (
                <div
                  key={capability.label}
                  className="rounded-xl border border-line bg-[var(--glass)] p-4"
                >
                  <p className="font-mono text-[9.9px] font-medium tracking-[0.14em] text-ink-3">
                    {capability.label.toUpperCase()}
                  </p>
                  <p className="mt-2 text-[14.3px] leading-5 text-ink">
                    {capability.value}
                  </p>
                </div>
              ))}
            </div>

            <a
              href="#contact"
              data-cursor="link"
              className="group mt-8 inline-flex items-center gap-2 text-sm font-semibold text-accent transition-colors hover:text-ink"
            >
              Let&apos;s build together
              <ArrowUpRight
                size={15}
                className="transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
              />
            </a>
          </Reveal>
        </div>

        <Reveal delay={120}>
          <div className="card-surface mt-12 p-6 md:p-8">
            <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
              <h3 className="text-base font-semibold text-ink">Core stack</h3>
              <p className="flex items-center gap-2.5 text-xs text-ink-2">
                <span className="size-1.5 shrink-0 rounded-full bg-accent-2" />
                {focus}
              </p>
            </div>

            <div className="my-6 h-px bg-line" />

            <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-4">
              {skills.map((group) => (
                <div key={group.label}>
                  <p className="font-mono text-[9.9px] font-medium tracking-[0.16em] text-ink-3">
                    {group.label.toUpperCase()}
                  </p>
                  <div className="mt-3 flex flex-wrap gap-2">
                    {group.items.map((item) => (
                      <Chip key={item}>{item}</Chip>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
