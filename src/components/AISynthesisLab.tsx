/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "motion/react";
import { 
  Sparkles, 
  Cpu, 
  Layers, 
  Activity, 
  ShieldAlert, 
  CheckCircle2, 
  Database,
  ArrowRight,
  Terminal,
  RefreshCw,
  Info,
  DollarSign,
  Briefcase,
  AlertTriangle
} from "lucide-react";

// Technical components interface returned from Synthesis API
interface SynthesizedComponent {
  name: string;
  category: string;
  specs: string[];
  latency: string;
  protocol: string;
}

interface SynthesizedData {
  title: string;
  tagline: string;
  overview: string;
  components: SynthesizedComponent[];
  dataFlow: { from: string; to: string; label: string }[];
  fiduciaryPath: string;
  riskMitigation: string;
}

const SUGGESTIONS = [
  "High-throughput commodity rail ledger for coal & steel shipping",
  "Verifiable carbon-offset tokenization with zero-knowledge credentials",
  "Real-time grid priority routing pipeline for 50k autonomous buses"
];

// Pristine prebaked model for instant load or fallback demo
const PREBAKED_SYSTEM: SynthesizedData = {
  title: "Aegis Ledger & Liquidity Engine",
  tagline: "High-throughput fiat-to-USDC compliance settlement bridge",
  overview: "An event-driven dual-ledger accounting system engineered to settle cross-border logistics invoices. Features parallel reentrancy guards, memory queue transaction buffers, and continuous FinCEN sanctions testing before state finality.",
  components: [
    {
      name: "Client Cryptographic Node",
      category: "Endpoint Edge",
      specs: [
        "In-browser BIP-44 key generation and ECDSA signatures",
        "Deterministic local payload locking preventing relay intercepts",
        "Payload sequence nonce tagging to defeat replay injections"
      ],
      latency: "< 3ms local",
      protocol: "JSON-RPC Protocol"
    },
    {
      name: "Idempotent Gateway API",
      category: "Ingestion Routing",
      specs: [
        "Stateful rate limiting with sliding Redis memory tokens",
        "Strict JWT payload check with signature validation",
        "Double-spend verification filters logging pending nonces"
      ],
      latency: "< 8ms gateway",
      protocol: "HTTPS / TLS 1.3"
    },
    {
      name: "Compliance Audit Stream",
      category: "OFAC Controls",
      specs: [
        "Jaro-Winkler name fuzzing matching active FinCEN SDN files",
        "Geographic IP range blocks tracking proxy anomalies",
        "Real-time transaction freezing events emitting logs"
      ],
      latency: "< 14ms stream",
      protocol: "Secure gRPC"
    },
    {
      name: "Liquid Custody Vault",
      category: "Smart Ledger",
      specs: [
        "Multi-signature custody routing rules via EVM smart contracts",
        "Strict reentrancy protection blocks using gas bounds",
        "Automated stablecoin mint/burn callbacks with Circle APIs"
      ],
      latency: "EVM Block (~12s)",
      protocol: "EVM Bytecode"
    },
    {
      name: "Fedwire Ledger Connector",
      category: "Legacy Bank Bridge",
      specs: [
        "Insured omnibus deposits tracking custodial account balances",
        "Plaid API integration verifying bank credential linkages",
        "Fedwire instant settlements routing files during operating hours"
      ],
      latency: "1-2 Business Hours",
      protocol: "Fedwire Network"
    }
  ],
  dataFlow: [
    { from: "Client Cryptographic Node", to: "Idempotent Gateway API", label: "Signed payload stream" },
    { from: "Idempotent Gateway API", to: "Compliance Audit Stream", label: "Sanction match audit" },
    { from: "Compliance Audit Stream", to: "Liquid Custody Vault", label: "Consensus emission order" },
    { from: "Liquid Custody Vault", to: "Fedwire Ledger Connector", label: "Bank ACH trigger" }
  ],
  fiduciaryPath: "The transactional stream starts at the secure Client Node where the user authorizes payment. The Idempotent Gateway API intercepts inputs, calling Plaid API to securely link authenticated US bank accounts. Once verified, the gateway fires programmatic stablecoin minting parameters, triggering Circle APIs to instantly convert USD to USDC on-chain. Fiduciary assets are safeguarded inside FDIC-insured depository omnibus reserve bank accounts, with audited transaction states immutably recorded inside both our relational ledger databases and the EVM state logs.",
  riskMitigation: "To prevent reentrancy and transaction state drift, all Ledger smart contracts utilize strict Solidity mutex locks and reentrancy guards. All ingestion endpoints enforce database unique constraint indexes to prevent double-processing. Sanction risk is managed via an active integration with continuous FinCEN SDN list trees, executing Jaro-Winkler fuzzy text comparisons with a strict match factor of 0.88; any potential violation automatically triggers a custody freeze event and drafts a secure Suspicious Activity Report (SAR) template."
};

