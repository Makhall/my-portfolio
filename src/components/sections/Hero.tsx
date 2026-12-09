import { ArrowRight, ArrowUpRight } from "lucide-react";
import { site } from "@/content/site";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import { Counter } from "@/components/fx/Counter";
import { Magnetic } from "@/components/fx/Magnetic";
import { HeroTerminal } from "@/components/sections/HeroTerminal";
import { HeroRole } from "@/components/sections/HeroRole";

function DeploymentCard() {
  return (
    <div className="w-[230px] rotate-3 rounded-2xl border border-line bg-surface-raised/95 p-4 shadow-[var(--shadow-float)] backdrop-blur">
      <p className="font-mono text-[9.9px] font-medium tracking-[0.14em] text-accent-2">
        PIPELINE
      </p>
      <p className="mt-2 flex items-center gap-2 text-[14.3px] font-semibold text-ink">
        <span className="size-1.5 rounded-full bg-success" />
        Healthy
      </p>
      <p className="mt-1 font-mono text-[11px] text-ink-3">daily@08:00 · on schedule</p>
      <div className="mt-4 h-[3px] overflow-hidden rounded-full bg-[var(--line)]">
        <div className="h-full w-full rounded-full bg-accent-2" />
      </div>
    </div>
  );
}

function DataQualityCard() {
  const bars = [8, 14, 10, 20, 16, 24, 18, 30, 22, 34, 28, 36];
  return (
    <div className="w-[252px] -rotate-3 rounded-2xl border border-line bg-surface-raised/95 p-4 shadow-[var(--shadow-float)] backdrop-blur">
      <p className="font-mono text-[9.9px] font-medium tracking-[0.14em] text-accent">
        DATA QUALITY
      </p>
      <div className="mt-1 flex items-end gap-2">
        <span className="text-[28.6px] font-semibold leading-[37.4px] tracking-[-0.02em] text-ink">
          5,250
        </span>
        <span className="mb-1 font-mono text-[11px] text-ink-3">rows</span>
        <span className="mb-1 ml-auto font-mono text-[12.1px] font-medium text-success">
          30+ fixed
        </span>
      </div>
      <div className="mt-4 flex h-9 items-end gap-1.5" aria-hidden="true">
        {bars.map((height, index) => (
          <span
            key={height}
            className={index === bars.length - 1 ? "w-2 rounded-sm bg-accent-2" : "w-2 rounded-sm bg-accent/40"}
            style={{ height }}
          />
        ))}
      </div>
    </div>
  );
}

export function Hero() {
  return (
    <section
      id="top"
      className="relative overflow-hidden pb-16 pt-10 md:pb-24 md:pt-14 lg:pt-20"
    >
      <div className="pointer-events-none absolute inset-0 z-[1] hidden dark:block">
        <div className="container-page h-full">
          <div className="hero-grid h-[690px] w-full" />
        </div>
      </div>

      <div className="container-page relative z-10">
        <div className="grid min-h-[600px] items-center gap-16 lg:grid-cols-[minmax(0,1fr)_520px] lg:gap-10">
          <div className="relative">
            <Badge>{site.availability}</Badge>

            <h1 className="mt-7 max-w-[700px] text-[39.6px] font-bold leading-[44px] tracking-[-0.04em] text-ink sm:text-[46.2px] sm:leading-[50.6px] lg:text-[57.2px] lg:leading-[61.6px]">
              <span className="block">{site.headline.lineOne}</span>
              <span className="mt-1 block text-gradient">{site.headline.lineTwo}</span>
            </h1>

            <HeroRole />

            <p className="mt-6 max-w-[540px] text-[17.6px] leading-[29.7px] text-ink-2">
              <span className="font-medium text-ink">{site.introLead}</span>
              {site.introRest}
            </p>

            <div className="mt-9 flex flex-col gap-3 sm:flex-row sm:items-center">
              <Magnetic>
                <Button href="#work" className="w-full sm:w-auto">
                  View work
                  <ArrowRight size={15} strokeWidth={2} className="btn-arrow" />
                </Button>
              </Magnetic>
              <Button href="#contact" variant="secondary" className="w-full sm:w-auto">
                Get in touch
                <ArrowUpRight size={15} strokeWidth={1.8} />
              </Button>
            </div>

            <div className="mt-12 grid grid-cols-3 gap-4 sm:flex sm:flex-wrap sm:items-center sm:gap-8">
              {site.stats.map((stat, index) => (
                <div key={stat.label} className="flex items-center gap-8">
                  {index > 0 ? <span className="hidden h-10 w-px bg-line sm:block" /> : null}
                  <div>
                    <Counter
                      value={stat.value}
                      suffix={stat.suffix}
                      prefix={stat.prefix}
                      decimals={stat.decimals}
                      className="block text-[30.8px] font-semibold leading-[37.4px] tracking-[-0.02em] text-ink"
                    />
                    <p className="mt-1 text-xs text-ink-3">{stat.label}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="relative mx-auto w-full max-w-[560px] lg:mx-0">
            <div className="relative z-10">
              <HeroTerminal />

              <div className="absolute -right-3 -top-10 z-20 hidden md:block lg:-top-24">
                <DeploymentCard />
              </div>
            </div>

            <div className="mt-4 hidden md:flex md:justify-start md:pl-2">
              <DataQualityCard />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
