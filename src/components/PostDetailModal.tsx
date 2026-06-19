import { useEffect, useState } from "react";
import { X, Send, Heart } from "lucide-react";
import { supabase } from "@/integrations/supabase/client";
import { useAuth } from "@/hooks/useAuth";
import { toast } from "sonner";

interface Post {
  id: string;
  user_id: string;
  caption: string | null;
  zone_name: string | null;
  created_at: string;
  like_count: number;
  signedUrl: string;
  authorName: string;
}

interface Comment { id: string; user_id: string; text: string; created_at: string; authorName: string; }

export function PostDetailModal({ post, onClose, onChanged }: { post: Post; onClose: () => void; onChanged: () => void }) {
  const { user } = useAuth();
  const [comments, setComments] = useState<Comment[]>([]);
  const [text, setText] = useState("");
  const [liked, setLiked] = useState(false);
  const [busy, setBusy] = useState(false);

  const load = async () => {
    const { data } = await supabase
      .from("comments")
      .select("id, user_id, text, created_at, profiles(name)")
      .eq("post_id", post.id)
      .order("created_at", { ascending: true });
    setComments((data ?? []).map((c: any) => ({ ...c, authorName: c.profiles?.name ?? "Anonymous" })));
    if (user) {
      const { data: l } = await supabase.from("likes").select("id").eq("post_id", post.id).eq("user_id", user.id).maybeSingle();
      setLiked(!!l);
    }
  };

  useEffect(() => { load(); }, [post.id, user?.id]);

  const toggleLike = async () => {
    if (!user) return toast.error("Sign in to like");
    if (liked) {
      await supabase.from("likes").delete().eq("post_id", post.id).eq("user_id", user.id);
      setLiked(false);
    } else {
      await supabase.from("likes").insert({ post_id: post.id, user_id: user.id });
      setLiked(true);
    }
    onChanged();
  };

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!user) return toast.error("Sign in to comment");
    if (!text.trim()) return;
    setBusy(true);
    const { error } = await supabase.from("comments").insert({ post_id: post.id, user_id: user.id, text: text.trim() });
    setBusy(false);
    if (error) return toast.error(error.message);
    setText("");
    load();
    onChanged();
  };

  return (
    <div className="fixed inset-0 z-[2000] bg-black/80 flex items-center justify-center p-4" onClick={onClose}>
      <div className="w-full max-w-4xl max-h-[90vh] rounded-xl border border-[#2a3555] bg-[#1a2035] shadow-2xl flex flex-col md:flex-row overflow-hidden" onClick={(e) => e.stopPropagation()}>
        <div className="md:flex-1 bg-black flex items-center justify-center min-h-[300px]">
          <img src={post.signedUrl} alt="" className="max-h-[90vh] w-full object-contain" />
        </div>
        <div className="md:w-96 flex flex-col">
          <div className="flex items-center justify-between p-3 border-b border-[#2a3555]">
            <div>
              <div className="text-sm font-semibold text-white">{post.authorName}</div>
              <div className="text-xs text-slate-400">📍 {post.zone_name} · {new Date(post.created_at).toLocaleDateString()}</div>
            </div>
            <button onClick={onClose} className="text-slate-400 hover:text-white"><X size={18} /></button>
          </div>
          {post.caption && <div className="px-3 py-3 text-sm text-slate-200 border-b border-[#2a3555]">{post.caption}</div>}
          <div className="flex items-center gap-3 px-3 py-2 border-b border-[#2a3555]">
            <button onClick={toggleLike} className="flex items-center gap-1.5 text-sm">
              <Heart size={18} fill={liked ? "#ef4444" : "none"} className={liked ? "text-red-500" : "text-slate-400 hover:text-red-400"} />
              <span className="text-slate-300">{post.like_count}</span>
            </button>
          </div>
          <div className="flex-1 overflow-y-auto p-3 space-y-3 min-h-[150px]">
            {comments.length === 0 ? (
              <div className="text-center text-slate-500 text-sm py-6">No comments yet</div>
            ) : comments.map(c => (
              <div key={c.id} className="text-sm">
                <span className="font-semibold text-white">{c.authorName}</span>{" "}
                <span className="text-slate-300">{c.text}</span>
                <div className="text-xs text-slate-500">{new Date(c.created_at).toLocaleString()}</div>
              </div>
            ))}
          </div>
          {user ? (
            <form onSubmit={submit} className="flex gap-2 p-3 border-t border-[#2a3555]">
              <input value={text} onChange={(e) => setText(e.target.value)} placeholder="Add a comment…" className="flex-1 rounded-md border border-[#2a3555] bg-[#0f1628] px-3 py-2 text-sm text-white placeholder-slate-500 focus:border-[#00d4ff] outline-none" />
              <button type="submit" disabled={busy || !text.trim()} className="rounded-md bg-[#00d4ff] p-2 text-[#001020] hover:bg-[#33ddff] disabled:opacity-40"><Send size={14} /></button>
            </form>
          ) : (
            <div className="p-3 border-t border-[#2a3555] text-xs text-slate-400 text-center">Sign in to comment</div>
          )}
        </div>
      </div>
    </div>
  );
}