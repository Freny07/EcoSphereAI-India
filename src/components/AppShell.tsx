import { useState, type ReactNode } from "react";
import { NavBar } from "./NavBar";

interface Props {
  children: ReactNode;
  scrollable?: boolean;
}

/** Standard app shell for non-map pages: fixed navbar + scrollable content area. */
export function AppShell({ children, scrollable = true }: Props) {
  const [lang, setLang] = useState<string>("en-IN");
  return (
    <div className="min-h-screen w-full bg-[#0a0f1e] text-slate-200">
      <NavBar langCode={lang} onLangChange={setLang} />
      <main className={`pt-14 ${scrollable ? "min-h-screen" : ""}`}>
        {children}
      </main>
    </div>
  );
}