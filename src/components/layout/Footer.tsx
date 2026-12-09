import Link from "next/link";
import { ArrowUp } from "lucide-react";
import { site } from "@/content/site";

export function Footer() {
  return (
    <footer className="border-t border-line py-10">
      <div className="container-page flex flex-col items-center justify-between gap-6 text-center md:flex-row md:text-left">
        <div className="flex items-center gap-3">
          <span className="flex size-6 items-center justify-center rounded-[7px] gradient-brand text-[9.9px] font-bold text-[#071018]">
            {site.initials}
          </span>
          <p className="text-xs text-ink-3">
            © {new Date().getFullYear()} {site.name}
          </p>
        </div>

        <p className="text-xs text-ink-3">
          Designed in FigCraft · Built with Next.js + Tailwind
        </p>

        <Link
          href="/#top"
          data-cursor="link"
          className="group inline-flex items-center gap-2 text-xs font-medium text-ink-2 transition-colors hover:text-ink"
        >
          Back to top
          <ArrowUp
            size={13}
            className="transition-transform duration-200 group-hover:-translate-y-0.5"
          />
        </Link>
      </div>
    </footer>
  );
}
