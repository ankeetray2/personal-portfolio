/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Network, Database, Shield, Radio, Activity, Cpu, Sparkles } from "lucide-react";

interface NodeSpec {
  id: string;
  name: string;
  category: string;
  specs: string[];
  latency?: string;
  protocol?: string;
  left: number; // percentage horizontal
  top: number;  // percentage vertical
}

const PIPELINE_A_SPECS: Record<string, NodeSpec> = {
  wallet: {
    id: "wallet",
    name: "ECDSA Web3 Wallet",
    category: "Client Entry Node",
    specs: [
      "Dual-signature multi-sig authorization",
      "BIP-44 deterministic keypaths hierarchy",
      "Secp256k1 elliptic curve cryptography",
      "Client-side payload packaging & locks"
    ],
    latency: "< 5ms local",
    protocol: "JSON-RPC Provider",
    left: 13.0,
    top: 16.6
  },
  kyc: {
    id: "kyc",
    name: "KYC/AML Identity Layer",
    category: "Identity Oracles",
    specs: [
      "Biometric liveness identification",
      "Sanction list PEP string comparison",
      "Weighted customer risk coefficient calculation",
      "Webhook emission to compliance queue"
    ],
    latency: "1200ms API query",
    protocol: "HTTPS Client Webhook",
    left: 47.8,
    top: 16.6
  },
  ofac: {
    id: "ofac",
    name: "OFAC Compliance Watch",
    category: "Sanction Controls",
    specs: [
      "Fuzzy name matches using Jaro-Winkler",
      "Strict geographic IP validation filters",
      "Continuous sync with active SDN trees",
      "Automatic ledger freeze events"
    ],
    latency: "~15ms stream audit",
    protocol: "REST API / gRPC Stream",
    left: 82.6,
    top: 16.6
  },
  contract: {
    id: "contract",
    name: "Custody Smart Contract",
    category: "EVM Consensus",
    specs: [
      "Solidity strict reentrancy guards",
      "ERC-20 smart custody vault logic",
      "Multi-signature recovery escape-hatch",
      "Dynamic token emission state maps"
    ],
    latency: "EVM Block (~12s)",
    protocol: "EVM Bytecode",
    left: 13.0,
    top: 54.1
  },
  circle: {
    id: "circle",
    name: "Circle Web3 Rail API",
    category: "Fiat/Crypto Gateway",
    specs: [
      "Programmatic sandbox USD stablecoin minting",
      "Direct fiat settlement ACH interfaces",
      "Cryptographic supply reserve audits",
      "Strict payload idempotency locks"
    ],
    latency: "SSE Event (~350ms)",
    protocol: "REST / HTTPS Stream",
    left: 47.8,
    top: 54.1
  },
  bank: {
    id: "bank",
    name: "Trust Depository Bank",
    category: "Legacy Financials",
    specs: [
      "Plaid credential bank linking",
      "Insured omnibus custodial reserves",
      "Daily accounting CSV clearing runs",
      "Direct Fedwire clearing pipelines"
    ],
    latency: "1-3 Business Hours",
    protocol: "Fedwire Network",
    left: 82.6,
    top: 54.1
  },
  fincen: {
    id: "fincen",
    name: "FinCEN Telemetry Monitor",
    category: "Federal Compliance",
    specs: [
      "Currency Transaction Report thresholds (> $10k)",
      "Continuous money-laundering heuristic checks",
      "Immutable transaction auditing registers",
      "Encrypted secure transport pipes"
    ],
    latency: "< 100ms system",
    protocol: "Safe Encrypted gRPC",
    left: 31.5,
    top: 83.3
  },
  sar: {
    id: "sar",
    name: "Automated SAR Generator",
    category: "SAR Drafting Console",
    specs: [
      "Pre-filled drafting templates compiler",
      "Automated evidence database compiling",
      "Secured electronic submission routes",
      "Cryptographic hash filing registry"
    ],
    latency: "< 40ms compilation",
    protocol: "Encrypted ISO 20022",
    left: 65.2,
    top: 83.3
  }
};

