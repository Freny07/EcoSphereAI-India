import { useEffect, useState, useMemo } from "react";
import { Heart, MessageCircle, Upload, MapPin } from "lucide-react";
import { supabase } from "@/integrations/supabase/client";
import { useAuth } from "@/hooks/useAuth";
import { mockZones } from "@/lib/mockData";
import { signedPhotoUrlsMap } from "@/lib/storage";
import { UploadPhotoModal } from "./UploadPhotoModal";
import { PostDetailModal } from "./PostDetailModal";
import { toast } from "sonner";

interface RawPost {
  id: string;
  user_id: string;
  zone_id: number;
  zone_name: string | null;
  image_url: string;
  caption: string | null;
  like_count: number;
  comment_count: number;
  created_at: string;
  profiles?: { name: string } | null;
}

interface PostUI extends RawPost {
  signedUrl: string;
  authorName: string;
}

type Sort = "recent" | "liked";

export function CommunityView({ initialZoneId }: { initialZoneId?: number }) {
  const { user } = useAuth();
  const [posts, setPosts] = useState<PostUI[]>([]);
  const [loading, setLoading] = useState(true);
  const [showUpload, setShowUpload] = useState(false);
  const [zoneFilter, setZoneFilter] = useState<number | "all">(initialZoneId ?? "all");
  const [sort, setSort] = useState<Sort>("recent");
  const [active, setActive] = useState<PostUI | null>(null);

  const load = async () => {
    setLoading(true);
    let q = supabase.from("community_posts").select("*, profiles(name)").limit(100);
    if (sort === "recent") q = q.order("created_at", { ascending: false });
    else q = q.order("like_count", { ascending: false });
    if (zoneFilter !== "all") q = q.eq("zone_id", zoneFilter);
    const { data, error } = await q;
    if (error) { toast.error(error.message); setLoading(false); return; }
    const rows = (data ?? []) as unknown as RawPost[];
    const urls = await signedPhotoUrlsMap(rows.map(r => r.image_url));
    setPosts(rows.map(r => ({ ...r, signedUrl: urls[r.image_url] ?? "", authorName: r.profiles?.name ?? "Anonymous" })));
    setLoading(false);
  };

  useEffect(() => { load(); }, [sort, zoneFilter]);
  useEffect(() => { if (initialZoneId !== undefined) setZoneFilter(initialZoneId); }, [initialZoneId]);

  const zoneCounts = useMemo(() => {
    const m: Record<number, number> = {};
    posts.forEach(p => { m[p.zone_id] = (m[p.zone_id] || 0) + 1; });
    return m;
  }, [posts]);

  return (
    <div className="max-w-7xl mx-auto px-4 py-6">
      <div className="flex flex-wrap items-end justify-between gap-4 mb-6">
        <div>
          <h1 className="text-2xl font-bold text-white">Community Photos</h1>
          <p className="text-sm text-slate-400 mt-1">Photos uploaded by locals from across India's monitored zones</p>
        </div>
        <button
          onClick={() => user ? setShowUpload(true) : toast.error("Sign in to post photos")}
          className="flex items-center gap-2 rounded-md bg-[#00d4ff] px-4 py-2 text-sm font-semibold text-[#001020] hover:bg-[#33ddff] transition disabled:opacity-50"
        >
          <Upload size={14} /> Upload Photo
        </button>
      </div>

      <div className="flex flex-wrap items-center gap-2 mb-5">
        <select value={zoneFilter} onChange={(e) => setZoneFilter(e.target.value === "all" ? "all" : Number(e.target.value))} className="rounded-md border border-[#2a3555] bg-[#0f1628] px-3 py-1.5 text-sm text-white focus:border-[#00d4ff] outline-none">
          <option value="all">All zones</option>
          {mockZones.map(z => <option key={z.id} value={z.id}>{z.name} ({zoneCounts[z.id] ?? 0})</option>)}
        </select>
        {(["recent", "liked"] as Sort[]).map(s => (
          <button key={s} onClick={() => setSort(s)} className={`px-3 py-1.5 rounded-full text-xs border transition ${sort === s ? "bg-[#00d4ff] text-[#001020] border-[#00d4ff]" : "border-[#2a3555] text-slate-300 hover:bg-[#0f1628]"}`}>
            {s === "recent" ? "Most recent" : "Most liked"}
          </button>
        ))}
      </div>

      {loading ? (
        <div className="text-center text-slate-500 py-12">Loading…</div>
      ) : posts.length === 0 ? (
        <div className="rounded-xl border border-dashed border-[#2a3555] p-12 text-center">
          <div className="text-4xl mb-2">📸</div>
          <p className="text-slate-300 font-semibold">No photos yet</p>
          <p className="text-sm text-slate-500 mt-1">{user ? "Be the first to post!" : "Sign in to post the first photo"}</p>
        </div>
      ) : (
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3">
          {posts.map(p => (
            <button key={p.id} onClick={() => setActive(p)} className="text-left rounded-xl border border-[#2a3555] bg-[#1a2035]/70 overflow-hidden hover:border-[#00d4ff]/50 transition group">
              <div className="aspect-square bg-black overflow-hidden">
                {p.signedUrl ? <img src={p.signedUrl} alt={p.caption ?? ""} className="w-full h-full object-cover group-hover:scale-105 transition duration-500" loading="lazy" /> : <div className="w-full h-full bg-[#0f1628]" />}
              </div>
              <div className="p-2.5">
                <div className="flex items-center gap-1.5">
                  <div className="h-5 w-5 rounded-full bg-[#00d4ff] text-[#001020] text-[10px] font-bold flex items-center justify-center">{p.authorName.slice(0,1).toUpperCase()}</div>
                  <div className="text-xs font-medium text-white truncate">{p.authorName}</div>
                </div>
                {p.caption && <div className="text-xs text-slate-300 line-clamp-2 mt-1.5">{p.caption}</div>}
                <div className="flex items-center justify-between mt-2 text-xs text-slate-400">
                  <span className="flex items-center gap-1 truncate"><MapPin size={10} />{p.zone_name}</span>
                  <span className="flex items-center gap-2 shrink-0">
                    <span className="flex items-center gap-0.5"><Heart size={11} /> {p.like_count}</span>
                    <span className="flex items-center gap-0.5"><MessageCircle size={11} /> {p.comment_count}</span>
                  </span>
                </div>
              </div>
            </button>
          ))}
        </div>
      )}

      {showUpload && <UploadPhotoModal onClose={() => setShowUpload(false)} onUploaded={load} defaultZoneId={typeof zoneFilter === "number" ? zoneFilter : undefined} />}
      {active && <PostDetailModal post={active} onClose={() => setActive(null)} onChanged={load} />}
    </div>
  );
}