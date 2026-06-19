import { useState, useRef, useEffect } from "react";
import { Bell } from "lucide-react";
import type { Zone } from "@/lib/mockData";

interface Notif {
  id: string;
  kind: "critical" | "comment" | "article";
  text: string;
  whenLabel: "Today" | "This Week";
  unread: boolean;
  zone?: Zone;
}

export function NotificationsDropdown({ zones, onView }: { zones: Zone[]; onView?: (z: Zone) => void }) {
  const [open, setOpen] = useState(false);
  const [reads, setReads] = useState<Set<string>>(new Set());
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const onClick = (e: MouseEvent) => {
      if (ref.current && !ref.current.contains(e.target as Node)) setOpen(false);
    };
    document.addEventListener("mousedown", onClick);
    return () => document.removeEventListener("mousedown", onClick);
  }, []);

  const critical = zones.filter(z => z.riskLevel === "CRITICAL");
  const notifs: Notif[] = [
    ...critical.slice(0, 3).map((z): Notif => ({
      id: `crit-${z.id}`,
      kind: "critical",
      text: `${z.name} entered CRITICAL — EHI ${z.ehi}`,
      whenLabel: "Today",
      unread: true,
      zone: z,
    })),
    { id: "c1", kind: "comment", text: "Priya commented on your photo of Chilika Lake", whenLabel: "Today", unread: true },
    { id: "a1", kind: "article", text: "New article: Sundarbans mangrove cover shrinks 4%", whenLabel: "Today", unread: true },
    { id: "c2", kind: "comment", text: "Arjun liked your post about Western Ghats", whenLabel: "This Week", unread: false },
    { id: "a2", kind: "article", text: "Centre proposes new wetland policy framework", whenLabel: "This Week", unread: false },
  ];

  const unreadCount = notifs.filter(n => n.unread && !reads.has(n.id)).length;

  const groups: Record<"Today" | "This Week", Notif[]> = { Today: [], "This Week": [] };
  notifs.forEach(n => groups[n.whenLabel].push(n));

  return (
    <div ref={ref} className="relative">
      <button onClick={() => setOpen(o => !o)} className="relative p-2 rounded-md text-slate-300 hover:text-white hover:bg-[#0f1628]" aria-label="Notifications">
        <Bell size={18} />
        {unreadCount > 0 && (
          <span className="absolute -top-0.5 -right-0.5 h-4 min-w-4 px-1 rounded-full bg-red-500 text-[10px] font-bold text-white flex items-center justify-center">{unreadCount}</span>
        )}
      </button>
      {open && (
        <div className="absolute right-0 mt-2 w-80 max-h-[70vh] overflow-y-auto rounded-lg border border-[#2a3555] bg-[#1a2035] shadow-2xl z-[1500]">
          <div className="flex items-center justify-between p-3 border-b border-[#2a3555]">
            <span className="text-sm font-semibold text-white">Notifications</span>
            <button onClick={() => setReads(new Set(notifs.map(n => n.id)))} className="text-xs text-[#00d4ff] hover:underline">Mark all as read</button>
          </div>
          {(["Today", "This Week"] as const).map(label => groups[label].length > 0 && (
            <div key={label}>
              <div className="px-3 py-1.5 text-[10px] uppercase tracking-wider text-slate-500 bg-[#0f1628]/50">{label}</div>
              {groups[label].map(n => {
                const isUnread = n.unread && !reads.has(n.id);
                return (
                  <button
                    key={n.id}
                    onClick={() => { setReads(s => new Set(s).add(n.id)); if (n.zone && onView) onView(n.zone); }}
                    className={`w-full text-left px-3 py-2.5 border-b border-[#2a3555] hover:bg-[#0f1628] transition ${isUnread ? "bg-[#00d4ff]/5" : ""}`}
                  >
                    <div className="flex gap-2 items-start">
                      <span className={`mt-1 h-1.5 w-1.5 rounded-full shrink-0 ${n.kind === "critical" ? "bg-red-500" : n.kind === "comment" ? "bg-[#00d4ff]" : "bg-emerald-500"}`} />
                      <span className="text-xs text-slate-200">{n.text}</span>
                    </div>
                  </button>
                );
              })}
            </div>
          ))}
        </div>
      )}
    </div>
  );
}