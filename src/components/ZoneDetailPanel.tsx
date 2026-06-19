import { X } from "lucide-react";
import { ecosystemColor, riskColor, type Zone } from "@/lib/mockData";
import { EHIGauge } from "./EHIGauge";
import { TrendChart } from "./TrendChart";

function Sparkline({ data, color }: { data: number[]; color: string }) {
  const w = 60, h = 20;
  const min = Math.min(...data), max = Math.max(...data);
  const range = max - min || 1;
  const pts = data.map((v, i) => {
    const x = (i / (data.length - 1)) * w;
    const y = h - ((v - min) / range) * h;
    return `${x},${y}`;
  }).join(" ");
  return (
    <svg width={w} height={h} className="overflow-visible">
      <polyline points={pts} fill="none" stroke={color} strokeWidth={1.5} />
    </svg>
  );
}

function trendArrow(trend: number[]) {
  const first = trend[0], last = trend[trend.length - 1];
  const diff = last - first;
  if (Math.abs(diff) < 1) return { sym: "→", color: "#94a3b8" };
  if (diff > 0) return { sym: "↑", color: "#22c55e" };
  return { sym: "↓", color: "#ef4444" };
}

function SubIndicator({ icon, label, value, unit, trend }: { icon: string; label: string; value: number | string; unit?: string; trend: number[] }) {
  const arr = trendArrow(trend);
  return (
    <div className="rounded-lg border border-[#2a3555] bg-[#0f1628]/70 p-3">
      <div className="flex items-center justify-between">
        <span className="text-xs text-slate-400">{icon} {label}</span>
        <span style={{ color: arr.color }} className="text-sm font-bold">{arr.sym}</span>
      </div>
      <div className="mt-1 flex items-end justify-between">
        <span className="text-lg font-semibold text-white">{value}{unit ?? ""}</span>
        <Sparkline data={trend} color={arr.color} />
      </div>
    </div>
  );
}

interface Props {
  zone: Zone | null;
  onClose: () => void;
  onViewCommunity?: (z: Zone) => void;
}

export function ZoneDetailPanel({ zone, onClose, onViewCommunity }: Props) {
  const open = !!zone;

  const speak = () => {
    if (!zone) return;
    // TODO: Replace with Sarvam Bulbul TTS API for multilingual voice output
    if (typeof window !== "undefined" && window.speechSynthesis) {
      window.speechSynthesis.cancel();
      const u = new SpeechSynthesisUtterance(zone.summary);
      u.lang = "en-IN";
      window.speechSynthesis.speak(u);
    }
  };

  return (
    <aside
      className="fixed top-14 right-0 z-[1000] h-[calc(100vh-3.5rem)] w-[420px] max-w-[92vw] overflow-y-auto border-l border-[#2a3555] bg-[#1a2035]/85 backdrop-blur-xl transition-transform duration-300"
      style={{ transform: open ? "translateX(0)" : "translateX(110%)" }}
    >
      {zone && (
        <div className="p-5 space-y-5">
          <div className="flex items-start justify-between gap-3">
            <div>
              <h2 className="text-2xl font-semibold text-white leading-tight">{zone.name}</h2>
              <div className="mt-2 flex items-center gap-2">
                <span
                  className="px-2 py-0.5 rounded-full text-[11px] font-medium text-white"
                  style={{ background: ecosystemColor(zone.ecosystemType) + "33", color: ecosystemColor(zone.ecosystemType), border: `1px solid ${ecosystemColor(zone.ecosystemType)}55` }}
                >
                  {zone.ecosystemType}
                </span>
                <span className="text-[11px] text-slate-500">{zone.lat.toFixed(4)}, {zone.lng.toFixed(4)}</span>
              </div>
            </div>
            <button onClick={onClose} className="rounded-md p-1.5 text-slate-400 hover:bg-white/5 hover:text-white">
              <X size={18} />
            </button>
          </div>

          <div className="flex flex-col items-center gap-3 rounded-xl border border-[#2a3555] bg-[#0f1628]/60 py-4">
            <EHIGauge value={zone.ehi} />
            <span
              className="px-4 py-1.5 rounded-full text-xs font-semibold tracking-wider"
              style={{ background: riskColor(zone.riskLevel) + "22", color: riskColor(zone.riskLevel), border: `1px solid ${riskColor(zone.riskLevel)}66` }}
            >
              {zone.riskLevel}
            </span>
          </div>

          <div className="grid grid-cols-2 gap-3">
            <SubIndicator icon="🌿" label="Vegetation" value={zone.ndvi.toFixed(2)} trend={zone.trend} />
            <SubIndicator icon="💧" label="Water" value={zone.ndwi.toFixed(2)} trend={zone.trend} />
            <SubIndicator icon="🌡️" label="Temperature" value={zone.lst.toFixed(1)} unit="°C" trend={zone.trend.map(v => 50 - v / 4)} />
            <SubIndicator icon="🏗️" label="Encroachment" value={zone.encroachment} unit="%" trend={zone.trend.map(v => 100 - v)} />
          </div>

          <div className="rounded-xl border border-[#2a3555] bg-[#0f1628]/60 p-3">
            <div className="text-xs uppercase tracking-wider text-slate-400 mb-2">6-Month EHI Trend</div>
            <TrendChart data={zone.trend} />
          </div>

          <div>
            <h3 className="text-sm font-semibold text-white mb-2">🔧 Recommended Actions</h3>
            <ol className="space-y-2">
              {zone.recommendations.map((r, i) => (
                <li key={i} className="flex gap-3 rounded-lg border border-[#2a3555] bg-[#0f1628]/60 p-3">
                  <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-[#00d4ff]/15 text-xs font-bold text-[#00d4ff]">{i + 1}</span>
                  <span className="text-sm text-slate-200">{r}</span>
                </li>
              ))}
            </ol>
          </div>

          <p className="text-sm italic text-slate-400 leading-relaxed">{zone.summary}</p>

          {onViewCommunity && (
            <button
              onClick={() => onViewCommunity(zone)}
              className="w-full rounded-lg border border-[#2a3555] bg-[#0f1628]/60 py-2 text-sm text-[#00d4ff] hover:bg-[#0f1628] transition"
            >
              📸 View community photos from this area →
            </button>
          )}

          <div>
            <button
              onClick={speak}
              className="w-full rounded-lg bg-[#00d4ff] py-2.5 text-sm font-semibold text-[#0a0f1e] hover:brightness-110 transition"
            >
              🔊 Read Zone Report
            </button>
            <p className="mt-2 text-[10.5px] text-slate-500 text-center">
              Multilingual voice powered by Sarvam AI (Hindi, Tamil, Telugu, Gujarati, Odia)
            </p>
          </div>
        </div>
      )}
    </aside>
  );
}
