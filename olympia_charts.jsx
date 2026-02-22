import { useState, useMemo } from "react";
import { BarChart, Bar, XAxis, YAxis, Tooltip, Legend, PieChart, Pie, Cell, ResponsiveContainer, LabelList } from "recharts";

const MEDAL_DATA = [
  { nation: "NOR", gold: 18, silver: 12, bronze: 11 },
  { nation: "USA", gold: 12, silver: 12, bronze: 9 },
  { nation: "ITA", gold: 10, silver: 6,  bronze: 14 },
  { nation: "GER", gold: 8,  silver: 10, bronze: 8  },
  { nation: "FRA", gold: 8,  silver: 9,  bronze: 6  },
  { nation: "SWE", gold: 8,  silver: 6,  bronze: 4  },
  { nation: "NED", gold: 10, silver: 7,  bronze: 3  },
  { nation: "SUI", gold: 6,  silver: 9,  bronze: 8  },
  { nation: "CAN", gold: 5,  silver: 7,  bronze: 9  },
  { nation: "AUT", gold: 5,  silver: 8,  bronze: 9  },
  { nation: "JPN", gold: 5,  silver: 7,  bronze: 12 },
  { nation: "CHN", gold: 5,  silver: 2,  bronze: 5  },
  { nation: "KOR", gold: 3,  silver: 3,  bronze: 5  },
  { nation: "GBR", gold: 3,  silver: 3,  bronze: 4  },
  { nation: "SLO", gold: 2,  silver: 2,  bronze: 4  },
].map(d => ({ ...d, gesamt: d.gold + d.silver + d.bronze }));

const META_COLORS = {
  "Eissport":        "#1565C0",
  "Kanal":           "#6D4C41",
  "Ausdauer Schnee": "#2E7D32",
  "Ski Alpin":       "#C62828",
  "Freestyle/Board": "#6A1B9A",
  "Sprung":          "#E65100",
};

const SPORT_PTS = {
  NOR: { "Eissport": 38,  "Kanal": 12,  "Ausdauer Schnee": 281, "Ski Alpin": 45, "Freestyle/Board": 62,  "Sprung": 7  },
  USA: { "Eissport": 137, "Kanal": 9,   "Ausdauer Schnee": 28,  "Ski Alpin": 62, "Freestyle/Board": 135, "Sprung": 2  },
  ITA: { "Eissport": 108, "Kanal": 68,  "Ausdauer Schnee": 58,  "Ski Alpin": 63, "Freestyle/Board": 61,  "Sprung": 4  },
  GER: { "Eissport": 39,  "Kanal": 169, "Ausdauer Schnee": 52,  "Ski Alpin": 21, "Freestyle/Board": 25,  "Sprung": 6  },
  FRA: { "Eissport": 19,  "Kanal": 0,   "Ausdauer Schnee": 177, "Ski Alpin": 40, "Freestyle/Board": 45,  "Sprung": 8  },
  SWE: { "Eissport": 10,  "Kanal": 0,   "Ausdauer Schnee": 115, "Ski Alpin": 18, "Freestyle/Board": 29,  "Sprung": 6  },
  NED: { "Eissport": 210, "Kanal": 0,   "Ausdauer Schnee": 0,   "Ski Alpin": 0,  "Freestyle/Board": 0,   "Sprung": 0  },
  SUI: { "Eissport": 23,  "Kanal": 12,  "Ausdauer Schnee": 47,  "Ski Alpin": 82, "Freestyle/Board": 81,  "Sprung": 16 },
  CAN: { "Eissport": 168, "Kanal": 30,  "Ausdauer Schnee": 20,  "Ski Alpin": 13, "Freestyle/Board": 34,  "Sprung": 1  },
  AUT: { "Eissport": 14,  "Kanal": 23,  "Ausdauer Schnee": 22,  "Ski Alpin": 159,"Freestyle/Board": 18,  "Sprung": 11 },
  JPN: { "Eissport": 28,  "Kanal": 0,   "Ausdauer Schnee": 0,   "Ski Alpin": 12, "Freestyle/Board": 120, "Sprung": 72 },
  CHN: { "Eissport": 81,  "Kanal": 0,   "Ausdauer Schnee": 0,   "Ski Alpin": 3,  "Freestyle/Board": 111, "Sprung": 15 },
  KOR: { "Eissport": 109, "Kanal": 0,   "Ausdauer Schnee": 0,   "Ski Alpin": 0,  "Freestyle/Board": 29,  "Sprung": 5  },
  GBR: { "Eissport": 18,  "Kanal": 37,  "Ausdauer Schnee": 4,   "Ski Alpin": 14, "Freestyle/Board": 42,  "Sprung": 0  },
  SLO: { "Eissport": 0,   "Kanal": 4,   "Ausdauer Schnee": 14,  "Ski Alpin": 22, "Freestyle/Board": 2,   "Sprung": 61 },
};

