import { pct, type Domain } from "@/data/profile";
import { domainCopy } from "@/data/copy";
import { useLanguage } from "@/lib/i18n";

const ORDER = [
  "openness",
  "conscientiousness",
  "extraversion",
  "agreeableness",
  "neuroticism",
] as const;

function point(index: number, value: number, cx: number, cy: number, r: number) {
  const angle = (-90 + index * 72) * (Math.PI / 180);
  const radius = (value / 100) * r;
  return [cx + Math.cos(angle) * radius, cy + Math.sin(angle) * radius] as const;
}

export function TraitRadar({ domains }: { domains: Domain[] }) {
  const { t } = useLanguage();
  const cx = 160;
  const cy = 160;
  const r = 112;
  const values = ORDER.map((id) => {
    const domain = domains.find((item) => item.id === id)!;
    return { ...domain, value: pct(domain.score, domain.max) };
  });

  const rings = [25, 50, 75, 100];
  const polygon = values
    .map((item, index) => point(index, item.value, cx, cy, r).join(","))
    .join(" ");

  return (
    <svg viewBox="0 0 320 320" className="h-auto w-full max-w-[360px]">
      {rings.map((ring) => (
        <polygon
          key={ring}
          fill="none"
          stroke="currentColor"
          strokeOpacity={0.12}
          points={ORDER.map((_, index) => point(index, ring, cx, cy, r).join(",")).join(" ")}
        />
      ))}
      {ORDER.map((_, index) => {
        const [x, y] = point(index, 100, cx, cy, r);
        return (
          <line
            key={index}
            x1={cx}
            y1={cy}
            x2={x}
            y2={y}
            stroke="currentColor"
            strokeOpacity={0.12}
          />
        );
      })}
      <polygon points={polygon} fill="rgba(31,92,88,0.22)" stroke="#1f5c58" strokeWidth="2.2" />
      {values.map((item, index) => {
        const [x, y] = point(index, item.value, cx, cy, r);
        const [lx, ly] = point(index, 124, cx, cy, r);
        return (
          <g key={item.id}>
            <circle cx={x} cy={y} r="4.5" fill={item.color} stroke="#f6efe3" strokeWidth="1.5" />
            <text
              x={lx}
              y={ly}
              textAnchor="middle"
              dominantBaseline="middle"
              className="fill-foreground"
              style={{ fontSize: 11, fontWeight: 600 }}
            >
              {t(domainCopy[item.id].name)}
            </text>
          </g>
        );
      })}
    </svg>
  );
}
