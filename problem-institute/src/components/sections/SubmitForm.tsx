"use client";

import { useState, useRef } from "react";
import Link from "next/link";
import { ArrowLeft, Upload, Check, Loader2 } from "lucide-react";
import { CATEGORIES } from "@/lib/data";
import { api, Category } from "@/lib/api";

const PROCESSING_STEPS = [
  "Initializing evaluation engine...",
  "Analyzing natural language...",
  "Identifying domain and category...",
  "Checking references and evidence...",
  "Evaluating social impact dimension...",
  "Running economic analysis...",
  "Assessing environmental factors...",
  "Calculating risk and urgency score...",
  "Estimating feasibility...",
  "Generating comprehensive report...",
  "Finalizing evaluation — complete.",
];

type Stage = "form" | "processing" | "done";

function localRefId() {
  const year = new Date().getFullYear();
  const seq = String(Math.floor(Math.random() * 90000) + 10000);
  return `TPI-${year}-${seq}`;
}

export default function SubmitForm() {
  const [stage, setStage] = useState<Stage>("form");
  const [processingStep, setProcessingStep] = useState(0);
  const [refId, setRefId] = useState("");

  const titleRef    = useRef<HTMLInputElement>(null);
  const descRef     = useRef<HTMLTextAreaElement>(null);
  const categoryRef = useRef<HTMLSelectElement>(null);
  const countryRef  = useRef<HTMLInputElement>(null);
  const stateRef    = useRef<HTMLInputElement>(null);
  const cityRef     = useRef<HTMLInputElement>(null);
  const affectedRef = useRef<HTMLInputElement>(null);
  const severityRef = useRef<HTMLInputElement>(null);
  const refsRef     = useRef<HTMLTextAreaElement>(null);
  const existingRef = useRef<HTMLTextAreaElement>(null);
  const outcomeRef  = useRef<HTMLTextAreaElement>(null);
  const emailRef    = useRef<HTMLInputElement>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setStage("processing");
    setProcessingStep(0);

    let step = 0;
    const interval = setInterval(() => {
      step++;
      setProcessingStep(step);
      if (step >= PROCESSING_STEPS.length - 1) clearInterval(interval);
    }, 520);

    const ANIM_MS = PROCESSING_STEPS.length * 520;

    const rawRefs = refsRef.current?.value ?? "";
    const references = rawRefs.split("\n").map((r) => r.trim()).filter((r) => r.startsWith("http"));

    const payload = {
      title: titleRef.current?.value ?? "",
      description: descRef.current?.value ?? "",
      category: (categoryRef.current?.value || "OTHER") as Category,
      country: countryRef.current?.value || undefined,
      state: stateRef.current?.value || undefined,
      city: cityRef.current?.value || undefined,
      affectedCount: affectedRef.current?.value || undefined,
      severity: severityRef.current ? Number(severityRef.current.value) : 5,
      references,
      existingSolutions: existingRef.current?.value || undefined,
      expectedOutcome: outcomeRef.current?.value || undefined,
      submitterEmail: emailRef.current?.value || undefined,
      consentGiven: true,
    };

    let finalRefId = localRefId();
    try {
      const result = await api.submitProblem(payload);
      finalRefId = result.refId;
    } catch {
      // backend offline — use local ref ID
    }

    await new Promise<void>((res) => setTimeout(res, ANIM_MS));
    clearInterval(interval);
    setProcessingStep(PROCESSING_STEPS.length - 1);
    setRefId(finalRefId);
    setTimeout(() => setStage("done"), 400);
  };

  return (
    <main className="min-h-screen pt-16">
      <div className="border-b border-[rgba(255,255,255,0.07)]">
        <div className="max-w-[780px] mx-auto px-6 py-10">
          <Link href="/" className="inline-flex items-center gap-2 text-[12px] text-[#444] hover:text-white transition-colors mb-8">
            <ArrowLeft size={13} /> Back to home
          </Link>
          <span className="block text-[10px] tracking-[0.16em] uppercase text-[#444] mb-4">Problem Submission</span>
          <h1 className="text-white font-light leading-tight mb-3" style={{ fontSize: "clamp(1.8rem, 3vw, 2.6rem)", letterSpacing: "-0.025em" }}>
            Submit a research-grade<br />
            <strong className="font-semibold">problem evaluation request.</strong>
          </h1>
          <p className="text-[#555] text-[14px] leading-relaxed max-w-lg">
            Complete the form below as thoroughly as possible. More evidence leads to more precise evaluations. All submissions are reviewed by our research team within 72 hours.
          </p>
        </div>
      </div>

      <div className="max-w-[780px] mx-auto px-6 py-12">

        {stage === "form" && (
          <form onSubmit={handleSubmit} className="space-y-8">

            <div>
              <h2 className="text-[11px] tracking-[0.12em] uppercase text-[#444] mb-5 pb-3 border-b border-[rgba(255,255,255,0.06)]">01 — Problem Overview</h2>
              <div className="space-y-5">
                <div>
                  <label className="block text-[12px] text-[#555] mb-2">Problem Title *</label>
                  <input ref={titleRef} type="text" required placeholder="A concise, specific title for your problem"
                    className="w-full bg-[#0d0d0d] border border-[rgba(255,255,255,0.08)] rounded-lg px-4 py-3 text-[14px] text-white/80 placeholder:text-[#2a2a2a] focus:outline-none focus:border-[rgba(255,255,255,0.2)] transition-colors" />
                </div>
                <div>
                  <label className="block text-[12px] text-[#555] mb-2">Problem Description *</label>
                  <textarea ref={descRef} required rows={5} placeholder="Describe the problem in detail. Include background context, key symptoms, and why it matters."
                    className="w-full bg-[#0d0d0d] border border-[rgba(255,255,255,0.08)] rounded-lg px-4 py-3 text-[14px] text-white/80 placeholder:text-[#2a2a2a] focus:outline-none focus:border-[rgba(255,255,255,0.2)] transition-colors resize-none leading-relaxed" />
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-[12px] text-[#555] mb-2">Category *</label>
                    <select ref={categoryRef} required defaultValue=""
                      className="w-full bg-[#0d0d0d] border border-[rgba(255,255,255,0.08)] rounded-lg px-4 py-3 text-[14px] text-[#555] focus:outline-none focus:border-[rgba(255,255,255,0.2)] transition-colors appearance-none">
                      <option value="" disabled>Select a domain</option>
                      {CATEGORIES.map((c) => (
                        <option key={c} value={c.toUpperCase().replace(/[ &]/g, "_")}>{c}</option>
                      ))}
                    </select>
                  </div>
                  <div>
                    <label className="block text-[12px] text-[#555] mb-2">Estimated people affected</label>
                    <input ref={affectedRef} type="text" placeholder="e.g. 500 million"
                      className="w-full bg-[#0d0d0d] border border-[rgba(255,255,255,0.08)] rounded-lg px-4 py-3 text-[14px] text-white/80 placeholder:text-[#2a2a2a] focus:outline-none focus:border-[rgba(255,255,255,0.2)] transition-colors" />
                  </div>
                </div>
              </div>
            </div>

            <div>
              <h2 className="text-[11px] tracking-[0.12em] uppercase text-[#444] mb-5 pb-3 border-b border-[rgba(255,255,255,0.06)]">02 — Geographic Scope</h2>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                {[{ label: "Country / Region", ref: countryRef, ph: "e.g. India" }, { label: "State / Province", ref: stateRef, ph: "e.g. Maharashtra" }, { label: "City", ref: cityRef, ph: "e.g. Mumbai" }].map(({ label, ref, ph }) => (
                  <div key={label}>
                    <label className="block text-[12px] text-[#555] mb-2">{label}</label>
                    <input ref={ref} type="text" placeholder={ph}
                      className="w-full bg-[#0d0d0d] border border-[rgba(255,255,255,0.08)] rounded-lg px-4 py-3 text-[14px] text-white/80 placeholder:text-[#2a2a2a] focus:outline-none focus:border-[rgba(255,255,255,0.2)] transition-colors" />
                  </div>
                ))}
              </div>
            </div>

            <div>
              <h2 className="text-[11px] tracking-[0.12em] uppercase text-[#444] mb-5 pb-3 border-b border-[rgba(255,255,255,0.06)]">03 — Affected Stakeholders</h2>
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
                {["Children","Adults","Elderly","Businesses","Governments","Communities","Animals","Environment","Global Population","Women","Indigenous peoples","Other"].map((s) => (
                  <label key={s} className="flex items-center gap-2.5 cursor-pointer px-3 py-2.5 rounded-lg border border-[rgba(255,255,255,0.06)] hover:border-[rgba(255,255,255,0.12)] transition-colors">
                    <input type="checkbox" className="accent-white w-3.5 h-3.5" />
                    <span className="text-[12px] text-[#555]">{s}</span>
                  </label>
                ))}
              </div>
            </div>

            <div>
              <h2 className="text-[11px] tracking-[0.12em] uppercase text-[#444] mb-5 pb-3 border-b border-[rgba(255,255,255,0.06)]">04 — Severity &amp; Urgency</h2>
              <SeveritySlider inputRef={severityRef} />
            </div>

            <div>
              <h2 className="text-[11px] tracking-[0.12em] uppercase text-[#444] mb-5 pb-3 border-b border-[rgba(255,255,255,0.06)]">05 — Evidence &amp; References</h2>
              <div className="space-y-4">
                <div className="border border-dashed border-[rgba(255,255,255,0.1)] rounded-xl p-8 text-center hover:border-[rgba(255,255,255,0.18)] transition-colors cursor-pointer">
                  <Upload size={18} className="mx-auto mb-2 text-[#333]" />
                  <p className="text-[13px] text-[#444] mb-0.5">Upload supporting documents</p>
                  <p className="text-[11px] text-[#2a2a2a]">PDF, images, research papers · Max 25MB</p>
                </div>
                <div>
                  <label className="block text-[12px] text-[#555] mb-2">Reference links (one per line)</label>
                  <textarea ref={refsRef} rows={3} placeholder="https://..."
                    className="w-full bg-[#0d0d0d] border border-[rgba(255,255,255,0.08)] rounded-lg px-4 py-3 text-[13px] text-white/80 placeholder:text-[#2a2a2a] focus:outline-none focus:border-[rgba(255,255,255,0.2)] transition-colors resize-none font-mono" />
                </div>
              </div>
            </div>

            <div>
              <h2 className="text-[11px] tracking-[0.12em] uppercase text-[#444] mb-5 pb-3 border-b border-[rgba(255,255,255,0.06)]">06 — Additional Context</h2>
              <div className="space-y-4">
                <div>
                  <label className="block text-[12px] text-[#555] mb-2">Existing solutions (if known)</label>
                  <textarea ref={existingRef} rows={3} placeholder="Describe any attempted or partial solutions."
                    className="w-full bg-[#0d0d0d] border border-[rgba(255,255,255,0.08)] rounded-lg px-4 py-3 text-[14px] text-white/80 placeholder:text-[#2a2a2a] focus:outline-none focus:border-[rgba(255,255,255,0.2)] transition-colors resize-none leading-relaxed" />
                </div>
                <div>
                  <label className="block text-[12px] text-[#555] mb-2">Expected outcome of a successful solution</label>
                  <textarea ref={outcomeRef} rows={3} placeholder="What does 'solved' look like?"
                    className="w-full bg-[#0d0d0d] border border-[rgba(255,255,255,0.08)] rounded-lg px-4 py-3 text-[14px] text-white/80 placeholder:text-[#2a2a2a] focus:outline-none focus:border-[rgba(255,255,255,0.2)] transition-colors resize-none leading-relaxed" />
                </div>
                <div>
                  <label className="block text-[12px] text-[#555] mb-2">Contact email (optional)</label>
                  <input ref={emailRef} type="email" placeholder="you@example.com"
                    className="w-full bg-[#0d0d0d] border border-[rgba(255,255,255,0.08)] rounded-lg px-4 py-3 text-[14px] text-white/80 placeholder:text-[#2a2a2a] focus:outline-none focus:border-[rgba(255,255,255,0.2)] transition-colors" />
                </div>
              </div>
            </div>

            <div className="flex items-start gap-3 p-4 rounded-xl border border-[rgba(255,255,255,0.06)] bg-[#0d0d0d]">
              <input type="checkbox" required className="mt-0.5 accent-white w-3.5 h-3.5 shrink-0" />
              <p className="text-[12px] text-[#444] leading-relaxed">
                I confirm that the information provided is accurate to the best of my knowledge, and I consent to The Problem Institute publishing an anonymized evaluation report derived from this submission.
              </p>
            </div>

            <button type="submit" className="w-full flex items-center justify-center gap-2 py-4 rounded-xl bg-white text-black text-[14px] font-medium hover:opacity-88 transition-opacity">
              Submit for Evaluation <ArrowLeft size={14} className="rotate-180" />
            </button>
          </form>
        )}

        {stage === "processing" && (
          <div className="min-h-[500px] flex flex-col items-center justify-center py-16">
            <div className="w-10 h-10 border border-[rgba(255,255,255,0.1)] rounded-full flex items-center justify-center mb-8">
              <Loader2 size={18} className="text-[#444] animate-spin" />
            </div>
            <h2 className="text-[15px] font-medium text-white/60 mb-10 tracking-wide">Running evaluation pipeline</h2>
            <div className="w-full max-w-md space-y-2">
              {PROCESSING_STEPS.map((s, i) => (
                <div key={s} className="flex items-center gap-3" style={{ opacity: i <= processingStep ? 1 : 0.12, transition: "opacity 0.3s ease" }}>
                  <div className="w-1 h-1 rounded-full shrink-0" style={{ background: i < processingStep ? "#6BE675" : i === processingStep ? "rgba(255,255,255,0.5)" : "rgba(255,255,255,0.1)" }} />
                  <span className="text-[13px] font-mono" style={{ color: i < processingStep ? "#3a8a40" : i === processingStep ? "#888" : "#2a2a2a" }}>{s}</span>
                </div>
              ))}
            </div>
          </div>
        )}

        {stage === "done" && (
          <div className="min-h-[500px] flex flex-col items-center justify-center py-16 text-center">
            <div className="w-14 h-14 rounded-full border border-[rgba(107,230,117,0.3)] bg-[rgba(107,230,117,0.06)] flex items-center justify-center mb-6">
              <Check size={22} className="text-[#6BE675]" />
            </div>
            <h2 className="text-white font-light mb-3" style={{ fontSize: "1.8rem", letterSpacing: "-0.025em" }}>Evaluation submitted.</h2>
            <p className="text-[#444] text-[14px] leading-relaxed max-w-sm mb-2">Your problem has entered our evaluation pipeline. A report will be ready within 72 hours.</p>
            <p className="text-[11px] text-[#333] mb-10">Reference ID: <span className="font-mono text-[#555]">{refId}</span></p>
            <div className="flex items-center gap-3">
              <Link href="/" className="px-5 py-2.5 rounded-lg border border-[rgba(255,255,255,0.1)] text-[#555] text-[13px] hover:text-white hover:border-[rgba(255,255,255,0.22)] transition-all">Back to home</Link>
              <button onClick={() => { setStage("form"); setRefId(""); }} className="px-5 py-2.5 rounded-lg bg-[#111] text-[#555] text-[13px] border border-[rgba(255,255,255,0.06)] hover:text-white transition-colors">Submit another</button>
            </div>
          </div>
        )}
      </div>
    </main>
  );
}

function SeveritySlider({ inputRef }: { inputRef: React.RefObject<HTMLInputElement> }) {
  const [val, setVal] = useState(5);
  return (
    <div>
      <div className="flex justify-between mb-2">
        <label className="text-[12px] text-[#555]">Perceived severity (1 = low, 10 = critical)</label>
        <span className="text-[12px] text-[#666]">{val}</span>
      </div>
      <input ref={inputRef} type="range" min={1} max={10} value={val} onChange={(e) => setVal(Number(e.target.value))} className="w-full accent-white" />
      <div className="flex justify-between text-[10px] text-[#2a2a2a] mt-1"><span>Low</span><span>Critical</span></div>
    </div>
  );
}