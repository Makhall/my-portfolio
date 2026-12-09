import { ArrowUpRight } from "lucide-react";
import { site } from "@/content/site";
import { Badge } from "@/components/ui/Badge";
import { Reveal } from "@/components/fx/Reveal";
import { ContactForm } from "@/components/forms/ContactForm";

export function Contact() {
  return (
    <section id="contact" className="section border-t border-line">
      <div className="container-page">
        <Reveal>
          <div className="relative overflow-hidden rounded-[24px] border border-line bg-surface p-6 shadow-[var(--shadow-card)] md:p-10 lg:p-16">
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -left-28 -top-28 size-[420px] rounded-full bg-[radial-gradient(circle,var(--accent),transparent_65%)] opacity-[0.08] blur-3xl dark:opacity-[0.16]"
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -bottom-32 right-0 size-[380px] rounded-full bg-[radial-gradient(circle,var(--accent-2),transparent_65%)] opacity-[0.06] blur-3xl dark:opacity-[0.1]"
            />

            <div className="relative grid gap-12 lg:grid-cols-[minmax(0,1fr)_500px] lg:gap-16">
              <div>
                <Badge
                  tone="accent"
                  className="font-mono text-[9.9px] font-medium uppercase tracking-[0.14em]"
                >
                  Open to data roles
                </Badge>

                <h2 className="mt-7 max-w-[460px] text-[37.4px] font-semibold leading-[44px] tracking-[-0.03em] text-ink md:text-[46.2px] md:leading-[52.8px]">
                  Let&apos;s make your data useful.
                </h2>

                <p className="mt-6 max-w-[440px] text-sm leading-6 text-ink-2">
                  I&apos;m open to data analyst roles and freelance analytics
                  work. Tell me about the dataset or decision you&apos;re stuck
                  on — I&apos;ll reply within 24 hours.
                </p>

                <div className="mt-8 h-px max-w-[440px] bg-line" />

                <a
                  href={`mailto:${site.email}`}
                  data-cursor="link"
                  className="group mt-6 inline-flex items-center gap-2 text-base font-semibold text-ink transition-colors hover:text-accent"
                >
                  {site.email}
                  <ArrowUpRight
                    size={15}
                    className="text-accent-2 transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                  />
                </a>
                <p className="mt-3 text-xs text-ink-3">
                  {site.location} · {site.timezone}
                </p>

                <div className="mt-7 flex flex-wrap gap-2">
                  {site.socials.map((social) => (
                    <a
                      key={social.label}
                      href={social.href}
                      target="_blank"
                      rel="noreferrer"
                      data-cursor="link"
                      className="inline-flex items-center gap-1.5 rounded-lg border border-line bg-[var(--glass)] px-3 py-2 text-[12.1px] font-medium text-ink transition-colors hover:border-line-strong hover:bg-[var(--glass-strong)]"
                    >
                      {social.label}
                      <ArrowUpRight size={10} className="text-ink-3" />
                    </a>
                  ))}
                </div>
              </div>

              <ContactForm />
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
