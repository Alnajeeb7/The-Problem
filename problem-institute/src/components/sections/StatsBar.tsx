"use client";

import { useRef, useState, useEffect } from "react";
import { useStats } from "@/hooks/useStats";

function useInView(ref: React.RefObject<Element>) {
  const [inView, setInView] = useState(false);
  useEffect(() => {
    if (!ref.current) return;
    const obs = new IntersectionObserver(
      ([e]) => { if (e.isIntersecting) { setInView(true); obs.disconnect(); } },
      { threshold: 0.3 }
    );
    obs.observe(ref.current);
    return () => obs.disconnect();
  }, [ref]);
  return inView;
}

export default function StatsBar() {
  const ref = useRef<HTMLDivElement>(null!);
  const inView = useInView(ref);
  const { stats } = useStats();

  return (
    <div ref={ref} className="border-t border-b border-[rgba(255,255,255,0.07)] bg-[#0d0d0d]">
      <div className="max-w-[1200px] mx-auto grid grid-cols-2 md:grid-cols-5 divide-x divide-[rgba(255,255,255,0.06)]">
        {stats.map((s, i) => (
          <div
            key={s.label}
            className="py-7 px-6 text-center"
            style={{
              opacity: inView ? 1 : 0,
              transform: inView ? "none" : "translateY(10px)",
              transition: `opacity 0.6s ease ${i * 0.08}s, transform 0.6s ease ${i * 0.08}s`,
            }}
          >
            <div className="text-white font-light tracking-tight mb-1"
              style={{ fontSize: "1.85rem", letterSpacing: "-0.03em" }}>
              {s.num}
            </div>
            <div className="text-[11px] tracking-[0.08em] uppercase text-[#444]">
              {s.label}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
