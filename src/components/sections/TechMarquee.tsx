import { Marquee } from "@/components/fx/Marquee";
import { techMarquee } from "@/content/skills";

export function TechMarquee() {
  return (
    <section aria-label="Tools and technologies" className="border-y border-line py-9">
      <div className="container-page grid items-center gap-6 md:grid-cols-[220px_1fr]">
        <p className="font-mono text-[11px] font-medium tracking-[0.2em] text-ink-3">
          TOOLS I WORK WITH
        </p>
        <Marquee items={techMarquee} label="Tools and technologies" />
      </div>
    </section>
  );
}
