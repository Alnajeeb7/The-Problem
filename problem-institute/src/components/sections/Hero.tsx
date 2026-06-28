"use client";

import Link from "next/link";
import { ArrowRight } from "lucide-react";

export default function Hero() {
  return (
    <section className="relative min-h-screen flex flex-col items-center justify-center px-6 pt-20 pb-16 text-center overflow-hidden">
      {/* Grid background */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          backgroundImage: `
            linear-gradient(rgba(255,255,255,0.028) 1px, transparent 1px),
            linear-gradient(90deg, rgba(255,255,255,0.028) 1px, transparent 1px)
          `,
          backgroundSize: "64px 64px",
          maskImage:
            "radial-gradient(ellipse 75% 65% at 50% 35%, black 20%, transparent 100%)",
        }}
      />

      {/* Glow orb */}
      <div
        className="absolute top-0 left-1/2 -translate-x-1/2 pointer-events-none"
        style={{
          width: "700px",
          height: "420px",
          background:
            "radial-gradient(ellipse at 50% 0%, rgba(255,255,255,0.038) 0%, transparent 70%)",
        }}
      />

      {/* Badge */}
      <div className="relative inline-flex items-center gap-2.5 px-4 py-2 rounded-full border border-[rgba(255,255,255,0.08)] bg-[#111] mb-10">
        <span
          className="w-[5px] h-[5px] rounded-full bg-[#6BE675] animate-pulse-dot"
          style={{ animation: "pulse-dot 2.2s ease-in-out infinite" }}
        />
        <span className="text-[11px] tracking-[0.1em] uppercase text-[#555]">
          Independent Research Organization
        </span>
      </div>

      {/* Headline */}
      <h1
        className="relative text-white leading-[1.1] tracking-tight mb-6"
        style={{
          fontSize: "clamp(2.8rem, 5.5vw, 4.6rem)",
          fontWeight: 300,
          maxWidth: "860px",
          letterSpacing: "-0.03em",
        }}
      >
        Every great solution begins with
        <br />
        <em
          className="not-italic"
          style={{ fontWeight: 600 }}
        >
          understanding the right problem.
        </em>
      </h1>

      {/* Subheading */}
      <p
        className="relative text-[#555] leading-relaxed mb-10"
        style={{ fontSize: "16px", maxWidth: "520px" }}
      >
        We evaluate real-world problems through structured multi-dimensional analysis — helping governments, researchers, entrepreneurs, and institutions identify where meaningful change begins.
      </p>

      {/* Buttons */}
      <div className="relative flex items-center gap-3 flex-wrap justify-center">
        <Link
          href="/submit"
          className="flex items-center gap-2 px-6 py-3 rounded-lg bg-white text-black text-[13px] font-medium hover:opacity-88 transition-opacity"
        >
          Submit a Problem
          <ArrowRight size={14} />
        </Link>
        <a
          href="#framework"
          className="flex items-center gap-2 px-6 py-3 rounded-lg border border-[rgba(255,255,255,0.1)] text-[#666] text-[13px] font-medium hover:text-white hover:border-[rgba(255,255,255,0.22)] transition-all"
        >
          Explore the Framework
        </a>
      </div>

      {/* Scroll hint */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 opacity-20">
        <div className="w-px h-10 bg-white" />
      </div>
    </section>
  );
}
