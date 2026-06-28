import { FEATURED_PROBLEMS } from "@/lib/data";
import { ArrowUpRight } from "lucide-react";
import { cn } from "@/lib/utils";

const priorityConfig = {
  critical: { label: "Critical", color: "#FF5B5B" },
  high: { label: "High", color: "#FFA45B" },
  elevated: { label: "Elevated", color: "#FFD45B" },
};

export default function FeaturedProblems() {
  return (
    <section id="problems" className="py-24 border-b border-[rgba(255,255,255,0.06)]">
      <div className="max-w-[1200px] mx-auto px-6">
        {/* Header */}
        <div className="flex items-end justify-between mb-12 flex-wrap gap-4">
          <div className="max-w-md">
            <span className="block text-[10px] tracking-[0.16em] uppercase text-[#444] mb-5">
              Featured Evaluations
            </span>
            <h2
              className="text-white font-light leading-tight"
              style={{ fontSize: "clamp(2rem, 3.5vw, 2.8rem)", letterSpacing: "-0.025em" }}
            >
              Problems under{" "}
              <strong className="font-semibold">active review.</strong>
            </h2>
          </div>
          <a
            href="#"
            className="inline-flex items-center gap-1.5 text-[12px] text-[#444] hover:text-white transition-colors border-b border-[rgba(255,255,255,0.08)] pb-px"
          >
            View all 12,842 problems <ArrowUpRight size={12} />
          </a>
        </div>

        {/* Cards */}
        <div
          className="grid gap-px bg-[rgba(255,255,255,0.05)] border border-[rgba(255,255,255,0.07)] rounded-xl overflow-hidden"
          style={{ gridTemplateColumns: "repeat(auto-fill, minmax(320px, 1fr))" }}
        >
          {FEATURED_PROBLEMS.map((p) => {
            const priority = priorityConfig[p.priority];
            return (
              <div
                key={p.title}
                className="bg-[#0d0d0d] hover:bg-[#111] transition-colors duration-200 p-6 group cursor-pointer relative"
              >
                {/* Top line */}
                <div
                  className="absolute top-0 left-6 right-6 h-px opacity-0 group-hover:opacity-100 transition-opacity"
                  style={{
                    background:
                      "linear-gradient(90deg, transparent, rgba(255,255,255,0.1), transparent)",
                  }}
                />

                {/* Header row */}
                <div className="flex items-start justify-between mb-4">
                  <span className="text-[10px] tracking-[0.1em] uppercase text-[#444] border border-[rgba(255,255,255,0.07)] rounded-full px-3 py-1">
                    {p.category}
                  </span>
                  <div className="text-right">
                    <div
                      className="font-light text-white leading-none"
                      style={{ fontSize: "2rem", letterSpacing: "-0.04em" }}
                    >
                      {p.score}
                    </div>
                    <div className="text-[9px] tracking-[0.08em] uppercase text-[#333] mt-0.5">
                      Priority Score
                    </div>
                  </div>
                </div>

                {/* Title + desc */}
                <h3 className="text-[14px] font-medium text-white/85 mb-2 leading-snug">
                  {p.title}
                </h3>
                <p className="text-[12px] text-[#444] leading-relaxed mb-5">
                  {p.desc}
                </p>

                {/* Meta */}
                <div className="flex items-center gap-4">
                  <div className="flex items-center gap-1.5">
                    <span
                      className="w-1.5 h-1.5 rounded-full"
                      style={{ background: priority.color }}
                    />
                    <span className="text-[11px]" style={{ color: priority.color }}>
                      {priority.label}
                    </span>
                  </div>
                  <span className="text-[11px] text-[#333]">
                    {p.countries} countries
                  </span>
                  <span className="text-[11px] text-[#333]">
                    {p.affected} affected
                  </span>
                </div>

                {/* Hover arrow */}
                <div className="absolute top-5 right-5 opacity-0 group-hover:opacity-30 transition-opacity">
                  <ArrowUpRight size={14} className="text-white" />
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
