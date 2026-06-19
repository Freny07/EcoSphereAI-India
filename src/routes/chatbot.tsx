import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { NavBar } from "@/components/NavBar";
import { ChatView } from "@/components/ChatView";

export const Route = createFileRoute("/chatbot")({
  head: () => ({ meta: [{ title: "Chatbot — EcoSphere AI" }, { name: "description", content: "Chat with EcoSphere AI about India's ecosystems." }] }),
  component: Page,
});

function Page() {
  const [lang, setLang] = useState("en-IN");
  return (
    <div className="min-h-screen bg-[#0a0f1e] text-slate-200">
      <NavBar langCode={lang} onLangChange={setLang} />
      <div className="pt-14">
        <ChatView langCode={lang} />
      </div>
    </div>
  );
}