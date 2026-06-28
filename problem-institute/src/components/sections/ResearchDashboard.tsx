"use client";

import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
  RadarChart,
  PolarGrid,
  PolarAngleAxis,
  Radar,
  LineChart,
  Line,
  CartesianGrid,
} from "recharts";

const barData = [
  { month: "Jan", problems: 820 },
  { month: "Feb", problems: 940 },
  { month: "Mar", problems: 1100 },
  { month: "Apr", problems: 1320 },
  { month: "May", problems: 1180 },
  { month: "Jun", problems: 1540 },
  { month: "Jul", problems: 1390 },
  { month: "Aug", problems: 1620 },
  { month: "Sep", problems: 1850 },
  { month: "Oct", problems: 1720 },
  { month: "Nov", problems: 2010 },
  { month: "Dec", problems: 2240 },
];

const radarData = [
  { dim: "Social", score: 82 },
  { dim: "Economic", score: 74 },
  { dim: "Environment", score: 68 },
  { dim: "Technical", score: 59 },
  { dim: "Urgency", score: 78 },
  { dim: "Ethics", score: 88 },
  { dim: "Feasibility", score: 55 },
  { dim: "Scale", score: 63 },
];

const lineData = [
  { year: "2024", countries: 38 },
  { year: "Q1 '25", countries: 62 },
  { year: "Q2 '25", countries: 81 },
  { year: "Q3 '25", countries: 99 },
  { year: "Q4 '25", countries: 114 },
  { year: "Q1 '26", countries: 127 },
];

const customTooltipStyle = {
  backgroundColor: "#111",
  border: "1px solid rgba(255,255,255,0.08)",
  borderRadius: "8px",
  fontSize: "12px",
  color: "#888",
  padding: "8px 12px",
};

export default function ResearchDashboard() {
  return (
    <section id="research" className="py-24 border-b border-[rgba(255,255,255,0.06)]">
      <div className="max-w-[1200px] mx-auto px-6">
        <div className="max-w-md mb-12">
          <span className="block text-[10px] tracking-[0.16em] uppercase text-[#444] mb-5">
            Research Dashboard
          </span>
          <h2
            className="text-white font-light leading-tight"
            style={{ fontSize: "clamp(2rem, 3.5vw, 2.8rem)", letterSpacing: "-0.025em" }}
          >
            Data in{" "}
            <strong className="font-semibold">real time.</strong>
          </h2>
        </div>

        {/* Charts grid */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
          {/* Bar chart — submissions */}
          <div className="lg:col-span-2 bg-[#0d0d0d] border border-[rgba(255,255,255,0.07)] rounded-xl p-6">
            <div className="mb-6">
              <p className="text-[12px] font-medium text-white/60 mb-0.5">Submissions per month</p>
              <p className="text-[11px] text-[#333]">12-month rolling · 2025</p>
            </div>
            <ResponsiveContainer width="100%" height={200}>
              <BarChart data={barData} barSize={14}>
                <XAxis
                  dataKey="month"
                  tick={{ fill: "#333", fontSize: 11 }}
                  axisLine={false}
                  tickLine={false}
                />
                <YAxis
                  tick={{ fill: "#333", fontSize: 11 }}
                  axisLine={false}
                  tickLine={false}
                  width={35}
                />
                <Tooltip
                  contentStyle={customTooltipStyle}
                  cursor={{ fill: "rgba(255,255,255,0.03)" }}
                  labelStyle={{ color: "#666" }}
                  itemStyle={{ color: "#888" }}
                />
                <Bar
                  dataKey="problems"
                  fill="rgba(255,255,255,0.12)"
                  radius={[3, 3, 0, 0]}
                />
              </BarChart>
            </ResponsiveContainer>
          </div>

          {/* Radar */}
          <div className="bg-[#0d0d0d] border border-[rgba(255,255,255,0.07)] rounded-xl p-6">
            <div className="mb-4">
              <p className="text-[12px] font-medium text-white/60 mb-0.5">Average dimension scores</p>
              <p className="text-[11px] text-[#333]">Across all evaluations</p>
            </div>
            <ResponsiveContainer width="100%" height={200}>
              <RadarChart data={radarData}>
                <PolarGrid stroke="rgba(255,255,255,0.06)" />
                <PolarAngleAxis
                  dataKey="dim"
                  tick={{ fill: "#333", fontSize: 10 }}
                />
                <Radar
                  name="Score"
                  dataKey="score"
                  stroke="rgba(255,255,255,0.3)"
                  fill="rgba(255,255,255,0.06)"
                />
              </RadarChart>
            </ResponsiveContainer>
          </div>

          {/* Line chart — countries */}
          <div className="lg:col-span-3 bg-[#0d0d0d] border border-[rgba(255,255,255,0.07)] rounded-xl p-6">
            <div className="mb-6 flex items-end justify-between">
              <div>
                <p className="text-[12px] font-medium text-white/60 mb-0.5">Countries represented</p>
                <p className="text-[11px] text-[#333]">Growth since founding</p>
              </div>
              <div>
                <span className="text-[2rem] font-light text-white" style={{ letterSpacing: "-0.04em" }}>127</span>
                <span className="text-[11px] text-[#6BE675] ml-2">+33 this year</span>
              </div>
            </div>
            <ResponsiveContainer width="100%" height={140}>
              <LineChart data={lineData}>
                <CartesianGrid stroke="rgba(255,255,255,0.04)" vertical={false} />
                <XAxis
                  dataKey="year"
                  tick={{ fill: "#333", fontSize: 11 }}
                  axisLine={false}
                  tickLine={false}
                />
                <YAxis
                  tick={{ fill: "#333", fontSize: 11 }}
                  axisLine={false}
                  tickLine={false}
                  width={30}
                  domain={[0, 140]}
                />
                <Tooltip
                  contentStyle={customTooltipStyle}
                  cursor={{ stroke: "rgba(255,255,255,0.06)" }}
                  labelStyle={{ color: "#666" }}
                  itemStyle={{ color: "#888" }}
                />
                <Line
                  type="monotone"
                  dataKey="countries"
                  stroke="rgba(255,255,255,0.3)"
                  strokeWidth={1.5}
                  dot={{ fill: "#fff", r: 3, strokeWidth: 0 }}
                  activeDot={{ r: 4, fill: "#fff" }}
                />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>
    </section>
  );
}
