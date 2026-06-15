/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useEffect } from "react";
import { motion, AnimatePresence } from "motion/react";
import { 
  X, 
  Terminal, 
  Cpu, 
  ShieldCheck, 
  Calendar, 
  Globe, 
  Database, 
  CheckCircle2, 
  ArrowRight,
  TrendingUp,
  Flame,
  AlertTriangle,
  Info,
  BookOpen
} from "lucide-react";
import { CaseStudy } from "../lib/caseStudies";

interface CaseStudyModalProps {
  study: CaseStudy | null;
  onClose: () => void;
}

export default function CaseStudyModal({ study, onClose }: CaseStudyModalProps) {
  // Prevent background scroll when modal is open
  useEffect(() => {
    if (study) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [study]);

  if (!study) return null;

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 flex items-center justify-center p-0 sm:p-4 md:p-6 overflow-hidden">
        
        {/* Semi-transparent Backdrop Overlay */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="absolute inset-0 bg-[#02060F]/85 backdrop-blur-md cursor-zoom-out"
        />

        {/* Modal Sheet Canvas Wrapping Content */}
        <motion.div
          initial={{ opacity: 0, scale: 0.96, y: 15 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.96, y: 15 }}
          transition={{ type: "spring", duration: 0.45 }}
          className="relative w-full h-full sm:h-[88vh] max-w-5xl bg-[#050A14] border-0 sm:border border-[#1A3A5C]/80 rounded-none sm:rounded-2xl shadow-[0_0_50px_rgba(45,212,191,0.06)] flex flex-col overflow-hidden z-10"
        >
          
          {/* Header Bar */}
          <div className="sticky top-0 bg-[#050A14] border-b border-[#1A3A5C]/45 px-6 py-4 flex items-center justify-between z-20">
            <div className="flex items-center gap-2 font-mono text-[10px] text-[#2DD4BF] font-extrabold tracking-widest uppercase">
              <Terminal className="w-4 h-4 text-[#2DD4BF]" />
              <span>PALANTIR-CALIBER BLUEPRINT SHEET</span>
            </div>
            
            <button
              onClick={onClose}
              className="p-1 px-2.5 rounded bg-[#0F1E35] border border-[#1A3A5C] text-[#7BA7BC] hover:text-[#E8F4FD] hover:border-[#2DD4BF]/50 transition-all font-mono text-xs flex items-center gap-1 cursor-pointer"
            >
              <X className="w-3.5 h-3.5" />
              <span>CLOSE [ESC]</span>
            </button>
          </div>

          {/* Scrolling Content viewport */}
          <div className="flex-1 overflow-y-auto p-6 md:p-8 space-y-8 text-left scrollbar-thin">
            
            {/* Title Billboard Hero Section */}
            <div className="border-b border-[#1A3A5C]/20 pb-6">
              <div className="flex items-center gap-2 text-[9px] font-mono text-[#4A9EBF] tracking-wider uppercase font-extrabold mb-2 whitespace-nowrap">
                <span>CASE STUDY BRIEF</span>
                <span className="w-1.5 h-1.5 bg-[#2DD4BF] rounded-full inline-block animate-pulse" />
                <span>SYS_TYPE: {study.sector}</span>
              </div>
              <h1 className="font-syne font-extrabold text-3xl sm:text-4xl text-[#E8F4FD] uppercase tracking-tight leading-tight">
                {study.projectName}
              </h1>
              <p className="font-sans text-[#2DD4BF] text-xs sm:text-sm font-bold uppercase tracking-wider mt-2 max-w-3xl">
                ➔ {study.tagline}
              </p>
            </div>

            {/* Performance Ledger Grid Columns */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 bg-[#0A1628]/45 border border-[#1A3A5C]/45 rounded-xl p-4 font-mono text-[10px]">
              <div className="flex flex-col gap-1 p-2 bg-[#050A14]/40 rounded border border-[#1A3A5C]/20 text-center sm:text-left">
                <span className="text-[#3D6478] uppercase font-bold">TARGET SECTOR</span>
                <span className="text-[#E8F4FD] font-semibold">{study.sector}</span>
              </div>
              <div className="flex flex-col gap-1 p-2 bg-[#050A14]/40 rounded border border-[#1A3A5C]/20 text-center sm:text-left">
                <span className="text-[#3D6478] uppercase font-bold">OPERATING MARKET</span>
                <span className="text-[#2DD4BF] font-extrabold">🌍 {study.market}</span>
              </div>
              <div className="flex flex-col gap-1 p-2 bg-[#050A14]/40 rounded border border-[#1A3A5C]/20 text-center sm:text-left">
                <span className="text-[#3D6478] uppercase font-bold">SYSTEM THROUGHPUT</span>
                <span className="text-[#E8F4FD] font-semibold">{study.throughput}</span>
              </div>
              <div className="flex flex-col gap-1 p-2 bg-[#050A14]/40 rounded border border-[#1A3A5C]/20 text-center sm:text-left">
                <span className="text-[#3D6478] uppercase font-bold">SECURITY STANDARD</span>
                <span className="text-amber-400 font-semibold flex items-center justify-center sm:justify-start gap-1">
                  <ShieldCheck className="w-3.5 h-3.5" />
                  {study.securityStandard}
                </span>
              </div>
            </div>

            {/* Two Column Layout: Main Body vs Key Parameters Panel */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch pt-2">
              
              {/* Main Narrative Area (8 Columns) */}
              <div className="lg:col-span-8 space-y-8">
                
                {/* Problem Statement */}
                <div className="space-y-3">
                  <h3 className="font-syne font-extrabold text-[#E8F4FD] text-lg uppercase tracking-wider flex items-center gap-2 select-none">
                    <span className="text-[#2DD4BF] text-xs font-mono font-bold">[01]</span>
                    The Problem
                  </h3>
                  <p className="font-sans text-xs sm:text-sm text-[#7BA7BC] leading-relaxed">
                    {study.problem}
                  </p>
                </div>

                {/* Opportunity Statement */}
                <div className="space-y-3">
                  <h3 className="font-syne font-extrabold text-[#E8F4FD] text-lg uppercase tracking-wider flex items-center gap-2 select-none">
                    <span className="text-[#2DD4BF] text-xs font-mono font-bold">[02]</span>
                    The Opportunity
                  </h3>
                  <p className="font-sans text-xs sm:text-sm text-[#7BA7BC] leading-relaxed">
                    {study.opportunity}
                  </p>
                </div>

                {/* Research Methods */}
                <div className="space-y-3 bg-[#0F1E35]/10 border border-[#1A3A5C]/25 p-5 sm:p-6 rounded-xl">
                  <h3 className="font-syne font-extrabold text-[#E8F4FD] text-lg uppercase tracking-wider flex items-center gap-2 select-none">
                    <span className="text-[#2DD4BF] text-xs font-mono font-bold">[03]</span>
                    Research Framework
                  </h3>
                  <p className="font-sans text-xs sm:text-sm text-[#7BA7BC] leading-relaxed">
                    {study.research}
                  </p>
                </div>

                {/* System Architecture Narrative */}
                <div className="space-y-3">
                  <h3 className="font-syne font-extrabold text-[#E8F4FD] text-lg uppercase tracking-wider flex items-center gap-2 select-none">
                    <span className="text-[#2DD4BF] text-xs font-mono font-bold">[04]</span>
                    System Architecture
                  </h3>
                  <p className="font-sans text-xs sm:text-sm text-[#7BA7BC] leading-relaxed">
                    {study.architecture}
                  </p>
                </div>

              </div>

              {/* Sidebar: Low-level engineering parameters (4 Columns) */}
              <div className="lg:col-span-4 flex flex-col gap-6">
                
                {/* Solution Summary Card */}
                <div className="glass-panel p-5 bg-[#0F1E35]/15 border border-[#1A3A5C]/55 rounded-xl h-full flex flex-col justify-between">
                  <div>
                    <span className="font-mono text-[9px] text-[#2DD4BF] uppercase font-bold tracking-wider block mb-3 select-none">
                      ➔ SOLUTIONS MATRIX
                    </span>
                    <p className="font-sans text-xs text-[#7BA7BC] leading-relaxed">
                      {study.solutions}
                    </p>
                  </div>
                  <div className="mt-6 pt-4 border-t border-[#1A3A5C]/25 font-mono text-[8.5px] text-[#3D6478]">
                    COMPILED AT TIME RECONCILIATIONS: SUCCESS
                  </div>
                </div>

                {/* Results Card */}
                <div className="glass-panel p-5 bg-[#107C5F]/5 border border-[#2DD4BF]/25 rounded-xl h-full flex flex-col justify-between">
                  <div>
                    <span className="font-mono text-[9px] text-[#2DD4BF] uppercase font-bold tracking-wider block mb-3 select-none">
                      ➔ MEASURED RESULTS
                    </span>
                    <p className="font-sans text-xs text-[#E8F4FD] leading-relaxed">
                      {study.results}
                    </p>
                  </div>
                  <div className="mt-6 pt-4 border-t border-[#2DD4BF]/15 font-mono text-[8.5px] text-[#2DD4BF] font-extrabold flex items-center gap-1">
                    <TrendingUp className="w-3.5 h-3.5" />
                    <span>70%+ STRUCTURING ANOMALIES FILTERED</span>
                  </div>
                </div>

              </div>
              
            </div>

            {/* Technical Challenges Accordion-Style Block */}
            <div className="space-y-4 pt-4 border-t border-[#1A3A5C]/20">
              <h3 className="font-syne font-extrabold text-[#E8F4FD] text-lg uppercase tracking-wider flex items-center gap-2 select-none">
                <span className="text-[#2DD4BF] text-xs font-mono font-bold">[05]</span>
                Micro-Engineering Challenges & Solutions
              </h3>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {study.technicalChallenges.map((challenge, index) => (
                  <div key={index} className="glass-panel bg-[#050A14] border border-[#1A3A5C]/55 rounded-xl p-5 text-left flex flex-col gap-3">
                    <div className="flex items-start gap-2.5">
                      <div className="p-1 px-2.2 bg-purple-900/15 border border-purple-500/25 rounded text-purple-400 font-mono text-[9px] font-extrabold uppercase shrink-0">
                        CHALLENGE 0{index + 1}
                      </div>
                      <h4 className="font-syne font-extrabold text-xs text-[#E8F4FD] uppercase tracking-wide">
                        {challenge.title}
                      </h4>
                    </div>
                    
                    <p className="font-sans text-xs text-[#7BA7BC] leading-relaxed">
                      <strong className="text-amber-500/95 font-mono text-[9px] mr-1">[HAZARD STATE]</strong>
                      {challenge.desc}
                    </p>
                    
                    <div className="mt-1.5 p-3 bg-emerald-950/10 border border-emerald-500/15 rounded-lg flex gap-2 font-sans text-xs text-[#E8F4FD] leading-relaxed select-text">
                      <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                      <span>{challenge.solution}</span>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* High-fidelity Technical Roadmap Checklist */}
            <div className="space-y-4 pt-4 border-t border-[#1A3A5C]/20">
              <h3 className="font-syne font-extrabold text-[#E8F4FD] text-lg uppercase tracking-wider flex items-center gap-2 select-none">
                <span className="text-[#2DD4BF] text-xs font-mono font-bold">[06]</span>
                Future Operational Roadmap
              </h3>
              
              <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
                {study.futureRoadmap.map((item, index) => (
                  <div key={index} className="flex gap-3 items-stretch">
                    <div className="w-0.5 bg-gradient-to-b from-[#2DD4BF] to-transparent shrink-0" />
                    <div className="flex flex-col justify-between py-1 text-left">
                      <span className="font-mono text-[9px] text-[#4A9EBF] font-extrabold block uppercase mb-1">
                        PHASE 0{index + 1}
                      </span>
                      <p className="font-sans text-xs text-[#7BA7BC] leading-relaxed">
                        {item}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

          </div>

          {/* Footer controls layout */}
          <div className="sticky bottom-0 bg-[#050A14] border-t border-[#1A3A5C]/45 px-6 py-4 flex flex-col sm:flex-row items-center justify-between gap-4 z-20">
            <div className="flex items-center gap-1 font-mono text-[9px] text-[#3D6478]">
              <Info className="w-3.5 h-3.5 text-[#4A9EBF]" />
              <span>Complies with Federal FFIEC, model risk, and GDPR privacy directives.</span>
            </div>
            
            <button
              onClick={onClose}
              className="w-full sm:w-auto px-5 py-2 rounded-lg font-mono text-xs font-extrabold uppercase tracking-wide bg-[#0F1E35] text-[#2DD4BF] border border-[#2DD4BF]/25 hover:border-[#2DD4BF]/55 shadow-[0_0_12px_rgba(45,212,191,0.05)] cursor-pointer select-none"
            >
              Close Ledger Sheets ➔
            </button>
          </div>

        </motion.div>

      </div>
    </AnimatePresence>
  );
}
