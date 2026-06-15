/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useEffect, useRef } from "react";
import { motion, useReducedMotion } from "motion/react";
import { ArrowDown, CornerDownRight, ShieldCheck, MapPin } from "lucide-react";
import { INITIAL_LOGS } from "./EngineeringLog";

export default function Hero() {
  const containerRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const prefersReduced = useReducedMotion();
  const latestLog = INITIAL_LOGS[0];

  // Subtle Ink-on-Parchment Constellation Canvas
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let width = 450;
    let height = 450;
    let animationId: number;
    let nodes: Node[] = [];
    let angleOffset = 0;

    class Node {
      x: number;
      y: number;
      originalX: number;
      originalY: number;
      radius: number;
      pulseRate: number;
      pulseDirection: number = 1;
      pulseFactor: number = 0.5;

      constructor(x: number, y: number, radius = 2) {
        this.x = x;
        this.y = y;
        this.originalX = x;
        this.originalY = y;
        this.radius = radius;
        this.pulseRate = 0.005 + Math.random() * 0.008;
      }

      update() {
        this.pulseFactor += this.pulseRate * this.pulseDirection;
        if (this.pulseFactor > 1 || this.pulseFactor < 0.25) {
          this.pulseDirection *= -1;
        }
      }
    }

    const generateNodes = () => {
      nodes = [];
      const centerX = width / 2;
      const centerY = height / 2;

      // Construct elegant math clusters of 32 nodes representing structural data geometry
      for (let i = 0; i < 32; i++) {
        const factor = i / 32;
        const radius = factor * (width * 0.4);
        const theta = factor * Math.PI * 6.5 + Math.random() * 0.4;
        const px = centerX + Math.cos(theta) * radius;
        const py = centerY + Math.sin(theta) * radius;
        nodes.push(new Node(px, py, 1.2 + Math.random() * 1.5));
      }
    };

    const resizeObserver = new ResizeObserver((entries) => {
      for (const entry of entries) {
        const { width: currentW, height: currentH } = entry.contentRect;
        width = Math.max(currentW, 300);
        height = Math.max(currentH, 300);

        canvas.width = width * window.devicePixelRatio;
        canvas.height = height * window.devicePixelRatio;
        ctx.scale(window.devicePixelRatio, window.devicePixelRatio);
        generateNodes();
      }
    });

    if (containerRef.current) {
      resizeObserver.observe(containerRef.current);
    }

    const animate = () => {
      ctx.clearRect(0, 0, width, height);

      const centerX = width / 2;
      const centerY = height / 2;
      angleOffset += prefersReduced ? 0.0001 : 0.0005;

      // Hairline ink paths
      ctx.lineWidth = 0.35;
      for (let i = 0; i < nodes.length; i++) {
        const nodeA = nodes[i];
        
        const cos = Math.cos(angleOffset);
        const sin = Math.sin(angleOffset);
        const rxA = centerX + (nodeA.originalX - centerX) * cos - (nodeA.originalY - centerY) * sin;
        const ryA = centerY + (nodeA.originalX - centerX) * sin + (nodeA.originalY - centerY) * cos;

        for (let j = i + 1; j < nodes.length; j++) {
          const nodeB = nodes[j];
          const rxB = centerX + (nodeB.originalX - centerX) * cos - (nodeB.originalY - centerY) * sin;
          const ryB = centerY + (nodeB.originalX - centerX) * sin + (nodeB.originalY - centerY) * cos;

          const dx = rxA - rxB;
          const dy = ryA - ryB;
          const distance = Math.sqrt(dx * dx + dy * dy);

          const threshold = width * 0.28;
          if (distance < threshold) {
            const alpha = (1 - distance / threshold) * 0.16;
            ctx.strokeStyle = `rgba(192, 79, 131, ${alpha})`; // Precise Apricot Accent rose
            ctx.beginPath();
            ctx.moveTo(rxA, ryA);
            ctx.lineTo(rxB, ryB);
            ctx.stroke();
          }
        }
      }

      // Drawing ink coordinates
      for (let i = 0; i < nodes.length; i++) {
        const node = nodes[i];
        node.update();

        const cos = Math.cos(angleOffset);
        const sin = Math.sin(angleOffset);
        const rx = centerX + (node.originalX - centerX) * cos - (node.originalY - centerY) * sin;
        const ry = centerY + (node.originalX - centerX) * sin + (node.originalY - centerY) * cos;

        // Subtle point outer halo
        ctx.beginPath();
        const rad = node.radius * (1 + node.pulseFactor * 0.2);
        ctx.arc(rx, ry, rad * 2.2, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(192, 79, 131, ${0.06 * node.pulseFactor})`;
        ctx.fill();

        // Ink core point
        ctx.beginPath();
        ctx.arc(rx, ry, rad, 0, Math.PI * 2);
        ctx.fillStyle = "rgba(43, 34, 29, 0.75)"; // Dark brown text secondary color
        ctx.fill();
      }

      animationId = requestAnimationFrame(animate);
    };

    generateNodes();
    animate();

    return () => {
      cancelAnimationFrame(animationId);
      resizeObserver.disconnect();
    };
  }, [prefersReduced]);

  const marqueeTags = [
    "Smart City APIs", "DeFi Banking", "AML Intelligence", "On-Chain Identity", "Workforce Platform", "Carbon Marketplace", "Urban Flow", "Blockchain", "Distributed Systems", "AI Systems",
    "Smart City APIs", "DeFi Banking", "AML Intelligence", "On-Chain Identity", "Workforce Platform", "Carbon Marketplace", "Urban Flow", "Blockchain", "Distributed Systems", "AI Systems"
  ];

  return (
    <section
      id="hero"
      className="relative min-h-[95svh] bg-apricot-bg flex flex-col justify-between overflow-x-hidden pt-20 sm:pt-28 pb-0 dot-grid animate-fadeIn"
    >
      {/* Editorial Watermark */}
      <div className="absolute top-8 right-8 font-mono text-[9px] text-[#8A7B71] uppercase tracking-widest pointer-events-none select-none hidden lg:block">
        ANKIT SHARMA • RESEARCH REGISTER // AUT-2026
      </div>

      <div className="max-w-[1280px] mx-auto w-full px-6 md:px-10 lg:px-[clamp(24px,5vw,80px)] grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center my-auto z-10 py-8 sm:py-12">
        
        {/* Left Editorial Text Column */}
        <div className="lg:col-span-7 flex flex-col items-start text-left w-full min-w-0">
          
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: "easeOut" }}
            className="flex items-center gap-2 font-mono text-[10px] font-bold text-apricot-accent tracking-[0.2em] uppercase mb-4"
          >
            <span className="inline-block w-1.5 h-1.5 rounded-full bg-apricot-accent"></span>
            [ TECHNOLOGY RESEARCH & SYSTEMS ARCHITECTURE ]
          </motion.div>

          {/* Hero Headline Wrapper with overflow: hidden, word-break, hyphens */}
          <div className="overflow-hidden w-full break-words select-text" style={{ hyphens: "auto" }}>
            <motion.h1
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.1, ease: "easeOut" }}
              className="font-serif italic font-light text-apricot-text tracking-tight overflow-wrap-break-word"
              style={{
                fontSize: "clamp(36px, 7vw, 96px)",
                lineHeight: "1.05"
              }}
            >
              Building <br className="hidden sm:inline" />
              <span className="text-[#B8436E] font-bold block sm:inline my-1 sm:my-0 sm:mx-1">Infrastructure</span> <br className="hidden sm:inline" />
              the World Runs On.
            </motion.h1>
          </div>

          {/* Meta two-column row below the headline */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 md:gap-12 w-full mt-6 sm:mt-8">
            
            {/* Col 1 - Description text block */}
            <div className="flex flex-col justify-start">
              <motion.p
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.7, delay: 0.2, ease: "easeOut" }}
                className="font-sans text-sm sm:text-base text-apricot-text-muted leading-relaxed"
              >
                I architect distributed systems, custom regulatory compliance frameworks, 
                and resilient AI architectures that solve real physical and digital constraints — from 
                Indian smart city transits to US cross-border financial gateways.
              </motion.p>

              {/* Action buttons CTA: Stacked vertically on mobile, row on tablet */}
              <motion.div
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.7, delay: 0.4, ease: "easeOut" }}
                className="flex flex-col sm:flex-row gap-3.5 mt-6 w-full sm:w-auto"
              >
                <a
                  href="#projects"
                  className="w-full sm:w-auto text-center font-serif font-medium text-xs uppercase tracking-wider text-apricot-card bg-apricot-accent hover:bg-apricot-accent-hover transition-all duration-300 transform rounded px-7 py-3 cursor-pointer focus:ring"
                >
                  Explore Shipped Work
                </a>
                <a
                  href="https://github.com/ankitsharma706"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full sm:w-auto text-center flex items-center justify-center gap-2 font-mono text-xs text-apricot-text border border-apricot-border hover:border-apricot-accent hover:bg-apricot-secondary transition-all duration-300 rounded px-5 py-3 focus:ring"
                >
                  View GitHub Index <CornerDownRight className="w-3.5 h-3.5 text-apricot-accent" />
                </a>
              </motion.div>
            </div>

            {/* Col 2 - Details block */}
            <div className="flex flex-col justify-start gap-4">
              <motion.div
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.7, delay: 0.3, ease: "easeOut" }}
                className="flex flex-col gap-3"
              >
                {latestLog && (
                  <a
                    href="#engineering-log"
                    className="group flex flex-col bg-[#FFFDF9] hover:bg-apricot-secondary/25 border border-apricot-border/80 hover:border-apricot-accent/65 rounded p-4 shadow-sm hover:shadow-md transition-all duration-300 relative overflow-hidden text-left cursor-pointer"
                    id="hero-live-research-card"
                  >
                    <div className="absolute top-0 right-0 w-24 h-24 bg-[radial-gradient(rgba(192,79,131,0.015)_1px,transparent_1px)] bg-[size:8px_8px] pointer-events-none" />
                    
                    {/* Live Pulser tag */}
                    <div className="flex items-center justify-between font-mono text-[8.5px] font-bold text-apricot-text-dim uppercase tracking-wider mb-2 select-none">
                      <span className="flex items-center gap-1.5 text-apricot-accent">
                        <span className="relative flex h-1.5 w-1.5">
                          <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
                          <span className="relative inline-flex rounded-full h-1.5 w-1.5 bg-emerald-500"></span>
                        </span>
                        CURRENTLY RESEARCHING
                      </span>
                      <span className="opacity-75">{latestLog.category}</span>
                    </div>

                    {/* Active Title */}
                    <h4 className="font-serif italic text-xs text-apricot-text font-semibold leading-snug group-hover:text-apricot-accent transition-colors">
                      {latestLog.title}
                    </h4>

                    {/* Compact descriptive summary snippet */}
                    <p className="font-sans text-[11px] text-apricot-text-muted mt-1.5 leading-normal line-clamp-2">
                      {latestLog.summary}
                    </p>

                    {/* Link prompt ticker bar footer */}
                    <div className="flex items-center justify-between mt-2.5 pt-2 border-t border-apricot-border/40 font-mono text-[8px] text-apricot-text-dim">
                      <span>REPORT {latestLog.date}</span>
                      <span className="text-apricot-accent font-bold group-hover:translate-x-0.5 transition-transform flex items-center gap-0.5">
                        JOURNAL ENTRY ➔
                      </span>
                    </div>
                  </a>
                )}

                <div className="flex items-center gap-2 font-mono text-[11px] text-apricot-text-muted bg-apricot-secondary/65 border border-apricot-border/80 px-4 py-2.5 rounded shadow-sm">
                  <MapPin className="w-3.5 h-3.5 text-apricot-accent shrink-0" />
                  <span className="truncate">Bhubaneswar, India · Available Globally</span>
                </div>
                
                <div className="flex items-center gap-2 font-mono text-[11px] text-[#2B3E4A] bg-apricot-card px-4 py-2.5 border border-apricot-border/80 rounded shadow-sm">
                  <ShieldCheck className="w-3.5 h-3.5 text-emerald-600 shrink-0" />
                  <span className="truncate">Identity Verification Key Reconciled</span>
                </div>
              </motion.div>
            </div>

          </div>

        </div>

        {/* Right Editorial Constellation Matrix */}
        <div
          ref={containerRef}
          className="lg:col-span-5 h-[300px] sm:h-[380px] lg:h-[450px] w-full relative flex items-center justify-center"
        >
          {/* Subtle surrounding light beige glow wrapper */}
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(192,79,131,0.03)_0%,transparent_70%)] pointer-events-none rounded-full blur-3xl"></div>
          
          <canvas
            id="constellation-canvas"
            ref={canvasRef}
            className="w-full h-full max-w-[400px] max-h-[400px]"
          />

          {/* Core watermark */}
          <div className="absolute font-mono text-[9px] text-[#8A7B71]/40 tracking-[0.4em] select-none uppercase pointer-events-none text-center">
            [ COORDINATES SYSTEM ACTIVE ]
          </div>
        </div>
      </div>

      {/* Infinite scrolling bottom thin layout ticker */}
      <div className="w-full border-t border-apricot-border bg-apricot-secondary overflow-hidden py-4 mt-auto">
        <div className="relative w-full flex overflow-x-hidden">
          {/* First sliding block */}
          <motion.div
            animate={{ x: [0, -1200] }}
            transition={{
              repeat: Infinity,
              duration: prefersReduced ? 55 : 28,
              ease: "linear"
            }}
            className="flex whitespace-nowrap gap-16 text-xs text-apricot-text-muted"
          >
            {marqueeTags.map((tag, idx) => (
              <span key={idx} className="font-mono flex items-center gap-3">
                {tag.toUpperCase()} <span className="text-apricot-border font-light">·</span>
              </span>
            ))}
          </motion.div>

          {/* Second sliding block for continuous marquee */}
          <motion.div
            animate={{ x: [1200, 0] }}
            transition={{
              repeat: Infinity,
              duration: prefersReduced ? 55 : 28,
              ease: "linear"
            }}
            className="absolute top-0 flex whitespace-nowrap gap-16 text-xs text-apricot-text-muted"
          >
            {marqueeTags.map((tag, idx) => (
              <span key={`dup-${idx}`} className="font-mono flex items-center gap-3">
                {tag.toUpperCase()} <span className="text-apricot-border font-light">·</span>
              </span>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  );
}
