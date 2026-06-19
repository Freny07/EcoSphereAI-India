import { useMemo } from "react";
import { mockZones, ehiColor } from "@/lib/mockData";
import { BarChart, Bar, XAxis, YAxis, ResponsiveContainer, Tooltip, LineChart, Line, CartesianGrid } from "recharts";
import { TrendingUp, TrendingDown, Activity, ImageIcon, Newspaper } from "lucide-react";

export function DashboardView() {
  const zones = mockZones;

  const healthy = zones.filter(z => z.riskLevel === "HEALTHY").length;
  const vulnerable = zones.filter(z => z.riskLevel === "VULNERABLE").length;
  const critical = zones.filter(z => z.riskLevel === "CRITICAL").length;

  const byType = useMemo(() => {
    const m: Record<string, number> = {};
    zones.forEach(z => { m[z.ecosystemType] = (m[z.ecosystemType] || 0) + 1; });
    return Object.entries(m).map(([name, count]) => ({ name, count }));
  }, [zones]);

  const byRegion = useMemo(() => {
    const region = (z: typeof zones[0]) => {
      if (z.lat > 26) return "North";
      if (z.lng > 88) return "East";
      if (z.lng < 75) return "West";
      if (z.lat < 18) return "South";
      return "Central";
    };
    const m: Record<string, number[]> = {};
    zones.forEach(z => {
      const r = region(z);
      (m[r] ||= []).push(z.ehi);
    });
    return Object.entries(m).map(([name, arr]) => ({ name, ehi: Math.round(arr.reduce((a, b) => a + b, 0) / arr.length) }));
  }, [zones]);

  const sorted = [...zones].sort((a, b) => (a.trend[5] - a.trend[0]) - (b.trend[5] - b.trend[0]));
  const declined = sorted[0];
  const improved = sorted[sorted.length - 1];

  return (
    <div className="max-w-7xl mx-auto px-4 py-6 space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-white">Ecosystem Dashboard</h1>
        <p className="text-sm text-slate-400 mt-1">Real-time analytics across all monitored zones in India</p>
      </div>

      {/* Stat cards */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <StatCard label="Total Zones Monitored" value={zones.length} accent="#00d4ff" icon={<Activity size={18} />} />
        <StatCard label="Healthy" value={healthy} accent="#22c55e" />
        <StatCard label="Vulnerable" value={vulnerable} accent="#eab308" />
        <StatCard label="Critical" value={critical} accent="#ef4444" />
      </div>

      {/* Charts */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        <Card title="Zone Count by Ecosystem Type">
          <ResponsiveContainer width="100%" height={240}>
            <BarChart data={byType}>
              <CartesianGrid stroke="#2a3555" strokeDasharray="3 3" vertical={false} />
              <XAxis dataKey="name" stroke="#94a3b8" fontSize={12} />
              <YAxis stroke="#94a3b8" fontSize={12} />
              <Tooltip contentStyle={{ background: "#0f1628", border: "1px solid #2a3555" }} />
              <Bar dataKey="count" fill="#00d4ff" radius={[6, 6, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </Card>
        <Card title="Average EHI by Region">
          <ResponsiveContainer width="100%" height={240}>
            <BarChart data={byRegion}>
              <CartesianGrid stroke="#2a3555" strokeDasharray="3 3" vertical={false} />
              <XAxis dataKey="name" stroke="#94a3b8" fontSize={12} />
              <YAxis stroke="#94a3b8" fontSize={12} />
              <Tooltip contentStyle={{ background: "#0f1628", border: "1px solid #2a3555" }} />
              <Bar dataKey="ehi" fill="#22c55e" radius={[6, 6, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </Card>
      </div>

      {/* Most improved/declined */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
        <ZoneChangeCard title="Most Improved" zone={improved} delta={improved.trend[5] - improved.trend[0]} positive />
        <ZoneChangeCard title="Most Declined" zone={declined} delta={declined.trend[5] - declined.trend[0]} positive={false} />
        <Card title="Community Pulse" icon={<ImageIcon size={16} />}>
          <div className="flex items-center gap-6 py-2">
            <div>
              <div className="text-3xl font-bold text-white">238</div>
              <div className="text-xs text-slate-400 flex items-center gap-1"><ImageIcon size={12} /> photos this month</div>
            </div>
            <div>
              <div className="text-3xl font-bold text-white">12</div>
              <div className="text-xs text-slate-400 flex items-center gap-1"><Newspaper size={12} /> news articles</div>
            </div>
          </div>
        </Card>
      </div>

      {/* Data table */}
      <Card title="All Monitored Zones">
        <div className="overflow-x-auto -mx-4 px-4">
          <table className="w-full text-sm">
            <thead>
              <tr className="text-left text-xs uppercase tracking-wider text-slate-400 border-b border-[#2a3555]">
                <th className="py-2 pr-4">Name</th>
                <th className="py-2 pr-4">Type</th>
                <th className="py-2 pr-4">EHI</th>
                <th className="py-2 pr-4">Risk</th>
                <th className="py-2">Trend</th>
              </tr>
            </thead>
            <tbody>
              {zones.map(z => (
                <tr key={z.id} className="border-b border-[#2a3555]/50 hover:bg-[#0f1628]/40">
                  <td className="py-2 pr-4 text-white font-medium">{z.name}</td>
                  <td className="py-2 pr-4 text-slate-300">{z.ecosystemType}</td>
                  <td className="py-2 pr-4 font-mono" style={{ color: ehiColor(z.ehi) }}>{z.ehi}</td>
                  <td className="py-2 pr-4">
                    <span className="text-xs px-2 py-0.5 rounded-full" style={{ background: ehiColor(z.ehi) + "22", color: ehiColor(z.ehi) }}>{z.riskLevel}</span>
                  </td>
                  <td className="py-2 w-32">
                    <ResponsiveContainer width="100%" height={28}>
                      <LineChart data={z.trend.map((v, i) => ({ i, v }))}>
                        <Line type="monotone" dataKey="v" stroke={ehiColor(z.ehi)} strokeWidth={1.5} dot={false} />
                      </LineChart>
                    </ResponsiveContainer>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Card>
    </div>
  );
}

function StatCard({ label, value, accent, icon }: { label: string; value: number; accent: string; icon?: React.ReactNode }) {
  return (
    <div className="rounded-xl border border-[#2a3555] bg-[#1a2035]/70 p-4 backdrop-blur-sm">
      <div className="text-xs text-slate-400 flex items-center gap-1.5">{icon}{label}</div>
      <div className="mt-2 text-3xl font-bold" style={{ color: accent }}>{value}</div>
    </div>
  );
}

function Card({ title, children, icon }: { title: string; children: React.ReactNode; icon?: React.ReactNode }) {
  return (
    <div className="rounded-xl border border-[#2a3555] bg-[#1a2035]/70 p-4 backdrop-blur-sm">
      <h3 className="text-sm font-semibold text-white mb-3 flex items-center gap-2">{icon}{title}</h3>
      {children}
    </div>
  );
}

function ZoneChangeCard({ title, zone, delta, positive }: { title: string; zone: any; delta: number; positive: boolean }) {
  return (
    <Card title={title} icon={positive ? <TrendingUp size={16} className="text-emerald-400" /> : <TrendingDown size={16} className="text-red-400" />}>
      <div className="text-lg font-semibold text-white">{zone.name}</div>
      <div className="text-xs text-slate-400">{zone.ecosystemType}</div>
      <div className={`mt-2 text-2xl font-bold ${positive ? "text-emerald-400" : "text-red-400"}`}>
        {delta > 0 ? "+" : ""}{delta} pts
      </div>
      <div className="text-xs text-slate-500">EHI {zone.trend[0]} → {zone.trend[5]} (6 mo)</div>
    </Card>
  );
}