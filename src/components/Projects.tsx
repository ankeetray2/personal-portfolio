/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from "react";
import { motion } from "motion/react";
import { PROJECTS, Project } from "../lib/data";
import { FolderGit2, Link, ShieldAlert, KeyRound, Radio, RefreshCw, Cpu, BookOpen } from "lucide-react";
import AISynthesisLab from "./AISynthesisLab";
import { CASE_STUDIES, CaseStudy } from "../lib/caseStudies";
import CaseStudyModal from "./CaseStudyModal";

// Project visuals representing realistic systems
function ProjectVisual({ type }: { type: string }) {
  if (type === "city") {
    return (
      <div className="w-full h-full relative overflow-hidden bg-[#050A14] flex items-center justify-center">
        {/* Scrolling matrix grid */}
        <div className="absolute inset-0 dot-grid opacity-35 bg-repeat" style={{ backgroundSize: "20px 20px" }}></div>
        <svg className="w-full h-32 text-[#4A9EBF]" viewBox="0 0 400 130">
          {/* Animated EV Routing nodes */}
          <line x1="50" y1="30" x2="180" y2="30" stroke="rgba(74, 158, 191, 0.4)" strokeWidth="1.5" strokeDasharray="5, 5" className="animate-[pulse_2s_infinite]" />
          <line x1="180" y1="30" x2="320" y2="90" stroke="rgba(74, 158, 191, 0.4)" strokeWidth="1.5" />
          <line x1="50" y1="30" x2="160" y2="100" stroke="rgba(74, 158, 191, 0.4)" strokeWidth="1.5" />
          <line x1="160" y1="100" x2="320" y2="90" stroke="rgba(74, 158, 191, 0.4)" strokeWidth="1.5" />

          {/* Central Route light nodes */}
          <circle cx="50" cy="30" r="4" fill="#4A9EBF" />
          <circle cx="180" cy="30" r="4" fill="#2DD4BF" className="animate-ping" style={{ animationDuration: "1.5s" }} />
          <circle cx="180" cy="30" r="3.5" fill="#2DD4BF" />
          <circle cx="160" cy="100" r="4" fill="#4A9EBF" />
          <circle cx="320" cy="90" r="5" fill="#E8F4FD" />

          {/* Flow Particles moving along connections */}
          <circle cx="115" cy="30" r="2.5" fill="#2DD4BF" className="animate-[bounce_3s_infinite]" />
          <circle cx="240" cy="95" r="2" fill="#4A9EBF" />
        </svg>
      </div>
    );
  }

  if (type === "defi") {
    return (
      <div className="w-full h-full relative overflow-hidden bg-[#050A14] flex items-center justify-center p-4">
        {/* Pipeline flows */}
        <div className="flex items-center justify-between w-full h-full max-w-sm relative z-10 font-mono text-[9px] text-[#7BA7BC]">
          
          <div className="flex flex-col items-center gap-1 bg-[#0F1E35] border border-[#1A3A5C] px-2 py-2 rounded-md">
            <KeyRound className="w-4 h-4 text-[#4A9EBF]" />
            <span>WALLET</span>
          </div>
          
          <div className="h-0.5 w-12 border-t-2 border-dashed border-[#2DD4BF] relative flex items-center justify-center">
            <div className="w-1.5 h-1.5 rounded-full bg-[#2DD4BF] animate-ping"></div>
          </div>

          <div className="flex flex-col items-center gap-1 bg-[#0F1E35] border border-[#2DD4BF]/50 px-2.2 py-2 rounded-md">
            <ShieldAlert className="w-4 h-4 text-[#2DD4BF]" />
            <span>OFAC/AML</span>
          </div>

          <div className="h-0.5 w-12 border-t-2 border-[#1A3A5C] relative flex items-center">
            <div className="w-1 h-1 rounded-full bg-[#4A9EBF] absolute right-4"></div>
          </div>

          <div className="flex flex-col items-center gap-1 bg-[#0F1E35] border border-[#1A3A5C] px-2 py-2 rounded-md">
            <span className="text-[#4A9EBF] text-xs font-bold font-sans">USD</span>
            <span>FC BANK</span>
          </div>

        </div>
        
        {/* Subtle matrix particles */}
        <div className="absolute inset-0 bg-[radial-gradient(#2DD4BF0a_1px,transparent_1px)] bg-[size:16px_16px]"></div>
      </div>
    );
  }

  if (type === "aml") {
    return (
      <div className="w-full h-full relative overflow-hidden bg-[#050A14] flex items-center justify-center">
        {/* Rogue cluster network map */}
        <svg className="w-full h-32" viewBox="0 0 380 120">
          <circle cx="190" cy="60" r="40" fill="none" stroke="rgba(239, 68, 68, 0.15)" strokeWidth="1.5" className="animate-pulse" />
          <circle cx="190" cy="60" r="22" stroke="rgba(239, 68, 68, 0.3)" strokeWidth="1" strokeDasharray="3, 3" />
          
          {/* Connecting transaction nodes */}
          <line x1="120" y1="40" x2="190" y2="60" stroke="#1A3A5C" strokeWidth="1.5" />
          <line x1="260" y1="40" x2="190" y2="60" stroke="#1A3A5C" strokeWidth="1.5" />
          <line x1="150" y1="90" x2="190" y2="60" stroke="#1A3A5C" strokeWidth="1.5" />
          <line x1="230" y1="95" x2="190" y2="60" stroke="#ef4444" strokeWidth="1.5" strokeDasharray="4, 4" className="animate-pulse" />

          {/* Node pointers */}
          <circle cx="120" cy="40" r="4.5" fill="#4A9EBF" />
          <circle cx="260" cy="40" r="4" fill="#4A9EBF" />
          <circle cx="150" cy="90" r="4.5" fill="#4A9EBF" />
          <circle cx="190" cy="60" r="5" fill="#ef4444" className="animate-pulse" />
          <circle cx="230" cy="95" r="4" fill="#ef4444" />
        </svg>
      </div>
    );
  }

  if (type === "workforce") {
    return (
      <div className="w-full h-full relative overflow-hidden bg-[#050A14] flex items-center justify-center p-2">
        <svg className="w-full h-32 text-[#7BA7BC]" viewBox="0 0 380 120">
          {/* Column workers left */}
          <rect x="50" y="20" width="45" height="18" rx="3" fill="#0F1E35" stroke="#1A3A5C" />
          <rect x="50" y="55" width="45" height="18" rx="3" fill="#0F1E35" stroke="#2DD4BF" strokeWidth="1.2" />
          <rect x="50" y="90" width="45" height="18" rx="3" fill="#0F1E35" stroke="#1A3A5C" />

          {/* Column jobs right */}
          <circle cx="310" cy="29" r="6" fill="#0F1E35" stroke="#1A3A5C" strokeWidth="1.5" />
          <circle cx="310" cy="64" r="6" fill="#0F1E35" stroke="#2DD4BF" strokeWidth="1.8" />
          <circle cx="310" cy="99" r="6" fill="#0F1E35" stroke="#1A3A5C" strokeWidth="1.5" />

          {/* Matching path mappings */}
          <path d="M 95 29 L 304 29" stroke="rgba(74, 158, 191, 0.4)" strokeWidth="1" />
          <path d="M 95 64 L 304 64" stroke="#2DD4BF" strokeWidth="1.5" strokeDasharray="3, 3" className="animate-[pulse_1.5s_infinite]" />
          <path d="M 95 99 L 304 99" stroke="rgba(74, 158, 191, 0.4)" strokeWidth="1" />
          <path d="M 95 64 L 304 29" stroke="rgba(74, 158, 191, 0.25)" strokeWidth="1" />
        </svg>
      </div>
    );
  }

  if (type === "identity") {
    return (
      <div className="w-full h-full relative overflow-hidden bg-[#050A14] flex items-center justify-center">
        <svg className="w-full h-32" viewBox="0 0 380 120">
          {/* Concentric rotating shield vectors representing ZKPs */}
          <circle cx="190" cy="60" r="33" fill="none" stroke="rgba(74, 158, 191, 0.35)" strokeWidth="1.5" strokeDasharray="6, 6" className="animate-[spin_10s_linear_infinite]" />
          <circle cx="190" cy="60" r="23" fill="none" stroke="rgba(45, 212, 191, 0.4)" strokeWidth="1.2" strokeDasharray="18, 4" className="animate-[spin_4s_linear_infinite_reverse]" />
          <circle cx="190" cy="60" r="10" fill="none" stroke="#E8F4FD" strokeWidth="2" />
          <path d="M 190 40 L 190 80" stroke="rgba(74, 158, 191, 0.2)" strokeWidth="1.5" />
          <path d="M 170 60 L 210 60" stroke="rgba(74, 158, 191, 0.2)" strokeWidth="1.5" />
        </svg>
      </div>
    );
  }

  // Fallback / Ecommerce Caffenia
  return (
    <div className="w-full h-full relative overflow-hidden bg-[#050A14] flex items-center justify-center">
      <div className="w-3/4 grid grid-cols-3 gap-2 opacity-65">
        <div className="h-14 bg-[#0F1E35] border border-[#1A3A5C] rounded-md animate-pulse"></div>
        <div className="h-14 bg-[#0F1E35] border border-[#4A9EBF]/30 rounded-md"></div>
        <div className="h-14 bg-[#0F1E35] border border-[#1A3A5C] rounded-md animate-pulse"></div>
      </div>
    </div>
  );
}

