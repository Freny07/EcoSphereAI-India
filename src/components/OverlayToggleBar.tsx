import { OVERLAYS, type Overlay } from "@/lib/mockData";

interface Props {
  value: Overlay;
  onChange: (o: Overlay) => void;
}

export function OverlayToggleBar({ value, onChange }: Props) {
  return (
    <div className="fixed bottom-6 left-1/2 z-[900] -translate-x-1/2 rounded-full border border-[#2a3555] bg-[#1a2035]/85 backdrop-blur-xl p-1.5 shadow-lg flex gap-1">
      {OVERLAYS.map(o => (
        <button
          key={o}
          onClick={() => onChange(o)}
          className={`px-4 py-1.5 rounded-full text-xs font-semibold tracking-wide transition ${
            value === o
              ? "bg-[#00d4ff] text-[#0a0f1e]"
              : "text-slate-300 hover:bg-white/5"
          }`}
        >
          {o}
        </button>
      ))}
    </div>
  );
}
