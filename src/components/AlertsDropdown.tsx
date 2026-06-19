import { useEffect, useRef, useState } from "react";
import { Bell } from "lucide-react";
import type { Zone } from "@/lib/mockData";

interface Props {
  zones: Zone[];
  onView: (z: Zone) => void;
}

export function AlertsDropdown({ zones, onView }: Props) {
  const critical = zones.filter(z => z.riskLevel === "CRITICAL");
  const [open, setOpen] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const fn = (e: MouseEvent) => {
      if (ref.current && !ref.current.contains(e.target as Node)) setOpen(false);
    };
    window.addEventListener("click", fn);
    return () => window.removeEventListener("click", fn);
  }, []);

  return (
    <div className="relative" ref={ref}>
      <button
        onClick={() => setOpen(o => !o)}
        className="relative rounded-md p-2 text-slate-300 hover:bg-white/5 hover:text-white"
        aria-label="Alerts"
      >
        <Bell size={18} />
        {critical.length > 0 && (
          <span className="absolute -top-0.5 -right-0.5 flex h-4 min-w-[16px] items-center justify-center rounded-full bg-red-500 px-1 text-[10px] font-bold text-white">
            {critical.length}
          </span>
        )}
      </button>
      {open && (
        <div className="absolute right-0 mt-2 w-80 rounded-lg border border-[#2a3555] bg-[#1a2035]/95 backdrop-blur-xl shadow-xl overflow-hidden">
          <div className="px-3 py-2 border-b border-[#2a3555] text-xs uppercase tracking-wider text-slate-400">
            Critical Alerts ({critical.length})
          </div>
          <div className="max-h-80 overflow-y-auto divide-y divide-[#2a3555]">
            {critical.map(z => (
              <div key={z.id} className="px-3 py-2.5 hover:bg-white/5">
                <div className="flex items-start justify-between gap-2">
                  <div className="min-w-0">
                    <div className="text-sm font-medium text-white">{z.name}</div>
                    <div className="text-[11px] text-slate-400 line-clamp-2">{z.summary}</div>
                  </div>
                  <button
                    onClick={() => { onView(z); setOpen(false); }}
                    className="text-[11px] font-semibold text-[#00d4ff] hover:underline shrink-0"
                  >
                    View
                  </button>
                </div>
              </div>
            ))}
            {critical.length === 0 && (
              <div className="px-3 py-6 text-center text-xs text-slate-500">No critical zones</div>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
