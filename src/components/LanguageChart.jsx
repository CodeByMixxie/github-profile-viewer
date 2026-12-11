import { PieChart, Pie, Cell, Tooltip, ResponsiveContainer } from "recharts";

const COLORS = ["#b0e454", "#3fb950", "#6ee7b7", "#f4d35e", "#ff6ec7", "#b794f6", "#8b949e"];

export default function LanguageChart({ repos }) {
  const counts = {};
  repos.forEach((r) => {
    if (r.language) counts[r.language] = (counts[r.language] || 0) + 1;
  });

  const sorted = Object.entries(counts)
    .map(([name, value]) => ({ name, value }))
    .sort((a, b) => b.value - a.value);

  if (sorted.length === 0) return null;

  const top = sorted.slice(0, 6);
  const otherCount = sorted.slice(6).reduce((sum, d) => sum + d.value, 0);
  const data = otherCount > 0 ? [...top, { name: "Other", value: otherCount }] : top;
  const total = data.reduce((sum, d) => sum + d.value, 0);

  return (
    <>
      <h2>Languages 📊</h2>
      <p className="chart-note">Repos by primary language</p>
      <div className="chart-wrap">
        <div className="chart">
          <ResponsiveContainer width="100%" height={240}>
            <PieChart>
              <Pie data={data} dataKey="value" nameKey="name" innerRadius={60} outerRadius={100} stroke="var(--bg)" strokeWidth={3}>
                {data.map((d, i) => (
                  <Cell key={d.name} fill={COLORS[i % COLORS.length]} />
                ))}
              </Pie>
              <Tooltip
                contentStyle={{ background: "var(--card)", border: "none", borderRadius: 6 }}
                itemStyle={{ color: "var(--text)" }}
              />
            </PieChart>
          </ResponsiveContainer>
        </div>
        <ul className="legend">
          {data.map((d, i) => (
            <li key={d.name}>
              <span className="dot" style={{ background: COLORS[i % COLORS.length] }} />
              {d.name} · {Math.round((d.value / total) * 100)}%
            </li>
          ))}
        </ul>
      </div>
    </>
  );
}