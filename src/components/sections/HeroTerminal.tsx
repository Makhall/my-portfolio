"use client";

import { useEffect, useRef, useState } from "react";
import { Check, Copy } from "lucide-react";
import { cn } from "@/lib/cn";

const tabs = [
  { id: "query", label: "query.sql" },
  { id: "pipeline", label: "pipeline.py" },
  { id: "status", label: "status" },
] as const;

type TabId = (typeof tabs)[number]["id"];

const sqlText = `SELECT district, crime_type, COUNT(*) AS incidents
FROM crimes
WHERE incident_date >= '2025-01-01'
GROUP BY 1, 2
ORDER BY incidents DESC
LIMIT 10;`;

const pythonText = `import pandas as pd

df = pd.read_csv("sales_clean.csv")
df["revenue"] = df["price"] * df["quantity"]
monthly = df.groupby("month")["revenue"].sum()

print(monthly.sort_index())`;

const statusText = `records processed: 5,250
quality issues fixed: 30+
refresh schedule: daily
source: CSV`;

const statusItems = [
  { label: "RECORDS", value: "5,250", className: "text-accent" },
  { label: "QUALITY FIXED", value: "30+", className: "text-accent-2" },
  { label: "SCHEDULE", value: "daily", className: "text-success" },
  { label: "SOURCE", value: "CSV", className: "text-ink-2" },
];

function SqlSnippet() {
  return (
    <pre className="overflow-x-auto px-4 py-4 font-mono text-[9.9px] leading-[24.2px] sm:px-6 sm:py-5 sm:text-[12.1px] sm:leading-[26.4px] lg:text-[14.3px] lg:leading-[28.6px]">
      <code>
        <span className="code-key">SELECT</span>{" "}
        <span className="code-plain">district, crime_type,</span>
        {"\n"}
        <span className="code-plain">       COUNT(*) </span>
        <span className="code-key">AS</span>{" "}
        <span className="code-plain">incidents</span>
        {"\n"}
        <span className="code-key">FROM</span>{" "}
        <span className="code-plain">crimes</span>
        {"\n"}
        <span className="code-key">WHERE</span>{" "}
        <span className="code-plain">incident_date &gt;= </span>
        <span className="code-str">&apos;2025-01-01&apos;</span>
        {"\n"}
        <span className="code-key">GROUP BY</span>{" "}
        <span className="code-plain">1, 2</span>
        {"\n"}
        <span className="code-key">ORDER BY</span>{" "}
        <span className="code-plain">incidents </span>
        <span className="code-key">DESC</span>
        {"\n"}
        <span className="code-key">LIMIT</span>{" "}
        <span className="code-plain">10;</span>
      </code>
    </pre>
  );
}

