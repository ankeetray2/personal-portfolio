/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from "react";
import { motion } from "motion/react";
import { TECH_STACK, PROJECTS, Project } from "../lib/data";
import { 
  Hammer, 
  Brain, 
  Cpu, 
  Layers, 
  Activity, 
  Database, 
  Globe, 
  ShieldAlert, 
  Network, 
  ArrowRight, 
  CornerDownRight, 
  CheckCircle2,
  Sliders,
  Sparkles
} from "lucide-react";

// Definitions of the 8 core technologies mapped
interface TechNode {
  id: string;
  name: string;
  category: string;
  desc: string;
}

const TECH_NODES: TechNode[] = [
  { id: "Python", name: "Python", category: "AI & Data Science", desc: "Scientific scripting, Graph Neural Networks, and mathematical modeling." },
  { id: "Solidity", name: "Solidity", category: "Decentralized Ledger", desc: "EVM compatible secure smart contracts and asset custody logic." },
  { id: "React & Next.js", name: "React & Next.js", category: "Core Frontend", desc: "Server-side rendering, responsive interfaces, and state synchronization." },
  { id: "Redis", name: "Redis", category: "Streaming & Cache", desc: "Distributed sliding indexes, in-memory queues, and real-time streaming." },
  { id: "MongoDB", name: "MongoDB", category: "Database Layer", desc: "Flexible high-performance analytical document storage." },
  { id: "Plaid & Circle API", name: "Plaid & Circle API", category: "Fintech Integration", desc: "Fiat ACH pipeline connectors and programmable USD stablecoin bridges." },
  { id: "ZKP Tools", name: "ZKP Tools", category: "Asset Cryptography", desc: "Zero-knowledge verification structures (Circom and SnarkJS)." },
  { id: "Firebase", name: "Firebase", category: "Application Backend", desc: "Document synchronization events and native client validation security." },
];

// Bidirectional connections mapping
interface Connection {
  tech: string;
  project: string;
  notes: string;
}

const CONNECTIONS: Connection[] = [
  // Urban Flow AI
  { tech: "Python", project: "urban-flow", notes: "Builds transit spatial predictive algorithms and processes coordinates with TensorFlow Lite." },
  { tech: "React & Next.js", project: "urban-flow", notes: "Renders spatial maps, routing consoles, and actual transit statistics." },
  { tech: "Redis", project: "urban-flow", notes: "Speeds up spatial indexing and serves dynamic pub-sub updates." },
  { tech: "Firebase", project: "urban-flow", notes: "Syncs active GPS location states and real-time notification prompts." },
  { tech: "MongoDB", project: "urban-flow", notes: "Stores historical traffic vectors, city paths, and sensor registries." },

  // DeFi Banking Gateway
  { tech: "Solidity", project: "defi-gateway", notes: "Drafts custody smart contracts, on-chain balances, and gas-efficient stablecoin locks." },
  { tech: "React & Next.js", project: "defi-gateway", notes: "Powers fintech portals, Plaid widgets, and direct ledger action controls." },
  { tech: "Redis", project: "defi-gateway", notes: "Implements high-speed security logs and transactional duplicate-locking flags." },
  { tech: "Plaid & Circle API", project: "defi-gateway", notes: "Directly bridges US bank accounts and automates USDC mint/burn orders." },
  { tech: "MongoDB", project: "defi-gateway", notes: "Persists transaction audits, legal AML profiles, and compliance registries." },

  // AML Intelligence Engine
  { tech: "Python", project: "aml-engine", notes: "Powers GNN structures in PyTorch Geometric to detect structuring and patterns." },
  { tech: "React & Next.js", project: "aml-engine", notes: "Powers an interactive compliance workspace with graphical data flows." },
  { tech: "MongoDB", project: "aml-engine", notes: "Saves high-dimensional bank transactions and suspicious alert trees." },

  // ASSAVA Workforce Platform
  { tech: "React & Next.js", project: "assava", notes: "Drives industrial rosters, shift checkers, and mill metrics." },
  { tech: "Python", project: "assava", notes: "Executes Budapest bipartite matrix matching for optimization rosters." },
  { tech: "Redis", project: "assava", notes: "Caches fast factory statuses and cross-zone shift locking signals." },
  { tech: "MongoDB", project: "assava", notes: "Holds employee shift calendars, plant compliance records, and credentials." },
  { tech: "Firebase", project: "assava", notes: "Maintains Safety Checklist notifications and instant workforce alerts." },

  // On-Chain Identity Protocol
  { tech: "Solidity", project: "onchain-identity", notes: "Implements public registry verification keys and storage trees on Ethereum." },
  { tech: "React & Next.js", project: "onchain-identity", notes: "Creates decentralized wallet authentication dashboard layouts." },
  { tech: "ZKP Tools", project: "onchain-identity", notes: "Fires Circom compiling and client-side zk-SNARK proof derivations." },

  // Caffenia
  { tech: "React & Next.js", project: "caffenia", notes: "Builds ultra-fast commercial checkout pages, carts, and product cards." },
  { tech: "Firebase", project: "caffenia", notes: "Validates active customer sessions and user login authentications." },
  { tech: "MongoDB", project: "caffenia", notes: "Keeps clean inventory arrays, tags lists, and processed invoices." }
];