const CustomTooltipBar = ({ active, payload, label }) => {
  if (!active || !payload?.length) return null;
  const total = payload.reduce((s, p) => s + (p.value || 0), 0);
  return (
    <div style={{ background: "#1a1a2e", border: "1px solid #444", borderRadius: 8, padding: "10px 14px", color: "#fff", fontSize: 13 }}>
      <div style={{ fontWeight: 700, marginBottom: 6, fontSize: 15 }}>{label}</div>
      {payload.map(p => (
        <div key={p.name} style={{ display: "flex", justifyContent: "space-between", gap: 16 }}>
          <span style={{ color: p.fill }}>{p.name}</span>
          <span style={{ fontWeight: 600 }}>{p.value}</span>
        </div>
      ))}
      <div style={{ borderTop: "1px solid #555", marginTop: 6, paddingTop: 6, fontWeight: 700 }}>Gesamt: {total}</div>
    </div>
  );
};

const CustomTooltipPie = ({ active, payload }) => {
  if (!active || !payload?.length) return null;
  const d = payload[0];
  return (
    <div style={{ background: "#1a1a2e", border: "1px solid #444", borderRadius: 8, padding: "10px 14px", color: "#fff", fontSize: 13 }}>
      <div style={{ color: d.payload.fill, fontWeight: 700, marginBottom: 4 }}>{d.name}</div>
      <div>{d.value} Punkte ({d.payload.pct}%)</div>
    </div>
  );
};

const RADIAN = Math.PI / 180;
const renderCustomLabel = ({ cx, cy, midAngle, innerRadius, outerRadius, pct, name, value }) => {
  if (value === 0 || pct < 4) return null;
  const radius = innerRadius + (outerRadius - innerRadius) * 0.55;
  const x = cx + radius * Math.cos(-midAngle * RADIAN);
  const y = cy + radius * Math.sin(-midAngle * RADIAN);
  return (
    <text x={x} y={y} fill="white" textAnchor="middle" dominantBaseline="central" fontSize={11} fontWeight={700}>
      {pct}%
    </text>
  );
};

