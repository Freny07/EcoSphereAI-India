import { useState } from "react";
import { X, Loader2 } from "lucide-react";
import { supabase } from "@/integrations/supabase/client";
import { lovable } from "@/integrations/lovable/index";
import { toast } from "sonner";

export function AuthModal({ onClose }: { onClose: () => void }) {
  const [tab, setTab] = useState<"signin" | "signup">("signin");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [name, setName] = useState("");
  const [region, setRegion] = useState("");
  const [busy, setBusy] = useState(false);

  const handleEmail = async (e: React.FormEvent) => {
    e.preventDefault();
    setBusy(true);
    try {
      if (tab === "signin") {
        const { error } = await supabase.auth.signInWithPassword({ email, password });
        if (error) throw error;
        toast.success("Welcome back!");
        onClose();
      } else {
        const { error } = await supabase.auth.signUp({
          email, password,
          options: {
            emailRedirectTo: window.location.origin,
            data: { name: name || email.split("@")[0], region: region || null },
          },
        });
        if (error) throw error;
        toast.success("Account created — you're signed in.");
        onClose();
      }
    } catch (err: any) {
      toast.error(err.message ?? "Authentication failed");
    } finally {
      setBusy(false);
    }
  };

  const handleGoogle = async () => {
    setBusy(true);
    try {
      const r = await lovable.auth.signInWithOAuth("google", { redirect_uri: window.location.origin });
      if (r.error) throw r.error;
      if (!r.redirected) {
        toast.success("Signed in with Google");
        onClose();
      }
    } catch (err: any) {
      toast.error(err.message ?? "Google sign-in failed");
    } finally {
      setBusy(false);
    }
  };

  return (
    <div className="fixed inset-0 z-[2000] flex items-center justify-center bg-black/70 backdrop-blur-sm p-4" onClick={onClose}>
      <div className="w-full max-w-md rounded-xl border border-[#2a3555] bg-[#1a2035] p-6 shadow-2xl" onClick={(e) => e.stopPropagation()}>
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-xl font-semibold text-white">{tab === "signin" ? "Welcome back" : "Join EcoSphere AI"}</h2>
          <button onClick={onClose} className="p-1 text-slate-400 hover:text-white"><X size={18} /></button>
        </div>

        <div className="flex gap-2 mb-5 border-b border-[#2a3555]">
          {(["signin", "signup"] as const).map(t => (
            <button key={t} onClick={() => setTab(t)} className={`pb-2 px-3 text-sm font-medium border-b-2 -mb-px transition ${tab === t ? "border-[#00d4ff] text-white" : "border-transparent text-slate-400 hover:text-slate-200"}`}>
              {t === "signin" ? "Sign In" : "Sign Up"}
            </button>
          ))}
        </div>

        <button onClick={handleGoogle} disabled={busy} className="w-full mb-4 flex items-center justify-center gap-2 rounded-md border border-[#2a3555] bg-[#0f1628] py-2.5 text-sm text-white hover:bg-[#152040] disabled:opacity-50 transition">
          <svg width="18" height="18" viewBox="0 0 48 48"><path fill="#FFC107" d="M43.6 20.5H42V20H24v8h11.3c-1.6 4.7-6 8-11.3 8c-6.6 0-12-5.4-12-12s5.4-12 12-12c3 0 5.7 1.1 7.9 3l5.7-5.7C34 6.1 29.3 4 24 4C12.9 4 4 12.9 4 24s8.9 20 20 20s20-8.9 20-20c0-1.2-.1-2.4-.4-3.5z"/><path fill="#FF3D00" d="M6.3 14.7l6.6 4.8C14.7 16 19 13 24 13c3 0 5.7 1.1 7.9 3l5.7-5.7C34 6.1 29.3 4 24 4C16.3 4 9.7 8.3 6.3 14.7z"/><path fill="#4CAF50" d="M24 44c5.2 0 9.9-2 13.4-5.2l-6.2-5.2c-2 1.4-4.5 2.4-7.2 2.4c-5.3 0-9.7-3.3-11.3-8l-6.5 5C9.6 39.6 16.2 44 24 44z"/><path fill="#1976D2" d="M43.6 20.5H42V20H24v8h11.3c-.8 2.3-2.2 4.2-4.1 5.6l6.2 5.2C40.9 36 44 30.5 44 24c0-1.2-.1-2.4-.4-3.5z"/></svg>
          Continue with Google
        </button>

        <div className="text-center text-xs text-slate-500 mb-4">or use email</div>

        <form onSubmit={handleEmail} className="space-y-3">
          {tab === "signup" && (
            <>
              <input value={name} onChange={(e) => setName(e.target.value)} placeholder="Your name" className="w-full rounded-md border border-[#2a3555] bg-[#0f1628] px-3 py-2 text-sm text-white placeholder-slate-500 focus:border-[#00d4ff] outline-none" />
              <input value={region} onChange={(e) => setRegion(e.target.value)} placeholder="Which area are you connected to? (optional)" className="w-full rounded-md border border-[#2a3555] bg-[#0f1628] px-3 py-2 text-sm text-white placeholder-slate-500 focus:border-[#00d4ff] outline-none" />
            </>
          )}
          <input value={email} onChange={(e) => setEmail(e.target.value)} type="email" required placeholder="Email" className="w-full rounded-md border border-[#2a3555] bg-[#0f1628] px-3 py-2 text-sm text-white placeholder-slate-500 focus:border-[#00d4ff] outline-none" />
          <input value={password} onChange={(e) => setPassword(e.target.value)} type="password" required minLength={6} placeholder="Password" className="w-full rounded-md border border-[#2a3555] bg-[#0f1628] px-3 py-2 text-sm text-white placeholder-slate-500 focus:border-[#00d4ff] outline-none" />
          <button type="submit" disabled={busy} className="w-full rounded-md bg-[#00d4ff] py-2.5 text-sm font-semibold text-[#001020] hover:bg-[#33ddff] disabled:opacity-50 transition flex items-center justify-center gap-2">
            {busy && <Loader2 size={16} className="animate-spin" />}
            {tab === "signin" ? "Sign In" : "Create Account"}
          </button>
        </form>
      </div>
    </div>
  );
}