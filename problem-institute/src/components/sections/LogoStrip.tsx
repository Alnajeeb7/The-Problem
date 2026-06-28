import { LOGOS } from "@/lib/data";

export default function LogoStrip() {
  const doubled = [...LOGOS, ...LOGOS];

  return (
    <div className="relative border-b border-[rgba(255,255,255,0.05)] py-10 overflow-hidden">
      {/* Label */}
      <p className="text-center text-[10px] tracking-[0.18em] uppercase text-[#333] mb-7">
        Illustrative Partners &amp; Affiliates
      </p>

      {/* Fade edges */}
      <div
        className="absolute left-0 top-0 bottom-0 w-28 pointer-events-none z-10"
        style={{ background: "linear-gradient(90deg, #090909, transparent)" }}
      />
      <div
        className="absolute right-0 top-0 bottom-0 w-28 pointer-events-none z-10"
        style={{ background: "linear-gradient(-90deg, #090909, transparent)" }}
      />

      {/* Scrolling track */}
      <div className="flex w-max animate-scroll-logos">
        {doubled.map((logo, i) => (
          <span
            key={i}
            className="mx-10 text-[12px] font-medium tracking-[0.07em] uppercase whitespace-nowrap"
            style={{ color: "rgba(255,255,255,0.18)" }}
          >
            {logo}
          </span>
        ))}
      </div>
    </div>
  );
}
