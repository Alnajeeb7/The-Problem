import { ArrowRight } from "lucide-react";

const values = [
  { label: "Integrity", desc: "We publish findings regardless of who they challenge." },
  { label: "Evidence", desc: "Every dimension score is traceable to source data." },
  { label: "Transparency", desc: "Our methodology is fully open and peer-reviewed." },
  { label: "Neutrality", desc: "No political or commercial agenda shapes our evaluations." },
  { label: "Global Collaboration", desc: "Built with contributors across 127 countries." },
  { label: "Ethics First", desc: "Human rights and fairness are non-negotiable criteria." },
];

export default function About() {
  return (
    <section id="about" className="py-24 border-b border-[rgba(255,255,255,0.06)]">
      <div className="max-w-[1200px] mx-auto px-6">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-start">
          {/* Left */}
          <div>
            <span className="block text-[10px] tracking-[0.16em] uppercase text-[#444] mb-5">
              About the Organization
            </span>
            <h2
              className="text-white font-light leading-tight mb-6"
              style={{ fontSize: "clamp(2rem, 3.5vw, 2.8rem)", letterSpacing: "-0.025em" }}
            >
              Built on the belief that<br />
              <strong className="font-semibold">diagnosis precedes cure.</strong>
            </h2>
            <p className="text-[#555] text-[15px] leading-relaxed mb-6">
              The Problem Institute is an independent research organization focused on identifying, evaluating, and prioritizing real-world problems through evidence-based analysis. Our interdisciplinary evaluation framework measures societal impact, economic relevance, technical feasibility, urgency, sustainability, scalability, ethical considerations, and long-term influence before recommending action.
            </p>
            <p className="text-[#444] text-[14px] leading-relaxed mb-8">
              We work with governments, universities, NGOs, and private institutions — not to build solutions ourselves, but to ensure that the solutions others build are pointed in the right direction from the very beginning.
            </p>
            <a
              href="#framework"
              className="inline-flex items-center gap-2 text-[13px] text-[#666] hover:text-white transition-colors"
            >
              Read our methodology <ArrowRight size={13} />
            </a>
          </div>

          {/* Right — values grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-px bg-[rgba(255,255,255,0.06)] border border-[rgba(255,255,255,0.06)] rounded-xl overflow-hidden">
            {values.map((v) => (
              <div
                key={v.label}
                className="bg-[#0d0d0d] hover:bg-[#111] transition-colors p-5"
              >
                <div className="w-1 h-1 rounded-full bg-[#333] mb-3" />
                <p className="text-[13px] font-medium text-white/80 mb-1.5">{v.label}</p>
                <p className="text-[12px] text-[#444] leading-relaxed">{v.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