// Helper to resolve specific icons dynamically
function getTechIcon(id: string, className?: string) {
  switch (id) {
    case "Python": return <Brain className={className} />;
    case "Solidity": return <Cpu className={className} />;
    case "React & Next.js": return <Layers className={className} />;
    case "Redis": return <Activity className={className} />;
    case "MongoDB": return <Database className={className} />;
    case "Plaid & Circle API": return <Globe className={className} />;
    case "ZKP Tools": return <ShieldAlert className={className} />;
    case "Firebase": return <Network className={className} />;
    default: return <Activity className={className} />;
  }
}

function getProjectIcon(id: string, className?: string) {
  switch (id) {
    case "urban-flow": return <Globe className={className} />;
    case "defi-gateway": return <Cpu className={className} />;
    case "aml-engine": return <ShieldAlert className={className} />;
    case "assava": return <Activity className={className} />;
    case "onchain-identity": return <Layers className={className} />;
    case "caffenia": return <Database className={className} />;
    default: return <Cpu className={className} />;
  }
}

export default function TechStack() {
  // Navigation active state - can be a selected tech or selected project ID
  const [activeTech, setActiveTech] = useState<string | null>("Python");
  const [activeProj, setActiveProj] = useState<string | null>(null);

  // Trigger smooth scrolling to targeted layout elements
  function handleScrollToSection(id: string) {
    const sectionElement = document.getElementById(id);
    if (sectionElement) {
      sectionElement.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  }

  // Determine connected states
  const connectedProjects = activeTech 
    ? CONNECTIONS.filter(c => c.tech === activeTech).map(c => c.project) 
    : activeProj 
      ? [activeProj] 
      : [];

  const connectedTechs = activeProj 
    ? CONNECTIONS.filter(c => c.project === activeProj).map(c => c.tech) 
    : activeTech 
      ? [activeTech] 
      : [];

  // Active Connection detail lists
  const currentDetails = CONNECTIONS.filter(c => {
    if (activeTech) return c.tech === activeTech;
    if (activeProj) return c.project === activeProj;
    return false;
  });

  const selectedNodeName = activeTech 
    ? TECH_NODES.find(t => t.id === activeTech)?.name || "" 
    : PROJECTS.find(p => p.id === activeProj)?.name || "";

  const selectedNodeCategory = activeTech 
    ? TECH_NODES.find(t => t.id === activeTech)?.category || "" 
    : PROJECTS.find(p => p.id === activeProj)?.type || "";

  const selectedNodeDesc = activeTech 
    ? TECH_NODES.find(t => t.id === activeTech)?.desc || "" 
    : PROJECTS.find(p => p.id === activeProj)?.desc || "";

  // Coordinate indexes for drawing the vector SVG map nicely
  const getTechYIndex = (techId: string) => TECH_NODES.findIndex(t => t.id === techId);
  const getProjYIndex = (projId: string) => PROJECTS.findIndex(p => p.id === projId);

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.05
      }
    }
  };

  const rowVariants = {
    hidden: { opacity: 0, x: -15 },
    visible: {
      opacity: 1,
      x: 0,
      transition: { duration: 0.5, ease: "easeOut" }
    }
  };

  return (
    <section
      id="stack"
      className="bg-[#0A1628] py-24 relative overflow-hidden border-b border-[#1A3A5C]/25"
    >
      {/* Background aesthetics */}
      <div className="absolute inset-0 bg-[radial-gradient(#4A9EBF03_1px,transparent_1px)] bg-[size:24px_24px] pointer-events-none"></div>

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        
        {/* Section Header */}
        <div className="flex flex-col items-center text-center mb-16">
          <span className="font-mono text-[11px] font-bold text-[#4A9EBF] tracking-[0.25em] uppercase">
            // COMPILED ECOSYSTEM & INTERCONNECTS
          </span>
          <h2 className="font-syne font-extrabold text-[#E8F4FD] text-3xl sm:text-4xl mt-3">
            The Tools of Precision.
          </h2>
          <p className="font-sans text-xs sm:text-sm text-[#7BA7BC] mt-2 max-w-lg">
            Interact with the telemetry graph below to verify exactly how key platforms feed specific system implementations.
          </p>
        </div>

        {/* 1. INTERACTIVE SYSTEM CONNECTION NODES MAP */}
        <div className="mb-24">
          
          <div className="flex items-center gap-2 mb-6">
            <Sliders className="w-4.5 h-4.5 text-[#2DD4BF] animate-pulse" />
            <span className="font-mono text-[11px] font-bold text-[#4A9EBF] tracking-wider uppercase">
              INTERACTIVE SYSTEMS GRAPH // BI-DIRECTIONAL SIGNAL CONSOLE
            </span>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
            
            {/* SVG Interactive Map Column (8 Columns) - Shown on MD and up */}
            <div className="lg:col-span-8 bg-[#050A14] border border-[#1A3A5C]/45 rounded-xl p-6 relative overflow-hidden flex flex-col justify-between min-h-[580px]">
              
              {/* Internal embedded CSS for rendering flowing laser flows */}
              <style>{`
                @keyframes signalPacket {
                  0% { stroke-dashoffset: 40; }
                  100% { stroke-dashoffset: 0; }
                }
                .flow-active {
                  stroke: #2DD4BF;
                  stroke-width: 2.2;
                  stroke-dasharray: 8, 8;
                  animation: signalPacket 3s linear infinite;
                  filter: drop-shadow(0 0 5px rgba(45, 212, 191, 0.45));
                }
                .flow-dim {
                  stroke: rgba(26, 58, 92, 0.2);
                  stroke-width: 1;
                  transition: stroke 0.4s ease;
                }
                .flow-highlighted {
                  stroke: rgba(74, 158, 191, 0.4);
                  stroke-width: 1.5;
                  stroke-dasharray: 5, 5;
                }
              `}</style>

              {/* Header guides inside graph */}
              <div className="flex items-center justify-between font-mono text-[10px] text-[#3D6478] border-b border-[#1A3A5C]/25 pb-3 mb-6 relative z-10 select-none">
                <span className="flex items-center gap-1.5 min-w-[120px]">
                  <span className="w-1.5 h-1.5 rounded-full bg-[#4A9EBF]"></span>
                  CORE LANGUAGES & TOOLS
                </span>
                <span className="text-center font-bold tracking-widest text-[#2DD4BF]/80">
                  ⚡ INTERACTIVE VECTOR MATRIX
                </span>
                <span className="flex items-center gap-1.5 justify-end min-w-[120px] text-right">
                  REGULATED SYSTEMS & PROJECTS
                  <span className="w-1.5 h-1.5 rounded-full bg-[#2DD4BF]"></span>
                </span>
              </div>

              {/* Desktop layout for networks maps */}
              <div className="relative w-full flex-grow flex items-stretch md:flex-row flex-col gap-6">

                {/* Left side node list - Tech list */}
                <div className="flex flex-col justify-between w-full md:w-[32%] relative z-10 gap-3">
                  {TECH_NODES.map((tech) => {
                    const isSelected = activeTech === tech.id;
                    const isConnected = connectedTechs.includes(tech.id);
                    const activeState = isSelected ? "border-[#2DD4BF] bg-[#2DD4BF]/5 text-[#E8F4FD]" : isConnected ? "border-[#4A9EBF]/60 bg-[#4A9EBF]/5 text-[#E8F4FD]" : "border-[#1A3A5C]/40 hover:border-[#4A9EBF]/30 text-[#7BA7BC]";

                    return (
                      <button
                        key={tech.id}
                        onClick={() => {
                          setActiveTech(tech.id);
                          setActiveProj(null);
                        }}
                        className={`w-full glass-panel border px-3 py-2.5 rounded-lg flex items-center gap-2.5 transition-all duration-300 text-left outline-none cursor-pointer focus:ring-1 focus:ring-[#2DD4BF] group relative ${activeState}`}
                      >
                        {/* Selector Glow absolute */}
                        {isSelected && (
                          <span className="absolute -left-1.5 top-1/2 -translate-y-1/2 w-3 h-3 bg-[#2DD4BF] rounded-full blur-[4px]"></span>
                        )}
                        <div className={`p-1.5 rounded bg-[#050A14] border shrink-0 transition-colors ${isSelected ? "border-[#2DD4BF]/40 text-[#2DD4BF]" : "border-[#1A3A5C] text-[#4A9EBF] group-hover:text-[#2DD4BF]"}`}>
                          {getTechIcon(tech.id, "w-4 h-4")}
                        </div>
                        <div className="truncate">
                          <h4 className="font-syne font-bold text-xs uppercase tracking-wide truncate">{tech.name}</h4>
                          <span className="font-mono text-[8px] text-[#3D6478] uppercase truncate block">{tech.category}</span>
                        </div>
                      </button>
                    );
                  })}
                </div>

                {/* SVG Connecting Overlay Canvas (Visible on MD and up) */}
                <div className="hidden md:block absolute inset-0 pointer-events-none select-none z-0">
                  <svg className="w-full h-full" viewBox="0 0 100 100" preserveAspectRatio="none">
                    {CONNECTIONS.map((conn, idx) => {
                      const techIdx = getTechYIndex(conn.tech);
                      const projIdx = getProjYIndex(conn.project);

                      if (techIdx === -1 || projIdx === -1) return null;

                      // Derive Y node percentages of vertical coordinate spans
                      const totalTech = TECH_NODES.length;
                      const totalProj = PROJECTS.length;

                      // Space Y coordinates centered on container
                      const yTech = (techIdx * (90 / (totalTech - 1)) + 5); 
                      const yProj = (projIdx * (90 / (totalProj - 1)) + 5);

                      // SVG Connection Line Styling
                      const isTechSelected = activeTech === conn.tech;
                      const isProjSelected = activeProj === conn.project;
                      const isConnectionActive = isTechSelected || isProjSelected;
                      const isDirectSelectedLine = isTechSelected && isProjSelected; // if both are active

                      let lineClass = "flow-dim";
                      if (isConnectionActive) {
                        lineClass = "flow-active";
                      } else if (activeTech === null && activeProj === null) {
                        lineClass = "flow-highlighted";
                      }

                      // Cubic Bezier Curvature Calculation
                      return (
                        <path
                          key={idx}
                          d={`M 32 ${yTech} C 48 ${yTech}, 52 ${yProj}, 68 ${yProj}`}
                          fill="none"
                          className={lineClass}
                        />
                      );
                    })}
                  </svg>
                </div>

                {/* Spacer block for visual paths */}
                <div className="hidden md:block w-[36%] pointer-events-none"></div>

                {/* Right side node list - Project list */}
                <div className="flex flex-col justify-between w-full md:w-[32%] relative z-10 gap-3">
                  {PROJECTS.map((proj) => {
                    const isSelected = activeProj === proj.id;
                    const isConnected = connectedProjects.includes(proj.id);
                    const activeState = isSelected ? "border-[#2DD4BF] bg-[#2DD4BF]/5 text-[#E8F4FD]" : isConnected ? "border-[#4A9EBF]/60 bg-[#4A9EBF]/5 text-[#E8F4FD]" : "border-[#1A3A5C]/40 hover:border-[#4A9EBF]/30 text-[#7BA7BC]";

                    return (
                      <button
                        key={proj.id}
                        onClick={() => {
                          setActiveProj(proj.id);
                          setActiveTech(null);
                        }}
                        className={`w-full glass-panel border px-3 py-2.5 rounded-lg flex items-center justify-between transition-all duration-300 text-left outline-none cursor-pointer focus:ring-1 focus:ring-[#2DD4BF] group relative ${activeState}`}
                      >
                        <div className="flex items-center gap-2.5 max-w-[85%]">
                          <div className={`p-1.5 rounded bg-[#050A14] border shrink-0 transition-colors ${isSelected ? "border-[#2DD4BF]/40 text-[#2DD4BF]" : "border-[#1A3A5C] text-[#4A9EBF] group-hover:text-[#2DD4BF]"}`}>
                            {getProjectIcon(proj.id, "w-4 h-4")}
                          </div>
                          <div className="truncate">
                            <h4 className="font-syne font-extrabold text-xs uppercase tracking-wide truncate">{proj.name}</h4>
                            <span className="font-mono text-[8px] text-[#3D6478] uppercase truncate block">{proj.type}</span>
                          </div>
                        </div>

                        {isSelected && (
                          <span className="absolute -right-1.5 top-1/2 -translate-y-1/2 w-3 h-3 bg-[#2DD4BF] rounded-full blur-[4px]"></span>
                        )}

                        <span className="font-mono text-[8px] text-[#3D6478] border border-[#1A3A5C]/50 px-1.2 py-0.2 rounded uppercase tracking-wider scale-90 md:block hidden">
                          {proj.market}
                        </span>
                      </button>
                    );
                  })}
                </div>

              </div>

              {/* Live Signal Legend Bottom indicators */}
              <div className="mt-6 pt-4 border-t border-[#1A3A5C]/25 flex items-center justify-between text-[10px] font-mono text-[#3D6478]">
                <span>CONNECTORS ON GRID: {CONNECTIONS.length}</span>
                <span className="flex items-center gap-3">
                  <span className="flex items-center gap-1.5"><span className="w-1.5 h-1.5 rounded-full bg-[#1A3A5C]/50"></span> STANDBY</span>
                  <span className="flex items-center gap-1.5"><span className="w-1.5 h-1.5 rounded-full bg-[#2DD4BF] animate-pulse"></span> SYSTEM ACTIVE FLOW</span>
                </span>
              </div>

            </div>

            {/* Sidebar Signal Readout Panel (4 Columns) */}
            <div className="lg:col-span-4 glass-panel bg-[#0F1E35]/25 border border-[#1A3A5C]/45 rounded-xl p-6 flex flex-col justify-between text-left relative overflow-hidden h-full">
              
              <div className="absolute top-0 right-0 w-32 h-32 bg-[radial-gradient(#2DD4BF05_1px,transparent_1px)] bg-[size:12px_12px] opacity-40 pointer-events-none"></div>

              <div>
                {/* Meta Stream label */}
                <div className="flex items-center justify-between font-mono text-[10px] text-[#3D6478] pb-3.5 mb-5 border-b border-[#1A3A5C]/25">
                  <span className="uppercase tracking-widest flex items-center gap-1.5">
                    <Activity className="w-3.5 h-3.5 text-[#2DD4BF] animate-pulse" />
                    SIGNAL METRIC CONSOLE
                  </span>
                  <span>TEL_STATE_ONLINE</span>
                </div>

                {/* Render Selected Node Card */}
                <div className="mb-6">
                  <span className="font-mono text-[9px] text-[#4A9EBF] uppercase tracking-wider block mb-1">
                    [ SELECTED GRID NODE ]
                  </span>
                  <div className="flex items-center gap-3 bg-[#050A14] border border-[#1A3A5C]/45 p-3 rounded-lg">
                    <div className="p-2 bg-[#0F1E35] border border-[#2DD4BF]/45 rounded-md text-[#2DD4BF] shadow-[0_0_8px_rgba(45,212,191,0.1)]">
                      {activeTech ? getTechIcon(activeTech, "w-5 h-5") : getProjectIcon(activeProj || "", "w-5 h-5")}
                    </div>
                    <div className="truncate">
                      <h3 className="font-syne font-extrabold text-sm sm:text-base text-[#E8F4FD] uppercase tracking-tight truncate">
                        {selectedNodeName}
                      </h3>
                      <span className="font-mono text-[9px] text-[#7BA7BC] tracking-wider uppercase block">
                        {selectedNodeCategory}
                      </span>
                    </div>
                  </div>
                  <p className="font-sans text-xs text-[#7BA7BC] mt-3 leading-relaxed">
                    {selectedNodeDesc}
                  </p>
                </div>

                {/* Action lists showing direct connections */}
                <div>
                  <span className="font-mono text-[9px] text-[#4A9EBF] uppercase tracking-wider block mb-2.5">
                    [ ACTIVE RELATIONS & ENGINEERING ROLES ]
                  </span>

                  <div className="space-y-4 max-h-[200px] overflow-y-auto pr-1">
                    {currentDetails.map((detail, idx) => {
                      const counterpartId = activeTech ? detail.project : detail.tech;
                      const counterpartName = activeTech 
                        ? PROJECTS.find(p => p.id === detail.project)?.name || "" 
                        : detail.tech;

                      return (
                        <div 
                          key={idx} 
                          className="p-3 rounded-md bg-[#050A14]/70 border border-[#1A3A5C]/35 hover:border-[#4A9EBF]/35 transition-colors group/row text-left"
                        >
                          <div className="flex items-center gap-2 text-xs font-bold font-syne text-[#E8F4FD] mb-1.5 uppercase tracking-wide">
                            <span className="text-[#2DD4BF]">➔</span>
                            <span>{counterpartName}</span>
                          </div>
                          
                          <p className="font-sans text-[11px] text-[#7BA7BC] leading-relaxed">
                            {detail.notes}
                          </p>
                        </div>
                      );
                    })}

                    {currentDetails.length === 0 && (
                      <div className="py-8 text-center text-[#3D6478] font-mono text-xs">
                        NO ACTIVE CONNECTIONS MAPPED
                      </div>
                    )}
                  </div>
                </div>

              </div>

              {/* Bottom Quick Jump Action */}
              <div className="mt-8 pt-4 border-t border-[#1A3A5C]/25 text-left">
                {activeProj ? (
                  <button
                    onClick={() => handleScrollToSection("projects")}
                    className="w-full flex items-center justify-between font-mono text-xs text-[#2DD4BF] bg-[#050A14] hover:bg-[#2DD4BF]/5 border border-[#2DD4BF]/30 hover:border-[#2DD4BF]/65 px-4 py-2.5 rounded-lg transition-colors group text-left cursor-pointer outline-none focus:ring-1"
                  >
                    <span>GO TO PROJECT PANEL</span>
                    <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
                  </button>
                ) : (
                  <div className="font-mono text-[9px] text-[#3D6478] uppercase text-center py-2 relative">
                    <Sparkles className="w-3 h-3 text-[#2DD4BF] inline-block mr-1.5 animate-spin" style={{ animationDuration: "3s" }} />
                    SELECT ANY PROJECT ON GRAPH TO NAVIGATE DIRECTLY
                  </div>
                )}
              </div>

            </div>

          </div>

        </div>

        {/* 2. FLAT CATEGORIES LIST ROWS GRID (MIGRATED FROM ORIGINAL STACK) */}
        <div className="text-left mt-20">
          <div className="flex items-center gap-2 mb-6">
            <Hammer className="w-4.5 h-4.5 text-[#4A9EBF]" />
            <span className="font-mono text-[11px] font-bold text-[#4A9EBF] tracking-wider uppercase">
              CATEGORIZED COMPRESSED DIRECTORY // RAW TECHNICAL LIBRARY
            </span>
          </div>

          <motion.div
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-100px" }}
            className="max-w-4xl mx-auto flex flex-col border-t border-[#1A3A5C]/25"
          >
            {TECH_STACK.map((group, index) => (
              <motion.div
                key={index}
                variants={rowVariants}
                className="py-5 border-b border-[#1A3A5C]/25 flex flex-col md:flex-row md:items-center items-start gap-4 md:gap-8 group"
              >
                {/* Category Label */}
                <div className="w-40 shrink-0 font-mono text-[11px] font-bold text-[#3D6478] uppercase group-hover:text-[#4A9EBF] transition-colors duration-200 text-left">
                  // {group.category}
                </div>

                {/* Badges Container */}
                <div className="flex flex-wrap gap-2.5">
                  {group.items.map((tool) => (
                    <span
                      key={tool}
                      className="font-mono text-xs text-[#7BA7BC] bg-[#050A14] hover:text-[#E8F4FD] hover:bg-[#050A14] border border-[#1A3A5C]/60 hover:border-[#4A9EBF]/60 px-3.5 py-1.8 rounded-md transition-all duration-300"
                    >
                      {tool}
                    </span>
                  ))}
                </div>

              </motion.div>
            ))}
          </motion.div>
        </div>

        {/* Certification notice watermark */}
        <div className="flex items-center justify-center gap-1.5 mt-16 font-mono text-[10px] text-[#3D6478]">
          <Hammer className="w-3.5 h-3.5 text-[#2DD4BF]" /> ALL PACKAGES IN PRODUCTION SINCE 2022
        </div>

      </div>
    </section>
  );
}
