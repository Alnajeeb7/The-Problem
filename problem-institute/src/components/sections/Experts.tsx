import { EXPERTS } from "@/lib/data";

export default function Experts() {
  return (
    <section id="experts" className="py-24 border-b border-[rgba(255,255,255,0.06)]">
      <div className="max-w-[1200px] mx-auto px-6">
        <div className="flex items-end justify-between mb-12 flex-wrap gap-4">
          <div>
            <span className="block text-[10px] tracking-[0.16em] uppercase text-[#444] mb-5">
              Expert Review Board
            </span>
            <h2
              className="text-white font-light leading-tight"
              style={{ fontSize: "clamp(2rem, 3.5vw, 2.8rem)", letterSpacing: "-0.025em" }}
            >
              Interdisciplinary<br />
              <strong className="font-semibold">by design.</strong>
            </h2>
          </div>
          <a
            href="#"
            className="text-[12px] text-[#444] hover:text-white transition-colors border-b border-[rgba(255,255,255,0.08)] pb-px"
          >
            Meet all 34 researchers →
          </a>
        </div>

        <div
          className="grid gap-px bg-[rgba(255,255,255,0.05)] border border-[rgba(255,255,255,0.07)] rounded-xl overflow-hidden"
          style={{ gridTemplateColumns: "repeat(auto-fill, minmax(220px, 1fr))" }}
        >
          {EXPERTS.map((e) => (
            <div
              key={e.name}
              className="bg-[#0d0d0d] hover:bg-[#111] transition-colors p-6 group cursor-default"
            >
              {/* Avatar */}
              <div className="w-11 h-11 rounded-full border border-[rgba(255,255,255,0.08)] flex items-center justify-center bg-[#161616] mb-4 group-hover:border-[rgba(255,255,255,0.14)] transition-colors">
                <span className="text-[12px] font-medium text-[#555] group-hover:text-[#888] transition-colors">
                  {e.initials}
                </span>
              </div>
              <h3 className="text-[13px] font-medium text-white/75 mb-1">{e.name}</h3>
              <p className="text-[12px] text-[#444] mb-0.5">{e.role}</p>
              <p className="text-[11px] text-[#333]">{e.institution}</p>
            </div>
          ))}

          {/* Join card */}
          <div className="bg-[#0d0d0d] hover:bg-[#111] transition-colors p-6 cursor-pointer group border-l border-[rgba(255,255,255,0.05)] flex flex-col justify-center">
            <div className="w-11 h-11 rounded-full border border-dashed border-[rgba(255,255,255,0.1)] flex items-center justify-center mb-4">
              <span className="text-[18px] text-[#333] group-hover:text-[#555] transition-colors">+</span>
            </div>
            <p className="text-[13px] font-medium text-[#333] group-hover:text-[#666] transition-colors mb-1">
              Join the Board
            </p>
            <p className="text-[11px] text-[#2a2a2a]">
              We review applications quarterly.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