export default function App() {
  const [selectedNation, setSelectedNation] = useState("GER");
  const [activeIndex, setActiveIndex] = useState(null);

  const pieData = useMemo(() => {
    const pts = SPORT_PTS[selectedNation] || {};
    const total = Object.values(pts).reduce((s, v) => s + v, 0);
    return Object.entries(META_COLORS)
      .map(([name, fill]) => ({
        name,
        value: pts[name] || 0,
        fill,
        pct: total > 0 ? Math.round((pts[name] || 0) / total * 100) : 0,
      }))
      .filter(d => d.value > 0);
  }, [selectedNation]);

  const totalPts = pieData.reduce((s, d) => s + d.value, 0);
  const topSport = pieData.reduce((a, b) => (a.value > b.value ? a : b), { name: "–", pct: 0 });

  return (
    <div style={{ fontFamily: "'Segoe UI', system-ui, sans-serif", background: "#0f0f1a", minHeight: "100vh", color: "#fff", padding: "24px 20px" }}>
      
      {/* Header */}
      <div style={{ textAlign: "center", marginBottom: 32 }}>
        <div style={{ fontSize: 11, letterSpacing: 4, color: "#888", textTransform: "uppercase", marginBottom: 6 }}>
          Olympia 2026 · Milano-Cortina
        </div>
        <h1 style={{ fontSize: 26, fontWeight: 800, margin: 0, background: "linear-gradient(135deg, #FFD700, #FFA500)", WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent" }}>
          Medaillen & Sportbereich-Analyse
        </h1>
      </div>

      {/* === CHART 1: Horizontal Stacked Bar === */}
      <div style={{ background: "#16213e", borderRadius: 16, padding: "24px 20px", marginBottom: 24, border: "1px solid #1e3a5f" }}>
        <h2 style={{ fontSize: 15, fontWeight: 700, color: "#e0e0e0", margin: "0 0 4px 0" }}>
          🏅 Medaillen Top 15 Nationen
        </h2>
        <p style={{ fontSize: 12, color: "#666", margin: "0 0 20px 0" }}>
          Gestapelt · Gold / Silber / Bronze · sortiert nach Gesamtmedaillen
        </p>
        <ResponsiveContainer width="100%" height={420}>
          <BarChart
            data={MEDAL_DATA}
            layout="vertical"
            margin={{ top: 0, right: 60, left: 10, bottom: 0 }}
            barSize={18}
          >
            <XAxis type="number" tick={{ fill: "#888", fontSize: 11 }} axisLine={{ stroke: "#333" }} tickLine={false} />
            <YAxis type="category" dataKey="nation" tick={{ fill: "#ccc", fontSize: 12, fontWeight: 600 }} width={36} axisLine={false} tickLine={false} />
            <Tooltip content={<CustomTooltipBar />} cursor={{ fill: "rgba(255,255,255,0.04)" }} />
            <Legend
              wrapperStyle={{ fontSize: 12, paddingTop: 16 }}
              formatter={(v) => <span style={{ color: "#ccc" }}>{v}</span>}
            />
            <Bar dataKey="gold" name="Gold" stackId="a" fill="#FFD700" radius={[0, 0, 0, 0]}>
              <LabelList
                dataKey="gold"
                position="inside"
                style={{ fill: "#000", fontSize: 10, fontWeight: 700 }}
                formatter={v => v > 0 ? v : ""}
              />
            </Bar>
            <Bar dataKey="silver" name="Silber" stackId="a" fill="#C0C0C0">
              <LabelList
                dataKey="silver"
                position="inside"
                style={{ fill: "#333", fontSize: 10, fontWeight: 700 }}
                formatter={v => v > 0 ? v : ""}
              />
            </Bar>
            <Bar dataKey="bronze" name="Bronze" stackId="a" fill="#CD7F32" radius={[0, 4, 4, 0]}>
              <LabelList
                dataKey="bronze"
                position="inside"
                style={{ fill: "#fff", fontSize: 10, fontWeight: 700 }}
                formatter={v => v > 0 ? v : ""}
              />
              <LabelList
                dataKey="gesamt"
                position="right"
                style={{ fill: "#aaa", fontSize: 11, fontWeight: 600 }}
                formatter={v => `${v}`}
              />
            </Bar>
          </BarChart>
        </ResponsiveContainer>
      </div>

      {/* === CHART 2: Interaktive Torte === */}
      <div style={{ background: "#16213e", borderRadius: 16, padding: "24px 20px", border: "1px solid #1e3a5f" }}>
        <div style={{ display: "flex", alignItems: "flex-start", justifyContent: "space-between", flexWrap: "wrap", gap: 12, marginBottom: 20 }}>
          <div>
            <h2 style={{ fontSize: 15, fontWeight: 700, color: "#e0e0e0", margin: "0 0 4px 0" }}>
              🥧 Punkte nach Sportbereich
            </h2>
            <p style={{ fontSize: 12, color: "#666", margin: 0 }}>
              Punkte: Pl.1=8, Pl.2=7, … Pl.8=1 · wähle ein Land
            </p>
          </div>
          {/* Dropdown */}
          <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
            <span style={{ fontSize: 12, color: "#888" }}>Land:</span>
            <select
              value={selectedNation}
              onChange={e => setSelectedNation(e.target.value)}
              style={{
                background: "#0f0f1a", color: "#fff", border: "1px solid #FFD700",
                borderRadius: 8, padding: "6px 12px", fontSize: 14, fontWeight: 700,
                cursor: "pointer", outline: "none", appearance: "none",
                paddingRight: 28, backgroundImage: "url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='12' height='8' viewBox='0 0 12 8'%3E%3Cpath d='M1 1l5 5 5-5' stroke='%23FFD700' strokeWidth='2' fill='none'/%3E%3C/svg%3E\")",
                backgroundRepeat: "no-repeat", backgroundPosition: "right 10px center"
              }}
            >
              {Object.keys(SPORT_PTS).map(n => (
                <option key={n} value={n}>{n}</option>
              ))}
            </select>
          </div>
        </div>

        <div style={{ display: "flex", alignItems: "center", gap: 24, flexWrap: "wrap" }}>
          {/* Pie */}
          <div style={{ flex: "0 0 280px" }}>
            <ResponsiveContainer width={280} height={280}>
              <PieChart>
                <Pie
                  data={pieData}
                  cx="50%" cy="50%"
                  innerRadius={60} outerRadius={120}
                  paddingAngle={2}
                  dataKey="value"
                  labelLine={false}
                  label={renderCustomLabel}
                  onMouseEnter={(_, i) => setActiveIndex(i)}
                  onMouseLeave={() => setActiveIndex(null)}
                >
                  {pieData.map((entry, i) => (
                    <Cell
                      key={entry.name}
                      fill={entry.fill}
                      opacity={activeIndex === null || activeIndex === i ? 1 : 0.45}
                      stroke="none"
                    />
                  ))}
                </Pie>
                <Tooltip content={<CustomTooltipPie />} />
              </PieChart>
            </ResponsiveContainer>
          </div>

          {/* Legende + Stats */}
          <div style={{ flex: 1, minWidth: 200 }}>
            {/* Donut-Mitte Info */}
            <div style={{ marginBottom: 20, padding: "14px 18px", background: "#0f0f1a", borderRadius: 12, border: "1px solid #333" }}>
              <div style={{ fontSize: 11, color: "#888", marginBottom: 4 }}>Stärkstes Feld</div>
              <div style={{ fontSize: 16, fontWeight: 800, color: META_COLORS[topSport.name] || "#fff" }}>{topSport.name}</div>
              <div style={{ fontSize: 13, color: "#aaa" }}>{topSport.pct}% aller Punkte</div>
              <div style={{ marginTop: 10, fontSize: 11, color: "#888" }}>Gesamtpunkte</div>
              <div style={{ fontSize: 20, fontWeight: 800, color: "#FFD700" }}>{totalPts}</div>
            </div>

            {/* Sportbereich-Liste */}
            <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
              {Object.entries(META_COLORS).map(([name, color]) => {
                const d = pieData.find(p => p.name === name);
                const val = d?.value || 0;
                const pct = d?.pct || 0;
                return (
                  <div key={name} style={{ display: "flex", alignItems: "center", gap: 10 }}>
                    <div style={{ width: 12, height: 12, borderRadius: 3, background: color, flexShrink: 0 }} />
                    <div style={{ flex: 1, fontSize: 12, color: val > 0 ? "#ccc" : "#555" }}>{name}</div>
                    <div style={{ width: 80, height: 6, background: "#222", borderRadius: 4, overflow: "hidden" }}>
                      <div style={{ width: `${pct}%`, height: "100%", background: color, borderRadius: 4 }} />
                    </div>
                    <div style={{ fontSize: 12, color: val > 0 ? "#fff" : "#444", fontWeight: 600, width: 36, textAlign: "right" }}>
                      {val > 0 ? val : "–"}
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>

      <div style={{ textAlign: "center", fontSize: 11, color: "#444", marginTop: 20 }}>
        Olympia 2026 Milano-Cortina · Finale Ergebnisse
      </div>
    </div>
  );
}
