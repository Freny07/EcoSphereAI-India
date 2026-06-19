import { useEffect, useState } from "react";
import { useAuth } from "@/hooks/useAuth";
import { supabase } from "@/integrations/supabase/client";
import { signedPhotoUrlsMap } from "@/lib/storage";
import { Pencil, Loader2 } from "lucide-react";
import { toast } from "sonner";
import { Link } from "@tanstack/react-router";

export function ProfileView() {
  const { user, profile, loading, refreshProfile } = useAuth();
  const [edit, setEdit] = useState(false);
  const [name, setName] = useState("");
  const [region, setRegion] = useState("");
  const [busy, setBusy] = useState(false);
  const [uploads, setUploads] = useState<{ id: string; image_url: string; signedUrl: string; caption: string | null; zone_name: string | null }[]>([]);

  useEffect(() => {
    if (profile) { setName(profile.name); setRegion(profile.region ?? ""); }
  }, [profile]);

  useEffect(() => {
    if (!user) return;
    (async () => {
      const { data } = await supabase.from("community_posts").select("id, image_url, caption, zone_name").eq("user_id", user.id).order("created_at", { ascending: false });
      const rows = data ?? [];
      const urls = await signedPhotoUrlsMap(rows.map(r => r.image_url));
      setUploads(rows.map(r => ({ ...r, signedUrl: urls[r.image_url] ?? "" })));
    })();
  }, [user?.id]);

  if (loading) return <div className="p-12 text-center text-slate-400">Loading…</div>;
  if (!user) return (
    <div className="p-12 text-center">
      <p className="text-slate-300 mb-3">Sign in to view your profile</p>
      <Link to="/" className="text-[#00d4ff] hover:underline text-sm">← Back to map</Link>
    </div>
  );

  const save = async () => {
    setBusy(true);
    const { error } = await supabase.from("profiles").update({ name, region: region || null }).eq("id", user.id);
    setBusy(false);
    if (error) return toast.error(error.message);
    toast.success("Profile updated");
    setEdit(false);
    refreshProfile();
  };

  return (
    <div className="max-w-5xl mx-auto px-4 py-6 space-y-6">
      <div className="rounded-xl border border-[#2a3555] bg-[#1a2035]/70 p-6">
        <div className="flex items-start gap-4">
          <div className="h-16 w-16 rounded-full bg-[#00d4ff] text-[#001020] flex items-center justify-center text-xl font-bold shrink-0">
            {(profile?.name || user.email || "U").slice(0, 2).toUpperCase()}
          </div>
          <div className="flex-1 min-w-0">
            {edit ? (
              <div className="space-y-2">
                <input value={name} onChange={(e) => setName(e.target.value)} className="w-full rounded-md border border-[#2a3555] bg-[#0f1628] px-3 py-2 text-sm text-white focus:border-[#00d4ff] outline-none" placeholder="Name" />
                <input value={region} onChange={(e) => setRegion(e.target.value)} className="w-full rounded-md border border-[#2a3555] bg-[#0f1628] px-3 py-2 text-sm text-white focus:border-[#00d4ff] outline-none" placeholder="Connected region (optional)" />
                <div className="flex gap-2">
                  <button onClick={save} disabled={busy} className="rounded-md bg-[#00d4ff] px-3 py-1.5 text-xs font-semibold text-[#001020] flex items-center gap-1.5">{busy && <Loader2 size={12} className="animate-spin" />}Save</button>
                  <button onClick={() => setEdit(false)} className="rounded-md border border-[#2a3555] px-3 py-1.5 text-xs text-slate-300">Cancel</button>
                </div>
              </div>
            ) : (
              <>
                <div className="flex items-center justify-between gap-2">
                  <h1 className="text-xl font-bold text-white truncate">{profile?.name || "Unnamed"}</h1>
                  <button onClick={() => setEdit(true)} className="flex items-center gap-1 text-xs text-[#00d4ff] hover:underline shrink-0"><Pencil size={12} /> Edit profile</button>
                </div>
                <div className="text-sm text-slate-400">{user.email}</div>
                {profile?.region && <div className="text-sm text-slate-400 mt-1">📍 Connected to <span className="text-slate-200">{profile.region}</span></div>}
                <div className="text-xs text-slate-500 mt-1">Joined {profile?.created_at ? new Date(profile.created_at).toLocaleDateString() : "—"}</div>
              </>
            )}
          </div>
        </div>
      </div>

      <div>
        <h2 className="text-sm font-semibold text-white mb-3">My Uploads ({uploads.length})</h2>
        {uploads.length === 0 ? (
          <div className="rounded-xl border border-dashed border-[#2a3555] p-10 text-center text-sm text-slate-500">
            You haven't posted any photos yet. <Link to="/community" className="text-[#00d4ff] hover:underline">Visit Community →</Link>
          </div>
        ) : (
          <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
            {uploads.map(u => (
              <div key={u.id} className="rounded-xl border border-[#2a3555] bg-[#1a2035]/70 overflow-hidden">
                <div className="aspect-square bg-black"><img src={u.signedUrl} alt="" className="w-full h-full object-cover" /></div>
                <div className="p-2 text-xs text-slate-400 truncate">📍 {u.zone_name}</div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}