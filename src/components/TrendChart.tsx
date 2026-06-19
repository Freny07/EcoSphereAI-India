import { LineChart, Line, XAxis, YAxis, Tooltip, ResponsiveContainer } from "recharts";

export function TrendChart({ data }: { data: number[] }) {
  const months = ["Jan", "Feb", "Mar", "Apr", "May", "Jun"];
  const chartData = data.map((v, i) => ({ month: months[i] ?? `M${i + 1}`, ehi: v }));
  return (
    <div className="w-full h-40">
      <ResponsiveContainer width="100%" height="100%">
        <LineChart data={chartData} margin={{ top: 8, right: 12, left: -16, bottom: 0 }}>
          <XAxis dataKey="month" stroke="#6b7a99" tick={{ fontSize: 11 }} axisLine={false} tickLine={false} />
          <YAxis stroke="#6b7a99" tick={{ fontSize: 11 }} domain={[0, 100]} axisLine={false} tickLine={false} />
          <Tooltip
            contentStyle={{ background: "#0a0f1e", border: "1px solid #2a3555", borderRadius: 8, fontSize: 12 }}
            labelStyle={{ color: "#94a3b8" }}
            itemStyle={{ color: "#00d4ff" }}
          />
          <Line type="monotone" dataKey="ehi" stroke="#00d4ff" strokeWidth={2.5} dot={{ fill: "#00d4ff", r: 3 }} activeDot={{ r: 5 }} />
        </LineChart>
      </ResponsiveContainer>
    </div>
  );
}
