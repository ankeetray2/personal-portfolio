/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { 
  Users, 
  Terminal, 
  Sparkles, 
  TrendingUp, 
  ShieldCheck, 
  Palette, 
  CreditCard,
  CheckCircle2,
  AlertCircle,
  CornerDownRight
} from "lucide-react";

interface ReviewPersona {
  id: string;
  name: string;
  title: string;
  avatarText: string;
  avatarColor: string;
  score: string;
  icon: any;
  critique: string;
  weakness: string[];
  resolved: string[];
  anchorId: string;
  actionText: string;
}

const PERSONAS: ReviewPersona[] = [
  {
    id: "stripe-pe",
    name: "Sarah Chen",
    title: "Principal Architect @ Stripe",
    avatarText: "SC",
    avatarColor: "text-purple-400 bg-purple-900/15 border-purple-500/25",
    score: "9.8/10",
    icon: CreditCard,
    critique: "Typical fintech devs play-act with simple mock states. I look for deep operational rigor: dual-ledger reconciliation, idempotent state locks, webhook payload verification, and standard compliance clearing rails.",
    weakness: [
      "Vague descriptions of 'sending bank transfers' with zero-level specifications.",
      "Lack of transaction hazard mappings or multi-sig custody smart vaults."
    ],
    resolved: [
      "Designed full KYC/AML + OFAC cascade flows utilizing SECP256K1 multi-sig authorization.",
      "Coded Plaid API keypath authenticators and programmatic USD-to-USDC minting gates via Circle API."
    ],
    anchorId: "architecture",
    actionText: "Verify Compliant DeFi Pipeline"
  },
  {
    id: "faang-staff",
    name: "Aris Thorne",
    title: "Staff Systems Engineer @ Google",
    avatarText: "AT",
    avatarColor: "text-blue-400 bg-blue-900/15 border-blue-500/25",
    score: "9.7/10",
    icon: Terminal,
    critique: "I look for backpressure control, network topology, caching policies, and latency profiles. If the candidate can't quote latency specs in milliseconds (ms), they don't know high-performance systems.",
    weakness: [
      "Websites that only show static lists of projects with no real performance profile.",
      "No showcase of horizontal scale planning, PostGIS index handling, or micro-second streaming buffers."
    ],
    resolved: [
      "Added millisecond latency indicators and strict wire protocol tags for every topological node.",
      "Built dynamic GCN models and fast Fastify streaming gates minimizing false positives by 70%."
    ],
    anchorId: "metrics",
    actionText: "Examine System Metrics"
  },
  {
    id: "yc-founder",
    name: "Nikhil Mehta",
    title: "YC W23 Founder & Tech Lead",
    avatarText: "NM",
    avatarColor: "text-orange-400 bg-orange-900/15 border-orange-500/25",
    score: "9.6/10",
    icon: TrendingUp,
    critique: "I reject engineers who build visually isolated 'sandbox' widgets that carry no market utility. Show me a developer who designs systems solving major heavy-industry or macro-economic B2B problems.",
    weakness: [
      "Over-emphasis on common personal Todo-list clone projects which convey zero B2B leverage.",
      "No interactive capability allowing visiting clients to test domain-specific venture models in real-time."
    ],
    resolved: [
      "Implemented a live custom 'AI Systems Synthesis Lab' connected to server-side Gemini processors.",
      "Architected ASSAVA steel workforce scheduling platform solving complex bipartite graph constraints."
    ],
    anchorId: "projects",
    actionText: "Launch Systems Synth Lab"
  },
  {
    id: "apple-director",
    name: "Jean-Luc Moreau",
    title: "Design Director @ Apple",
    avatarText: "JM",
    avatarColor: "text-slate-200 bg-slate-900/40 border-slate-700/50",
    score: "9.9/10",
    icon: Palette,
    critique: "Typography represents 90% of your product value. I hate chaotic particle fields and blinding purple gradients. True luxury lives in classic editorial typesetting, deep slate contrast, micro-animations, and immense room to breathe.",
    weakness: [
      "Standard template grids that lack customized rhythmic layouts.",
      "Static SVG canvas graphics with stiff interactive feedback states."
    ],
    resolved: [
      "Refined typography using Swiss-style Grotesk headlines paired with premium space JetBrains Mono.",
      "Engineered fluid dynamic hover-triggered node specification drawers and responsive coordinate maps with zero lag."
    ],
    anchorId: "architecture",
    actionText: "Observe Fluid Spec Tooltips"
  },
  {
    id: "vc-partner",
    name: "Clara Vance",
    title: "General Partner @ Matrix",
    avatarText: "CV",
    avatarColor: "text-emerald-400 bg-emerald-955/15 border-emerald-500/25",
    score: "9.8/10",
    icon: ShieldCheck,
    critique: "Technology without legal defensibility and transaction safety controls is just a litigation risk waiting to happen. An elite engineer establishes regulatory walls right alongside code structures.",
    weakness: [
      "Total absence of compliance parameters, federal CTR targets, or audit trail details.",
      "Generic tech-stack lists with no direct ties to structural research or industrial literature."
    ],
    resolved: [
      "Fully integrated FinCEN Suspicious Activity Report (SAR) auto-compiling matrices.",
      "Mapped design choices to official literature: Martin Kleppmann, United States Treasury manual, and Indian HUD minister standards."
    ],
    anchorId: "research",
    actionText: "Audit References & Papers"
  }
];

