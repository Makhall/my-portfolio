import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";

export const metadata: Metadata = {
  title: "Page not found",
};

export default function NotFound() {
  return (
    <main id="main" className="section">
      <div className="container-page">
        <p className="eyebrow">404 — Not found</p>
        <h1 className="text-h2 mt-6 max-w-[640px] text-ink">
          This page took a different route.
        </h1>
        <p className="mt-5 max-w-[460px] text-sm leading-6 text-ink-2">
          The link may be outdated, or the page may have moved. The work and
          contact pages are still here.
        </p>
        <Link
          href="/"
          data-cursor="link"
          className="group mt-8 inline-flex items-center gap-2 text-sm font-semibold text-accent transition-colors hover:text-ink"
        >
          <ArrowLeft size={14} className="transition-transform duration-200 group-hover:-translate-x-1" />
          Back home
        </Link>
      </div>
    </main>
  );
}