export default function Projects() {
  const [selectedStudy, setSelectedStudy] = useState<CaseStudy | null>(null);

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.08
      }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.6, ease: "easeOut" }
    }
  };

  return (
    <section
      id="projects"
      className="bg-[#0A1628] py-24 border-b border-[#1A3A5C]/25 overflow-hidden"
    >
      <div className="max-w-7xl mx-auto px-6">
        
        {/* Section Title */}
        <div className="flex flex-col items-center text-center mb-16">
          <span className="font-mono text-[11px] font-bold text-[#4A9EBF] tracking-[0.25em] uppercase">
            // COMPREHENSIVE REPOSITORY
          </span>
          <h2 className="font-syne font-extrabold text-[#E8F4FD] text-3xl sm:text-4xl mt-3">
            Systems Built for the Real World.
          </h2>
          <p className="font-sans text-xs sm:text-sm text-[#7BA7BC] mt-2 max-w-md">
            Production instances, machine models, and protocol layers built for regulated systems.
          </p>
        </div>



        {/* 2. SIX DEEP SYSTEM CARDS */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-130px" }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
        >
          {PROJECTS.map((project) => (
            <motion.div
              key={project.id}
              variants={itemVariants}
              whileHover={{ y: -6, borderColor: "rgba(74, 158, 191, 0.45)" }}
              className="glass-panel flex flex-col justify-between h-full border border-[#1A3A5C]/40 bg-[#0F1E35]/30 backdrop-blur-xl group rounded-xl overflow-hidden"
            >
              {/* Card visual rendering mapping custom nodes */}
              <div className="p-6">
                
                {/* Meta details header */}
                <div className="flex items-center justify-between font-mono text-[10px] pb-3 mb-4 border-b border-[#1A3A5C]/25">
                  <span className="text-[#3D6478] tracking-widest uppercase">
                    PROJ ID: {project.id.slice(0, 4).toUpperCase()}
                  </span>
                  
                  {/* Status Badge */}
                  <span className={`px-2 py-0.5 rounded border ${
                    project.status === "Live" 
                      ? "text-emerald-400 bg-emerald-900/10 border-emerald-500/20"
                      : project.status === "Building" || project.status === "In Progress"
                        ? "text-amber-400 bg-amber-900/10 border-amber-500/20"
                        : "text-[#4A9EBF] bg-[#4A9EBF]/10 border-[#4A9EBF]/20"
                  }`}>
                    {project.status}
                  </span>
                </div>

                {/* Simulated Graphics buffer block */}
                <div className="h-36 rounded-lg bg-[#050A14] border border-[#1A3A5C]/45 overflow-hidden flex items-center justify-center relative mb-5">
                  <ProjectVisual type={project.visualType} />
                  
                  {/* Market info Watermark absolute */}
                  <div className="absolute top-2 left-2 flex items-center gap-1 font-mono text-[9px] text-[#3D6478] bg-[#050A14]/75 px-1.5 py-0.5 rounded border border-[#1A3A5C]/20">
                    <span>🌍</span>
                    <span>{project.market} MARKET</span>
                  </div>

                  <div className="absolute bottom-2 right-2 font-mono text-[8px] text-[#3D6478]/40">
                    RASTER_STAGE
                  </div>
                </div>

                {/* Info titles */}
                <h3 className="font-syne font-extrabold text-xl text-[#E8F4FD] tracking-tight text-left">
                  {project.name}
                </h3>
                
                <p className="font-sans text-xs text-[#7BA7BC] mt-3 leading-relaxed text-left min-h-[54px] line-clamp-3">
                  {project.desc}
                </p>

                {/* Compliance lines if any */}
                {project.compliance && project.compliance.length > 0 && (
                  <div className="flex flex-wrap gap-1.5 mt-4 items-center bg-[#050A14]/50 border border-[#1A3A5C]/20 rounded-md p-2 text-left">
                    <span className="font-mono text-[9px] text-amber-400/90 flex items-center gap-1 shrink-0">
                      🔒 REG COMP:
                    </span>
                    <div className="flex flex-wrap gap-1">
                      {project.compliance.map((item) => (
                        <span key={item} className="font-mono text-[8px] text-[#E8F4FD] bg-[#0F1E35] border border-[#1A3A5C]/50 rounded px-1.5 py-0.2 select-none">
                          {item}
                        </span>
                      ))}
                    </div>
                  </div>
                )}
                
                {/* Sector tags if steel plant, etc. */}
                {project.sector && (
                  <div className="mt-4 font-mono text-[10px] text-[#2DD4BF] bg-[#2DD4BF]/5 border border-[#2DD4BF]/10 rounded px-2.2 py-1 flex items-center gap-1 px-3 w-fit">
                    <Cpu className="w-3 h-3 shrink-0" /> Segment: {project.sector}
                  </div>
                )}

              </div>

              {/* Bottom footer bar */}
              <div className="px-6 py-4 border-t border-[#1A3A5C]/20 bg-[#050A14]/20 flex items-center justify-between">
                
                {/* Micro tech stacks */}
                <div className="flex flex-wrap gap-1.5 max-w-[70%]">
                  {project.stack.slice(0, 3).map((tool) => (
                    <span key={tool} className="font-mono text-[10px] text-[#3D6478] bg-[#050A14] border border-[#1A3A5C]/40 px-2 py-0.5 rounded">
                      {tool}
                    </span>
                  ))}
                  {project.stack.length > 3 && (
                    <span className="font-mono text-[9px] text-[#3D6478] bg-[#050A14] flex items-center justify-center p-0.5 rounded font-bold cursor-help select-none" title={project.stack.slice(3).join(", ")}>
                      +{project.stack.length - 3}
                    </span>
                  )}
                </div>

                {/* Link out & Case Study CTAs */}
                <div className="flex items-center gap-2.5">
                  {CASE_STUDIES.some((cs) => cs.id === project.id) && (
                    <button
                      onClick={() => {
                        const study = CASE_STUDIES.find((cs) => cs.id === project.id);
                        if (study) setSelectedStudy(study);
                      }}
                      className="flex items-center gap-1.5 font-mono text-xs text-[#2DD4BF] hover:text-[#E8F4FD] transition-all bg-[#2DD4BF]/5 hover:bg-[#2DD4BF]/15 border border-[#2DD4BF]/20 hover:border-[#2DD4BF]/50 px-2 py-1 rounded cursor-pointer select-none"
                    >
                      <BookOpen className="w-3 h-3 text-[#2DD4BF]" />
                      <span>CASE STUDY ➔</span>
                    </button>
                  )}

                  <a
                    href={project.live || project.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-1 font-mono text-xs text-[#4A9EBF] hover:text-[#E8F4FD] transition-colors focus-ring p-1"
                  >
                    <FolderGit2 className="w-3.5 h-3.5" />
                    <span>VIEW ↗</span>
                  </a>
                </div>

              </div>
             </motion.div>
           ))}
         </motion.div>
 
         {/* Dynamic AI systems design lab for expert board validation */}
         <AISynthesisLab />
 
       </div>

       {/* Case Study Detailed Viewport Sheet */}
       <CaseStudyModal study={selectedStudy} onClose={() => setSelectedStudy(null)} />
     </section>
  );
}
