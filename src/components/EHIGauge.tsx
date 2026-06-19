import { ehiColor } from "@/lib/mockData";

export function EHIGauge({ value }: { value: number }) {
  const radius = 70;
  const circ = 2 * Math.PI * radius;
  const pct = Math.max(0, Math.min(100, value)) / 100;
  const color = ehiColor(value);
  return (
    <div className="flex flex-col items-center">
      <svg width={180} height={180} className="-rotate-90">
        <circle cx={90} cy={90} r={radius} stroke="#2a3555" strokeWidth={12} fill="none" />
        <circle
          cx={90} cy={90} r={radius}
          stroke={color}
          strokeWidth={12}
          fill="none"
          strokeLinecap="round"
          strokeDasharray={circ}
          strokeDashoffset={circ * (1 - pct)}
          style={{ transition: "stroke-dashoffset 0.8s ease, stroke 0.4s" }}
        />
      </svg>
      <div className="-mt-[110px] flex flex-col items-center">
        <div className="text-4xl font-bold" style={{ color }}>{value}</div>
        <div className="text-[10px] uppercase tracking-wider text-slate-400 mt-1">Ecosystem Health</div>
      </div>
      <div className="mt-12 text-xs text-slate-500">Index Score</div>
    </div>
  );
}
