"use client";

import Link from "next/link";
import { useState, useEffect } from "react";
import { Menu, X } from "lucide-react";
import { cn } from "@/lib/utils";

const links = [
  { label: "Framework", href: "#framework" },
  { label: "Research", href: "#research" },
  { label: "Problems", href: "#problems" },
  { label: "About", href: "#about" },
  { label: "Experts", href: "#experts" },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={cn(
        "fixed top-0 left-0 right-0 z-50 transition-all duration-300",
        scrolled
          ? "bg-[#090909]/90 backdrop-blur-xl border-b border-[rgba(255,255,255,0.07)]"
          : "bg-transparent"
      )}
    >
      <nav className="max-w-[1200px] mx-auto px-6 h-[60px] flex items-center justify-between">
        {/* Logo */}
        <Link href="/" className="flex items-center gap-2.5 group">
          <div className="w-5 h-5 border border-[rgba(255,255,255,0.2)] rounded flex items-center justify-center">
            <div className="w-1.5 h-1.5 rounded-full bg-white opacity-70 group-hover:opacity-100 transition-opacity" />
          </div>
          <span className="text-[12px] font-medium tracking-[0.1em] uppercase text-white/80 group-hover:text-white transition-colors">
            The Problem Institute
          </span>
        </Link>

        {/* Desktop links */}
        <div className="hidden md:flex items-center gap-7">
          {links.map((l) => (
            <a
              key={l.label}
              href={l.href}
              className="text-[13px] text-[#666] hover:text-white/80 transition-colors duration-200"
            >
              {l.label}
            </a>
          ))}
        </div>

        {/* CTA */}
        <div className="hidden md:flex items-center gap-3">
          <Link
            href="/submit"
            className="text-[12px] font-medium px-4 py-2 rounded-md border border-[rgba(255,255,255,0.15)] text-white/70 hover:text-white hover:border-[rgba(255,255,255,0.3)] hover:bg-[rgba(255,255,255,0.04)] transition-all duration-200"
          >
            Submit a Problem
          </Link>
        </div>

        {/* Mobile toggle */}
        <button
          className="md:hidden text-[#666] hover:text-white p-1"
          onClick={() => setMobileOpen(!mobileOpen)}
          aria-label="Toggle menu"
        >
          {mobileOpen ? <X size={18} /> : <Menu size={18} />}
        </button>
      </nav>

      {/* Mobile menu */}
      {mobileOpen && (
        <div className="md:hidden bg-[#0d0d0d] border-b border-[rgba(255,255,255,0.07)] px-6 py-4 flex flex-col gap-4">
          {links.map((l) => (
            <a
              key={l.label}
              href={l.href}
              className="text-[14px] text-[#888] hover:text-white transition-colors"
              onClick={() => setMobileOpen(false)}
            >
              {l.label}
            </a>
          ))}
          <Link
            href="/submit"
            className="text-[13px] font-medium px-4 py-2.5 rounded-md border border-[rgba(255,255,255,0.15)] text-white/70 text-center mt-1"
            onClick={() => setMobileOpen(false)}
          >
            Submit a Problem
          </Link>
        </div>
      )}
    </header>
  );
}
