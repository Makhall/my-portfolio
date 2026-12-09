import { Download } from "lucide-react";
import { experience } from "@/content/experience";
import { site } from "@/content/site";
import { Reveal } from "@/components/fx/Reveal";
import { Button } from "@/components/ui/Button";
import { Tag } from "@/components/ui/Chip";

export function Experience() {
  return (
    <section id="experience" className="section border-t border-line">
      <div className="container-page grid gap-12 lg:grid-cols-[380px_minmax(0,760px)] lg:justify-between">
        <Reveal>
          <p className="eyebrow">03 — Experience</p>
          <h2 className="text-h2 mt-6 max-w-[380px] text-ink">
            Three years of data work.
          </h2>
          <p className="mt-6 max-w-[360px] text-sm leading-6 text-ink-2">
            From management information systems to client analytics — each role
            added a layer: reporting, then modeling, then decision support.
          </p>
          <Button
            href={site.resume}
            variant="secondary"
            download
            className="mt-8 min-h-[46px] px-5 text-[14.3px]"
          >
            Download CV
            <Download size={14} strokeWidth={1.8} />
          </Button>
        </Reveal>

        <Reveal delay={80}>
          <div className="relative">
            <div
              aria-hidden="true"
              className="absolute bottom-2 left-[4.5px] top-2 w-px bg-line"
            />
            <ol className="space-y-10">
              {experience.map((item) => (
                <li key={`${item.company}-${item.start}`} className="relative pl-8">
                  <span
                    aria-hidden="true"
                    className={
                      item.current
                        ? "absolute left-0 top-1.5 size-2.5 -translate-x-[0.5px] rounded-full bg-accent-2 shadow-[0_0_10px_var(--accent-2)]"
                        : "absolute left-0 top-1.5 size-2.5 -translate-x-[0.5px] rounded-full border-2 border-line-strong bg-bg"
                    }
                  />
                  <div className="flex flex-wrap items-center gap-x-6 gap-y-1">
                    <p className="font-mono text-[11px] font-medium tracking-[0.12em] text-accent">
                      {item.start.toUpperCase()} — {item.end.toUpperCase()}
                    </p>
                    <p className="font-mono text-[11px] tracking-[0.08em] text-ink-3">
                      / {item.location.toUpperCase()}
                    </p>
                  </div>
                  <h3 className="mt-2 text-[22px] font-semibold leading-[28.6px] tracking-[-0.02em] text-ink">
                    {item.role}
                  </h3>
                  <p className="mt-1 text-[13.8px] text-ink-2">{item.company}</p>
                  <p className="mt-3 max-w-[660px] text-[14.3px] leading-[23.1px] text-ink-2">
                    {item.summary}
                  </p>
                  <div className="mt-4 flex flex-wrap gap-2">
                    {item.tags.map((tag) => (
                      <Tag key={tag}>{tag}</Tag>
                    ))}
                  </div>
                </li>
              ))}
            </ol>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
