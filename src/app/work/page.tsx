import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { WorkShowcase } from "@/components/work/WorkShowcase";

export const metadata: Metadata = {
  title: "Work",
  description:
    "Data analytics case studies covering cleaning, ETL, exploratory analysis, and dashboards.",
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

        <WorkShowcase />
      </div>
    </main>
  );
}
