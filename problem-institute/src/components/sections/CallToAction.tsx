import Link from "next/link";
import { ArrowRight } from "lucide-react";

const partnerTypes = [
  "Research Institutions",
  "Governments",
  "Corporations",
  "Universities",
  "NGOs",
  "Impact Investors",
];

export default function CallToAction() {
  return (
    <section className="py-28 relative overflow-hidden border-b border-[rgba(255,255,255,0.06)]">
      {/* Background glow */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            "radial-gradient(ellipse 70% 60% at 50% 100%, rgba(255,255,255,0.022) 0%, transparent 65%)",
        }}
      />
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          backgroundImage: `
            linear-gradient(rgba(255,255,255,0.018) 1px, transparent 1px),
            linear-gradient(90deg, rgba(255,255,255,0.018) 1px, transparent 1px)
          `,
          backgroundSize: "64px 64px",
          maskImage: "radial-gradient(ellipse 60% 70% at 50% 100%, black, transparent)",
        }}
      />

      <div className="relative max-w-[700px] mx-auto px-6 text-center">
        <span className="block text-[10px] tracking-[0.16em] uppercase text-[#444] mb-6">
          Get Involved
        </span>
        <h2
          className="text-white font-light leading-tight mb-5"
          style={{ fontSize: "clamp(2.2rem, 4vw, 3.4rem)", letterSpacing: "-0.03em" }}
        >
          A problem worth solving<br />
          <strong className="font-semibold">deserves rigorous evaluation first.</strong>
        </h2>
        <p className="text-[#555] text-[15px] leading-relaxed mb-10 max-w-md mx-auto">
          Submit a problem and receive a comprehensive, evidence-based evaluation report within 72 hours — or partner with us to support the infrastructure.
        </p>

        <div className="flex items-center justify-center gap-3 flex-wrap mb-14">
          <Link
            href="/submit"
            className="flex items-center gap-2 px-7 py-3.5 rounded-lg bg-white text-black text-[13px] font-medium hover:opacity-88 transition-opacity"
          >
            Submit a Problem <ArrowRight size={13} />
          </Link>
          <Link
            href="#"
            className="px-7 py-3.5 rounded-lg border border-[rgba(255,255,255,0.1)] text-[#666] text-[13px] font-medium hover:text-white hover:border-[rgba(255,255,255,0.22)] transition-all"
          >
            Become a Partner
          </Link>
        </div>

        {/* Partner types */}
        <div className="flex flex-wrap gap-2 justify-center">
          {partnerTypes.map((t) => (
            <span
              key={t}
              className="text-[11px] text-[#333] border border-[rgba(255,255,255,0.06)] rounded-full px-3.5 py-1.5"
            >
              {t}
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}
