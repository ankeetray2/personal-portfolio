/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Network, Shield, Cpu } from "lucide-react";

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
      className="bg-apricot-secondary/30 py-24 relative overflow-hidden border-t border-apricot-border"
    >
      <div className="max-w-7xl mx-auto px-6">
        
        {/* Header Title */}
        <div className="flex flex-col items-center text-center mb-16 select-none">
          <span className="font-mono text-[11px] font-bold text-apricot-accent tracking-[0.25em] uppercase">
            // COMPONENT SYSTEM DESIGN
          </span>
          <h2 
            className="font-serif italic font-medium text-apricot-text mt-3"
            style={{ fontSize: "clamp(28px, 5vw, 48px)", lineHeight: "1.15" }}
          >
            How the Systems Connect.
          </h2>
          <p className="font-sans text-xs sm:text-sm text-apricot-text-muted mt-2 max-w-lg leading-relaxed">
            Surgical mapping of event loops, compliance checkers, and high-frequency streaming layers. Hover over any system node to examine live specifications.
          </p>
          <hr className="w-12 h-px border-none bg-apricot-border mt-4 mx-auto" />
        </div>

        {/* Diagrams side-by-side layout */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-16">
          
          {/* DIAGRAM A - Compliant DeFi Banking Gateway */}
          <div className="premium-card p-6 bg-apricot-card border border-apricot-border/80 flex flex-col justify-between h-full hover:border-apricot-accent/40 rounded transition-colors duration-300 relative group shadow-sm">
            
            {/* Diagram Title Header */}
            <div className="flex items-center justify-between border-b border-apricot-border/40 pb-4 mb-6 select-none">
              <div className="flex items-center gap-2">
                <Shield className="w-4 h-4 text-apricot-accent" />
                <span className="font-mono text-[11px] font-bold text-apricot-text tracking-wider uppercase">
                  pipeline_A: COMPLIANT DEFI GATEWAY
                </span>
              </div>
              <span className="font-mono text-[9px] text-apricot-text-dim">v1.44 // LEDGER</span>
            </div>

            {/* SVG Interactive Canvas */}
            <div className="w-full h-72 rounded bg-apricot-secondary/20 border border-apricot-border/60 flex items-center justify-center relative p-4 transition-all duration-300 shadow-inner">
              
              <svg className="w-full h-full text-apricot-accent" viewBox="0 0 460 240">
                {/* SVG Style definitions for moving data packets along paths */}
                <defs>
                  <style>{`
                    @keyframes pulsePacket {
                      0% { stroke-dashoffset: 40; }
                      100% { stroke-dashoffset: 0; }
                    }
                    .animated-flow {
                      stroke: #B8436E;
                      stroke-width: 1.5;
                      stroke-dasharray: 6, 6;
                      animation: pulsePacket 4s linear infinite;
                    }
                    .animated-flow-slow {
                      stroke: #C4604A;
                      stroke-width: 1.2;
                      stroke-dasharray: 8, 8;
                      animation: pulsePacket 6s linear infinite;
                    }
                  `}</style>
                </defs>

                {/* Connection Paths */}
                <path d="M 100 40 L 175 40" fill="none" className="animated-flow" />
                <path d="M 265 40 L 335 40" fill="none" className="animated-flow-slow" />
                
                <path d="M 60 55 L 60 115" fill="none" stroke="rgba(184, 67, 110, 0.15)" strokeWidth="1.2" />
                <path d="M 380 55 L 380 115" fill="none" stroke="rgba(184, 67, 110, 0.15)" strokeWidth="1.2" />

                <path d="M 105 130 L 175 130" fill="none" className="animated-flow" />
                <path d="M 265 130 L 335 130" fill="none" className="animated-flow" />

                <path d="M 60 145 L 95 190" fill="none" stroke="rgba(184, 67, 110, 0.15)" strokeWidth="1.2" />
                <path d="M 195 200 L 255 200" fill="none" className="animated-flow" />

                {/* Interactive Node SVG Wrapper Groups */}
                
                {/* Node Wallet */}
                <g 
                  className="cursor-help transition-all duration-200"
                  onMouseEnter={() => setHoveredNodeA(PIPELINE_A_SPECS.wallet)}
                  onMouseLeave={() => setHoveredNodeA(null)}
                >
                  <rect 
                    x="20" y="25" width="80" height="30" rx="2" 
                    fill="#FEFCF8" 
                    stroke={hoveredNodeA?.id === "wallet" ? "#B8436E" : "#E0D0BE"} 
                    strokeWidth={hoveredNodeA?.id === "wallet" ? "1.5" : "1.2"} 
                    className="transition-all duration-200"
                  />
                  <text 
                    x="60" y="43" textAnchor="middle" 
                    fill={hoveredNodeA?.id === "wallet" ? "#B8436E" : "#1E1610"} 
                    fontFamily="DM Mono" fontSize="8" fontWeight="bold"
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
                    x="175" y="25" width="90" height="30" rx="2" 
                    fill="#FEFCF8" 
                    stroke={hoveredNodeA?.id === "kyc" ? "#B8436E" : "#B8436E"} 
                    strokeWidth={hoveredNodeA?.id === "kyc" ? "1.8" : "1.2"} 
                    className="transition-all duration-200 opacity-90"
                  />
                  <text 
                    x="220" y="43" textAnchor="middle" 
                    fill={hoveredNodeA?.id === "kyc" ? "#1E1610" : "#1E1610"} 
                    fontFamily="DM Mono" fontSize="8" fontWeight="bold"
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
                    x="335" y="25" width="90" height="30" rx="2" 
                    fill="#FEFCF8" 
                    stroke={hoveredNodeA?.id === "ofac" ? "#B8436E" : "#E0D0BE"} 
                    strokeWidth={hoveredNodeA?.id === "ofac" ? "1.5" : "1.2"} 
                    className="transition-all duration-200"
                  />
                  <text 
                    x="380" y="43" textAnchor="middle" 
                    fill={hoveredNodeA?.id === "ofac" ? "#B8436E" : "#1E1610"} 
                    fontFamily="DM Mono" fontSize="8" fontWeight="bold"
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
                    x="15" y="115" width="90" height="30" rx="2" 
                    fill="#FEFCF8" 
                    stroke={hoveredNodeA?.id === "contract" ? "#B8436E" : "#E0D0BE"} 
                    strokeWidth={hoveredNodeA?.id === "contract" ? "1.5" : "1.2"} 
                    className="transition-all duration-200"
                  />
                  <text 
                    x="60" y="133" textAnchor="middle" 
                    fill={hoveredNodeA?.id === "contract" ? "#B8436E" : "#1E1610"} 
                    fontFamily="DM Mono" fontSize="7.5" fontWeight="bold"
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
                    x="175" y="115" width="90" height="30" rx="2" 
                    fill="#FEFCF8" 
                    stroke={hoveredNodeA?.id === "circle" ? "#B8436E" : "#B8436E"} 
                    strokeWidth={hoveredNodeA?.id === "circle" ? "1.8" : "1.2"} 
                    className="transition-all duration-200 opacity-90"
                  />
                  <text 
                    x="220" y="133" textAnchor="middle" 
                    fill={hoveredNodeA?.id === "circle" ? "#1E1610" : "#1E1610"} 
                    fontFamily="DM Mono" fontSize="8" fontWeight="bold"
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
                    x="335" y="115" width="90" height="30" rx="2" 
                    fill="#FEFCF8" 
                    stroke={hoveredNodeA?.id === "bank" ? "#B8436E" : "#E0D0BE"} 
                    strokeWidth={hoveredNodeA?.id === "bank" ? "1.5" : "1.2"} 
                    className="transition-all duration-200"
                  />
                  <text 
                    x="380" y="133" textAnchor="middle" 
                    fill={hoveredNodeA?.id === "bank" ? "#B8436E" : "#1E1610"} 
                    fontFamily="DM Mono" fontSize="8" fontWeight="bold"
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
                    x="95" y="185" width="100" height="30" rx="2" 
                    fill="#FEFCF8" 
                    stroke={hoveredNodeA?.id === "fincen" ? "#B8436E" : "#E0D0BE"} 
                    strokeWidth={hoveredNodeA?.id === "fincen" ? "1.5" : "1.2"} 
                    className="transition-all duration-200"
                  />
                  <text 
                    x="145" y="203" textAnchor="middle" 
                    fill={hoveredNodeA?.id === "fincen" ? "#B8436E" : "#1E1610"} 
                    fontFamily="DM Mono" fontSize="7.5" fontWeight="bold"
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
                    x="255" y="185" width="90" height="30" rx="2" 
                    fill="#FEFCF8" 
                    stroke={hoveredNodeA?.id === "sar" ? "#B8436E" : "#E0D0BE"} 
                    strokeWidth={hoveredNodeA?.id === "sar" ? "1.5" : "1.2"} 
                    className="transition-all duration-200"
                  />
                  <text 
                    x="300" y="203" textAnchor="middle" 
                    fill={hoveredNodeA?.id === "sar" ? "#B8436E" : "#1E1610"} 
                    fontFamily="DM Mono" fontSize="8" fontWeight="bold"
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
                    className="absolute bg-apricot-card/95 border border-apricot-accent/90 rounded p-4 shadow-md backdrop-blur-sm z-30 max-w-[280px] text-left pointer-events-none"
                    style={{
                      left: `${hoveredNodeA.left}%`,
                      top: `${hoveredNodeA.top}%`,
                      transform: "translate(-50%, -105%)",
                    }}
                  >
                    <div className="flex items-center justify-between gap-4 border-b border-apricot-border/40 pb-1.5 mb-2">
                      <span className="font-mono text-[9px] text-apricot-accent font-extrabold uppercase tracking-wider">{hoveredNodeA.category}</span>
                      {hoveredNodeA.latency && <span className="font-mono text-[8.5px] text-apricot-text-dim text-right font-medium">{hoveredNodeA.latency}</span>}
                    </div>
                    <h4 className="font-serif font-bold text-xs text-apricot-text uppercase tracking-wide mb-2 flex items-center gap-1.5">
                      <span className="w-1.5 h-1.5 rounded-full bg-apricot-accent animate-pulse" />
                      {hoveredNodeA.name}
                    </h4>
                    <ul className="space-y-1">
                      {hoveredNodeA.specs.map((item, idx) => (
                        <li key={idx} className="font-sans text-[10.5px] text-apricot-text-muted leading-relaxed flex items-start gap-1">
                          <span className="text-apricot-accent shrink-0 font-bold">▪</span>
                          <span className="shrink-1 break-words">{item}</span>
                        </li>
                      ))}
                    </ul>
                    {hoveredNodeA.protocol && (
                      <div className="mt-2.5 pt-2 border-t border-apricot-border/40 font-mono text-[8px] text-apricot-accent uppercase flex justify-between tracking-wide">
                        <span className="text-apricot-text-dim">INTERFACE:</span>
                        <span>{hoveredNodeA.protocol}</span>
                      </div>
                    )}
                  </motion.div>
                )}
              </AnimatePresence>

              <div className="absolute bottom-2 left-2 font-mono text-[8.5px] text-apricot-text-dim flex items-center gap-1.5 select-none">
                <span className="w-1.5 h-1.5 bg-apricot-accent rounded-full animate-pulse inline-block" />
                SECURE REGULATORY CASCADE STATE // HOVER FOR SPECS
              </div>
            </div>

            {/* Description note footer */}
            <p className="font-sans text-xs text-apricot-text-muted mt-5 leading-relaxed text-left">
              Processes raw USD/USDC on-chain flows by wrapping transactions inside automatic OFAC 
              compliance checks, triggering bank Plaid connections securely and logging SAR reports automatically.
            </p>

          </div>

          {/* DIAGRAM B - Autonomous Smart City Transit Pipeline */}
          <div className="premium-card p-6 bg-apricot-card border border-apricot-border/80 flex flex-col justify-between h-full hover:border-apricot-accent/40 rounded transition-colors duration-300 relative group shadow-sm">
            
            {/* Header */}
            <div className="flex items-center justify-between border-b border-apricot-border/40 pb-4 mb-6 select-none">
              <div className="flex items-center gap-2">
                <Network className="w-4 h-4 text-apricot-accent" />
                <span className="font-mono text-[11px] font-bold text-apricot-text tracking-wider uppercase">
                  pipeline_B: URBAN FLOW REAL-TIME PIPELINE
                </span>
              </div>
              <span className="font-mono text-[9px] text-apricot-text-dim">v3.12 // STREAM</span>
            </div>

            {/* SVG Content */}
            <div className="w-full h-72 rounded bg-apricot-secondary/20 border border-apricot-border/60 flex items-center justify-center relative p-4 transition-all duration-300 shadow-inner">
              
              <svg className="w-full h-full text-apricot-accent" viewBox="0 0 460 240">
                {/* Connectors */}
                <path d="M 105 40 L 175 40" fill="none" className="animated-flow" />
                <path d="M 265 40 L 335 40" fill="none" className="animated-flow" />

                <path d="M 60 55 L 60 115" fill="none" stroke="rgba(184, 67, 110, 0.15)" strokeWidth="1.2" />
                <path d="M 380 55 L 380 115" fill="none" stroke="rgba(184, 67, 110, 0.15)" strokeWidth="1.2" />

                <path d="M 105 130 L 175 130" fill="none" className="animated-flow-slow" />
                <path d="M 265 130 L 335 130" fill="none" className="animated-flow" />

                <path d="M 60 145 L 95 190" fill="none" stroke="rgba(184, 67, 110, 0.15)" strokeWidth="1.2" />
                <path d="M 195 200 L 255 200" fill="none" className="animated-flow" />

                {/* Nodes */}
                {/* Node Sensors */}
                <g 
                  className="cursor-help transition-all duration-200"
                  onMouseEnter={() => setHoveredNodeB(PIPELINE_B_SPECS.sensors)}
                  onMouseLeave={() => setHoveredNodeB(null)}
                >
                  <rect 
                    x="15" y="25" width="90" height="30" rx="2" 
                    fill="#FEFCF8" 
                    stroke={hoveredNodeB?.id === "sensors" ? "#B8436E" : "#E0D0BE"} 
                    strokeWidth={hoveredNodeB?.id === "sensors" ? "1.5" : "1.2"} 
                    className="transition-all duration-200"
                  />
                  <text 
                    x="60" y="43" textAnchor="middle" 
                    fill={hoveredNodeB?.id === "sensors" ? "#B8436E" : "#1E1610"} 
                    fontFamily="DM Mono" fontSize="8" fontWeight="bold"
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
                    x="175" y="25" width="90" height="30" rx="2" 
                    fill="#FEFCF8" 
                    stroke={hoveredNodeB?.id === "ingest" ? "#B8436E" : "#E0D0BE"} 
                    strokeWidth={hoveredNodeB?.id === "ingest" ? "1.5" : "1.2"} 
                    className="transition-all duration-200"
                  />
                  <text 
                    x="220" y="43" textAnchor="middle" 
                    fill={hoveredNodeB?.id === "ingest" ? "#B8436E" : "#1E1610"} 
                    fontFamily="DM Mono" fontSize="8" fontWeight="bold"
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
                    x="335" y="25" width="90" height="30" rx="2" 
                    fill="#FEFCF8" 
                    stroke={hoveredNodeB?.id === "redis" ? "#B8436E" : "#E0D0BE"} 
                    strokeWidth={hoveredNodeB?.id === "redis" ? "1.5" : "1.2"} 
                    className="transition-all duration-200"
                  />
                  <text 
                    x="380" y="43" textAnchor="middle" 
                    fill={hoveredNodeB?.id === "redis" ? "#B8436E" : "#1E1610"} 
                    fontFamily="DM Mono" fontSize="8" fontWeight="bold"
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
                    x="15" y="115" width="90" height="30" rx="2" 
                    fill="#FEFCF8" 
                    stroke={hoveredNodeB?.id === "models" ? "#B8436E" : "#E0D0BE"} 
                    strokeWidth={hoveredNodeB?.id === "models" ? "1.5" : "1.2"} 
                    className="transition-all duration-200"
                  />
                  <text 
                    x="60" y="133" textAnchor="middle" 
                    fill={hoveredNodeB?.id === "models" ? "#B8436E" : "#1E1610"} 
                    fontFamily="DM Mono" fontSize="8" fontWeight="bold"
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
                    x="175" y="115" width="90" height="30" rx="2" 
                    fill="#FEFCF8" 
                    stroke={hoveredNodeB?.id === "engine" ? "#B8436E" : "#B8436E"} 
                    strokeWidth={hoveredNodeB?.id === "engine" ? "1.8" : "1.2"} 
                    className="transition-all duration-200 opacity-90"
                  />
                  <text 
                    x="220" y="133" textAnchor="middle" 
                    fill={hoveredNodeB?.id === "engine" ? "#1E1610" : "#1E1610"} 
                    fontFamily="DM Mono" fontSize="8" fontWeight="bold"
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
                    x="335" y="115" width="90" height="30" rx="2" 
                    fill="#FEFCF8" 
                    stroke={hoveredNodeB?.id === "dashboard" ? "#B8436E" : "#E0D0BE"} 
                    strokeWidth={hoveredNodeB?.id === "dashboard" ? "1.5" : "1.2"} 
                    className="transition-all duration-200"
                  />
                  <text 
                    x="380" y="133" textAnchor="middle" 
                    fill={hoveredNodeB?.id === "dashboard" ? "#B8436E" : "#1E1610"} 
                    fontFamily="DM Mono" fontSize="8" fontWeight="bold"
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
                    x="95" y="185" width="100" height="30" rx="2" 
                    fill="#FEFCF8" 
                    stroke={hoveredNodeB?.id === "ev_route" ? "#B8436E" : "#E0D0BE"} 
                    strokeWidth={hoveredNodeB?.id === "ev_route" ? "1.5" : "1.2"} 
                    className="transition-all duration-200"
                  />
                  <text 
                    x="145" y="203" textAnchor="middle" 
                    fill={hoveredNodeB?.id === "ev_route" ? "#B8436E" : "#1E1610"} 
                    fontFamily="DM Mono" fontSize="8" fontWeight="bold"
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
                    x="255" y="185" width="90" height="30" rx="2" 
                    fill="#FEFCF8" 
                    stroke={hoveredNodeB?.id === "carbon" ? "#B8436E" : "#E0D0BE"} 
                    strokeWidth={hoveredNodeB?.id === "carbon" ? "1.5" : "1.2"} 
                    className="transition-all duration-200"
                  />
                  <text 
                    x="300" y="203" textAnchor="middle" 
                    fill={hoveredNodeB?.id === "carbon" ? "#B8436E" : "#1E1610"} 
                    fontFamily="DM Mono" fontSize="8" fontWeight="bold"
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
                    className="absolute bg-apricot-card/95 border border-apricot-accent/90 rounded p-4 shadow-md backdrop-blur-sm z-30 max-w-[280px] text-left pointer-events-none"
                    style={{
                      left: `${hoveredNodeB.left}%`,
                      top: `${hoveredNodeB.top}%`,
                      transform: "translate(-50%, -105%)",
                    }}
                  >
                    <div className="flex items-center justify-between gap-4 border-b border-apricot-border/40 pb-1.5 mb-2">
                      <span className="font-mono text-[9px] text-apricot-accent font-extrabold uppercase tracking-wider">{hoveredNodeB.category}</span>
                      {hoveredNodeB.latency && <span className="font-mono text-[8.5px] text-apricot-text-dim text-right font-medium">{hoveredNodeB.latency}</span>}
                    </div>
                    <h4 className="font-serif font-bold text-xs text-apricot-text uppercase tracking-wide mb-2 flex items-center gap-1.5">
                      <span className="w-1.5 h-1.5 rounded-full bg-apricot-accent animate-pulse" />
                      {hoveredNodeB.name}
                    </h4>
                    <ul className="space-y-1">
                      {hoveredNodeB.specs.map((item, idx) => (
                        <li key={idx} className="font-sans text-[10.5px] text-apricot-text-muted leading-relaxed flex items-start gap-1">
                          <span className="text-apricot-accent shrink-0 font-bold">▪</span>
                          <span className="shrink-1 break-words">{item}</span>
                        </li>
                      ))}
                    </ul>
                    {hoveredNodeB.protocol && (
                      <div className="mt-2.5 pt-2 border-t border-apricot-border/40 font-mono text-[8px] text-apricot-accent uppercase flex justify-between tracking-wide">
                        <span className="text-apricot-text-dim">INTERFACE:</span>
                        <span>{hoveredNodeB.protocol}</span>
                      </div>
                    )}
                  </motion.div>
                )}
              </AnimatePresence>

              <div className="absolute bottom-2 left-2 font-mono text-[8.5px] text-apricot-text-dim flex items-center gap-1.5 select-none">
                <span className="w-1.5 h-1.5 bg-apricot-accent rounded-full animate-pulse inline-block" />
                REALTIME SPATIAL CONGESTION LOOP // HOVER FOR SPECS
              </div>
            </div>

            <p className="font-sans text-xs text-apricot-text-muted mt-5 leading-relaxed text-left">
              Ingests millions of simulated and public coordinates from smart city buses, running 
              TensorFlow Lite models inside a Redis pub-sub loop to compute optimum green EV routing pathways.
            </p>

          </div>

        </div>

        {/* Methodology Design Principles */}
        <div id="methodology-card" className="premium-card p-6 sm:p-8 bg-apricot-card border border-apricot-border/80 text-left shadow-sm rounded">
          
          <div className="flex items-center gap-2 mb-6">
            <Cpu className="w-5 h-5 text-apricot-accent" />
            <h3 className="font-serif font-bold text-base text-apricot-text uppercase tracking-wider">
              Ankit's Systems Design Methodology
            </h3>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 font-sans">
            
            <div className="border-l border-apricot-border pl-4">
              <span className="font-mono text-[10px] text-apricot-accent block mb-1">PHASE 01 //</span>
              <h4 className="font-semibold text-xs text-apricot-text uppercase tracking-wide">Boundary Definition</h4>
              <p className="text-[11px] text-apricot-text-muted mt-1.5 leading-relaxed">
                Establishing strict functional constraints, estimating data load volumes, and drawing clear compliance parameters first.
              </p>
            </div>

            <div className="border-l border-apricot-border pl-4">
              <span className="font-mono text-[10px] text-apricot-accent block mb-1">PHASE 02 //</span>
              <h4 className="font-semibold text-xs text-apricot-text uppercase tracking-wide">Topology Mapping</h4>
              <p className="text-[11px] text-apricot-text-muted mt-1.5 leading-relaxed">
                Drafting data pipeline diagrams. Defining event queues, pub-sub clusters, database boundaries, and schema schemas.
              </p>
            </div>

            <div className="border-l border-apricot-border pl-4">
              <span className="font-mono text-[10px] text-apricot-accent block mb-1">PHASE 03 //</span>
              <h4 className="font-semibold text-xs text-apricot-text uppercase tracking-wide">Interface Compilation</h4>
              <p className="text-[11px] text-apricot-text-muted mt-1.5 leading-relaxed">
                Writing strict typings, compiling protocol payloads, drafting precise gRPC or JSON interfaces before coding bodies.
              </p>
            </div>

            <div className="border-l border-apricot-border pl-4">
              <span className="font-mono text-[10px] text-apricot-text-dim block mb-1">PHASE 04 //</span>
              <h4 className="font-semibold text-xs text-apricot-text uppercase tracking-wide">Hardening & Tests</h4>
              <p className="text-[11px] text-apricot-text-muted mt-1.5 leading-relaxed">
                Adding Redis cache boundaries, optimizing database indexes, writing concurrent load stress tests, and final deployment.
              </p>
            </div>

          </div>

        </div>

      </div>
    </section>
  );
}
