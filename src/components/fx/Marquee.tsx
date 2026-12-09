import { cn } from "@/lib/cn";

type MarqueeItem = {
  label: string;
  className?: string;
};

function LogoSet({ items, hidden }: { items: MarqueeItem[]; hidden?: boolean }) {
  return (
    <ul
      aria-hidden={hidden ? "true" : undefined}
      className="flex shrink-0 items-center gap-16 pr-16"
    >
      {items.map((item) => (
        <li
          key={item.label}
          className={cn(
            "shrink-0 text-[#6b7280] transition-colors duration-200 hover:text-ink-2",
            item.className,
          )}
        >
          {item.label}
        </li>
      ))}
    </ul>
  );
}

export function Marquee({
  items,
  className,
  label = "Client logos",
}: {
  items: MarqueeItem[];
  className?: string;
  label?: string;
}) {
  return (
    <div className={cn("marquee", className)} aria-label={label}>
      <div className="marquee-track">
        <LogoSet items={items} />
        <LogoSet items={items} hidden />
      </div>
    </div>
  );
}
