import { ArrowUpRight, Award, GraduationCap } from "lucide-react";
import { certifications, education } from "@/content/education";
import { Reveal } from "@/components/fx/Reveal";

export function Education() {
  const school = education[0];

  return (
    <section id="education" className="section border-t border-line">
      <div className="container-page">
        <Reveal>
          <p className="eyebrow">04 — Education</p>
          <div className="mt-6 flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
            <h2 className="text-h2 max-w-[700px] text-ink">
              Mathematics first, <span className="text-gradient">data always.</span>
            </h2>
            <p className="max-w-[420px] text-sm leading-6 text-ink-2">
              A mathematics foundation, plus certifications across data science,
              Python, R, and the web fundamentals behind analytics products.
            </p>
          </div>
        </Reveal>

        {school ? (
          <Reveal delay={60}>
            <div className="card-surface mt-12 grid gap-6 p-6 md:p-8 lg:grid-cols-[300px_minmax(0,1fr)] lg:gap-10">
              <div>
                <span className="flex size-11 items-center justify-center rounded-xl border border-line bg-[var(--glass)] text-accent">
                  <GraduationCap size={20} strokeWidth={1.7} />
                </span>
                <p className="mt-5 font-mono text-[11px] tracking-[0.12em] text-accent">
                  {school.period.toUpperCase()}
                </p>
                <h3 className="mt-2 text-[24.2px] font-semibold leading-7 tracking-[-0.02em] text-ink">
                  {school.school}
                </h3>
                <p className="mt-1 text-sm text-ink-2">{school.degree}</p>
                <p className="mt-3 text-xs text-ink-3">{school.location}</p>
              </div>

              <ul className="space-y-3 border-t border-line pt-6 lg:border-l lg:border-t-0 lg:pl-10 lg:pt-0">
                {school.highlights.map((highlight) => (
                  <li
                    key={highlight}
                    className="flex gap-3 text-[14.3px] leading-[23.1px] text-ink-2"
                  >
                    <span className="mt-2 size-1.5 shrink-0 rounded-full bg-accent-2" />
                    {highlight}
                  </li>
                ))}
              </ul>
            </div>
          </Reveal>
        ) : null}

        <Reveal delay={100}>
          <div className="mt-12 flex flex-col gap-6">
            <div className="flex items-center justify-between">
              <h3 className="text-lg font-semibold text-ink">Certifications</h3>
              <p className="font-mono text-[11px] tracking-[0.12em] text-ink-3">
                {certifications.length} TOTAL
              </p>
            </div>

            <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
              {certifications.map((certification) => {
                const clickable = certification.href !== "#";
                const content = (
                  <>
                    <div className="flex items-start justify-between gap-4">
                      <span className="flex size-9 items-center justify-center rounded-lg border border-line bg-[var(--glass)] text-accent">
                        <Award size={17} strokeWidth={1.7} />
                      </span>
                      {clickable ? (
                        <ArrowUpRight
                          size={14}
                          className="text-ink-3 transition-[transform,color] duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-accent-2"
                        />
                      ) : null}
                    </div>
                    <h4 className="mt-5 text-[15.4px] font-semibold leading-5 text-ink">
                      {certification.title}
                    </h4>
                    <p className="mt-2 text-[12.1px] text-ink-3">
                      {certification.issuer} · {certification.date}
                    </p>
                  </>
                );

                return clickable ? (
                  <a
                    key={`${certification.title}-${certification.issuer}`}
                    href={certification.href}
                    target="_blank"
                    rel="noreferrer"
                    data-cursor="link"
                    className="card-surface group p-5 transition-[border-color,transform] duration-300 hover:-translate-y-1 hover:border-line-strong"
                  >
                    {content}
                  </a>
                ) : (
                  <div
                    key={`${certification.title}-${certification.issuer}`}
                    className="card-surface p-5"
                  >
                    {content}
                  </div>
                );
              })}
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
