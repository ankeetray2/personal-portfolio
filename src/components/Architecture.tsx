import React from "react";
import Eyebrow from "./Eyebrow";

export default function Architecture() {
  return (
    <section
      id="architecture"
      className="bg-[var(--bg-primary)] py-24 border-t border-white/5 relative overflow-hidden"
    >
      {/* Light glow overlay coordinates */}
      <div className="absolute top-1/2 left-1/4 -translate-y-1/2 w-[400px] h-[400px] bg-[#00E5CC]/[0.015] rounded-full blur-[100px] pointer-events-none" />
      <div className="absolute top-1/3 right-1/4 -translate-y-1/2 w-[400px] h-[400px] bg-[#00E5CC]/[0.015] rounded-full blur-[100px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 md:px-10 relative z-10">
        
        {/* Header Block */}
        <div className="flex flex-col items-center text-center mb-16 select-none animate-fadeIn">
          <Eyebrow text="SYSTEMS ARCHITECTURE" className="mb-4" />
          <h2 className="font-serif font-semibold text-[#E8EDF5] tracking-tight"
              style={{ fontSize: "clamp(32px, 5vw, 52px)", lineHeight: "1.15" }}>
            How the Systems Connect.
          </h2>
        </div>

        {/* Two Diagrams Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-start">
          
          {/* DIAGRAM A — Compliant DeFi Architecture */}
          <div className="group relative p-7 rounded-xl border border-[#00E5CC]/12 bg-[#0A1020]/60 backdrop-blur-[16px] -webkit-backdrop-blur-[16px] shadow-[0_0_0_1px_rgba(0,229,204,0.08),0_8px_32px_rgba(0,0,0,0.5)] hover:border-[#00E5CC]/30 hover:bg-[#0E162C]/75 hover:shadow-[0_0_0_1px_rgba(0,229,204,0.20),0_8px_40px_rgba(0,0,0,0.6),0_0_20px_rgba(0,229,204,0.08)] transition-all duration-300">
            {/* Spotlight */}
            <div className="absolute inset-0 pointer-events-none opacity-0 group-hover:opacity-100 transition-opacity duration-500 z-0 bg-[radial-gradient(280px_circle_at_50%_50%,rgba(0,229,204,0.04)_0%,transparent_100%)]" />

            <div className="relative z-10 w-full">
              <h3 className="font-serif font-bold text-base text-[#E8EDF5] mb-6">
                Compliant DeFi Architecture
              </h3>

              {/* Animated SVG Diagram Canvas */}
              <div className="w-full h-[280px] bg-black/45 rounded-lg border border-white/5 p-4 flex items-center justify-center">
                <svg className="w-full h-full max-w-[450px]" viewBox="0 0 420 280">
                  <defs>
                    {/* Reusable styles and markers if needed */}
                  </defs>

                  {/* 1. Connection Path Definitions */}
                  <path id="path-wallet-kyc" d="M 120 50 H 180" stroke="rgba(0,229,204,0.18)" strokeWidth="1" strokeDasharray="4 4" fill="none" />
                  <path id="path-kyc-ofac" d="M 280 50 H 300" stroke="rgba(0,229,204,0.18)" strokeWidth="1" strokeDasharray="4 4" fill="none" />
                  <path id="path-ofac-bank" d="M 350 70 V 130" stroke="rgba(0,229,204,0.18)" strokeWidth="1" strokeDasharray="4 4" fill="none" />
                  <path id="path-contract-circle" d="M 120 150 H 185" stroke="rgba(0,229,204,0.18)" strokeWidth="1" strokeDasharray="4 4" fill="none" />
                  <path id="path-circle-bank" d="M 275 150 H 305" stroke="rgba(0,229,204,0.18)" strokeWidth="1" strokeDasharray="4 4" fill="none" />
                  <path id="path-contract-fincen" d="M 70 170 V 230" stroke="rgba(0,229,204,0.18)" strokeWidth="1" strokeDasharray="4 4" fill="none" />
                  <path id="path-fincen-sar" d="M 120 250 H 185" stroke="rgba(0,229,204,0.18)" strokeWidth="1" strokeDasharray="4 4" fill="none" />

                  {/* 2. Animated Traveling Dots */}
                  <circle r="2.5" fill="#00E5CC">
                    <animateMotion dur="2.2s" repeatCount="indefinite" begin="0s">
                      <mpath href="#path-wallet-kyc" />
                    </animateMotion>
                  </circle>
                  <circle r="2.5" fill="#00E5CC">
                    <animateMotion dur="2s" repeatCount="indefinite" begin="0.5s">
                      <mpath href="#path-kyc-ofac" />
                    </animateMotion>
                  </circle>
                  <circle r="2.5" fill="#00E5CC">
                    <animateMotion dur="2.4s" repeatCount="indefinite" begin="0.8s">
                      <mpath href="#path-ofac-bank" />
                    </animateMotion>
                  </circle>
                  <circle r="2.5" fill="#00E5CC">
                    <animateMotion dur="1.8s" repeatCount="indefinite" begin="0.1s">
                      <mpath href="#path-contract-circle" />
                    </animateMotion>
                  </circle>
                  <circle r="2.5" fill="#00E5CC">
                    <animateMotion dur="2.5s" repeatCount="indefinite" begin="0.4s">
                      <mpath href="#path-circle-bank" />
                    </animateMotion>
                  </circle>
                  <circle r="2.5" fill="#00E5CC">
                    <animateMotion dur="2.3s" repeatCount="indefinite" begin="0s">
                      <mpath href="#path-contract-fincen" />
                    </animateMotion>
                  </circle>
                  <circle r="2.5" fill="#00E5CC">
                    <animateMotion dur="1.9s" repeatCount="indefinite" begin="0.7s">
                      <mpath href="#path-fincen-sar" />
                    </animateMotion>
                  </circle>

                  {/* 3. Node rectangles and text labels */}
                  
                  {/* Row 1 */}
                  <g>
                    <rect x="20" y="30" width="100" height="40" rx="6" fill="rgba(0,229,204,0.06)" stroke="rgba(0,229,204,0.25)" strokeWidth="1" />
                    <text x="70" y="54" textAnchor="middle" fill="#8A9BB8" fontFamily="JetBrains Mono" fontSize="10px" fontWeight="normal">User Wallet</text>
                  </g>
                  <g>
                    <rect x="180" y="30" width="100" height="40" rx="6" fill="rgba(0,229,204,0.06)" stroke="rgba(0,229,204,0.25)" strokeWidth="1" />
                    <text x="230" y="54" textAnchor="middle" fill="#8A9BB8" fontFamily="JetBrains Mono" fontSize="10px" fontWeight="normal">KYC Layer</text>
                  </g>
                  <g>
                    <rect x="300" y="30" width="100" height="40" rx="6" fill="rgba(0,229,204,0.06)" stroke="rgba(0,229,204,0.25)" strokeWidth="1" />
                    <text x="350" y="54" textAnchor="middle" fill="#8A9BB8" fontFamily="JetBrains Mono" fontSize="10px" fontWeight="normal">OFAC Screen</text>
                  </g>

                  {/* Row 2 */}
                  <g>
                    <rect x="20" y="130" width="100" height="40" rx="6" fill="rgba(0,229,204,0.06)" stroke="rgba(0,229,204,0.25)" strokeWidth="1" />
                    <text x="70" y="154" textAnchor="middle" fill="#8A9BB8" fontFamily="JetBrains Mono" fontSize="9px" fontWeight="semibold">Smart Contract</text>
                  </g>
                  <g>
                    <rect x="180" y="130" width="95" height="40" rx="6" fill="rgba(0,229,204,0.06)" stroke="rgba(0,229,204,0.25)" strokeWidth="1" />
                    <text x="227" y="154" textAnchor="middle" fill="#8A9BB8" fontFamily="JetBrains Mono" fontSize="10px" fontWeight="normal">Circle API</text>
                  </g>
                  <g>
                    <rect x="305" y="130" width="95" height="40" rx="6" fill="rgba(0,229,204,0.06)" stroke="rgba(0,229,204,0.25)" strokeWidth="1" />
                    <text x="352" y="154" textAnchor="middle" fill="#8A9BB8" fontFamily="JetBrains Mono" fontSize="10px" fontWeight="normal">Bank Account</text>
                  </g>

                  {/* Row 3 */}
                  <g>
                    <rect x="20" y="230" width="100" height="40" rx="6" fill="rgba(0,229,204,0.06)" stroke="rgba(0,229,204,0.25)" strokeWidth="1" />
                    <text x="70" y="254" textAnchor="middle" fill="#8A9BB8" fontFamily="JetBrains Mono" fontSize="9.5px" fontWeight="normal">FinCEN Monitor</text>
                  </g>
                  <g>
                    <rect x="185" y="230" width="100" height="40" rx="6" fill="rgba(0,229,204,0.06)" stroke="rgba(0,229,204,0.25)" strokeWidth="1" />
                    <text x="235" y="254" textAnchor="middle" fill="#8A9BB8" fontFamily="JetBrains Mono" fontSize="10px" fontWeight="normal">SAR Engine</text>
                  </g>
                </svg>
              </div>
            </div>
          </div>

          {/* DIAGRAM B — Smart City Pipeline */}
          <div className="group relative p-7 rounded-xl border border-[#00E5CC]/12 bg-[#0A1020]/60 backdrop-blur-[16px] -webkit-backdrop-blur-[16px] shadow-[0_0_0_1px_rgba(0,229,204,0.08),0_8px_32px_rgba(0,0,0,0.5)] hover:border-[#00E5CC]/30 hover:bg-[#0E162C]/75 hover:shadow-[0_0_0_1px_rgba(0,229,204,0.20),0_8px_40px_rgba(0,0,0,0.6),0_0_20px_rgba(0,229,204,0.08)] transition-all duration-300">
            {/* Spotlight */}
            <div className="absolute inset-0 pointer-events-none opacity-0 group-hover:opacity-100 transition-opacity duration-500 z-0 bg-[radial-gradient(280px_circle_at_50%_50%,rgba(0,229,204,0.04)_0%,transparent_100%)]" />

            <div className="relative z-10 w-full">
              <h3 className="font-serif font-bold text-base text-[#E8EDF5] mb-6">
                Smart City Pipeline
              </h3>

              {/* Animated SVG Diagram Canvas */}
              <div className="w-full h-[280px] bg-black/45 rounded-lg border border-white/5 p-4 flex items-center justify-center">
                <svg className="w-full h-full max-w-[450px]" viewBox="0 0 420 280">
                  {/* 1. Connection Path Definitions */}
                  <path id="path-sensors-ingestion" d="M 120 50 H 180" stroke="rgba(0,229,204,0.18)" strokeWidth="1" strokeDasharray="4 4" fill="none" />
                  <path id="path-ingestion-redis" d="M 280 50 H 300" stroke="rgba(0,229,204,0.18)" strokeWidth="1" strokeDasharray="4 4" fill="none" />
                  <path id="path-redis-dashboard" d="M 350 70 V 130" stroke="rgba(0,229,204,0.18)" strokeWidth="1" strokeDasharray="4 4" fill="none" />
                  <path id="path-models-traffic" d="M 120 150 H 185" stroke="rgba(0,229,204,0.18)" strokeWidth="1" strokeDasharray="4 4" fill="none" />
                  <path id="path-traffic-dashboard" d="M 275 150 H 305" stroke="rgba(0,229,204,0.18)" strokeWidth="1" strokeDasharray="4 4" fill="none" />
                  <path id="path-models-router" d="M 70 170 V 230" stroke="rgba(0,229,204,0.18)" strokeWidth="1" strokeDasharray="4 4" fill="none" />
                  <path id="path-router-carbon" d="M 120 250 H 185" stroke="rgba(0,229,204,0.18)" strokeWidth="1" strokeDasharray="4 4" fill="none" />

                  {/* 2. Animated Traveling Dots */}
                  <circle r="2.5" fill="#00E5CC">
                    <animateMotion dur="1.7s" repeatCount="indefinite" begin="0.2s">
                      <mpath href="#path-sensors-ingestion" />
                    </animateMotion>
                  </circle>
                  <circle r="2.5" fill="#00E5CC">
                    <animateMotion dur="2.1s" repeatCount="indefinite" begin="0.6s">
                      <mpath href="#path-ingestion-redis" />
                    </animateMotion>
                  </circle>
                  <circle r="2.5" fill="#00E5CC">
                    <animateMotion dur="2s" repeatCount="indefinite" begin="0s">
                      <mpath href="#path-redis-dashboard" />
                    </animateMotion>
                  </circle>
                  <circle r="2.5" fill="#00E5CC">
                    <animateMotion dur="2.3s" repeatCount="indefinite" begin="0.5s">
                      <mpath href="#path-models-traffic" />
                    </animateMotion>
                  </circle>
                  <circle r="2.5" fill="#00E5CC">
                    <animateMotion dur="1.6s" repeatCount="indefinite" begin="0.3s">
                      <mpath href="#path-traffic-dashboard" />
                    </animateMotion>
                  </circle>
                  <circle r="2.5" fill="#00E5CC">
                    <animateMotion dur="2.4s" repeatCount="indefinite" begin="0.1s">
                      <mpath href="#path-models-router" />
                    </animateMotion>
                  </circle>
                  <circle r="2.5" fill="#00E5CC">
                    <animateMotion dur="2s" repeatCount="indefinite" begin="0s">
                      <mpath href="#path-router-carbon" />
                    </animateMotion>
                  </circle>

                  {/* 3. Node rectangles and text labels */}
                  
                  {/* Row 1 */}
                  <g>
                    <rect x="20" y="30" width="100" height="40" rx="6" fill="rgba(0,229,204,0.06)" stroke="rgba(0,229,204,0.25)" strokeWidth="1" />
                    <text x="70" y="54" textAnchor="middle" fill="#8A9BB8" fontFamily="JetBrains Mono" fontSize="10px" fontWeight="normal">IoT Sensors</text>
                  </g>
                  <g>
                    <rect x="180" y="30" width="100" height="40" rx="6" fill="rgba(0,229,204,0.06)" stroke="rgba(0,229,204,0.25)" strokeWidth="1" />
                    <text x="230" y="54" textAnchor="middle" fill="#8A9BB8" fontFamily="JetBrains Mono" fontSize="10px" fontWeight="normal">Ingestion API</text>
                  </g>
                  <g>
                    <rect x="300" y="30" width="100" height="40" rx="6" fill="rgba(0,229,204,0.06)" stroke="rgba(0,229,204,0.25)" strokeWidth="1" />
                    <text x="350" y="54" textAnchor="middle" fill="#8A9BB8" fontFamily="JetBrains Mono" fontSize="10px" fontWeight="normal">Redis Stream</text>
                  </g>

                  {/* Row 2 */}
                  <g>
                    <rect x="20" y="130" width="100" height="40" rx="6" fill="rgba(0,229,204,0.06)" stroke="rgba(0,229,204,0.25)" strokeWidth="1" />
                    <text x="70" y="154" textAnchor="middle" fill="#8A9BB8" fontFamily="JetBrains Mono" fontSize="10px" fontWeight="normal">ML Models</text>
                  </g>
                  <g>
                    <rect x="180" y="130" width="95" height="40" rx="6" fill="rgba(0,229,204,0.06)" stroke="rgba(0,229,204,0.25)" strokeWidth="1" />
                    <text x="227" y="154" textAnchor="middle" fill="#8A9BB8" fontFamily="JetBrains Mono" fontSize="10px" fontWeight="normal">Traffic Engine</text>
                  </g>
                  <g>
                    <rect x="305" y="130" width="95" height="40" rx="6" fill="rgba(0,229,204,0.06)" stroke="rgba(0,229,204,0.25)" strokeWidth="1" />
                    <text x="352" y="154" textAnchor="middle" fill="#8A9BB8" fontFamily="JetBrains Mono" fontSize="9px" fontWeight="normal">City Dashboard</text>
                  </g>

                  {/* Row 3 */}
                  <g>
                    <rect x="20" y="230" width="100" height="40" rx="6" fill="rgba(0,229,204,0.06)" stroke="rgba(0,229,204,0.25)" strokeWidth="1" />
                    <text x="70" y="254" textAnchor="middle" fill="#8A9BB8" fontFamily="JetBrains Mono" fontSize="10px" fontWeight="normal">EV Router</text>
                  </g>
                  <g>
                    <rect x="185" y="230" width="100" height="40" rx="6" fill="rgba(0,229,204,0.06)" stroke="rgba(0,229,204,0.25)" strokeWidth="1" />
                    <text x="235" y="254" textAnchor="middle" fill="#8A9BB8" fontFamily="JetBrains Mono" fontSize="9.5px" fontWeight="normal">Carbon Tracker</text>
                  </g>
                </svg>
              </div>
            </div>
          </div>

        </div>

      </div>
    </section>
  );
}
