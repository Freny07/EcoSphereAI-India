import { useState, useRef, useEffect } from "react";
import { Send, Trash2, Loader2 } from "lucide-react";
import { useServerFn } from "@tanstack/react-start";
import { chatbotChat } from "@/lib/chatbot.functions";
import { mockZones } from "@/lib/mockData";
import { INDIAN_LANGUAGES } from "@/lib/i18n";
import { VoiceInputButton } from "./VoiceInputButton";
import { toast } from "sonner";

interface ChatMsg { role: "user" | "assistant"; content: string; }

const SUGGESTIONS = [
  "Why is Aravalli critical?",
  "What's the EHI of Sundarbans?",
  "What restoration steps help wetlands?",
  "Which zones improved most in the last 6 months?",
];

function buildZoneContext() {
  return mockZones.map(z =>
    `${z.name} (${z.ecosystemType}): EHI=${z.ehi}, NDVI=${z.ndvi}, NDWI=${z.ndwi}, LST=${z.lst}°C, encroachment=${z.encroachment}%, risk=${z.riskLevel}. ${z.summary}`
  ).join("\n");
}

export function ChatView({ langCode }: { langCode: string }) {
  const [messages, setMessages] = useState<ChatMsg[]>([]);
  const [input, setInput] = useState("");
  const [busy, setBusy] = useState(false);
  const scrollRef = useRef<HTMLDivElement>(null);
  const chat = useServerFn(chatbotChat);
  const inputRef = useRef<HTMLTextAreaElement>(null);

  useEffect(() => {
    scrollRef.current?.scrollTo({ top: scrollRef.current.scrollHeight, behavior: "smooth" });
  }, [messages, busy]);

  useEffect(() => { inputRef.current?.focus(); }, []);

  const langLabel = INDIAN_LANGUAGES.find(l => l.code === langCode)?.label ?? "English";

  const send = async (text: string) => {
    if (!text.trim() || busy) return;
    const next: ChatMsg[] = [...messages, { role: "user", content: text.trim() }];
    setMessages(next);
    setInput("");
    setBusy(true);
    try {
      const res = await chat({ data: { messages: next, zoneContext: buildZoneContext(), langLabel } });
      setMessages(m => [...m, { role: "assistant", content: res.reply || "(no response)" }]);
    } catch (err: any) {
      toast.error(err.message ?? "Chat failed");
      setMessages(m => [...m, { role: "assistant", content: `⚠️ ${err.message ?? "Something went wrong"}` }]);
    } finally {
      setBusy(false);
      setTimeout(() => inputRef.current?.focus(), 0);
    }
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-[260px_1fr] gap-4 max-w-6xl mx-auto px-4 py-6 h-[calc(100vh-3.5rem)]">
      <aside className="hidden lg:block rounded-xl border border-[#2a3555] bg-[#1a2035]/70 p-4">
        <h3 className="text-xs uppercase tracking-wider text-slate-400 mb-3">Suggested questions</h3>
        <div className="space-y-2">
          {SUGGESTIONS.map(q => (
            <button key={q} onClick={() => send(q)} disabled={busy} className="block w-full text-left text-sm text-slate-300 hover:text-white p-2 rounded-md hover:bg-[#0f1628] transition disabled:opacity-50">
              {q}
            </button>
          ))}
        </div>
      </aside>

      <div className="flex flex-col rounded-xl border border-[#2a3555] bg-[#1a2035]/70 overflow-hidden">
        <div className="flex items-center justify-between px-4 py-3 border-b border-[#2a3555]">
          <div>
            <div className="text-sm font-semibold text-white">EcoSphere AI Assistant</div>
            <div className="text-xs text-slate-500">Powered by Lovable AI · responds in {langLabel}</div>
          </div>
          <button onClick={() => setMessages([])} disabled={!messages.length} className="flex items-center gap-1.5 text-xs text-slate-400 hover:text-white disabled:opacity-30">
            <Trash2 size={12} /> Clear chat
          </button>
        </div>

        <div ref={scrollRef} className="flex-1 overflow-y-auto p-4 space-y-4">
          {messages.length === 0 && (
            <div className="text-center text-slate-500 py-12">
              <div className="text-4xl mb-2">🌿</div>
              <p className="text-sm">Ask anything about India's ecosystems</p>
              <p className="text-xs mt-1">Try one of the suggested questions →</p>
            </div>
          )}
          {messages.map((m, i) => (
            <div key={i} className={`flex ${m.role === "user" ? "justify-end" : "justify-start"}`}>
              <div className={`max-w-[80%] rounded-2xl px-4 py-2.5 text-sm whitespace-pre-wrap ${m.role === "user" ? "bg-[#00d4ff] text-[#001020]" : "bg-[#0f1628] border border-[#2a3555] text-slate-100"}`}>
                {m.content}
              </div>
            </div>
          ))}
          {busy && (
            <div className="flex justify-start">
              <div className="bg-[#0f1628] border border-[#2a3555] rounded-2xl px-4 py-2.5 text-sm text-slate-400 flex items-center gap-2">
                <Loader2 size={14} className="animate-spin" /> Thinking…
              </div>
            </div>
          )}
        </div>

        <form onSubmit={(e) => { e.preventDefault(); send(input); }} className="flex items-end gap-2 p-3 border-t border-[#2a3555]">
          <VoiceInputButton langCode={langCode} onTranscript={(t) => setInput(prev => (prev ? prev + " " : "") + t)} />
          <textarea
            ref={inputRef}
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={(e) => { if (e.key === "Enter" && !e.shiftKey) { e.preventDefault(); send(input); } }}
            rows={1}
            placeholder={`Ask in ${langLabel}…`}
            className="flex-1 resize-none rounded-md border border-[#2a3555] bg-[#0f1628] px-3 py-2 text-sm text-white placeholder-slate-500 focus:border-[#00d4ff] outline-none max-h-32"
          />
          <button type="submit" disabled={busy || !input.trim()} className="rounded-md bg-[#00d4ff] p-2.5 text-[#001020] hover:bg-[#33ddff] disabled:opacity-40 transition">
            <Send size={16} />
          </button>
        </form>
      </div>
    </div>
  );
}