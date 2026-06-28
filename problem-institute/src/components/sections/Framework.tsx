import { FRAMEWORK_DIMENSIONS } from "@/lib/data";

export default function Framework() {
  return (
    <section id="framework" className="py-24 border-b border-[rgba(255,255,255,0.06)]">
      <div className="max-w-[1200px] mx-auto px-6">
        {/* Header */}
        <div className="max-w-xl mb-14">
          <span className="block text-[10px] tracking-[0.16em] uppercase text-[#444] mb-5">
            Evaluation Methodology
          </span>
          <h2
            className="text-white font-light leading-tight mb-5"
            style={{ fontSize: "clamp(2rem, 3.5vw, 2.8rem)", letterSpacing: "-0.025em" }}
          >
            A rigorous,<br />
            <strong className="font-semibold">multi-dimensional framework.</strong>
          </h2>
          <p className="text-[#555] text-[15px] leading-relaxed">
            Each submitted problem is evaluated across 12 structured dimensions before any recommendation is made. No score is assigned without traceable evidence.
          </p>
        </div>

        {/* Dimensions grid */}
        <div
          className="grid border border-[rgba(255,255,255,0.07)] rounded-xl overflow-hidden"
          style={{
            gridTemplateColumns: "repeat(auto-fill, minmax(240px, 1fr))",
            gap: "1px",
            background: "rgba(255,255,255,0.05)",
          }}
        >
          {FRAMEWORK_DIMENSIONS.map((dim) => (
            <div
              key={dim.title}
              className="bg-[#0d0d0d] hover:bg-[#111] transition-colors duration-200 p-5 group cursor-default"
            >
              <div
                className="text-[18px] mb-3 opacity-30 group-hover:opacity-60 transition-opacity"
                aria-hidden="true"
              >
                {dim.icon}
              </div>
              <h3 className="text-[13px] font-medium text-white/80 mb-1.5">{dim.title}</h3>
              <p className="text-[12px] text-[#444] leading-relaxed mb-4">{dim.desc}</p>
              {/* Score bar */}
              <div>
                <div className="flex items-center justify-between mb-1.5">
                  <span className="text-[10px] tracking-[0.08em] uppercase text-[#333]">
                    Avg. score
                  </span>
                  <span className="text-[10px] text-[#444]">{dim.score}</span>
                </div>
                <div className="h-px bg-[rgba(255,255,255,0.06)] rounded-full">
                  <div
                    className="h-full bg-white/20 rounded-full transition-all duration-700 group-hover:bg-white/40"
                    style={{ width: `${dim.score}%` }}
                  />
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Footer note */}
        <p className="text-[11px] text-[#333] mt-6 text-center leading-relaxed">
          All dimensions are weighted against domain-specific baselines. Weights are publicly auditable under our Open Methodology initiative.
        </p>
      </div>
    </section>
  );
}