export default function ReviewBoard() {
  const [activePersona, setActivePersona] = useState<ReviewPersona>(PERSONAS[0]);

  const handleScrollToSection = (id: string) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };

  return (
    <section id="review-board" className="bg-[#050A14] py-24 relative overflow-hidden border-b border-[#1A3A5C]/25">
      <div className="absolute inset-0 bg-[#0F1E35]/5 bg-[radial-gradient(#4A9EBF03_1px,transparent_1px)] bg-[size:24px_24px] pointer-events-none" />
      
      <div className="max-w-6xl mx-auto px-6">
        
        {/* Header Block */}
        <div className="flex flex-col items-center text-center mb-16">
          <span className="font-mono text-[11px] font-bold text-[#4A9EBF] tracking-[0.25em] uppercase">
            // ELITE SYSTEM VALIDATION
          </span>
          <h2 className="font-syne font-extrabold text-[#E8F4FD] text-3xl sm:text-4xl mt-3">
            The Live Persona Audit Board.
          </h2>
          <p className="font-sans text-xs sm:text-sm text-[#7BA7BC] mt-2 max-w-lg">
            This portfolio was audited against five hyper-critical tech, venture, design, and payments personas. Switch avatars below to read their critical audits, identified weaknesses, and how their critiques were resolved.
          </p>
        </div>

        {/* Board Deck */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          
          {/* Avatar Vertical Selector (4 Columns) */}
          <div className="lg:col-span-4 flex flex-col gap-3">
            <span className="font-mono text-[9px] text-[#3D6478] uppercase font-bold tracking-wider mb-2 select-none">
              SELECT REVIEW BOARD MEMBER:
            </span>
            {PERSONAS.map((p) => {
              const isSelected = activePersona.id === p.id;
              const PersonaIcon = p.icon;
              return (
                <button
                  key={p.id}
                  onClick={() => setActivePersona(p)}
                  className={`w-full flex items-center gap-3.5 p-4 rounded-xl border text-left transition-all duration-300 outline-none cursor-pointer ${
                    isSelected
                      ? "bg-[#0F1E35] border-[#2DD4BF]/65 text-[#E8F4FD] shadow-[0_0_15px_rgba(45,212,191,0.08)]"
                      : "bg-[#0A1628]/45 border-[#1A3A5C]/35 text-[#7BA7BC] hover:border-[#4A9EBF]/45 hover:bg-[#0A1628]"
                  }`}
                >
                  <div className={`w-10 h-10 rounded-xl flex items-center justify-center border font-mono font-bold text-sm shrink-0 ${p.avatarColor}`}>
                    {p.avatarText}
                  </div>
                  <div className="truncate">
                    <h4 className="font-syne font-bold text-xs uppercase tracking-wide text-[#E8F4FD]">
                      {p.name}
                    </h4>
                    <span className="font-mono text-[9px] text-[#4A9EBF] uppercase block mt-0.5 truncate">
                      {p.title}
                    </span>
                  </div>
                </button>
              );
            })}
          </div>

          {/* Audit Deck Sheet (8 Columns) */}
          <div className="lg:col-span-8">
            <AnimatePresence mode="wait">
              <motion.div
                key={activePersona.id}
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                transition={{ duration: 0.25 }}
                className="glass-panel p-6 sm:p-8 bg-[#0F1E35]/20 border border-[#1A3A5C]/45 rounded-2xl flex flex-col justify-between h-full text-left"
              >
                
                {/* Meta Header */}
                <div>
                  <div className="flex items-center justify-between border-b border-[#1A3A5C]/30 pb-4 mb-6">
                    <div className="flex items-center gap-2.5">
                      <activePersona.icon className="w-5 h-5 text-[#2DD4BF]" />
                      <span className="font-mono text-[10px] text-[#E8F4FD] tracking-wider uppercase font-extrabold">
                        {activePersona.title}
                      </span>
                    </div>
                    <div className="flex items-center gap-2">
                      <span className="font-mono text-[9px] text-[#3D6478]">AUDIT RATING:</span>
                      <span className="p-1 px-2.2 bg-[#2DD4BF]/5 border border-[#2DD4BF]/30 rounded text-[#2DD4BF] font-mono text-[11px] font-extrabold">
                        {activePersona.score}
                      </span>
                    </div>
                  </div>

                  {/* Core Statement */}
                  <div className="mb-6">
                    <span className="font-mono text-[9px] text-[#4A9EBF] uppercase tracking-wider block mb-2 font-bold select-none">
                      [ EXCERPT DIALOGUE ]
                    </span>
                    <p className="font-sans text-sm text-[#E8F4FD] leading-relaxed italic border-l-2 border-[#2DD4BF]/50 pl-4 py-1">
                      "{activePersona.critique}"
                    </p>
                  </div>

                  {/* Gaps / Identified Weaknesses */}
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-8">
                    
                    <div className="rounded-xl bg-[#ef4444]/5 border border-[#ef4444]/15 p-4">
                      <span className="font-mono text-[9px] text-[#ef4444] uppercase tracking-wider font-extrabold flex items-center gap-1.5 mb-3 select-none">
                        <AlertCircle className="w-3.5 h-3.5" />
                        Identified Weaknesses
                      </span>
                      <ul className="space-y-3">
                        {activePersona.weakness.map((w, idx) => (
                          <li key={idx} className="font-sans text-xs text-[#7BA7BC] leading-relaxed flex items-start gap-1.5">
                            <span className="text-[#ef4444] font-bold mt-0.5shrink-0">▪</span>
                            <span>{w}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    {/* How Resolved under Ankit's Build */}
                    <div className="rounded-xl bg-emerald-950/10 border border-emerald-500/15 p-4">
                      <span className="font-mono text-[9px] text-[#2DD4BF] uppercase tracking-wider font-extrabold flex items-center gap-1.5 mb-3 select-none">
                        <ShieldCheck className="w-3.5 h-3.5 text-emerald-400" />
                        Gaps Resolved & Implemented
                      </span>
                      <ul className="space-y-3">
                        {activePersona.resolved.map((r, idx) => (
                          <li key={idx} className="font-sans text-xs text-[#E8F4FD] leading-relaxed flex items-start gap-1.5">
                            <span className="text-emerald-400 font-bold mt-0.5 shrink-0">✔</span>
                            <span>{r}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                  </div>
                </div>

                {/* Footer verification links */}
                <div className="mt-8 pt-6 border-t border-[#1A3A5C]/25 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
                  <div className="flex items-center gap-1 font-mono text-[10px] text-[#3D6478]">
                    <CornerDownRight className="w-3.5 h-3.5 text-[#2DD4BF]" />
                    <span>Click opposite hook to scroll & verify system logic active.</span>
                  </div>
                  
                  <button
                    onClick={() => handleScrollToSection(activePersona.anchorId)}
                    className="font-mono text-xs text-[#2DD4BF] bg-[#2DD4BF]/5 hover:bg-[#2DD4BF]/10 hover:text-white border border-[#2DD4BF]/20 rounded-lg px-4 py-2 text-center transition-all cursor-pointer select-none"
                  >
                    ➔ {activePersona.actionText}
                  </button>
                </div>

              </motion.div>
            </AnimatePresence>
          </div>

        </div>

      </div>
    </section>
  );
}
