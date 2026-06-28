import { PROCESS_STEPS } from "@/lib/data";

export default function AIProcess() {
  return (
    <section className="py-24 border-b border-[rgba(255,255,255,0.06)]">
      <div className="max-w-[1200px] mx-auto px-6">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-start">
          {/* Left text */}
          <div>
            <span className="block text-[10px] tracking-[0.16em] uppercase text-[#444] mb-5">
              AI Evaluation Pipeline
            </span>
            <h2
              className="text-white font-light leading-tight mb-5"
              style={{ fontSize: "clamp(2rem, 3.5vw, 2.8rem)", letterSpacing: "-0.025em" }}
            >
              From submission to<br />
              <strong className="font-semibold">structured report in minutes.</strong>
            </h2>
            <p className="text-[#555] text-[15px] leading-relaxed mb-6">
              Our pipeline combines natural language analysis with domain-expert review to produce publication-grade evaluations that are reproducible, transparent, and machine-auditable.
            </p>
            <p className="text-[#444] text-[14px] leading-relaxed mb-8">
              The AI layer handles evidence extraction and preliminary scoring. Human researchers from our expert board validate every dimension score before the report is published.
            </p>

            {/* Stat callout */}
            <div className="flex items-center gap-6 p-5 border border-[rgba(255,255,255,0.07)] rounded-xl bg-[#0d0d0d]">
              <div>
                <div
                  className="text-white font-light"
                  style={{ fontSize: "2.2rem", letterSpacing: "-0.04em" }}
                >
                  72h
                </div>
                <div className="text-[11px] text-[#444] tracking-[0.06em] uppercase mt-0.5">
                  Avg. time to report
                </div>
              </div>
              <div className="w-px h-10 bg-[rgba(255,255,255,0.07)]" />
              <div>
                <div
                  className="text-white font-light"
                  style={{ fontSize: "2.2rem", letterSpacing: "-0.04em" }}
                >
                  98%
                </div>
                <div className="text-[11px] text-[#444] tracking-[0.06em] uppercase mt-0.5">
                  Expert validation rate
                </div>
              </div>
            </div>
          </div>

          {/* Right — process steps */}
          <div className="border border-[rgba(255,255,255,0.07)] rounded-xl overflow-hidden bg-[#0d0d0d]">
            {PROCESS_STEPS.map((step, i) => (
              <div
                key={step.num}
                className="flex items-center gap-4 px-5 py-4 border-b border-[rgba(255,255,255,0.05)] last:border-b-0 hover:bg-[#111] transition-colors group cursor-default"
              >
                {/* Number */}
                <div
                  className="w-7 h-7 rounded-full border border-[rgba(255,255,255,0.1)] flex items-center justify-center text-[11px] text-[#444] shrink-0 group-hover:border-[rgba(255,255,255,0.2)] group-hover:text-[#666] transition-all"
                >
                  {step.num}
                </div>

                {/* Connector line (not last) */}
                <div className="flex-1">
                  <div className="text-[13px] font-medium text-white/75 group-hover:text-white/90 transition-colors">
                    {step.name}
                  </div>
                </div>

                <div className="text-[11px] text-[#333] group-hover:text-[#555] transition-colors text-right">
                  {step.desc}
                </div>
              </div>
            ))}

            {/* Output indicator */}
            <div className="px-5 py-4 flex items-center gap-3 bg-[rgba(107,230,117,0.04)] border-t border-[rgba(107,230,117,0.1)]">
              <div className="w-2 h-2 rounded-full bg-[#6BE675]" />
              <span className="text-[12px] text-[#6BE675] font-medium">Comprehensive Report Generated</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
