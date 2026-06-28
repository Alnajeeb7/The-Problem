import Link from "next/link";

const footerLinks = {
  Research: ["Framework", "Publications", "Open Data", "API", "Case Studies"],
  Organization: ["About", "Team", "Partners", "Careers", "Press"],
  Submit: ["Submit Problem", "Track Submission", "Evaluation Guide", "FAQ"],
  Legal: ["Privacy Policy", "Terms of Use", "Data License", "Contact"],
};

export default function Footer() {
  return (
    <footer className="border-t border-[rgba(255,255,255,0.07)]">
      <div className="max-w-[1200px] mx-auto px-6 py-16">
        <div className="grid grid-cols-2 md:grid-cols-5 gap-10 mb-14">
          {/* Brand */}
          <div className="col-span-2 md:col-span-1">
            <div className="flex items-center gap-2 mb-4">
              <div className="w-4 h-4 border border-[rgba(255,255,255,0.2)] rounded flex items-center justify-center">
                <div className="w-1 h-1 rounded-full bg-white/60" />
              </div>
              <span className="text-[11px] font-medium tracking-[0.1em] uppercase text-white/50">
                TPI
              </span>
            </div>
            <p className="text-[12px] text-[#444] leading-relaxed">
              An independent research organization evaluating real-world problems through evidence-based analysis.
            </p>
            <p className="text-[11px] text-[#333] mt-4">Est. 2024 · Geneva, Switzerland</p>
          </div>

          {/* Links */}
          {Object.entries(footerLinks).map(([group, items]) => (
            <div key={group}>
              <h4 className="text-[11px] font-medium tracking-[0.1em] uppercase text-[#444] mb-4">
                {group}
              </h4>
              <ul className="flex flex-col gap-2.5">
                {items.map((item) => (
                  <li key={item}>
                    <Link
                      href="#"
                      className="text-[12px] text-[#333] hover:text-[#888] transition-colors duration-200"
                    >
                      {item}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Bottom */}
        <div className="border-t border-[rgba(255,255,255,0.05)] pt-8 flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
          <p className="text-[11px] text-[#2a2a2a]">
            © 2026 The Problem Institute. All rights reserved.
          </p>
          <div className="flex items-center gap-6">
            {["X / Twitter", "LinkedIn", "GitHub", "Newsletter"].map((s) => (
              <Link
                key={s}
                href="#"
                className="text-[11px] text-[#2a2a2a] hover:text-[#555] transition-colors"
              >
                {s}
              </Link>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}
