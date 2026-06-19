import { useState } from "react";
import { X, Loader2, Upload } from "lucide-react";
import { supabase } from "@/integrations/supabase/client";
import { useAuth } from "@/hooks/useAuth";
import { mockZones } from "@/lib/mockData";
import { toast } from "sonner";

export function UploadPhotoModal({ onClose, onUploaded, defaultZoneId }: { onClose: () => void; onUploaded: () => void; defaultZoneId?: number }) {
  const { user } = useAuth();
  const [file, setFile] = useState<File | null>(null);
  const [preview, setPreview] = useState<string>("");
  const [zoneId, setZoneId] = useState<number>(defaultZoneId ?? mockZones[0].id);
  const [caption, setCaption] = useState("");
  const [busy, setBusy] = useState(false);

  const handleFile = (f: File | null) => {
    setFile(f);
    if (f) setPreview(URL.createObjectURL(f));
  };

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!user || !file) return;
    setBusy(true);
    try {
      const ext = file.name.split(".").pop() || "jpg";
      const path = `${user.id}/${Date.now()}.${ext}`;
      const { error: upErr } = await supabase.storage.from("community-photos").upload(path, file, { upsert: false, contentType: file.type });
      if (upErr) throw upErr;
      const zone = mockZones.find(z => z.id === zoneId);
      const { error: insErr } = await supabase.from("community_posts").insert({
        user_id: user.id,
        zone_id: zoneId,
        zone_name: zone?.name ?? "Unknown",
        image_url: path,
        caption: caption || null,
      });
      if (insErr) throw insErr;
      toast.success("Photo posted!");
      onUploaded();
      onClose();
    } catch (err: any) {
      toast.error(err.message ?? "Upload failed");
    } finally {
      setBusy(false);
    }
  };

  return (
    <div className="fixed inset-0 z-[2000] bg-black/70 backdrop-blur-sm flex items-center justify-center p-4" onClick={onClose}>
      <div className="w-full max-w-md rounded-xl border border-[#2a3555] bg-[#1a2035] p-6 shadow-2xl" onClick={(e) => e.stopPropagation()}>
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-lg font-semibold text-white">Upload Photo</h2>
          <button onClick={onClose} className="text-slate-400 hover:text-white"><X size={18} /></button>
        </div>
        <form onSubmit={submit} className="space-y-3">
          <label className="block">
            <div className="aspect-video rounded-lg border-2 border-dashed border-[#2a3555] bg-[#0f1628] flex items-center justify-center overflow-hidden cursor-pointer hover:border-[#00d4ff]/50">
              {preview ? <img src={preview} alt="" className="w-full h-full object-cover" /> : (
                <div className="text-center text-slate-500">
                  <Upload size={28} className="mx-auto mb-1" />
                  <span className="text-sm">Click to choose a photo</span>
                </div>
              )}
            </div>
            <input type="file" accept="image/*" className="hidden" onChange={(e) => handleFile(e.target.files?.[0] ?? null)} />
          </label>
          <select value={zoneId} onChange={(e) => setZoneId(Number(e.target.value))} className="w-full rounded-md border border-[#2a3555] bg-[#0f1628] px-3 py-2 text-sm text-white focus:border-[#00d4ff] outline-none">
            {mockZones.map(z => <option key={z.id} value={z.id}>{z.name} ({z.ecosystemType})</option>)}
          </select>
          <textarea value={caption} onChange={(e) => setCaption(e.target.value)} rows={3} placeholder="Caption (optional)…" className="w-full rounded-md border border-[#2a3555] bg-[#0f1628] px-3 py-2 text-sm text-white placeholder-slate-500 focus:border-[#00d4ff] outline-none" />
          <button type="submit" disabled={busy || !file} className="w-full rounded-md bg-[#00d4ff] py-2.5 text-sm font-semibold text-[#001020] hover:bg-[#33ddff] disabled:opacity-40 transition flex items-center justify-center gap-2">
            {busy && <Loader2 size={16} className="animate-spin" />} Post Photo
          </button>
        </form>
      </div>
    </div>
  );
}