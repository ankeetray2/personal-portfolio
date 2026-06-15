/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect, useRef } from "react";
import { motion, AnimatePresence, useInView } from "motion/react";
import { 
  GitBranch, 
  Activity, 
  Cpu, 
  Layers, 
  TrendingUp, 
  Database,
  Calendar,
  Clock,
  Sparkles,
  ChevronRight,
  BarChart3
} from "lucide-react";
import GithubContributions from "./GithubContributions";

// Robust count-up component that recalibrates whenever target value resets.
function StatRollCounter({ target, suffix }: { target: number; suffix: string }) {
  const [count, setCount] = useState(0);
  const elementRef = useRef<HTMLDivElement>(null);
  const isVisible = useInView(elementRef, { once: false, margin: "-100px" });

  useEffect(() => {
    if (!isVisible) return;
    
    let startTimestamp: number | null = null;
    const duration = 1200; // ms transition duration

    const step = (timestamp: number) => {
      if (!startTimestamp) startTimestamp = timestamp;
      const progress = Math.min((timestamp - startTimestamp) / duration, 1);
      
      // Ease out quad equation
      const easeProgress = progress * (2 - progress);
      setCount(Math.floor(easeProgress * target));

      if (progress < 1) {
        requestAnimationFrame(step);
      } else {
        setCount(target);
      }
    };

    requestAnimationFrame(step);
  }, [isVisible, target]);

  return (
    <div ref={elementRef} className="font-syne font-extrabold text-[#4A9EBF] text-4xl sm:text-6xl tracking-tighter">
      {count}
      <span className="text-[#2DD4BF] font-sans font-light select-none ml-0.5">{suffix}</span>
    </div>
  );
}

// Time periods definition
interface PeriodMetric {
  val: number;
  suffix: string;
  label: string;
  mono: string;
}

interface PeriodData {
  id: string;
  name: string;
  range: string;
  desc: string;
  metrics: PeriodMetric[];
  chartPoints: { label: string; value: number }[];
  insights: string[];
}

const PERIODS: PeriodData[] = [
  {
    id: "all-time",
    name: "Cumulative Registry",
    range: "2022 - 2025",
    desc: "Aggregated development statistics across foundation workspace trials, industrial marketplace deployments, and deep regulator fintech networks.",
    metrics: [
      { val: 58, suffix: "+", label: "GitHub Repositories", mono: "repos" },
      { val: 6, suffix: "+", label: "Engineering Domains", mono: "verticals" },
      { val: 70, suffix: "%+", label: "AML False Positive Target", mono: "vs rules system" },
      { val: 3, suffix: "", label: "Production Platforms Live", mono: "shipped" }
    ],
    chartPoints: [
      { label: "Q1-22", value: 5 },
      { label: "Q3-22", value: 16 },
      { label: "Q1-23", value: 25 },
      { label: "Q3-23", value: 33 },
      { label: "Q1-24", value: 41 },
      { label: "Q3-24", value: 48 },
      { label: "Q1-25", value: 58 }
    ],
    insights: [
      "Unified modular monorepos to enforce clean component interface checks.",
      "Maintained high local performance indexes with aggressive key-value memory setups.",
      "Optimized continuous integration pipelines down to 4.2-minute verification hooks."
    ]
  },
  {
    id: "foundation",
    name: "Foundation Era",
    range: "2022 - 2023",
    desc: "Concentrated workspace focus: client-state optimization frameworks, custom database schemas, and initial smart-city spatial prediction pipelines.",
    metrics: [
      { val: 22, suffix: "", label: "Setup Repositories", mono: "repos" },
      { val: 2, suffix: "", label: "Engineering Verticals", mono: "verticals" },
      { val: 84, suffix: "%", label: "API Ingestion Reliability", mono: "ingest rate" },
      { val: 1, suffix: "", label: "Production Shipped", mono: "Caffenia ecom" }
    ],
    chartPoints: [
      { label: "Q1-22", value: 2 },
      { label: "Q2-22", value: 7 },
      { label: "Q3-22", value: 11 },
      { label: "Q4-22", value: 14 },
      { label: "Q1-23", value: 17 },
      { label: "Q2-23", value: 19 },
      { label: "Q3-23", value: 22 }
    ],
    insights: [
      "Built Caffenia commercial portal, validating native payment states and indexes.",
      "Achieved sub-second data transport by designing micro-caching middleware.",
      "Drafted standard transaction logs coupled with secure verification filters."
    ]
  },
  {
    id: "advanced",
    name: "High Integration Era",
    range: "2024 - 2025",
    desc: "Decentralized consensus structures, graph neural networks in AML models, high-rate Redis in-memory pipelines, and Solidity protocol contracts.",
    metrics: [
      { val: 36, suffix: "", label: "Advanced Repositories", mono: "repos" },
      { val: 4, suffix: "", label: "Active Verticals", mono: "verticals" },
      { val: 70, suffix: "%+", label: "GNN Error Mitigation", mono: "target efficiency" },
      { val: 2, suffix: "", label: "Advanced Architectures Shipped", mono: "DeFi protocols" }
    ],
    chartPoints: [
      { label: "Q1-24", value: 23 },
      { label: "Q2-24", value: 26 },
      { label: "Q3-24", value: 28 },
      { label: "Q4-24", value: 31 },
      { label: "Q1-25", value: 33 },
      { label: "Q2-25", value: 36 }
    ],
    insights: [
      "Mapped complex multi-node transaction pipelines inside US banking interfaces.",
      "Leveraged PyTorch Geometric arrays to track structural coin-mixing patterns.",
      "Authored Circom constraint templates to derive and compile secure zk-SNARK profiles."
    ]
  }
];

