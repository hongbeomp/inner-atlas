import { cn } from "@/lib/utils";
import { useLanguage } from "@/lib/i18n";
import { ui } from "@/data/copy";

export function DomainBar({
  value,
  typical,
  color,
  label,
}: {
  value: number;
  typical: number;
  color: string;
  label?: string;
}) {
  const { t } = useLanguage();

  return (
    <div className="space-y-2">
      {label ? (
        <div className="flex items-baseline justify-between gap-3 text-sm">
          <span className="font-medium">{label}</span>
          <span className="tabular-nums text-muted-foreground">{value}%</span>
        </div>
      ) : null}
      <div className="relative h-3 rounded-full bg-foreground/8">
        <div
          className="absolute inset-y-0 left-0 rounded-full transition-[width] duration-700"
          style={{ width: `${value}%`, background: color }}
        />
        <div
          className="absolute top-1/2 h-5 w-px -translate-y-1/2 bg-foreground/45"
          style={{ left: `${typical}%` }}
          title={t(ui.typical)}
        />
        <div
          className="absolute top-1/2 size-3.5 -translate-x-1/2 -translate-y-1/2 rounded-full border-2 border-background shadow-sm"
          style={{ left: `${value}%`, background: color }}
        />
      </div>
    </div>
  );
}

export function FacetBar({
  score,
  max,
  color,
  level,
}: {
  score: number;
  max: number;
  color: string;
  level: "high" | "neutral" | "low";
}) {
  const width = (score / max) * 100;

  return (
    <div className="relative h-2.5 overflow-hidden rounded-full bg-foreground/8">
      <div
        className={cn(
          "absolute inset-y-0 left-0 rounded-full",
          level === "low" && "opacity-70",
        )}
        style={{ width: `${width}%`, background: color }}
      />
    </div>
  );
}

export function LevelChip({ level }: { level: "high" | "neutral" | "low" }) {
  const { t } = useLanguage();
  const label = t(ui[level]);

  return (
    <span
      className={cn(
        "rounded-full px-2 py-0.5 text-[11px] font-medium tracking-wide uppercase",
        level === "high" && "bg-teal-900/10 text-teal-900",
        level === "neutral" && "bg-foreground/6 text-foreground/70",
        level === "low" && "bg-rose-950/8 text-rose-950/80",
      )}
    >
      {label}
    </span>
  );
}
