import { useState } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { ehiColor, ecosystemColor, riskColor, type EcosystemType, type Zone } from "@/lib/mockData";

const FILTERS = ["All", "Forest", "Wetland", "Grassland", "Coastal"] as const;
type Filter = typeof FILTERS[number];

interface Props {
  zones: Zone[];
  onLocate: (z: Zone) => void;
}

export function CriticalZonesSidebar({ zones, onLocate }: Props) {
  const [collapsed, setCollapsed] = useState(false);
  const [filter, setFilter] = useState<Filter>("All");

  const filtered = zones
    .filter(z => filter === "All" || z.ecosystemType === (filter as EcosystemType))
    .sort((a, b) => a.ehi - b.ehi);

  return (
    <>
      <aside
        className="fixed left-0 top-14 z-[900] h-[calc(100vh-3.5rem)] border-r border-[#2a3555] bg-[#1a2035]/85 backdrop-blur-xl transition-all duration-300 overflow-hidden"
        style={{ width: collapsed ? 0 : 280 }}
      >
        <div className="w-[280px] h-full flex flex-col">
          <div className="px-4 py-3 border-b border-[#2a3555]">
            <h2 className="text-sm font-semibold text-white">⚠️ At-Risk Zones</h2>
            <div className="mt-2 flex flex-wrap gap-1.5">
              {FILTERS.map(f => (
                <button
                  key={f}
                  onClick={() => setFilter(f)}
                  className={`px-2.5 py-1 rounded-full text-[11px] transition ${
                    filter === f
                      ? "bg-[#00d4ff] text-[#0a0f1e] font-semibold"
                      : "bg-[#0f1628] text-slate-400 border border-[#2a3555] hover:text-white"
                  }`}
                >
                  {f}
                </button>
              ))}
            </div>
          </div>
          <div className="flex-1 overflow-y-auto p-3 space-y-2">
            {filtered.map(z => (
              <div key={z.id} className="rounded-lg border border-[#2a3555] bg-[#0f1628]/70 p-3 hover:border-[#00d4ff]/40 transition">
                <div className="flex items-start justify-between gap-2">
                  <div className="min-w-0">
                    <div className="text-sm font-medium text-white truncate">{z.name}</div>
                    <div className="text-[11px]" style={{ color: ecosystemColor(z.ecosystemType) }}>{z.ecosystemType}</div>
                  </div>
                  <div className="text-xl font-bold" style={{ color: ehiColor(z.ehi) }}>{z.ehi}</div>
                </div>
                <div className="mt-2 flex items-center justify-between">
                  <span
                    className="px-2 py-0.5 rounded-full text-[10px] font-semibold"
                    style={{ background: riskColor(z.riskLevel) + "22", color: riskColor(z.riskLevel) }}
                  >
                    {z.riskLevel}
                  </span>
                  <button
                    onClick={() => onLocate(z)}
                    className="text-[11px] font-medium text-[#00d4ff] hover:underline"
                  >
                    Locate →
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </aside>
      <button
        onClick={() => setCollapsed(c => !c)}
        className="fixed top-1/2 z-[901] -translate-y-1/2 rounded-r-md border border-l-0 border-[#2a3555] bg-[#1a2035]/90 p-1 text-slate-300 hover:text-white transition-all"
        style={{ left: collapsed ? 0 : 280 }}
        aria-label="Toggle sidebar"
      >
        {collapsed ? <ChevronRight size={16} /> : <ChevronLeft size={16} />}
      </button>
    </>
  );
}
