import { useState } from "react";
import { Link, useLocation } from "@tanstack/react-router";
import { ChevronDown, LogOut, User as UserIcon, ImageIcon } from "lucide-react";
import { useAuth } from "@/hooks/useAuth";
import { AuthModal } from "./AuthModal";
import { NotificationsDropdown } from "./NotificationsDropdown";
import { INDIAN_LANGUAGES } from "@/lib/i18n";
import { mockZones, type Zone } from "@/lib/mockData";

const TABS = [
  { to: "/", label: "Map" },
  { to: "/dashboard", label: "Dashboard" },
  { to: "/news", label: "News" },
  { to: "/community", label: "Community" },
  { to: "/chatbot", label: "Chatbot" },
] as const;

interface Props {
  langCode: string;
  onLangChange: (code: string) => void;
  zones?: Zone[];
  onViewZone?: (z: Zone) => void;
}

export function NavBar({ langCode, onLangChange, zones = mockZones, onViewZone }: Props) {
  const { user, profile, signOut } = useAuth();
  const [showAuth, setShowAuth] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const location = useLocation();

  const initials = (profile?.name || user?.email || "U").slice(0, 2).toUpperCase();

  return (
    <header className="fixed inset-x-0 top-0 z-[1100] h-14 border-b border-[#2a3555] bg-[#1a2035]/85 backdrop-blur-xl">
      <div className="flex h-full items-center gap-3 px-4">
        <Link to="/" className="text-lg font-semibold text-white tracking-tight shrink-0">
          <span className="text-[#00d4ff]">🌿</span> EcoSphere <span className="text-[#00d4ff]">AI</span>
        </Link>

        <nav className="flex items-center gap-1 ml-4">
          {TABS.map(t => {
            const active = location.pathname === t.to || (t.to !== "/" && location.pathname.startsWith(t.to));
            return (
              <Link key={t.to} to={t.to} className={`px-3 py-1.5 text-sm rounded-md transition ${active ? "bg-[#00d4ff]/15 text-[#00d4ff]" : "text-slate-300 hover:text-white hover:bg-[#0f1628]"}`}>
                {t.label}
              </Link>
            );
          })}
        </nav>

        <div className="flex-1" />

        <div className="relative">
          <select
            value={langCode}
            onChange={(e) => onLangChange(e.target.value)}
            className="appearance-none rounded-md border border-[#2a3555] bg-[#0f1628] py-1.5 pl-3 pr-8 text-sm text-slate-200 focus:border-[#00d4ff] outline-none max-w-[140px]"
          >
            {INDIAN_LANGUAGES.map(l => <option key={l.code} value={l.code}>{l.label}</option>)}
          </select>
          <ChevronDown size={14} className="pointer-events-none absolute right-2 top-1/2 -translate-y-1/2 text-slate-400" />
        </div>

        <NotificationsDropdown zones={zones} onView={onViewZone} />

        {user ? (
          <div className="relative">
            <button onClick={() => setMenuOpen(o => !o)} className="flex items-center gap-2 rounded-full bg-[#00d4ff] text-[#001020] h-9 w-9 justify-center text-xs font-bold hover:bg-[#33ddff] transition">
              {initials}
            </button>
            {menuOpen && (
              <>
                <div className="fixed inset-0 z-[1400]" onClick={() => setMenuOpen(false)} />
                <div className="absolute right-0 mt-2 w-52 rounded-lg border border-[#2a3555] bg-[#1a2035] shadow-2xl z-[1500] overflow-hidden">
                  <div className="px-3 py-2.5 border-b border-[#2a3555]">
                    <div className="text-sm font-semibold text-white truncate">{profile?.name || user.email}</div>
                    <div className="text-xs text-slate-400 truncate">{user.email}</div>
                  </div>
                  <Link to="/profile" onClick={() => setMenuOpen(false)} className="flex items-center gap-2 px-3 py-2 text-sm text-slate-200 hover:bg-[#0f1628]">
                    <UserIcon size={14} /> Profile
                  </Link>
                  <Link to="/profile" search={{ tab: "uploads" } as any} onClick={() => setMenuOpen(false)} className="flex items-center gap-2 px-3 py-2 text-sm text-slate-200 hover:bg-[#0f1628]">
                    <ImageIcon size={14} /> My Uploads
                  </Link>
                  <button onClick={async () => { setMenuOpen(false); await signOut(); }} className="w-full flex items-center gap-2 px-3 py-2 text-sm text-red-400 hover:bg-[#0f1628]">
                    <LogOut size={14} /> Sign Out
                  </button>
                </div>
              </>
            )}
          </div>
        ) : (
          <button onClick={() => setShowAuth(true)} className="rounded-md bg-[#00d4ff] px-4 py-1.5 text-sm font-semibold text-[#001020] hover:bg-[#33ddff] transition">
            Sign In
          </button>
        )}
      </div>
      {showAuth && <AuthModal onClose={() => setShowAuth(false)} />}
    </header>
  );
}