export function HeroTerminal() {
  const [tab, setTab] = useState<TabId>("query");
  const [copied, setCopied] = useState(false);
  const timer = useRef<number | null>(null);

  useEffect(() => {
    return () => {
      if (timer.current) window.clearTimeout(timer.current);
    };
  }, []);

  const currentText =
    tab === "query" ? sqlText : tab === "pipeline" ? pythonText : statusText;

  const copy = async () => {
    const write = async (text: string) => {
      try {
        if (navigator.clipboard?.writeText) {
          await navigator.clipboard.writeText(text);
          return true;
        }
      } catch {
        // Fall through to the legacy path.
      }

      try {
        const field = document.createElement("textarea");
        field.value = text;
        field.setAttribute("readonly", "");
        field.style.position = "fixed";
        field.style.left = "-9999px";
        field.style.top = "0";
        document.body.appendChild(field);
        field.select();
        const ok = document.execCommand("copy");
        document.body.removeChild(field);
        return ok;
      } catch {
        return false;
      }
    };

    const ok = await write(currentText);
    if (!ok) return;
    setCopied(true);
    if (timer.current) window.clearTimeout(timer.current);
    timer.current = window.setTimeout(() => setCopied(false), 1600);
  };

  const onTabKeyDown = (event: React.KeyboardEvent<HTMLDivElement>) => {
    if (event.key !== "ArrowLeft" && event.key !== "ArrowRight") return;
    event.preventDefault();
    const currentIndex = tabs.findIndex((item) => item.id === tab);
    const direction = event.key === "ArrowRight" ? 1 : -1;
    const next = tabs[(currentIndex + direction + tabs.length) % tabs.length];
    setTab(next.id);
    setCopied(false);
    requestAnimationFrame(() => {
      document.getElementById(`terminal-tab-${next.id}`)?.focus();
    });
  };

  return (
    <div
      aria-label="Interactive data terminal"
      className="relative overflow-hidden rounded-2xl border border-line bg-surface-raised shadow-[var(--shadow-card)]"
    >
      <div className="flex h-12 items-center border-b border-line bg-[var(--glass)] px-4 sm:px-5">
        <span className="flex gap-2">
          <span className="size-2 rounded-full bg-[#ff5f57]/80" />
          <span className="size-2 rounded-full bg-[#febc2e]/80" />
          <span className="size-2 rounded-full bg-[#28c840]/80" />
        </span>

        <div
          role="tablist"
          aria-label="Terminal views"
          onKeyDown={onTabKeyDown}
          className="ml-4 flex h-full items-center gap-3 sm:ml-8 sm:gap-5"
        >
          {tabs.map((item) => {
            const isActive = item.id === tab;
            return (
              <button
                key={item.id}
                id={`terminal-tab-${item.id}`}
                type="button"
                role="tab"
                aria-selected={isActive}
                aria-controls="terminal-panel"
                tabIndex={isActive ? 0 : -1}
                data-cursor="link"
                onClick={() => {
                  setTab(item.id);
                  setCopied(false);
                }}
                className={cn(
                  "relative flex h-full items-center font-mono text-[9.9px] tracking-[0.02em] transition-colors duration-200 sm:text-[11px]",
                  isActive ? "text-accent" : "text-ink-3 hover:text-ink-2",
                )}
              >
                {item.label}
                <span
                  className={cn(
                    "absolute bottom-0 left-0 h-[1.5px] w-full origin-left bg-accent transition-transform duration-200",
                    isActive ? "scale-x-100" : "scale-x-0",
                  )}
                />
              </button>
            );
          })}
        </div>
      </div>

      <div
        id="terminal-panel"
        role="tabpanel"
        aria-labelledby={`terminal-tab-${tab}`}
        className="min-h-[256px]"
      >
        {tab === "query" ? <SqlSnippet /> : null}

        {tab === "pipeline" ? (
          <pre className="overflow-x-auto px-4 py-4 font-mono text-[9.9px] leading-[24.2px] sm:px-6 sm:py-5 sm:text-[12.1px] sm:leading-[26.4px] lg:text-[14.3px] lg:leading-[28.6px]">
            <span className="code-key">import</span>{" "}
            <span className="code-plain">pandas </span>
            <span className="code-key">as</span>{" "}
            <span className="code-plain">pd</span>
            {"\n\n"}
            <span className="code-plain">df = pd.read_csv(</span>
            <span className="code-str">&quot;sales_clean.csv&quot;</span>
            <span className="code-plain">)</span>
            {"\n"}
            <span className="code-plain">df[</span>
            <span className="code-str">&quot;revenue&quot;</span>
            <span className="code-plain">] = df[</span>
            <span className="code-str">&quot;price&quot;</span>
            <span className="code-plain">] * df[</span>
            <span className="code-str">&quot;quantity&quot;</span>
            <span className="code-plain">]</span>
            {"\n"}
            <span className="code-plain">monthly = df.groupby(</span>
            <span className="code-str">&quot;month&quot;</span>
            <span className="code-plain">)[</span>
            <span className="code-str">&quot;revenue&quot;</span>
            <span className="code-plain">].sum()</span>
            {"\n\n"}
            <span className="code-key">print</span>
            <span className="code-plain">(monthly.sort_index())</span>
          </pre>
        ) : null}

        {tab === "status" ? (
          <div className="grid min-h-[256px] grid-cols-2 gap-3 p-4 sm:p-5">
            {statusItems.map((item) => (
              <div
                key={item.label}
                className="flex flex-col justify-between rounded-xl border border-line bg-[var(--glass)] p-4"
              >
                <p className="font-mono text-[8.8px] font-medium tracking-[0.14em] text-ink-3">
                  {item.label}
                </p>
                <p
                  className={cn(
                    "mt-4 text-[19.8px] font-semibold tracking-[-0.02em] sm:text-[22px]",
                    item.className,
                  )}
                >
                  {item.value}
                </p>
              </div>
            ))}
          </div>
        ) : null}
      </div>

      <div className="flex items-center justify-between gap-3 border-t border-line px-4 py-3 sm:px-5">
        <span className="flex items-center gap-2 text-[12.1px] text-ink-3">
          <span className="size-1.5 rounded-full bg-success shadow-[0_0_8px_var(--success)]" />
          Pipeline healthy
        </span>
        <div className="flex items-center gap-3">
          <button
            type="button"
            onClick={copy}
            data-cursor="link"
            aria-label="Copy current terminal view"
            className="inline-flex items-center gap-1.5 rounded-md border border-line px-2 py-1 font-mono text-[9.9px] text-ink-3 transition-colors hover:border-line-strong hover:text-ink"
          >
            {copied ? <Check size={11} /> : <Copy size={11} />}
            <span className="hidden sm:inline">{copied ? "Copied" : "Copy"}</span>
          </button>
          <span className="font-mono text-[12.1px] text-accent-2">daily</span>
          <span className="sr-only" aria-live="polite">
            {copied ? "Copied to clipboard" : ""}
          </span>
        </div>
      </div>
    </div>
  );
}
