/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useEffect, useRef, useState } from "react";
import { motion, useReducedMotion } from "motion/react";
import { ArrowDown, CornerDownRight, ShieldCheck, MapPin } from "lucide-react";

export default function Hero() {
  const containerRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const prefersReduced = useReducedMotion();

  // Constellation Canvas Implementation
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
      angle: number;
      radius: number;
      pulseRate: number;
      pulseDirection: number = 1;
      pulseFactor: number = 0.5;

      constructor(x: number, y: number, radius = 2) {
        this.x = x;
        this.y = y;
        this.originalX = x;
        this.originalY = y;
        this.angle = Math.random() * Math.PI * 2;
        this.radius = radius;
        this.pulseRate = 0.01 + Math.random() * 0.01;
      }

      update() {
        // Subtle local organic oscillation
        this.pulseFactor += this.pulseRate * this.pulseDirection;
        if (this.pulseFactor > 1 || this.pulseFactor < 0.2) {
          this.pulseDirection *= -1;
        }
      }
    }

    // Set up 35 custom nodes
    const generateNodes = () => {
      nodes = [];
      const centerX = width / 2;
      const centerY = height / 2;

      // Construct a spiral or galaxy constellation of 35 nodes represent high-dimensional clusters
      for (let i = 0; i < 35; i++) {
        const factor = i / 35;
        const radius = factor * (width * 0.42);
        const theta = factor * Math.PI * 7 + Math.random() * 0.5;
        const px = centerX + Math.cos(theta) * radius;
        const py = centerY + Math.sin(theta) * radius;
        nodes.push(new Node(px, py, 1.5 + Math.random() * 1.5));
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

    // Main render loop
    const animate = () => {
      ctx.clearRect(0, 0, width, height);

      // Rotate nodes globally around center point
      const centerX = width / 2;
      const centerY = height / 2;
      angleOffset += prefersReduced ? 0.0003 : 0.0012;

      // Render connected hairline paths first
      ctx.lineWidth = 0.5;
      for (let i = 0; i < nodes.length; i++) {
        const nodeA = nodes[i];
        
        // Compute rotated position
        const cos = Math.cos(angleOffset);
        const sin = Math.sin(angleOffset);
        const rxA = centerX + (nodeA.originalX - centerX) * cos - (nodeA.originalY - centerY) * sin;
        const ryA = centerY + (nodeA.originalX - centerX) * sin + (nodeA.originalY - centerY) * cos;

        for (let j = i + 1; j < nodes.length; j++) {
          const nodeB = nodes[j];
          const rxB = centerX + (nodeB.originalX - centerX) * cos - (nodeB.originalY - centerY) * sin;
          const ryB = centerY + (nodeB.originalX - centerX) * sin + (nodeB.originalY - centerY) * cos;

          // Compute spatial Euclidean distance
          const dx = rxA - rxB;
          const dy = ryA - ryB;
          const distance = Math?.sqrt(dx * dx + dy * dy);

          // Close threshold generates hairline webs
          const threshold = width * 0.28;
          if (distance < threshold) {
            const alpha = (1 - distance / threshold) * 0.18;
            ctx.strokeStyle = `rgba(74, 158, 191, ${alpha})`;
            ctx.beginPath();
            ctx.moveTo(rxA, ryA);
            ctx.lineTo(rxB, ryB);
            ctx.stroke();
          }
        }
      }

      // Draw the glowing nodes
      for (let i = 0; i < nodes.length; i++) {
        const node = nodes[i];
        node.update();

        // Rotate
        const cos = Math.cos(angleOffset);
        const sin = Math.sin(angleOffset);
        const rx = centerX + (node.originalX - centerX) * cos - (node.originalY - centerY) * sin;
        const ry = centerY + (node.originalX - centerX) * sin + (node.originalY - centerY) * cos;

        // Draw outer glow glow
        ctx.beginPath();
        const rad = node.radius * (1 + node.pulseFactor * 0.3);
        ctx.arc(rx, ry, rad * 2.8, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(74, 158, 191, ${0.08 * node.pulseFactor})`;
        ctx.fill();

        // Draw inner core core
        ctx.beginPath();
        ctx.arc(rx, ry, rad, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(74, 212, 191, ${0.85})`;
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
      className="relative min-h-screen bg-[#050A14] flex flex-col justify-between overflow-x-hidden pt-28 pb-0 dot-grid"
    >
      <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 md:grid-cols-12 gap-12 items-center w-full my-auto z-10">
        
        {/* Left Side Texts */}
        <div className="md:col-span-7 flex flex-col items-start text-left">
          
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, ease: "easeOut" }}
            className="flex items-center gap-1.5 font-mono text-[11px] font-bold text-[#4A9EBF] tracking-[0.25em] uppercase mb-4"
          >
            <span className="inline-block w-2 h-2 rounded bg-[#2DD4BF] animate-pulse"></span>
            [ TECHNOLOGY RESEARCH & PRODUCT INNOVATION ]
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1, ease: "easeOut" }}
            className="font-syne font-extrabold text-[#E8F4FD] text-4xl sm:text-5xl lg:text-[72px] leading-[1.05] tracking-tight"
          >
            Building Infrastructure <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#4A9EBF] via-[#2DD4BF] to-[#E8F4FD]">
              the World Runs On.
            </span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2, ease: "easeOut" }}
            className="font-sans text-base sm:text-lg text-[#7BA7BC] mt-6 leading-relaxed max-w-[540px]"
          >
            I architect distributed systems, AI-powered platforms, and smart 
            city infrastructure that solve real problems at scale — from 
            Indian smart cities to US DeFi compliance.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.3, ease: "easeOut" }}
            className="flex flex-wrap items-center gap-3 mt-6"
          >
            <div className="flex items-center gap-1.5 font-mono text-xs text-[#4A9EBF] bg-[#4A9EBF]/10 border border-[#4A9EBF]/20 px-3.5 py-1.5 rounded-full backdrop-blur-md">
              <MapPin className="w-3.5 h-3.5 text-[#2DD4BF]" />
              Bhubaneswar & Jamshedpur, India  ·  Open to Remote
            </div>
            
            <div className="flex items-center gap-1 font-mono text-[11px] text-[#2DD4BF] bg-[#2DD4BF]/5 px-3 py-1.5 border border-[#2DD4BF]/10 rounded-full">
              <ShieldCheck className="w-3.5 h-3.5" />
              Verified Developer Identity
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.4, ease: "easeOut" }}
            className="flex flex-wrap sm:flex-nowrap gap-4 mt-8 w-full sm:w-auto"
          >
            <a
              href="#projects"
              className="w-full sm:w-auto text-center font-sans font-semibold text-sm text-[#050A14] bg-[#4A9EBF] hover:bg-[#E8F4FD] transition-all duration-300 transform hover:scale-[1.02] active:scale-[0.98] outline-none rounded-lg px-7 py-3.5 focus:ring"
            >
              Explore My Work
            </a>
            <a
              href="https://github.com/ankitsharma706"
              target="_blank"
              rel="noopener noreferrer"
              className="w-full sm:w-auto text-center flex items-center justify-center gap-2 font-mono text-xs text-[#E8F4FD] border border-[#1A3A5C] hover:border-[#4A9EBF] hover:bg-[#0F1E35]/40 transition-all duration-300 rounded-lg px-6 py-3.5 focus:ring"
            >
              View on GitHub <CornerDownRight className="w-3.5 h-3.5 text-[#4A9EBF]" />
            </a>
          </motion.div>
        </div>

        {/* Right Side Signature Constellation */}
        <div
          ref={containerRef}
          className="md:col-span-5 h-[340px] md:h-[420px] lg:h-[480px] w-full relative flex items-center justify-center"
        >
          {/* Subtle surrounding glow */}
          <div className="absolute inset-0 bg-radial-gradient from-[#4A9EBF]/5 via-transparent to-transparent pointer-events-none rounded-full blur-3xl"></div>
          
          <canvas
            id="constellation-canvas"
            ref={canvasRef}
            className="w-full h-full max-w-[450px] max-h-[450px]"
          />

          {/* Core watermark */}
          <div className="absolute font-mono text-[9px] text-[#3D6478]/40 tracking-[0.4em] select-none uppercase pointer-events-none text-center">
            [ ROTATING ENGINE STATE ]
          </div>
        </div>
      </div>

      {/* Infinite scrolling bottom ticker */}
      <div className="w-full border-t border-[#1A3A5C]/20 bg-[#0A1628]/40 backdrop-blur-md overflow-hidden py-4.5 mt-auto">
        <div className="relative w-full flex overflow-x-hidden">
          {/* First sliding block */}
          <motion.div
            animate={{ x: [0, -1400] }}
            transition={{
              repeat: Infinity,
              duration: prefersReduced ? 55 : 28,
              ease: "linear"
            }}
            className="flex whitespace-nowrap gap-16 text-xs text-[#4A9EBF]"
          >
            {marqueeTags.map((tag, idx) => (
              <span key={idx} className="font-mono flex items-center gap-3">
                {tag} <span className="text-[#3D6478] font-light">·</span>
              </span>
            ))}
          </motion.div>

          {/* Second sliding block for continuous marquee */}
          <motion.div
            animate={{ x: [1400, 0] }}
            transition={{
              repeat: Infinity,
              duration: prefersReduced ? 55 : 28,
              ease: "linear"
            }}
            className="absolute top-0 flex whitespace-nowrap gap-16 text-xs text-[#4A9EBF]"
          >
            {marqueeTags.map((tag, idx) => (
              <span key={`dup-${idx}`} className="font-mono flex items-center gap-3">
                {tag} <span className="text-[#3D6478] font-light">·</span>
              </span>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  );
}