const PIPELINE_B_SPECS: Record<string, NodeSpec> = {
  sensors: {
    id: "sensors",
    name: "IoT Spatial Coordinates",
    category: "Transit Telemetry",
    specs: [
      "10Hz transit positional coordinates",
      "Telemetry array LiDAR density indices",
      "Cellular micro-transmitter cells",
      "Secure MQTT token authentication keys"
    ],
    latency: "< 2ms emit rate",
    protocol: "MQTT / Protobuf",
    left: 13.0,
    top: 16.6
  },
  ingest: {
    id: "ingest",
    name: "Express Ingestion Gateway",
    category: "API Gateway",
    specs: [
      "High rate Fastify streaming ports",
      "Dynamic rate limiting filters (100k rec/s)",
      "Strict JWT payload signature validations",
      "Asynchronous pipeline load checkers"
    ],
    latency: "< 8ms routing gate",
    protocol: "HTTP POST Keep-Alive",
    left: 47.8,
    top: 16.6
  },
  redis: {
    id: "redis",
    name: "Redis Pub/Sub Stream",
    category: "Memory Pub/Sub",
    specs: [
      "In-memory stream temporal buffers",
      "Geospatial cell indexes coordinate tracking",
      "Pub-sub event delivery queues",
      "Multi-replica read-failover configurations"
    ],
    latency: "0.4ms memory read",
    protocol: "TCP RESP Engine",
    left: 82.6,
    top: 16.6
  },
  models: {
    id: "models",
    name: "TensorFlow Lite Models",
    category: "Edge Inference",
    specs: [
      "GNN vehicle occupancy density predictors",
      "Congestion speed vector estimations",
      "Continuous neural route evaluations",
      "Highly quantized performance weights"
    ],
    latency: "14ms model eval",
    protocol: "TFLite / ONNX Runtime",
    left: 13.0,
    top: 54.1
  },
  engine: {
    id: "engine",
    name: "Adaptive Traffic Engine",
    category: "Optimal Routing",
    specs: [
      "Budapest bipartite roster match optimization",
      "Dynamic intersection priority signal triggers",
      "Lane volume configuration relays",
      "Flow state feedback controls"
    ],
    latency: "< 50ms compute loop",
    protocol: "gRPC Unified RPC",
    left: 47.8,
    top: 54.1
  },
  dashboard: {
    id: "dashboard",
    name: "City Traffic Dashboard",
    category: "Vite Client UI",
    specs: [
      "WSS streaming server updates sync",
      "Interactive multi-layer spatial maps",
      "Automatic threshold breach notifications",
      "Static system performance counters"
    ],
    latency: "16ms refresh (60fps)",
    protocol: "WSS Websocket Secure",
    left: 82.6,
    top: 54.1
  },
  ev_route: {
    id: "ev_route",
    name: "EV Optimum Router",
    category: "Green Routing",
    specs: [
      "Continuous grid power capacity matching",
      "On-route range depletion estimates",
      "Real-time reservation of fast slots",
      "Total estimated energy conservation metric"
    ],
    latency: "< 30ms computation",
    protocol: "JSON API integrations",
    left: 31.5,
    top: 83.3
  },
  carbon: {
    id: "carbon",
    name: "ESG Carbon Ledger",
    category: "Carbon Accounting",
    specs: [
      "Precision CO2 reduction calculation mapping",
      "Distributed registry certificate storage",
      "Eco emission mitigation reports",
      "Authorized cryptographically signed audit logs"
    ],
    latency: "< 5ms log post",
    protocol: "AuditTrail database",
    left: 65.2,
    top: 83.3
  }
};

