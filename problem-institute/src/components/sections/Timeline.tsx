import { TIMELINE } from "@/lib/data";

export default function Timeline() {
  return (
    <section className="py-24 border-b border-[rgba(255,255,255,0.06)]">
      <div className="max-w-[1200px] mx-auto px-6">
        <div className="max-w-md mb-14">
          <span className="block text-[10px] tracking-[0.16em] uppercase text-[#444] mb-5">
            Organization Timeline
          </span>
          <h2
            className="text-white font-light leading-tight"
            style={{ fontSize: "clamp(2rem, 3.5vw, 2.8rem)", letterSpacing: "-0.025em" }}
          >
            A long-term<br />
            <strong className="font-semibold">commitment.</strong>
          </h2>
        </div>

        <div className="relative">
          {/* Vertical line */}
          <div className="absolute left-[38px] top-0 bottom-0 w-px bg-[rgba(255,255,255,0.06)]" />

          <div className="flex flex-col gap-0">
            {TIMELINE.map((item, i) => {
              const isPast = i <= 2;
              return (
                <div key={item.year} className="flex items-start gap-8 py-6 group">
                  {/* Year bubble */}
                  <div className="relative shrink-0">
                    <div
                      className="w-[76px] h-7 rounded-full border flex items-center justify-center text-[11px] font-medium tracking-[0.05em] transition-all duration-200"
                      style={{
                        borderColor: isPast
                          ? "rgba(255,255,255,0.18)"
                          : "rgba(255,255,255,0.07)",
                        color: isPast ? "rgba(255,255,255,0.7)" : "#333",
                        background: isPast ? "rgba(255,255,255,0.04)" : "transparent",
                      }}
                    >
                      {item.year}
                    </div>
                  </div>

                  {/* Content */}
                  <div className="flex-1 pb-6 border-b border-[rgba(255,255,255,0.04)] group-last:border-0">
                    <div className="flex items-center gap-2 mb-1.5">
                      <h3 className="text-[14px] font-medium text-white/80">{item.title}</h3>
                      {isPast && i === 2 && (
                        <span className="text-[9px] tracking-[0.1em] uppercase px-2 py-0.5 rounded-full bg-[rgba(107,230,117,0.1)] text-[#6BE675] border border-[rgba(107,230,117,0.15)]">
                          Current
                        </span>
                      )}
                    </div>
                    <p className="text-[13px] text-[#444] leading-relaxed max-w-xl">
                      {item.desc}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
