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

// Elegant Line-Art Visual Sketches for High-End Technology Laboratory
function ProjectVisual({ type }: { type: string }) {
  if (type === "city") {
    return (
      <div className="w-full h-full relative overflow-hidden bg-apricot-secondary flex items-center justify-center">
        <div className="absolute inset-0 dot-grid opacity-20 bg-repeat" style={{ backgroundSize: "20px 20px" }}></div>
        <svg className="w-full h-32 text-apricot-accent animate-pulse" viewBox="0 0 400 130">
          <line x1="50" y1="30" x2="180" y2="30" stroke="rgba(192, 79, 131, 0.25)" strokeWidth="1.2" strokeDasharray="4, 4" />
          <line x1="180" y1="30" x2="320" y2="90" stroke="rgba(192, 79, 131, 0.25)" strokeWidth="1.2" />
          <line x1="50" y1="30" x2="160" y2="100" stroke="rgba(192, 79, 131, 0.25)" strokeWidth="1.2" />
          <line x1="160" y1="100" x2="320" y2="90" stroke="rgba(192, 79, 131, 0.25)" strokeWidth="1.2" />

          <circle cx="50" cy="30" r="3.5" fill="#2B221D" />
          <circle cx="180" cy="30" r="4" fill="#C04F83" className="animate-ping" style={{ animationDuration: "2s" }} />
          <circle cx="180" cy="30" r="3" fill="#C04F83" />
          <circle cx="160" cy="100" r="3.5" fill="#C04F83" />
          <circle cx="320" cy="90" r="4.5" fill="#2B221D" />

          <circle cx="115" cy="30" r="2" fill="#C04F83" className="animate-bounce" />
          <circle cx="240" cy="95" r="1.5" fill="#2B221D" />
        </svg>
      </div>
    );
  }

  if (type === "defi") {
    return (
      <div className="w-full h-full relative overflow-hidden bg-apricot-secondary flex items-center justify-center p-4">
        <div className="flex items-center justify-between w-full h-full max-w-sm relative z-10 font-mono text-[9px] text-apricot-text-muted">
          
          <div className="flex flex-col items-center gap-1 bg-apricot-card border border-apricot-border px-2 py-2 rounded">
            <KeyRound className="w-4 h-4 text-apricot-accent" />
            <span>WALLET</span>
          </div>
          
          <div className="h-0.5 w-12 border-t-2 border-dashed border-apricot-accent relative flex items-center justify-center">
            <div className="w-1.5 h-1.5 rounded-full bg-apricot-accent animate-ping"></div>
          </div>

          <div className="flex flex-col items-center gap-1 bg-apricot-card border border-apricot-accent px-2.5 py-2 rounded">
            <ShieldAlert className="w-4 h-4 text-apricot-accent" />
            <span>OFAC/AML</span>
          </div>

          <div className="h-0.5 w-12 border-t-2 border-apricot-border relative flex items-center">
            <div className="w-1.2 h-1.2 rounded-full bg-apricot-accent absolute right-4"></div>
          </div>

          <div className="flex flex-col items-center gap-1 bg-apricot-card border border-apricot-border px-2 py-2 rounded">
            <span className="text-apricot-accent text-xs font-bold font-sans">USD</span>
            <span>CLEARING</span>
          </div>

        </div>
        <div className="absolute inset-0 bg-[radial-gradient(rgba(192,79,131,0.015)_1px,transparent_1px)] bg-[size:16px_16px]"></div>
      </div>
    );
  }

  if (type === "aml") {
    return (
      <div className="w-full h-full relative overflow-hidden bg-apricot-secondary flex items-center justify-center">
        <svg className="w-full h-32" viewBox="0 0 380 120">
          <circle cx="190" cy="60" r="40" fill="none" stroke="rgba(192, 79, 131, 0.1)" strokeWidth="1.2" className="animate-pulse" />
          <circle cx="190" cy="60" r="22" stroke="rgba(192, 79, 131, 0.2)" strokeWidth="1" strokeDasharray="3, 3" />
          
          <line x1="120" y1="40" x2="190" y2="60" stroke="#E6D8CA" strokeWidth="1.2" />
          <line x1="260" y1="40" x2="190" y2="60" stroke="#E6D8CA" strokeWidth="1.2" />
          <line x1="150" y1="90" x2="190" y2="60" stroke="#E6D8CA" strokeWidth="1.2" />
          <line x1="230" y1="95" x2="190" y2="60" stroke="#C04F83" strokeWidth="1.2" strokeDasharray="3, 3" className="animate-pulse" />

          <circle cx="120" cy="40" r="3.5" fill="#2B221D" />
          <circle cx="260" cy="40" r="3.5" fill="#2B221D" />
          <circle cx="150" cy="90" r="3.5" fill="#2B221D" />
          <circle cx="190" cy="60" r="4.5" fill="#C04F83" className="animate-pulse" />
          <circle cx="230" cy="95" r="3.5" fill="#C04F83" />
        </svg>
      </div>
    );
  }

  if (type === "workforce") {
    return (
      <div className="w-full h-full relative overflow-hidden bg-apricot-secondary flex items-center justify-center p-2">
        <svg className="w-full h-32 text-apricot-text-muted" viewBox="0 0 380 120">
          <rect x="50" y="20" width="45" height="18" rx="2" fill="#FFFDF9" stroke="#E6D8CA" />
          <rect x="50" y="55" width="45" height="18" rx="2" fill="#FFFDF9" stroke="#C04F83" strokeWidth="1.2" />
          <rect x="50" y="90" width="45" height="18" rx="2" fill="#FFFDF9" stroke="#E6D8CA" />

          <circle cx="310" cy="29" r="5" fill="#FFFDF9" stroke="#E6D8CA" strokeWidth="1.2" />
          <circle cx="310" cy="64" r="5" fill="#FFFDF9" stroke="#C04F83" strokeWidth="1.5" />
          <circle cx="310" cy="99" r="5" fill="#FFFDF9" stroke="#E6D8CA" strokeWidth="1.2" />

          <path d="M 95 29 L 305 29" stroke="rgba(43, 34, 29, 0.15)" strokeWidth="1" />
          <path d="M 95 64 L 305 64" stroke="#C04F83" strokeWidth="1.2" strokeDasharray="3, 3" className="animate-pulse" />
          <path d="M 95 99 L 305 99" stroke="rgba(43, 34, 29, 0.15)" strokeWidth="1" />
          <path d="M 95 64 L 305 29" stroke="rgba(43, 34, 29, 0.08)" strokeWidth="1" />
        </svg>
      </div>
    );
  }

  if (type === "identity") {
    return (
      <div className="w-full h-full relative overflow-hidden bg-apricot-secondary flex items-center justify-center">
        <svg className="w-full h-32" viewBox="0 0 380 120">
          <circle cx="190" cy="60" r="33" fill="none" stroke="rgba(192, 79, 131, 0.25)" strokeWidth="1.2" strokeDasharray="6, 6" className="animate-[spin_12s_linear_infinite]" />
          <circle cx="190" cy="60" r="23" fill="none" stroke="rgba(192, 79, 131, 0.3)" strokeWidth="1" strokeDasharray="12, 4" className="animate-[spin_6s_linear_infinite_reverse]" />
          <circle cx="190" cy="60" r="9" fill="none" stroke="#2B221D" strokeWidth="1.5" />
          <path d="M 190 40 L 190 80" stroke="rgba(192, 79, 131, 0.15)" strokeWidth="1.2" />
          <path d="M 170 60 L 210 60" stroke="rgba(192, 79, 131, 0.15)" strokeWidth="1.2" />
        </svg>
      </div>
    );
  }

  return (
    <div className="w-full h-full relative overflow-hidden bg-apricot-secondary flex items-center justify-center">
      <div className="w-3/4 grid grid-cols-3 gap-2 opacity-50">
        <div className="h-14 bg-apricot-card border border-apricot-border rounded animate-pulse"></div>
        <div className="h-14 bg-apricot-card border border-apricot-accent/30 rounded"></div>
        <div className="h-14 bg-apricot-card border border-apricot-border rounded animate-pulse"></div>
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
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.6, ease: "easeOut" }
    }
  };

  return (
    <section
      id="projects"
      className="bg-apricot-secondary/40 py-24 border-b border-apricot-border overflow-hidden"
    >
      <div className="max-w-7xl mx-auto px-6">
        
        {/* Section Title */}
        <div className="flex flex-col items-center text-center mb-16">
          <span className="font-mono text-[10px] font-bold text-apricot-accent tracking-[0.25em] uppercase animate-pulse">
            [ SYSTEM INTEGRITY DISCLOSURES ]
          </span>
          <h2 
            className="font-serif italic font-medium text-apricot-text mt-3"
            style={{ fontSize: "clamp(28px, 5vw, 48px)", lineHeight: "1.15" }}
          >
            Real Systems Designed for Digital Ecosystems.
          </h2>
          <p className="font-sans text-xs sm:text-sm text-apricot-text-muted mt-2 max-w-md">
            Production-focused registries, structural code designs, and token protocols built to demanding laws.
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
              whileHover={{ y: -5, borderColor: "#C04F83" }}
              className="premium-card flex flex-col justify-between h-full border border-apricot-border bg-apricot-card group rounded overflow-hidden min-w-0"
              style={{ wordBreak: "break-word" }}
            >
              <div className="p-6">
                
                {/* Meta details header */}
                <div className="flex items-center justify-between font-mono text-[10px] pb-3 mb-4 border-b border-apricot-border">
                  <span className="text-apricot-text-dim tracking-wider uppercase font-semibold">
                    REGISTER STATE: // {project.id.slice(0, 4).toUpperCase()}
                  </span>
                  
                  {/* Status Badge */}
                  <span className={`px-2 py-0.5 rounded border text-[9px] font-medium ${
                    project.status === "Live" 
                      ? "text-emerald-800 bg-emerald-50 border-emerald-200"
                      : project.status === "Building" || project.status === "In Progress"
                        ? "text-amber-800 bg-amber-50 border-amber-200"
                        : "text-apricot-accent bg-apricot-accent/5 border-apricot-accent/20"
                  }`}>
                    {project.status.toUpperCase()}
                  </span>
                </div>

                {/* Simulated Graphics buffer block */}
                <div className="h-36 rounded bg-apricot-secondary border border-apricot-border overflow-hidden flex items-center justify-center relative mb-5">
                  <ProjectVisual type={project.visualType} />
                  
                  {/* Market info Watermark absolute */}
                  <div className="absolute top-2 left-2 flex items-center gap-1 font-mono text-[9px] text-apricot-text-muted bg-[#FFFDF9]/90 px-1.5 py-0.5 rounded border border-apricot-border shadow-sm">
                    <span>🌍</span>
                    <span className="uppercase">{project.market} JURISDICTION</span>
                  </div>

                  <div className="absolute bottom-2 right-2 font-mono text-[8px] text-apricot-text-dim/50 uppercase">
                    SYS_DRAWER::ACTIVE
                  </div>
                </div>

                {/* Info titles */}
                <h3 className="font-sans font-bold text-base text-apricot-text tracking-tight text-left">
                  {project.name}
                </h3>
                
                <p className="font-sans text-xs text-apricot-text-muted mt-3 leading-relaxed text-left min-h-[54px] line-clamp-3">
                  {project.desc}
                </p>

                {/* Compliance lines if any */}
                {project.compliance && project.compliance.length > 0 && (
                  <div className="flex flex-wrap gap-1.5 mt-4 items-center bg-apricot-secondary/40 border border-apricot-border rounded p-2 text-left">
                    <span className="font-mono text-[8.5px] text-apricot-accent font-bold uppercase tracking-wider shrink-0">
                      [ COMPLIANCE FRAMEWORK ]
                    </span>
                    <div className="flex flex-wrap gap-1">
                      {project.compliance.map((item) => (
                        <span key={item} className="font-mono text-[8px] text-apricot-text bg-apricot-card border border-apricot-border rounded px-1.5 py-0.2 select-none font-medium">
                          {item}
                        </span>
                      ))}
                    </div>
                  </div>
                )}
                
                {/* Sector tags if steel plant, etc. */}
                {project.sector && (
                  <div className="mt-4 font-mono text-[10px] text-apricot-accent bg-apricot-accent/5 border border-apricot-accent/15 rounded px-2.2 py-1 flex items-center gap-1.5 px-3 w-fit">
                    <Cpu className="w-3 h-3 shrink-0" /> Target segment: {project.sector}
                  </div>
                )}

              </div>

              {/* Bottom footer bar */}
              <div className="px-6 py-4 border-t border-apricot-border bg-apricot-secondary/20 flex items-center justify-between">
                
                {/* Micro tech stacks */}
                <div className="flex flex-wrap gap-1.5 max-w-[70%]">
                  {project.stack.slice(0, 3).map((tool) => (
                    <span key={tool} className="font-mono text-[10px] text-apricot-text-muted bg-apricot-secondary border border-apricot-border px-2 py-0.5 rounded">
                      {tool}
                    </span>
                  ))}
                  {project.stack.length > 3 && (
                    <span className="font-mono text-[9px] text-apricot-text-dim bg-apricot-secondary flex items-center justify-center p-0.5 px-1 rounded font-bold cursor-help select-none border border-apricot-border" title={project.stack.slice(3).join(", ")}>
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
                      className="flex items-center gap-1.5 font-mono text-xs text-apricot-accent hover:text-apricot-accent-hover transition-all bg-apricot-accent/5 hover:bg-apricot-accent/10 border border-apricot-accent/20 px-2 py-1 rounded cursor-pointer select-none"
                    >
                      <BookOpen className="w-3 h-3 text-apricot-accent" />
                      <span>CASE STUDY ➔</span>
                    </button>
                  )}

                  <a
                    href={project.live || project.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-1 font-mono text-xs text-apricot-text-muted hover:text-apricot-accent transition-colors focus-ring p-1"
                  >
                    <FolderGit2 className="w-3.5 h-3.5" />
                    <span>GITHUB ↗</span>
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
