import { useState, useMemo } from "react";
import { NEWS, type NewsArticle } from "@/lib/news";
import { Search, X, Calendar, MapPin } from "lucide-react";

const FILTERS = ["All", "Forest", "Wetland", "Policy", "Wildlife"] as const;
type Filter = typeof FILTERS[number];

export function NewsView() {
  const [filter, setFilter] = useState<Filter>("All");
  const [q, setQ] = useState("");
  const [open, setOpen] = useState<NewsArticle | null>(null);

  const items = useMemo(() => NEWS.filter(a =>
    (filter === "All" || a.category === filter) &&
    (q.trim() === "" || (a.headline + a.excerpt + a.body).toLowerCase().includes(q.toLowerCase()))
  ), [filter, q]);

  return (
    <div className="max-w-7xl mx-auto px-4 py-6">
      <div className="mb-6">
        <h1 className="text-2xl font-bold text-white">Ecosystem News</h1>
        <p className="text-sm text-slate-400 mt-1">Latest stories on India's forests, wetlands, and wildlife</p>
      </div>

      <div className="flex flex-wrap items-center gap-3 mb-6">
        <div className="flex gap-1.5 flex-wrap">
          {FILTERS.map(f => (
            <button key={f} onClick={() => setFilter(f)} className={`px-3 py-1.5 text-xs rounded-full border transition ${filter === f ? "bg-[#00d4ff] text-[#001020] border-[#00d4ff]" : "border-[#2a3555] text-slate-300 hover:bg-[#0f1628]"}`}>
              {f}
            </button>
          ))}
        </div>
        <div className="flex-1 min-w-[200px] relative">
          <Search size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-500" />
          <input value={q} onChange={(e) => setQ(e.target.value)} placeholder="Search articles…" className="w-full rounded-md border border-[#2a3555] bg-[#0f1628] pl-9 pr-3 py-2 text-sm text-white placeholder-slate-500 focus:border-[#00d4ff] outline-none" />
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {items.map(a => (
          <button key={a.id} onClick={() => setOpen(a)} className="text-left rounded-xl border border-[#2a3555] bg-[#1a2035]/70 overflow-hidden hover:border-[#00d4ff]/50 transition group">
            <div className="aspect-video bg-[#0a0f1e] overflow-hidden">
              <img src={a.image} alt={a.headline} className="w-full h-full object-cover group-hover:scale-105 transition duration-500" loading="lazy" />
            </div>
            <div className="p-4">
              <div className="flex items-center gap-2 text-xs text-slate-400 mb-2">
                <span className="px-2 py-0.5 rounded-full bg-[#00d4ff]/15 text-[#00d4ff]">{a.category}</span>
                {a.zoneTag && <span className="flex items-center gap-1"><MapPin size={10} /> {a.zoneTag}</span>}
              </div>
              <h3 className="text-sm font-semibold text-white line-clamp-2 mb-1">{a.headline}</h3>
              <p className="text-xs text-slate-400 line-clamp-2">{a.excerpt}</p>
              <div className="flex items-center justify-between mt-3 text-xs text-slate-500">
                <span>{a.source}</span>
                <span className="flex items-center gap-1"><Calendar size={10} />{a.date}</span>
              </div>
            </div>
          </button>
        ))}
      </div>

      {items.length === 0 && <div className="text-center text-slate-500 py-12">No articles found.</div>}

      {open && (
        <div className="fixed inset-0 z-[2000] bg-black/70 backdrop-blur-sm flex items-center justify-center p-4" onClick={() => setOpen(null)}>
          <div className="max-w-2xl w-full max-h-[90vh] overflow-y-auto rounded-xl border border-[#2a3555] bg-[#1a2035] shadow-2xl" onClick={(e) => e.stopPropagation()}>
            <div className="relative">
              <img src={open.image} alt="" className="w-full aspect-video object-cover" />
              <button onClick={() => setOpen(null)} className="absolute top-3 right-3 p-2 rounded-full bg-black/60 text-white hover:bg-black"><X size={16} /></button>
            </div>
            <div className="p-6">
              <div className="flex items-center gap-2 text-xs text-slate-400 mb-3">
                <span className="px-2 py-0.5 rounded-full bg-[#00d4ff]/15 text-[#00d4ff]">{open.category}</span>
                {open.zoneTag && <span className="flex items-center gap-1"><MapPin size={10} /> {open.zoneTag}</span>}
                <span>·</span>
                <span>{open.source}</span>
                <span>·</span>
                <span>{open.date}</span>
              </div>
              <h2 className="text-xl font-bold text-white mb-3">{open.headline}</h2>
              <p className="text-sm text-slate-300 leading-relaxed whitespace-pre-line">{open.body}</p>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}