export default function Metrics() {
  const [selectedPeriod, setSelectedPeriod] = useState<string>("all-time");

  const activePeriod = PERIODS.find(p => p.id === selectedPeriod) || PERIODS[0];

  // SVG Line Calculation helper functions
  const maxVal = Math.max(...activePeriod.chartPoints.map(p => p.value), 10);
  const xSpan = 420; // grid width inside SVG
  const ySpan = 100; // grid height inside SVG
  const paddingX = 40;
  const paddingY = 30;

  const pointsCount = activePeriod.chartPoints.length;
  const svgCoordinates = activePeriod.chartPoints.map((p, index) => {
    const x = paddingX + (index / (pointsCount - 1)) * xSpan;
    // inverse height: peak values should be higher up (y=30), lowest at (y=130)
    const y = paddingY + ySpan - (p.value / maxVal) * ySpan;
    return { x, y, label: p.label, value: p.value };
  });

  // Compose standard SVG line paths
  const dPath = svgCoordinates.reduce((acc, pt, idx) => {
    return idx === 0 ? `M ${pt.x} ${pt.y}` : `${acc} L ${pt.x} ${pt.y}`;
  }, "");

  // Compose filled gradient background path
  const dArea = svgCoordinates.length > 0
    ? `${dPath} L ${svgCoordinates[svgCoordinates.length - 1].x} ${paddingY + ySpan} L ${svgCoordinates[0].x} ${paddingY + ySpan} Z`
    : "";

  return (
    <section
      id="metrics"
      className="bg-gradient-to-b from-[#0A1628] to-[#050A14] py-24 border-t border-[#1A3A5C]/35 relative overflow-hidden"
    >
      {/* Animated subtle top laser bar */}
      <div className="absolute top-0 left-0 w-full h-[1px] bg-gradient-to-r from-transparent via-[#4A9EBF] to-transparent animate-pulse"></div>

      {/* Decorative background grid array */}
      <div className="absolute inset-0 bg-[#050A14]/15 bg-[radial-gradient(#2DD4BF02_1px,transparent_1px)] bg-[size:20px_20px] pointer-events-none"></div>

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        
        {/* Header Summary */}
        <div className="flex flex-col items-center text-center mb-16">
          <span className="font-mono text-[11px] font-bold text-[#4A9EBF] tracking-[0.25em] uppercase">
            // METRIC VERIFICATION CONSOLE
          </span>
          <h2 className="font-syne font-extrabold text-[#E8F4FD] text-3xl sm:text-4xl mt-3">
            Numbers That Matter.
          </h2>
          <p className="font-sans text-xs sm:text-sm text-[#7BA7BC] mt-2 max-w-lg">
            Verify real-time quantitative development benchmarks, code metrics, and milestones. Use the controls below to toggle between key milestones.
          </p>
          <div className="w-12 h-0.5 bg-[#4A9EBF]/40 mt-4 rounded mx-auto"></div>
        </div>

        {/* TIME PERIOD SELECTOR TOGGLE BUTTONS */}
        <div className="flex justify-center mb-12">
          <div className="inline-flex flex-wrap p-1.5 bg-[#050A14]/85 border border-[#1A3A5C]/45 rounded-xl gap-2 backdrop-blur-xl shrink-0">
            {PERIODS.map((period) => {
              const isActive = selectedPeriod === period.id;
              return (
                <button
                  key={period.id}
                  onClick={() => setSelectedPeriod(period.id)}
                  className={`px-4 sm:px-5 py-2 rounded-lg font-mono text-[11px] font-bold tracking-wider uppercase transition-all duration-300 relative shrink-0 outline-none cursor-pointer ${
                    isActive 
                      ? "text-[#E8F4FD] bg-[#0F1E35] border border-[#2DD4BF]/40 shadow-[0_0_12px_rgba(45,212,191,0.15)]" 
                      : "text-[#3D6478] hover:text-[#7BA7BC] border border-transparent"
                  }`}
                >
                  {period.name}
                  <span className="block font-sans text-[8px] tracking-normal lowercase text-[#7BA7BC]/60 mt-0.5 font-normal">
                    {period.range}
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        {/* MAIN CONSOLE DASHBOARD BLOCK */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch mb-12">
          
          {/* Left Column (8 Columns) - Metrics & Insights */}
          <div className="lg:col-span-8 flex flex-col gap-8 justify-between">
            
            {/* Dynamic Stats Grid */}
            <div className="grid grid-cols-2 gap-6">
              {activePeriod.metrics.map((stat, idx) => (
                <div
                  key={idx}
                  className="glass-panel flex flex-col items-start text-left border border-[#1A3A5C]/40 bg-[#0F1E35]/15 backdrop-blur-md p-6 rounded-xl relative overflow-hidden group"
                >
                  {/* Decorative glowing top strip */}
                  <div className="absolute top-0 left-0 w-2/3 h-[1px] bg-[#4A9EBF]/40 transform scale-x-0 group-hover:scale-x-100 transition-transform origin-left duration-300"></div>
                  
                  {/* Digital Index Counter watermark absolute */}
                  <span className="absolute right-4 top-4 font-mono text-[9px] text-[#3D6478]/30 select-none">
                    INDEX_ID: 0{idx + 1}
                  </span>

                  {/* Counter Component with laser color */}
                  <StatRollCounter target={stat.val} suffix={stat.suffix} />

                  <h3 className="font-sans font-semibold text-xs sm:text-sm text-[#E8F4FD] mt-3 uppercase tracking-wider">
                    {stat.label}
                  </h3>

                  <span className="font-mono text-[9px] text-[#3D6478] uppercase mt-1 tracking-wider whitespace-nowrap">
                    // {stat.mono}
                  </span>
                </div>
              ))}
            </div>

            {/* Qualitative Notes / Engineering Insights Frame */}
            <div className="glass-panel p-6 bg-[#0F1E35]/10 border border-[#1A3A5C]/35 rounded-xl text-left">
              <div className="flex items-center gap-2 mb-4">
                <Clock className="w-4 h-4 text-[#2DD4BF]" />
                <span className="font-mono text-[10px] text-[#4A9EBF] tracking-wider uppercase">
                  ACTIVE PIPELINE AUDITS // DECISIONS & BENCHMARKS
                </span>
              </div>
              <p className="font-sans text-xs text-[#7BA7BC] leading-relaxed mb-4 italic">
                "{activePeriod.desc}"
              </p>
              <div className="space-y-2.5">
                {activePeriod.insights.map((insight, index) => (
                  <div key={index} className="flex gap-2.5 items-start">
                    <ChevronRight className="w-3.5 h-3.5 text-[#2DD4BF] mt-0.5 shrink-0" />
                    <span className="font-mono text-[10px] sm:text-[11px] text-[#7BA7BC] leading-relaxed">
                      {insight}
                    </span>
                  </div>
                ))}
              </div>
            </div>

          </div>

          {/* Right Column (4 Columns) - Code Repository Data Visualization */}
          <div className="lg:col-span-4 glass-panel bg-[#050A14]/90 border border-[#1A3A5C]/45 rounded-xl p-6 flex flex-col justify-between text-left relative overflow-hidden h-full min-h-[420px]">
            
            <div className="absolute top-0 right-0 w-32 h-32 bg-[radial-gradient(#2DD4BF04_1px,transparent_1px)] bg-[size:12px_12px] opacity-40 pointer-events-none"></div>

            <div>
              {/* Header inside visualization column */}
              <div className="flex items-center justify-between font-mono text-[9px] text-[#3D6478] pb-3 border-b border-[#1A3A5C]/25 mb-4 select-none">
                <span className="flex items-center gap-1.5 uppercase">
                  <BarChart3 className="w-3.5 h-3.5 text-[#2DD4BF]" />
                  REPOSITORY METRIC GRAPH
                </span>
                <span>STATE: RENDER_ACTIVE</span>
              </div>

              <div className="mb-4">
                <h4 className="font-syne font-bold text-xs uppercase text-[#E8F4FD] tracking-wide">
                  Repository Count Expansion
                </h4>
                <p className="font-sans text-[10px] text-[#7BA7BC] mt-1 leading-snug">
                  Quantitative progression of functional code bases tracked via chronological milestones.
                </p>
              </div>

              {/* Dynamic Interactive SVG Area */}
              <div className="w-full h-48 bg-[#02060F] border border-[#1A3A5C]/45 rounded-lg relative overflow-hidden flex items-center justify-center pt-2">
                
                {/* SVG Visual Canvas */}
                <svg className="w-full h-full text-[#4A9EBF]" viewBox="0 0 500 170" preserveAspectRatio="none">
                  <defs>
                    <linearGradient id="areaGrad" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="0%" stopColor="#2DD4BF" stopOpacity="0.22" />
                      <stop offset="100%" stopColor="#2DD4BF" stopOpacity="0.0" />
                    </linearGradient>
                  </defs>

                  {/* Horizontal grid guide lines */}
                  <line x1="30" y1="30" x2="470" y2="30" stroke="rgba(26, 58, 92, 0.15)" strokeWidth="1" strokeDasharray="4,4" />
                  <line x1="30" y1="80" x2="470" y2="80" stroke="rgba(26, 58, 92, 0.15)" strokeWidth="1" strokeDasharray="4,4" />
                  <line x1="30" y1="130" x2="470" y2="130" stroke="rgba(26, 58, 92, 0.3)" strokeWidth="1" />

                  {/* Area gradient filled background */}
                  {dArea && (
                    <motion.path
                      key={`area-${selectedPeriod}`}
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      transition={{ duration: 0.6 }}
                      d={dArea}
                      fill="url(#areaGrad)"
                    />
                  )}

                  {/* Laser line path */}
                  {dPath && (
                    <motion.path
                      key={`path-${selectedPeriod}`}
                      initial={{ pathLength: 0 }}
                      animate={{ pathLength: 1 }}
                      transition={{ duration: 0.8, ease: "easeOut" }}
                      d={dPath}
                      fill="none"
                      stroke="#2DD4BF"
                      strokeWidth="2.2"
                      style={{ filter: "drop-shadow(0 0 3px rgba(45, 212, 191, 0.5))" }}
                    />
                  )}

                  {/* Data Point Circles and Text tags */}
                  {svgCoordinates.map((pt, index) => {
                    return (
                      <g key={index} className="group/dot">
                        <motion.circle
                          key={`circle-${selectedPeriod}-${index}`}
                          initial={{ scale: 0 }}
                          animate={{ scale: 1 }}
                          transition={{ delay: index * 0.05, duration: 0.3 }}
                          cx={pt.x}
                          cy={pt.y}
                          r="4"
                          fill="#050A14"
                          stroke="#E8F4FD"
                          strokeWidth="2.5"
                          className="hover:stroke-[#2DD4BF] transition-colors duration-200 cursor-help"
                        />
                        <circle
                          cx={pt.x}
                          cy={pt.y}
                          r="9"
                          fill="transparent"
                          className="cursor-help"
                        />
                        
                        {/* Hover values tooltip display overlay */}
                        <g className="opacity-0 group-hover/dot:opacity-100 transition-opacity duration-200 pointer-events-none">
                          <rect
                            x={pt.x - 22}
                            y={pt.y - 30}
                            width="44"
                            height="18"
                            rx="3"
                            fill="#0F1E35"
                            stroke="#2DD4BF"
                            strokeWidth="1.2"
                          />
                          <text
                            x={pt.x}
                            y={pt.y - 18}
                            textAnchor="middle"
                            fill="#E8F4FD"
                            fontFamily="JetBrains Mono"
                            fontSize="8"
                            fontWeight="bold"
                          >
                            {pt.value}
                          </text>
                        </g>

                        {/* X-Axis labels */}
                        <text
                          x={pt.x}
                          y="152"
                          textAnchor="middle"
                          fill="#3D6478"
                          fontFamily="JetBrains Mono"
                          fontSize="8"
                          className="font-bold uppercase tracking-wider"
                        >
                          {pt.label}
                        </text>
                      </g>
                    );
                  })}
                </svg>

                <div className="absolute bottom-1 right-2 font-mono text-[7px] text-[#3D6478]/55">
                  AXIS_HIST_Y
                </div>
              </div>

            </div>

            {/* Visual statistics summary */}
            <div className="mt-4 pt-4 border-t border-[#1A3A5C]/25 text-left bg-[#050A14]/30 p-3 rounded-lg border border-[#1A3A5C]/20">
              <span className="font-mono text-[9px] text-[#4A9EBF] uppercase block mb-1">
                // COMPILATION METADATA
              </span>
              <div className="grid grid-cols-2 gap-4 font-mono text-[9px] text-[#7BA7BC]">
                <div>
                  <span className="text-[#3D6478] block">MILESTONES:</span>
                  <span className="text-[#E8F4FD] font-bold">{activePeriod.chartPoints.length} milestones</span>
                </div>
                <div>
                  <span className="text-[#3D6478] block">MAX TARGET:</span>
                  <span className="text-[#2DD4BF] font-bold">{maxVal} databases</span>
                </div>
              </div>
            </div>

          </div>

        </div>

        {/* Real-time GitHub contributions activity graph */}
        <GithubContributions />

      </div>
    </section>
  );
}