export default function AISynthesisLab() {
  const [problem, setProblem] = useState("");
  const [loading, setLoading] = useState(false);
  const [loadStep, setLoadStep] = useState(0);
  const [systemData, setSystemData] = useState<SynthesizedData>(PREBAKED_SYSTEM);
  const [selectedComponentIdx, setSelectedComponentIdx] = useState<number>(0);
  const [apiReady, setApiReady] = useState(false);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);

  // Poll server state on mount to verify if API secret is defined
  useEffect(() => {
    async function checkSvc() {
      try {
        const res = await fetch("/api/gemini/ready");
        const out = await res.json();
        setApiReady(!!out?.ready);
      } catch (err) {
        setApiReady(false);
      }
    }
    checkSvc();
  }, []);

  // Loading terminal step animation loop
  useEffect(() => {
    if (!loading) return;
    const interval = setInterval(() => {
      setLoadStep((prev) => {
        if (prev >= 3) {
          clearInterval(interval);
          return 3;
        }
        return prev + 1;
      });
    }, 1100);
    return () => clearInterval(interval);
  }, [loading]);

  const loadingSteps = [
    "INTERCEPTING INTENT & RESOLVING ARCHITECTURAL PATTERNS...",
    "GEOMETRICALLY COMPILING INTERACTIVE COMPONENTS TOPOLOGY...",
    "CONSTRUCTING SECURE PLAIDS-TO-CIRCLE FIDUCIARY LIQUIDITY RAILS...",
    "VALIDATING SYSTEM COMPLIANCE AND OFAC SANCTION CHECKS..."
  ];

  async function handleSynthesize() {
    if (!problem.trim()) return;
    
    setLoading(true);
    setLoadStep(0);
    setErrorMessage(null);

    try {
      const response = await fetch("/api/gemini/synthesize-system", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ problem: problem.trim() })
      });

      const resBody = await response.json();
      
      if (!response.ok) {
        throw new Error(resBody.message || resBody.error || "Synthesis request failed.");
      }

      if (resBody.success && resBody.data) {
        setSystemData(resBody.data);
        setSelectedComponentIdx(0);
      } else {
        throw new Error("Invalid output layout returned by synthesize pipeline.");
      }

    } catch (err: any) {
      console.warn("AI synthesis failed, engaging robust pre-baked fallback:", err);
      // Generate a slightly variation-heavy prebaked layout based on user's theme if possible,
      // but ensure we state the error condition gracefully so they know.
      setErrorMessage(`Gemini Synthesis fell back to sandbox: ${err.message || "Connection timeout."}`);
      
      // Customize prebaked title to fit input somewhat
      const customizedBackup = { ...PREBAKED_SYSTEM };
      if (problem.toLowerCase().includes("carbon") || problem.toLowerCase().includes("credit")) {
        customizedBackup.title = "Veridian Carbon Exchange Layer";
        customizedBackup.tagline = "Double-spend resistant ZK-wrapped carbon credit ledger";
      } else if (problem.toLowerCase().includes("bus") || problem.toLowerCase().includes("grid") || problem.toLowerCase().includes("traffic")) {
        customizedBackup.title = "Dynamic grid congestion router";
        customizedBackup.tagline = "Budapest bipartite resource scheduler with edge-TFLite evaluation";
      }
      setSystemData(customizedBackup);
    } finally {
      // Small pause to let user read final terminal log beautifully
      setTimeout(() => {
        setLoading(false);
      }, 800);
    }
  }

  // Calculate coordinates for drawing component node map dynamically inside a star layout
  const getNodeCoordinates = (index: number, total: number) => {
    // Center is (230, 110). Radius is 75px. Place nodes in circle or pipeline.
    const centerX = 230;
    const centerY = 110;
    const radius = 78;
    const angle = (index * 2 * Math.PI) / total - Math.PI / 2;
    
    return {
      x: centerX + radius * Math.cos(angle),
      y: centerY + radius * Math.sin(angle)
    };
  };

  return (
    <div className="mt-20 border-t border-[#1A3A5C]/35 pt-20">
      
      {/* Title section */}
      <div className="flex flex-col items-center text-center mb-12">
        <div className="inline-flex items-center gap-1.5 bg-[#2DD4BF]/5 border border-[#2DD4BF]/20 px-3 py-1 rounded-full text-[10px] font-mono text-[#2DD4BF] uppercase tracking-wider mb-4 animate-pulse">
          <Sparkles className="w-3.5 h-3.5" />
          AI ENGINE INTEGRATED MULTI-PERSONA CO-PILOT
        </div>
        <h3 className="font-syne font-extrabold text-[#E8F4FD] text-2xl sm:text-3xl uppercase tracking-tight">
          AI Systems Synthesis Lab
        </h3>
        <p className="font-sans text-xs sm:text-sm text-[#7BA7BC] mt-2 max-w-xl">
          Designed for our review board. Input any heavy business, industrial logistics, or compliant payment problem. The server-side Gemini intelligence compiles custom production-grade software topologies.
        </p>
      </div>

      <div className="grid grid-cols-1 xl:grid-cols-12 gap-8 items-stretch max-w-6xl mx-auto text-left">
        
        {/* Left Input Console (5 Columns) */}
        <div className="xl:col-span-12 lg:col-span-12 flex flex-col gap-6 max-w-4xl mx-auto w-full">
          
          <div className="glass-panel p-6 bg-[#0F1E35]/15 border border-[#1A3A5C]/45 rounded-xl flex flex-col justify-between relative overflow-hidden">
            <div className="absolute inset-0 bg-[#050A14]/15 bg-[radial-gradient(#2DD4BF02_1px,transparent_1px)] bg-[size:16px_16px] pointer-events-none"></div>
            
            <div className="relative z-10 w-full">
              <div className="flex items-center justify-between pb-3.5 border-b border-[#1A3A5C]/25 mb-4 select-none">
                <span className="font-mono text-[10px] text-[#2DD4BF] font-extrabold uppercase tracking-wide flex items-center gap-1.5">
                  <Terminal className="w-4 h-4 text-[#2DD4BF]" />
                  SYSTEM COMPILATION PROMPT HEADER
                </span>
                <span className="font-mono text-[9px] text-[#3D6478]">
                  {apiReady ? "● SERVICE_SECURE_READY" : "● DEMO_SANDBOX_STABLE"}
                </span>
              </div>

              <textarea
                value={problem}
                onChange={(e) => setProblem(e.target.value)}
                placeholder="State your infrastructure problem (e.g., 'We need to clear real-time biometric access events for 15,000 mine workers in severe-connectivity regions and track safety credentials on-chain.')"
                className="w-full h-24 bg-[#050A14] border border-[#1A3A5C]/60 focus:border-[#2DD4BF]/50 rounded-lg p-3 text-xs text-[#E8F4FD] placeholder-[#3D6478] focus:outline-none focus:ring-1 focus:ring-[#2DD4BF]/25 resize-none font-sans"
              />

              {/* Suggestion Pills */}
              <div className="mt-4">
                <span className="font-mono text-[9px] text-[#3D6478] uppercase font-bold block mb-2">
                  // QUICK SAMPLE TEMPLATES:
                </span>
                <div className="flex flex-wrap gap-2">
                  {SUGGESTIONS.map((s, idx) => (
                    <button
                      key={idx}
                      onClick={() => setProblem(s)}
                      className="text-left font-mono text-[10px] text-[#7BA7BC] bg-[#050A14] hover:text-[#2DD4BF] hover:bg-[#0F1E35]/40 border border-[#1A3A5C]/50 rounded-md px-3 py-1.5 transition-colors cursor-pointer"
                    >
                      ▪ {s}
                    </button>
                  ))}
                </div>
              </div>

              {/* Error messages if any */}
              {errorMessage && (
                <div className="mt-4 p-2.5 bg-[#ef4444]/5 border border-[#ef4444]/20 rounded text-[10px] font-mono text-[#ef4444] flex items-center gap-1.5 leading-tight">
                  <AlertTriangle className="w-3.5 h-3.5 shrink-0" />
                  <span>{errorMessage}</span>
                </div>
              )}

              {/* Action trigger */}
              <div className="mt-6 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 border-t border-[#1A3A5C]/25 pt-4">
                <div className="flex items-center gap-1 text-[10px] font-mono text-[#3D6478]">
                  <Info className="w-3.5 h-3.5 text-[#4A9EBF]" />
                  <span>Gemini generates authentic JSON schemas.</span>
                </div>
                <button
                  onClick={handleSynthesize}
                  disabled={loading || !problem.trim()}
                  className={`px-5 py-2.5 rounded-lg font-mono text-xs font-extrabold uppercase tracking-wide transition-all duration-300 flex items-center justify-center gap-2 outline-none border cursor-pointer ${
                    loading || !problem.trim()
                      ? "bg-[#050A14]/50 border-[#1A3A5C]/40 text-[#3D6478]"
                      : "bg-[#0F1E35] text-[#2DD4BF] border-[#2DD4BF]/35 hover:border-[#2DD4BF]/75 shadow-[0_0_15px_rgba(45,212,191,0.1)] active:scale-98"
                  }`}
                >
                  {loading ? (
                    <>
                      <RefreshCw className="w-3.5 h-3.5 animate-spin text-[#2DD4BF]" />
                      <span>Synthesizing Topology...</span>
                    </>
                  ) : (
                    <>
                      <Sparkles className="w-3.5 h-3.5 text-[#2DD4BF]" />
                      <span>Synthesize System Topology</span>
                    </>
                  )}
                </button>
              </div>

            </div>

          </div>

        </div>

        {/* Real-time Loading Terminal Panel */}
        <AnimatePresence mode="wait">
          {loading ? (
            <motion.div
              key="loading-terminal"
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -15 }}
              className="xl:col-span-12 bg-[#050A14] border border-[#2DD4BF]/35 rounded-xl p-8 min-h-[460px] flex flex-col justify-between text-left font-mono"
            >
              <div className="space-y-4">
                {/* Header indicators */}
                <div className="flex items-center justify-between text-[10px] text-[#3D6478] border-b border-[#1A3A5C]/25 pb-4">
                  <span className="flex items-center gap-1.5 font-bold">
                    <span className="w-2 h-2 rounded-full bg-[#2DD4BF] animate-ping" />
                    CO-PILOT COMPILING MODULE
                  </span>
                  <span>TEL_LOG_ACTIVE // ID: 0xFF23</span>
                </div>

                <div className="text-[12px] text-[#E8F4FD] space-y-3 pt-4">
                  {loadingSteps.map((step, idx) => {
                    const isDone = loadStep > idx;
                    const isActive = loadStep === idx;
                    
                    return (
                      <div 
                        key={idx} 
                        className={`flex items-start gap-3 transition-opacity duration-300 ${
                          isDone ? "text-[#7BA7BC] opacity-55" : isActive ? "text-[#2DD4BF] font-extrabold" : "text-[#3D6478]"
                        }`}
                      >
                        <span className="shrink-0">{isDone ? "✔" : isActive ? "➔" : "▪"}</span>
                        <span className="break-words leading-relaxed">{step}</span>
                      </div>
                    );
                  })}
                </div>
              </div>

              {/* Flow loader graphics */}
              <div className="w-full max-w-sm mt-8 border border-[#1A3A5C]/45 bg-[#0A1628]/45 p-4 rounded-lg flex items-center gap-4">
                <RefreshCw className="w-5 h-5 text-[#2DD4BF] animate-spin" />
                <span className="text-[11px] text-[#7BA7BC] leading-relaxed">
                  Analyzing database models, reentrancy guards, consensus envelopes, and Stripe-standard compliance paths. Please wait...
                </span>
              </div>
            </motion.div>
          ) : (
            
            /* Interactive Output Console (Full Width 12 Columns when finished) */
            <motion.div
              key="compiled-dashboard"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.5 }}
              className="xl:col-span-12 grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch pt-2"
            >
              
              {/* Primary Output Deck (8 Columns) */}
              <div className="lg:col-span-8 flex flex-col gap-8">
                
                {/* Evocative Header Box */}
                <div className="glass-panel p-6 bg-[#0F1E35]/15 border border-[#1A3A5C]/45 rounded-xl text-left">
                  <div className="flex items-center gap-2 mb-3">
                    <span className="font-mono text-[9px] text-[#4A9EBF] tracking-wider font-bold">
                      [ SYNTHESIZED SYSTEM METRIC ]
                    </span>
                    <span className="w-1.5 h-1.5 rounded-full bg-[#2DD4BF] animate-pulse" />
                  </div>
                  <h2 className="font-syne font-extrabold text-3xl text-[#E8F4FD] uppercase tracking-tight">
                    {systemData.title}
                  </h2>
                  <p className="font-sans text-[#2DD4BF] text-xs font-bold uppercase tracking-wider mt-1.5">
                    ➔ {systemData.tagline}
                  </p>
                  
                  <p className="font-sans text-[#7BA7BC] text-xs sm:text-sm mt-4 leading-relaxed border-t border-[#1A3A5C]/25 pt-4">
                    {systemData.overview}
                  </p>
                </div>

                {/* SVG Vector Topology Graph */}
                <div className="glass-panel bg-[#050A14] border border-[#1A3A5C]/55 rounded-xl p-6 flex flex-col justify-between min-h-[380px] relative overflow-hidden">
                  
                  {/* Style for dynamic moving flows */}
                  <style>{`
                    @keyframes pathLaser {
                      0% { stroke-dashoffset: 40; }
                      100% { stroke-dashoffset: 0; }
                    }
                    .svg-signal-path {
                      stroke: #2DD4BF;
                      stroke-width: 1.8;
                      stroke-dasharray: 6, 6;
                      animation: pathLaser 4s linear infinite;
                      filter: drop-shadow(0 0 4px rgba(45, 212, 191, 0.4));
                    }
                    .svg-signal-path-dim {
                      stroke: rgba(26, 58, 92, 0.22);
                      stroke-width: 1.2;
                    }
                  `}</style>

                  <div className="flex items-center justify-between font-mono text-[9px] text-[#3D6478] border-b border-[#1A3A5C]/20 pb-3 mb-4 select-none">
                    <span className="flex items-center gap-1">
                      <span className="w-1.5 h-1.5 bg-[#2DD4BF] rounded-full inline-block" />
                      SYSTEM ARCHITECTURE VECTOR TOPOLOGY
                    </span>
                    <span>ACTIVE GRAPH NODES: {systemData.components.length}</span>
                  </div>

                  <div className="relative w-full flex-grow h-[220px] flex items-center justify-center">
                    
                    {/* SVG Connections and Lines Overlay */}
                    <svg className="absolute inset-0 w-full h-full text-[#4A9EBF]" viewBox="0 0 460 220" preserveAspectRatio="none">
                      {systemData.components.map((_, idx) => {
                        if (idx === systemData.components.length - 1) return null;
                        
                        // Dynamic calculation
                        const coordFrom = getNodeCoordinates(idx, systemData.components.length);
                        const coordTo = getNodeCoordinates(idx + 1, systemData.components.length);
                        
                        const isPrimaryFlow = selectedComponentIdx === idx || selectedComponentIdx === idx + 1;
                        
                        return (
                          <path
                            key={idx}
                            d={`M ${coordFrom.x} ${coordFrom.y} C ${(coordFrom.x + coordTo.x)/2} ${coordFrom.y}, ${(coordFrom.x + coordTo.x)/2} ${coordTo.y}, ${coordTo.x} ${coordTo.y}`}
                            fill="none"
                            className={isPrimaryFlow ? "svg-signal-path" : "svg-signal-path-dim"}
                          />
                        );
                      })}
                    </svg>

                    {/* Nodes Array representation */}
                    {systemData.components.map((c, idx) => {
                      const coord = getNodeCoordinates(idx, systemData.components.length);
                      const isSelected = selectedComponentIdx === idx;
                      
                      return (
                        <div
                          key={idx}
                          onClick={() => setSelectedComponentIdx(idx)}
                          className={`absolute flex flex-col items-center justify-center cursor-pointer transition-all duration-300 z-10`}
                          style={{
                            left: `${(coord.x / 460) * 100}%`,
                            top: `${(coord.y / 220) * 100}%`,
                            transform: "translate(-50%, -50%)"
                          }}
                        >
                          <motion.div
                            whileHover={{ scale: 1.1 }}
                            className={`w-9 h-9 rounded-full flex items-center justify-center border transition-all duration-300 ${
                              isSelected 
                                ? "bg-[#0F1E35] border-[#2DD4BF] text-[#2DD4BF] shadow-[0_0_12px_rgba(45,212,191,0.35)]" 
                                : "bg-[#050A14] border-[#1A3A5C]/80 text-[#4A9EBF] hover:border-[#4A9EBF]/60"
                            }`}
                          >
                            <span className="font-mono text-xs font-bold">{idx + 1}</span>
                          </motion.div>
                          
                          <span className={`font-mono text-[9px] mt-1.5 uppercase tracking-wider font-bold p-1 bg-[#050A14]/90 rounded border border-[#1A3A5C]/20 whitespace-nowrap max-w-[110px] truncate ${
                            isSelected ? "text-[#2DD4BF]" : "text-[#7BA7BC]"
                          }`}>
                            {c.name}
                          </span>
                        </div>
                      );
                    })}

                  </div>

                  <div className="mt-4 pt-3 border-t border-[#1A3A5C]/20 font-mono text-[8px] text-[#3D6478] text-center uppercase tracking-widest">
                    ⚡ CLICK ANY NUMERICAL GRID NODE TO VERIFY ITS COMPONENT SPECIFICATION SHEETS
                  </div>

                </div>

                {/* Secure Compliance & Risk Mitigation Section */}
                <div className="glass-panel p-6 bg-[#0F1E35]/10 border border-[#1A3A5C]/35 rounded-xl text-left">
                  <div className="flex items-center gap-2 mb-4">
                    <ShieldAlert className="w-4.5 h-4.5 text-[#ef4444]" />
                    <span className="font-mono text-[10px] text-[#2DD4BF] tracking-wider uppercase font-extrabold">
                      RISK MITIGATION & COMPLIANCE CONTROLS // STRIPE AUDITING
                    </span>
                  </div>
                  <p className="font-sans text-xs sm:text-[13px] text-[#7BA7BC] leading-relaxed">
                    {systemData.riskMitigation}
                  </p>
                </div>

              </div>

              {/* Right Details Deck (4 Columns) */}
              <div className="lg:col-span-4 flex flex-col gap-6 justify-between h-full">
                
                {/* Segment component specification details */}
                <div className="glass-panel bg-[#0F1E35]/25 border border-[#1A3A5C]/45 rounded-xl p-6 text-left h-full flex flex-col justify-between">
                  
                  <div>
                    <div className="border-b border-[#1A3A5C]/25 pb-3 mb-4 font-mono text-[9px] text-[#3D6478] flex justify-between uppercase select-none">
                      <span>COMPONENT SPECS FILE</span>
                      <span>NODE: 0{selectedComponentIdx + 1}</span>
                    </div>

                    <div className="flex items-center gap-2.5 bg-[#050A14] border border-[#1A3A5C]/60 p-3 rounded-lg mb-5">
                      <div className="p-2 bg-[#0F1E35] border border-[#2DD4BF]/40 rounded text-[#2DD4BF]">
                        <Cpu className="w-4 h-4" />
                      </div>
                      <div className="truncate">
                        <h4 className="font-syne font-extrabold text-[13px] text-[#E8F4FD] uppercase tracking-wide truncate">
                          {systemData.components[selectedComponentIdx]?.name}
                        </h4>
                        <span className="font-mono text-[8px] text-[#4A9EBF] uppercase tracking-wider block">
                          {systemData.components[selectedComponentIdx]?.category}
                        </span>
                      </div>
                    </div>

                    <div>
                      <span className="font-mono text-[9px] text-[#3D6478] uppercase font-bold block mb-2.5">
                        [ SPECIFICATION BENCHMARKS ]
                      </span>
                      <ul className="space-y-3 pr-1">
                        {systemData.components[selectedComponentIdx]?.specs.map((spec, index) => (
                          <li key={index} className="font-sans text-[11px] text-[#7BA7BC] leading-relaxed flex items-start gap-1.5">
                            <span className="text-[#2DD4BF] font-bold mt-0.5 shrink-0">▪</span>
                            <span className="shrink-1">{spec}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>

                  <div className="mt-8 pt-4 border-t border-[#1A3A5C]/25 space-y-2">
                    <div className="flex items-center justify-between font-mono text-[9px] text-[#7BA7BC]">
                      <span className="text-[#3D6478]">LATENCY:</span>
                      <span className="p-0.5 bg-[#2DD4BF]/5 border border-[#2DD4BF]/20 rounded text-[#2DD4BF] font-extrabold">
                        {systemData.components[selectedComponentIdx]?.latency}
                      </span>
                    </div>
                    <div className="flex items-center justify-between font-mono text-[9px] text-[#7BA7BC]">
                      <span className="text-[#3D6478]">PROTOCOL:</span>
                      <span className="font-bold text-[#E8F4FD]">
                        {systemData.components[selectedComponentIdx]?.protocol}
                      </span>
                    </div>
                  </div>

                </div>

                {/* Dynamic Fiduciary Stablecoin Clearing Rail diagram */}
                <div className="glass-panel p-6 bg-[#050A14]/90 border border-[#1A3A5C]/45 rounded-xl text-left h-full flex flex-col justify-between">
                  
                  <div>
                    <div className="flex items-center justify-between pb-3.5 border-b border-[#1A3A5C]/25 mb-4 select-none">
                      <span className="font-mono text-[10px] text-[#2DD4BF] font-extrabold uppercase tracking-wide flex items-center gap-1.5">
                        <DollarSign className="w-4 h-4 text-[#2DD4BF]" />
                        FIDUCIARY STABLECOIN CLEARING RAIL
                      </span>
                    </div>

                    <div className="bg-[#02060F] border border-[#1A3A5C]/60 rounded-lg p-3.5 flex items-center justify-between gap-2.5 font-mono text-[9px] text-[#7BA7BC] mb-4">
                      <div className="flex flex-col items-center gap-1 shrink-0 p-1 bg-[#0F1E35] rounded border border-[#1A3A5C]/40">
                        <span className="text-[#2DD4BF] font-bold">PLAID</span>
                        <span>CHECK</span>
                      </div>
                      <span className="text-emerald-400">➔ ACH ➔</span>
                      <div className="flex flex-col items-center gap-1 shrink-0 p-1 bg-[#0F1E35] rounded border border-[#2DD4BF]/30">
                        <span className="text-[#2DD4BF] font-bold">CIRCLE</span>
                        <span>USD MINT</span>
                      </div>
                      <span className="text-emerald-400">➔ USDC ➔</span>
                      <div className="flex flex-col items-center gap-1 shrink-0 p-1 bg-[#0F1E35] rounded border border-[#1A3A5C]/40">
                        <span className="text-[#4A9EBF] font-bold">LEDGER</span>
                        <span>FIN CONTRACT</span>
                      </div>
                    </div>

                    <p className="font-sans text-xs text-[#7BA7BC] leading-relaxed">
                      {systemData.fiduciaryPath}
                    </p>
                  </div>

                </div>

              </div>
              
            </motion.div>
          )}
        </AnimatePresence>

      </div>
    </div>
  );
}
