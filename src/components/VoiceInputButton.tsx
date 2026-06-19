import { useEffect, useRef, useState } from "react";
import { Mic, MicOff } from "lucide-react";
import { toast } from "sonner";

interface Props {
  langCode: string;
  onTranscript: (text: string) => void;
}

// Web Speech API — supports many of India's 22 official languages depending on browser/OS.
export function VoiceInputButton({ langCode, onTranscript }: Props) {
  const [listening, setListening] = useState(false);
  const recRef = useRef<any>(null);

  useEffect(() => {
    return () => { try { recRef.current?.stop(); } catch {} };
  }, []);

  const start = () => {
    const SR: any = (typeof window !== "undefined") && ((window as any).SpeechRecognition || (window as any).webkitSpeechRecognition);
    if (!SR) {
      toast.error("Voice input not supported in this browser. Try Chrome.");
      return;
    }
    const rec = new SR();
    rec.lang = langCode || "en-IN";
    rec.interimResults = false;
    rec.continuous = false;
    rec.onresult = (e: any) => {
      const t = e.results?.[0]?.[0]?.transcript;
      if (t) onTranscript(t);
    };
    rec.onerror = (e: any) => {
      toast.error(`Voice error: ${e.error ?? "unknown"}`);
      setListening(false);
    };
    rec.onend = () => setListening(false);
    recRef.current = rec;
    try { rec.start(); setListening(true); } catch (err: any) { toast.error(err.message); }
  };

  const stop = () => { try { recRef.current?.stop(); } catch {} setListening(false); };

  return (
    <button
      type="button"
      onClick={listening ? stop : start}
      className={`p-2 rounded-md transition ${listening ? "bg-red-500 text-white animate-pulse" : "bg-[#0f1628] text-slate-300 hover:text-white hover:bg-[#152040] border border-[#2a3555]"}`}
      title={listening ? "Stop listening" : "Speak"}
    >
      {listening ? <MicOff size={16} /> : <Mic size={16} />}
    </button>
  );
}