export default function Architecture() {
  const [hoveredNodeA, setHoveredNodeA] = useState<NodeSpec | null>(null);
  const [hoveredNodeB, setHoveredNodeB] = useState<NodeSpec | null>(null);

  return (
    <section
      id="architecture"
      className="bg-[#050A14] py-24 relative overflow-hidden"
    >
      <div className="max-w-7xl mx-auto px-6">
        
        {/* Header Title */}
        <div className="flex flex-col items-center text-center mb-16">
          <span className="font-mono text-[11px] font-bold text-[#4A9EBF] tracking-[0.25em] uppercase">
            // COMPONENT SYSTEM DESIGN
          </span>
          <h2 className="font-syne font-extrabold text-[#E8F4FD] text-3xl sm:text-4xl mt-3">
            How the Systems Connect.
          </h2>
          <p className="font-sans text-xs sm:text-sm text-[#7BA7BC] mt-2 max-w-lg">
            Surgical mapping of event loops, compliance checkers, and high-frequency streaming layers. Hover over any system node to examine live specifications.
          </p>
        </div>

        {/* Diagrams side-by-side layout */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-16">
          
          {/* DIAGRAM A - Compliant DeFi Banking Gateway */}
          <div className="glass-panel p-6 bg-[#0F1E35]/40 border border-[#1A3A5C]/45 flex flex-col justify-between h-full hover:border-[#4A9EBF]/40 transition-colors duration-300 relative group">
            
            {/* Diagram Title Header */}
            <div className="flex items-center justify-between border-b border-[#1A3A5C]/30 pb-4 mb-6">
              <div className="flex items-center gap-2">
                <Shield className="w-4 h-4 text-[#2DD4BF]" />
                <span className="font-mono text-[11px] font-bold text-[#E8F4FD] tracking-wider uppercase">
                  pipeline_A: COMPLIANT DEFI GATEWAY
                </span>
              </div>
              <span className="font-mono text-[9px] text-[#3D6478]">v1.44 // LEDGER</span>
            </div>

            {/* SVG Interactive Canvas */}
            <div className="w-full h-72 rounded-lg bg-[#02060F]/90 border border-[#1A3A5C]/50 flex items-center justify-center relative p-4 transition-all duration-300">
              
              <svg className="w-full h-full text-[#4A9EBF]" viewBox="0 0 460 240">
                {/* SVG Style definitions for moving data packets along paths */}
                <defs>
                  <style>{`
                    @keyframes pulsePacket {
                      0% { stroke-dashoffset: 40; }
                      100% { stroke-dashoffset: 0; }
                    }
                    .animated-flow {
                      stroke: #2DD4BF;
                      stroke-width: 1.5;
                      stroke-dasharray: 6, 6;
                      animation: pulsePacket 4s linear infinite;
                    }
                    .animated-flow-slow {
                      stroke: #4A9EBF;
                      stroke-width: 1.2;
                      stroke-dasharray: 8, 8;
                      animation: pulsePacket 6s linear infinite;
                    }
                  `}</style>
                </defs>

                {/* Connection Paths */}
                <path d="M 100 40 L 175 40" fill="none" className="animated-flow" />
                <path d="M 265 40 L 335 40" fill="none" className="animated-flow-slow" />
                
                <path d="M 60 55 L 60 115" fill="none" stroke="rgba(74, 158, 191, 0.3)" strokeWidth="1.2" />
                <path d="M 380 55 L 380 115" fill="none" stroke="rgba(74, 158, 191, 0.3)" strokeWidth="1.2" />

                <path d="M 105 130 L 175 130" fill="none" className="animated-flow" />
                <path d="M 265 130 L 335 130" fill="none" className="animated-flow" />

                <path d="M 60 145 L 95 190" fill="none" stroke="rgba(74, 158, 191, 0.3)" strokeWidth="1.2" />
                <path d="M 195 200 L 255 200" fill="none" className="animated-flow" />

                {/* Interactive Node SVG Wrapper Groups */}
                
                {/* Node Wallet */}
                <g 
                  className="cursor-help transition-all duration-200"
                  onMouseEnter={() => setHoveredNodeA(PIPELINE_A_SPECS.wallet)}
                  onMouseLeave={() => setHoveredNodeA(null)}
                >
                  <rect 
                    x="20" y="25" width="80" height="30" rx="4" 
                    fill="#0F1E35" 
                    stroke={hoveredNodeA?.id === "wallet" ? "#2DD4BF" : "#1A3A5C"} 
                    strokeWidth={hoveredNodeA?.id === "wallet" ? "1.5" : "1.2"} 
                    className="transition-all duration-200"
                  />
                  <text 
                    x="60" y="43" textAnchor="middle" 
                    fill={hoveredNodeA?.id === "wallet" ? "#2DD4BF" : "#E8F4FD"} 
                    fontFamily="JetBrains Mono" fontSize="8" fontWeight="bold"
                    className="transition-all duration-200"
                  >Wallet</text>
                </g>

                {/* Node KYC */}
                <g 
                  className="cursor-help transition-all duration-200"
                  onMouseEnter={() => setHoveredNodeA(PIPELINE_A_SPECS.kyc)}
                  onMouseLeave={() => setHoveredNodeA(null)}
                >
                  <rect 
                    x="175" y="25" width="90" height="30" rx="4" 
                    fill="#0F1E35" 
                    stroke={hoveredNodeA?.id === "kyc" ? "#2DD4BF" : "#2DD4BF"} 
                    strokeWidth={hoveredNodeA?.id === "kyc" ? "1.8" : "1.2"} 
                    className="transition-all duration-200 opacity-90"
                  />
                  <text 
                    x="220" y="43" textAnchor="middle" 
                    fill={hoveredNodeA?.id === "kyc" ? "#E8F4FD" : "#E8F4FD"} 
                    fontFamily="JetBrains Mono" fontSize="8" fontWeight="bold"
                    className="transition-all duration-200"
                  >KYC/AML Layer</text>
                </g>

                {/* Node OFAC */}
                <g 
                  className="cursor-help transition-all duration-200"
                  onMouseEnter={() => setHoveredNodeA(PIPELINE_A_SPECS.ofac)}
                  onMouseLeave={() => setHoveredNodeA(null)}
                >
                  <rect 
                    x="335" y="25" width="90" height="30" rx="4" 
                    fill="#0F1E35" 
                    stroke={hoveredNodeA?.id === "ofac" ? "#2DD4BF" : "#1A3A5C"} 
                    strokeWidth={hoveredNodeA?.id === "ofac" ? "1.5" : "1.2"} 
                    className="transition-all duration-200"
                  />
                  <text 
                    x="380" y="43" textAnchor="middle" 
                    fill={hoveredNodeA?.id === "ofac" ? "#2DD4BF" : "#E8F4FD"} 
                    fontFamily="JetBrains Mono" fontSize="8" fontWeight="bold"
                    className="transition-all duration-200"
                  >OFAC Check</text>
                </g>

                {/* Node Smart Contract */}
                <g 
                  className="cursor-help transition-all duration-200"
                  onMouseEnter={() => setHoveredNodeA(PIPELINE_A_SPECS.contract)}
                  onMouseLeave={() => setHoveredNodeA(null)}
                >
                  <rect 
                    x="15" y="115" width="90" height="30" rx="4" 
                    fill="#0F1E35" 
                    stroke={hoveredNodeA?.id === "contract" ? "#2DD4BF" : "#1A3A5C"} 
                    strokeWidth={hoveredNodeA?.id === "contract" ? "1.5" : "1.2"} 
                    className="transition-all duration-200"
                  />
                  <text 
                    x="60" y="133" textAnchor="middle" 
                    fill={hoveredNodeA?.id === "contract" ? "#2DD4BF" : "#E8F4FD"} 
                    fontFamily="JetBrains Mono" fontSize="7" fontWeight="bold"
                    className="transition-all duration-200"
                  >Smart Contract</text>
                </g>

                {/* Node Circle API */}
                <g 
                  className="cursor-help transition-all duration-200"
                  onMouseEnter={() => setHoveredNodeA(PIPELINE_A_SPECS.circle)}
                  onMouseLeave={() => setHoveredNodeA(null)}
                >
                  <rect 
                    x="175" y="115" width="90" height="30" rx="4" 
                    fill="#0F1E35" 
                    stroke={hoveredNodeA?.id === "circle" ? "#2DD4BF" : "#2DD4BF"} 
                    strokeWidth={hoveredNodeA?.id === "circle" ? "1.8" : "1.2"} 
                    className="transition-all duration-200 opacity-90"
                  />
                  <text 
                    x="220" y="133" textAnchor="middle" 
                    fill={hoveredNodeA?.id === "circle" ? "#E8F4FD" : "#E8F4FD"} 
                    fontFamily="JetBrains Mono" fontSize="8" fontWeight="bold"
                    className="transition-all duration-200"
                  >Circle Web3 API</text>
                </g>

                {/* Node Bank Account */}
                <g 
                  className="cursor-help transition-all duration-200"
                  onMouseEnter={() => setHoveredNodeA(PIPELINE_A_SPECS.bank)}
                  onMouseLeave={() => setHoveredNodeA(null)}
                >
                  <rect 
                    x="335" y="115" width="90" height="30" rx="4" 
                    fill="#0F1E35" 
                    stroke={hoveredNodeA?.id === "bank" ? "#2DD4BF" : "#1A3A5C"} 
                    strokeWidth={hoveredNodeA?.id === "bank" ? "1.5" : "1.2"} 
                    className="transition-all duration-200"
                  />
                  <text 
                    x="380" y="133" textAnchor="middle" 
                    fill={hoveredNodeA?.id === "bank" ? "#2DD4BF" : "#E8F4FD"} 
                    fontFamily="JetBrains Mono" fontSize="8" fontWeight="bold"
                    className="transition-all duration-200"
                  >Trust Bank</text>
                </g>

                {/* Node FinCEN Monitoring */}
                <g 
                  className="cursor-help transition-all duration-200"
                  onMouseEnter={() => setHoveredNodeA(PIPELINE_A_SPECS.fincen)}
                  onMouseLeave={() => setHoveredNodeA(null)}
                >
                  <rect 
                    x="95" y="185" width="100" height="30" rx="4" 
                    fill="#0F1E35" 
                    stroke={hoveredNodeA?.id === "fincen" ? "#2DD4BF" : "#4A9EBF"} 
                    strokeWidth={hoveredNodeA?.id === "fincen" ? "1.5" : "1.2"} 
                    className="transition-all duration-200"
                  />
                  <text 
                    x="145" y="203" textAnchor="middle" 
                    fill={hoveredNodeA?.id === "fincen" ? "#2DD4BF" : "#E8F4FD"} 
                    fontFamily="JetBrains Mono" fontSize="7" fontWeight="bold"
                    className="transition-all duration-200"
                  >FinCEN Monitor</text>
                </g>

                {/* Node SAR Engine */}
                <g 
                  className="cursor-help transition-all duration-200"
                  onMouseEnter={() => setHoveredNodeA(PIPELINE_A_SPECS.sar)}
                  onMouseLeave={() => setHoveredNodeA(null)}
                >
                  <rect 
                    x="255" y="185" width="90" height="30" rx="4" 
                    fill="#0F1E35" 
                    stroke={hoveredNodeA?.id === "sar" ? "#2DD4BF" : "#1A3A5C"} 
                    strokeWidth={hoveredNodeA?.id === "sar" ? "1.5" : "1.2"} 
                    className="transition-all duration-200"
                  />
                  <text 
                    x="300" y="203" textAnchor="middle" 
                    fill={hoveredNodeA?.id === "sar" ? "#2DD4BF" : "#E8F4FD"} 
                    fontFamily="JetBrains Mono" fontSize="8" fontWeight="bold"
                    className="transition-all duration-200"
                  >Auto SAR Draft</text>
                </g>

              </svg>

              {/* FLOATING HOVER-TRIGGERED TOOLTIP FOR PIPELINE_A */}
              <AnimatePresence>
                {hoveredNodeA && (
                  <motion.div
                    initial={{ opacity: 0, scale: 0.95, y: -4 }}
                    animate={{ opacity: 1, scale: 1, y: 0 }}
                    exit={{ opacity: 0, scale: 0.95, y: -4 }}
                    transition={{ duration: 0.12 }}
                    className="absolute bg-[#050A14]/98 border border-[#2DD4BF]/85 rounded-xl p-4 shadow-[0_0_20px_rgba(45,212,191,0.25)] z-30 max-w-[280px] text-left pointer-events-none"
                    style={{
                      left: `${hoveredNodeA.left}%`,
                      top: `${hoveredNodeA.top}%`,
                      transform: "translate(-50%, -105%)",
                    }}
                  >
                    <div className="flex items-center justify-between gap-4 border-b border-[#1A3A5C]/40 pb-1.5 mb-2">
                      <span className="font-mono text-[9px] text-[#2DD4BF] font-extrabold uppercase tracking-wider">{hoveredNodeA.category}</span>
                      {hoveredNodeA.latency && <span className="font-mono text-[8.5px] text-[#7BA7BC] text-right font-medium">{hoveredNodeA.latency}</span>}
                    </div>
                    <h4 className="font-syne font-extrabold text-xs text-[#E8F4FD] uppercase tracking-wide mb-2 flex items-center gap-1.5">
                      <span className="w-1.5 h-1.5 rounded-full bg-[#2DD4BF] animate-pulse" />
                      {hoveredNodeA.name}
                    </h4>
                    <ul className="space-y-1">
                      {hoveredNodeA.specs.map((item, idx) => (
                        <li key={idx} className="font-sans text-[10px] text-[#7BA7BC] leading-relaxed flex items-start gap-1">
                          <span className="text-[#2DD4BF] shrink-0 font-bold">▪</span>
                          <span className="shrink-1 break-words">{item}</span>
                        </li>
                      ))}
                    </ul>
                    {hoveredNodeA.protocol && (
                      <div className="mt-2.5 pt-2 border-t border-[#1A3A5C]/35 font-mono text-[8px] text-[#4A9EBF] uppercase flex justify-between tracking-wide">
                        <span className="text-[#3D6478]">INTERFACE:</span>
                        <span>{hoveredNodeA.protocol}</span>
                      </div>
                    )}
                  </motion.div>
                )}
              </AnimatePresence>

              <div className="absolute bottom-2 left-2 font-mono text-[8px] text-[#3D6478] flex items-center gap-1.5">
                <span className="w-1.5 h-1.5 bg-[#2DD4BF] rounded-full animate-pulse inline-block" />
                SECURE REGULATORY CASCADE STATE // HOVER FOR SPECS
              </div>
            </div>

            {/* Description note footer */}
            <p className="font-sans text-xs text-[#7BA7BC] mt-5 leading-relaxed text-left">
              Processes raw USD/USDC on-chain flows by wrapping transactions inside automatic OFAC 
              compliance checks, triggering bank Plaid connections securely and logging SAR reports automatically.
            </p>

          </div>

          {/* DIAGRAM B - Autonomous Smart City Transit Pipeline */}
          <div className="glass-panel p-6 bg-[#0F1E35]/40 border border-[#1A3A5C]/45 flex flex-col justify-between h-full hover:border-[#2DD4BF]/45 transition-colors duration-300 relative group">
            
            {/* Header */}
            <div className="flex items-center justify-between border-b border-[#1A3A5C]/30 pb-4 mb-6">
              <div className="flex items-center gap-2">
                <Network className="w-4 h-4 text-[#4A9EBF]" />
                <span className="font-mono text-[11px] font-bold text-[#E8F4FD] tracking-wider uppercase">
                  pipeline_B: URBAN FLOW REAL-TIME PIPELINE
                </span>
              </div>
              <span className="font-mono text-[9px] text-[#3D6478]">v3.12 // STREAM</span>
            </div>

            {/* SVG Content */}
            <div className="w-full h-72 rounded-lg bg-[#02060F]/90 border border-[#1A3A5C]/50 flex items-center justify-center relative p-4 transition-all duration-300">
              
              <svg className="w-full h-full text-[#4A9EBF]" viewBox="0 0 460 240">
                {/* Connectors */}
                <path d="M 105 40 L 175 40" fill="none" className="animated-flow" />
                <path d="M 265 40 L 335 40" fill="none" className="animated-flow" />

                <path d="M 60 55 L 60 115" fill="none" stroke="rgba(74, 158, 191, 0.3)" strokeWidth="1.2" />
                <path d="M 380 55 L 380 115" fill="none" stroke="rgba(74, 158, 191, 0.3)" strokeWidth="1.2" />

                <path d="M 105 130 L 175 130" fill="none" className="animated-flow-slow" />
                <path d="M 265 130 L 335 130" fill="none" className="animated-flow" />

                <path d="M 60 145 L 95 190" fill="none" stroke="rgba(74, 158, 191, 0.3)" strokeWidth="1.2" />
                <path d="M 195 200 L 255 200" fill="none" className="animated-flow" />

                {/* Nodes */}
                {/* Node Sensors */}
                <g 
                  className="cursor-help transition-all duration-200"
                  onMouseEnter={() => setHoveredNodeB(PIPELINE_B_SPECS.sensors)}
                  onMouseLeave={() => setHoveredNodeB(null)}
                >
                  <rect 
                    x="15" y="25" width="90" height="30" rx="4" 
                    fill="#0F1E35" 
                    stroke={hoveredNodeB?.id === "sensors" ? "#2DD4BF" : "#1A3A5C"} 
                    strokeWidth={hoveredNodeB?.id === "sensors" ? "1.5" : "1.2"} 
                    className="transition-all duration-200"
                  />
                  <text 
                    x="60" y="43" textAnchor="middle" 
                    fill={hoveredNodeB?.id === "sensors" ? "#2DD4BF" : "#E8F4FD"} 
                    fontFamily="JetBrains Mono" fontSize="8" fontWeight="bold"
                    className="transition-all duration-200"
                  >IoT Sensors</text>
                </g>

                {/* Node Ingestion API */}
                <g 
                  className="cursor-help transition-all duration-200"
                  onMouseEnter={() => setHoveredNodeB(PIPELINE_B_SPECS.ingest)}
                  onMouseLeave={() => setHoveredNodeB(null)}
                >
                  <rect 
                    x="175" y="25" width="90" height="30" rx="4" 
                    fill="#0F1E35" 
                    stroke={hoveredNodeB?.id === "ingest" ? "#2DD4BF" : "#4A9EBF"} 
                    strokeWidth={hoveredNodeB?.id === "ingest" ? "1.5" : "1.2"} 
                    className="transition-all duration-200"
                  />
                  <text 
                    x="220" y="43" textAnchor="middle" 
                    fill={hoveredNodeB?.id === "ingest" ? "#2DD4BF" : "#E8F4FD"} 
                    fontFamily="JetBrains Mono" fontSize="8" fontWeight="bold"
                    className="transition-all duration-200"
                  >Ingestion API</text>
                </g>

                {/* Node Redis Stream */}
                <g 
                  className="cursor-help transition-all duration-200"
                  onMouseEnter={() => setHoveredNodeB(PIPELINE_B_SPECS.redis)}
                  onMouseLeave={() => setHoveredNodeB(null)}
                >
                  <rect 
                    x="335" y="25" width="90" height="30" rx="4" 
                    fill="#0F1E35" 
                    stroke={hoveredNodeB?.id === "redis" ? "#2DD4BF" : "#1A3A5C"} 
                    strokeWidth={hoveredNodeB?.id === "redis" ? "1.5" : "1.2"} 
                    className="transition-all duration-200"
                  />
                  <text 
                    x="380" y="43" textAnchor="middle" 
                    fill={hoveredNodeB?.id === "redis" ? "#2DD4BF" : "#E8F4FD"} 
                    fontFamily="JetBrains Mono" fontSize="8" fontWeight="bold"
                    className="transition-all duration-200"
                  >Redis Stream</text>
                </g>

                {/* Node Tensor Models */}
                <g 
                  className="cursor-help transition-all duration-200"
                  onMouseEnter={() => setHoveredNodeB(PIPELINE_B_SPECS.models)}
                  onMouseLeave={() => setHoveredNodeB(null)}
                >
                  <rect 
                    x="15" y="115" width="90" height="30" rx="4" 
                    fill="#0F1E35" 
                    stroke={hoveredNodeB?.id === "models" ? "#2DD4BF" : "#1A3A5C"} 
                    strokeWidth={hoveredNodeB?.id === "models" ? "1.5" : "1.2"} 
                    className="transition-all duration-200"
                  />
                  <text 
                    x="60" y="133" textAnchor="middle" 
                    fill={hoveredNodeB?.id === "models" ? "#2DD4BF" : "#E8F4FD"} 
                    fontFamily="JetBrains Mono" fontSize="8" fontWeight="bold"
                    className="transition-all duration-200"
                  >Tensor Models</text>
                </g>

                {/* Node Traffic Engine */}
                <g 
                  className="cursor-help transition-all duration-200"
                  onMouseEnter={() => setHoveredNodeB(PIPELINE_B_SPECS.engine)}
                  onMouseLeave={() => setHoveredNodeB(null)}
                >
                  <rect 
                    x="175" y="115" width="90" height="30" rx="4" 
                    fill="#0F1E35" 
                    stroke={hoveredNodeB?.id === "engine" ? "#2DD4BF" : "#2DD4BF"} 
                    strokeWidth={hoveredNodeB?.id === "engine" ? "1.8" : "1.2"} 
                    className="transition-all duration-200 opacity-90"
                  />
                  <text 
                    x="220" y="133" textAnchor="middle" 
                    fill={hoveredNodeB?.id === "engine" ? "#E8F4FD" : "#E8F4FD"} 
                    fontFamily="JetBrains Mono" fontSize="8" fontWeight="bold"
                    className="transition-all duration-200"
                  >Traffic Engine</text>
                </g>

                {/* Node City Console */}
                <g 
                  className="cursor-help transition-all duration-200"
                  onMouseEnter={() => setHoveredNodeB(PIPELINE_B_SPECS.dashboard)}
                  onMouseLeave={() => setHoveredNodeB(null)}
                >
                  <rect 
                    x="335" y="115" width="90" height="30" rx="4" 
                    fill="#0F1E35" 
                    stroke={hoveredNodeB?.id === "dashboard" ? "#2DD4BF" : "#1A3A5C"} 
                    strokeWidth={hoveredNodeB?.id === "dashboard" ? "1.5" : "1.2"} 
                    className="transition-all duration-200"
                  />
                  <text 
                    x="380" y="133" textAnchor="middle" 
                    fill={hoveredNodeB?.id === "dashboard" ? "#2DD4BF" : "#E8F4FD"} 
                    fontFamily="JetBrains Mono" fontSize="8" fontWeight="bold"
                    className="transition-all duration-200"
                  >City Console</text>
                </g>

                {/* Node EV Router */}
                <g 
                  className="cursor-help transition-all duration-200"
                  onMouseEnter={() => setHoveredNodeB(PIPELINE_B_SPECS.ev_route)}
                  onMouseLeave={() => setHoveredNodeB(null)}
                >
                  <rect 
                    x="95" y="185" width="100" height="30" rx="4" 
                    fill="#0F1E35" 
                    stroke={hoveredNodeB?.id === "ev_route" ? "#2DD4BF" : "#4A9EBF"} 
                    strokeWidth={hoveredNodeB?.id === "ev_route" ? "1.5" : "1.2"} 
                    className="transition-all duration-200"
                  />
                  <text 
                    x="145" y="203" textAnchor="middle" 
                    fill={hoveredNodeB?.id === "ev_route" ? "#2DD4BF" : "#E8F4FD"} 
                    fontFamily="JetBrains Mono" fontSize="8" fontWeight="bold"
                    className="transition-all duration-200"
                  >EV Opt Router</text>
                </g>

                {/* Node Carbon Ledger */}
                <g 
                  className="cursor-help transition-all duration-200"
                  onMouseEnter={() => setHoveredNodeB(PIPELINE_B_SPECS.carbon)}
                  onMouseLeave={() => setHoveredNodeB(null)}
                >
                  <rect 
                    x="255" y="185" width="90" height="30" rx="4" 
                    fill="#0F1E35" 
                    stroke={hoveredNodeB?.id === "carbon" ? "#2DD4BF" : "#1A3A5C"} 
                    strokeWidth={hoveredNodeB?.id === "carbon" ? "1.5" : "1.2"} 
                    className="transition-all duration-200"
                  />
                  <text 
                    x="300" y="203" textAnchor="middle" 
                    fill={hoveredNodeB?.id === "carbon" ? "#2DD4BF" : "#E8F4FD"} 
                    fontFamily="JetBrains Mono" fontSize="8" fontWeight="bold"
                    className="transition-all duration-200"
                  >Carbon Ledger</text>
                </g>

              </svg>

              {/* FLOATING HOVER-TRIGGERED TOOLTIP FOR PIPELINE_B */}
              <AnimatePresence>
                {hoveredNodeB && (
                  <motion.div
                    initial={{ opacity: 0, scale: 0.95, y: -4 }}
                    animate={{ opacity: 1, scale: 1, y: 0 }}
                    exit={{ opacity: 0, scale: 0.95, y: -4 }}
                    transition={{ duration: 0.12 }}
                    className="absolute bg-[#050A14]/98 border border-[#2DD4BF]/85 rounded-xl p-4 shadow-[0_0_20px_rgba(45,212,191,0.25)] z-30 max-w-[280px] text-left pointer-events-none"
                    style={{
                      left: `${hoveredNodeB.left}%`,
                      top: `${hoveredNodeB.top}%`,
                      transform: "translate(-50%, -105%)",
                    }}
                  >
                    <div className="flex items-center justify-between gap-4 border-b border-[#1A3A5C]/40 pb-1.5 mb-2">
                      <span className="font-mono text-[9px] text-[#2DD4BF] font-extrabold uppercase tracking-wider">{hoveredNodeB.category}</span>
                      {hoveredNodeB.latency && <span className="font-mono text-[8.5px] text-[#7BA7BC] text-right font-medium">{hoveredNodeB.latency}</span>}
                    </div>
                    <h4 className="font-syne font-extrabold text-xs text-[#E8F4FD] uppercase tracking-wide mb-2 flex items-center gap-1.5">
                      <span className="w-1.5 h-1.5 rounded-full bg-[#2DD4BF] animate-pulse" />
                      {hoveredNodeB.name}
                    </h4>
                    <ul className="space-y-1">
                      {hoveredNodeB.specs.map((item, idx) => (
                        <li key={idx} className="font-sans text-[10px] text-[#7BA7BC] leading-relaxed flex items-start gap-1">
                          <span className="text-[#2DD4BF] shrink-0 font-bold">▪</span>
                          <span className="shrink-1 break-words">{item}</span>
                        </li>
                      ))}
                    </ul>
                    {hoveredNodeB.protocol && (
                      <div className="mt-2.5 pt-2 border-t border-[#1A3A5C]/35 font-mono text-[8px] text-[#4A9EBF] uppercase flex justify-between tracking-wide">
                        <span className="text-[#3D6478]">INTERFACE:</span>
                        <span>{hoveredNodeB.protocol}</span>
                      </div>
                    )}
                  </motion.div>
                )}
              </AnimatePresence>

              <div className="absolute bottom-2 left-2 font-mono text-[8px] text-[#3D6478] flex items-center gap-1.5">
                <span className="w-1.5 h-1.5 bg-[#4A9EBF] rounded-full animate-pulse inline-block" />
                REALTIME SPATIAL CONGESTION LOOP // HOVER FOR SPECS
              </div>
            </div>

            <p className="font-sans text-xs text-[#7BA7BC] mt-5 leading-relaxed text-left">
              Ingests millions of simulated and public coordinates from smart city buses, running 
              TensorFlow Lite models inside a Redis pub-sub loop to compute optimum green EV routing pathways.
            </p>

          </div>

        </div>

        {/* Methodology Design Principles */}
        <div id="methodology-card" className="glass-panel p-6 sm:p-8 bg-[#0F1E35]/20 border border-[#1A3A5C]/40 text-left">
          
          <div className="flex items-center gap-2 mb-6">
            <Cpu className="w-5 h-5 text-[#4A9EBF]" />
            <h3 className="font-syne font-bold text-base text-[#E8F4FD] uppercase tracking-wider">
              Ankit's Systems Design Methodology
            </h3>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 font-sans">
            
            <div className="border-l border-[#1A3A5C] pl-4">
              <span className="font-mono text-[10px] text-[#4A9EBF] block mb-1">PHASE 01 //</span>
              <h4 className="font-bold text-xs text-[#E8F4FD] uppercase tracking-wide">Boundary Definition</h4>
              <p className="text-[11px] text-[#7BA7BC] mt-1.5 leading-relaxed">
                Establishing strict functional constraints, estimating data load volumes, and drawing clear compliance parameters first.
              </p>
            </div>

            <div className="border-l border-[#1A3A5C] pl-4">
              <span className="font-mono text-[10px] text-[#2DD4BF] block mb-1">PHASE 02 //</span>
              <h4 className="font-bold text-xs text-[#E8F4FD] uppercase tracking-wide">Topology Mapping</h4>
              <p className="text-[11px] text-[#7BA7BC] mt-1.5 leading-relaxed">
                Drafting data pipeline diagrams. Defining event queues, pub-sub clusters, database boundaries, and schema schemas.
              </p>
            </div>

            <div className="border-l border-[#1A3A5C] pl-4">
              <span className="font-mono text-[10px] text-[#7BA7BC] block mb-1">PHASE 03 //</span>
              <h4 className="font-bold text-xs text-[#E8F4FD] uppercase tracking-wide">Interface Compilation</h4>
              <p className="text-[11px] text-[#7BA7BC] mt-1.5 leading-relaxed">
                Writing strict typings, compiling protocol payloads, drafting precise gRPC or JSON interfaces before coding bodies.
              </p>
            </div>

            <div className="border-l border-[#1A3A5C] pl-4">
              <span className="font-mono text-[10px] text-[#E8F4FD]/40 block mb-1">PHASE 04 //</span>
              <h4 className="font-bold text-xs text-[#E8F4FD] uppercase tracking-wide">Hardening & Tests</h4>
              <p className="text-[11px] text-[#7BA7BC] mt-1.5 leading-relaxed">
                Adding Redis cache boundaries, optimizing database indexes, writing concurrent load stress tests, and final deployment.
              </p>
            </div>

          </div>

        </div>

      </div>
    </section>
  );
}
