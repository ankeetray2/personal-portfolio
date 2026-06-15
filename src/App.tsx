/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from "react";
import Nav from "./components/Nav";
import Hero from "./components/Hero";
import CollaborationMarquee from "./components/CollaborationMarquee";
import ReviewBoard from "./components/ReviewBoard";
import Mission from "./components/Mission";
import Domains from "./components/Domains";
import Projects from "./components/Projects";
import EngineeringLog from "./components/EngineeringLog";
import Architecture from "./components/Architecture";
import Timeline from "./components/Timeline";
import Research from "./components/Research";
import Metrics from "./components/Metrics";
import TechStack from "./components/TechStack";
import Vision from "./components/Vision";
import Contact from "./components/Contact";
import Footer from "./components/Footer";
import SiteMap from "./components/SiteMap";
import VercelAnalytics from "./components/VercelAnalytics";
import ScrollReveal from "./components/ScrollReveal";
import { Map } from "lucide-react";

export default function App() {
  const [readingProgress, setReadingProgress] = useState(0);
  const [activeSegment, setActiveSegment] = useState<string | null>(null);
  const [siteMapOpen, setSiteMapOpen] = useState(false);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      // Ignore keypresses if the focus is inside an input, select, or textarea
      const target = e.target as HTMLElement;
      if (
        target.tagName === "INPUT" ||
        target.tagName === "TEXTAREA" ||
        target.tagName === "SELECT" ||
        target.isContentEditable
      ) {
        return;
      }

      if (e.key === "m" || e.key === "M") {
        e.preventDefault();
        setSiteMapOpen(prev => !prev);
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => {
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, []);

  useEffect(() => {
    const handleScroll = () => {
      const projectsEl = document.getElementById("projects");
      const engineeringLogEl = document.getElementById("engineering-log");

      if (!projectsEl || !engineeringLogEl) return;

      const projectsRect = projectsEl.getBoundingClientRect();
      const engineeringLogRect = engineeringLogEl.getBoundingClientRect();

      // Find the absolute top and bottom coordinates relative to the page document
      const docScrollTop = window.scrollY || document.documentElement.scrollTop;
      const startY = docScrollTop + projectsRect.top;
      const endY = docScrollTop + engineeringLogRect.bottom;

      const currentScroll = docScrollTop;
      const viewportHeight = window.innerHeight;

      // Check if we are inside the reading window
      if (currentScroll < startY) {
        setReadingProgress(0);
        setActiveSegment(null);
      } else if (currentScroll > endY - viewportHeight) {
        setReadingProgress(100);
        setActiveSegment("Completed");
      } else {
        const totalReadingHeight = endY - startY - viewportHeight;
        const progress = ((currentScroll - startY) / totalReadingHeight) * 100;
        setReadingProgress(Math.min(100, Math.max(0, progress)));

        // Determine which segment the user is currently looking at
        if (projectsRect.bottom > viewportHeight / 2) {
          setActiveSegment("Case Studies");
        } else {
          setActiveSegment("Engineering Journal");
        }
      }
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    window.addEventListener("resize", handleScroll, { passive: true });
    // Trigger initial calculation
    setTimeout(handleScroll, 100);

    return () => {
      window.removeEventListener("scroll", handleScroll);
      window.removeEventListener("resize", handleScroll);
    };
  }, []);

  return (
    <div className="relative min-h-screen bg-apricot-bg overflow-x-hidden font-sans text-apricot-text antialiased">
      
      {/* Slim Dynamic Reading Depth Progress Bar */}
      <div 
        className="fixed top-0 left-0 h-[2.5px] bg-[#B8436E] z-50 transition-all duration-100 ease-out"
        style={{ width: `${readingProgress}%` }}
      />

      {/* Embedded Mini Section Track Indicator pill (Floating top-right below nav) */}
      {activeSegment && (
        <div className="fixed top-5 right-6 z-40 bg-[#FFFDF9] border border-apricot-border/80 p-1.5 px-3 rounded font-mono text-[8.5px] font-bold text-[#B8436E] uppercase tracking-widest shadow-sm select-none transition-all duration-300 pointer-events-none md:flex hidden items-center gap-1.5 animate-fadeIn">
          <span className="w-1.5 h-1.5 rounded-full bg-[#B8436E] animate-pulse" />
          <span>READING DEPTH: {Math.round(readingProgress)}% · {activeSegment}</span>
        </div>
      )}

      {/* Nav Header */}
      <Nav />

      {/* Sections Array */}
      <main id="main-studio-dashboard">
        {/* Section 1 - Ambient Hero & Constellation Grid */}
        <Hero />

        {/* Strategic Collaboration Partners Marquee */}
        <ScrollReveal duration={0.6}>
          <CollaborationMarquee />
        </ScrollReveal>

        {/* Live Multi-Persona Review Board Audits Grid */}
        <ScrollReveal>
          <ReviewBoard />
        </ScrollReveal>

        {/* Section 2 - Core Beliefs Systems & Philosophy */}
        <ScrollReveal>
          <Mission />
        </ScrollReveal>

        {/* Section 3 - Target Research Domains Verticals */}
        <ScrollReveal>
          <Domains />
        </ScrollReveal>

        {/* Section 4 - Projects Catalogue & Interactive AI Generation Labs */}
        <ScrollReveal>
          <Projects />
        </ScrollReveal>

        {/* Section 4.5 - Engineering Log & Interactive Incident Registries */}
        <ScrollReveal>
          <EngineeringLog />
        </ScrollReveal>

        {/* Section 5 - Network Architecture Maps & SVGs */}
        <ScrollReveal>
          <Architecture />
        </ScrollReveal>

        {/* Section 6 - Multi-Year Development Timeline */}
        <ScrollReveal>
          <Timeline />
        </ScrollReveal>

        {/* Section 7 - Academic Publication & Reading Index */}
        <ScrollReveal>
          <Research />
        </ScrollReveal>

        {/* Section 8 - Native Animation Metrics Display */}
        <ScrollReveal>
          <Metrics />
        </ScrollReveal>

        {/* Section 9 - Complete Technology Stacks & Badges */}
        <ScrollReveal>
          <TechStack />
        </ScrollReveal>

        {/* Section 10 - Editorial Manifesto & Futuristic Vision Cards */}
        <ScrollReveal>
          <Vision />
        </ScrollReveal>

        {/* Section 11 - Outreach Forms, Social Matrices & Status Indicators */}
        <ScrollReveal>
          <Contact />
        </ScrollReveal>
      </main>

      {/* Layout footer credit benchmarks */}
      <Footer />

      {/* Interactive, keyboard-discoverable Floating Site Map Indicator and Launcher */}
      <button 
        onClick={() => setSiteMapOpen(true)}
        className="fixed bottom-6 right-6 z-40 bg-[#FFFDF9] hover:bg-[#F3EBE0] border border-apricot-border/80 p-2.5 px-4 rounded shadow-md cursor-pointer hover:border-[#B8436E]/40 hover:shadow-lg transition-all duration-300 md:flex hidden items-center gap-2 group text-left select-none outline-none focus:ring-1 focus:ring-[#B8436E]"
        aria-label="Open Site Map"
        title="Shortcut: M"
      >
        <Map className="w-4 h-4 text-[#B8436E] group-hover:rotate-6 transition-transform" />
        <div className="flex flex-col">
          <span className="font-mono text-[8.5px] font-bold text-[#8C7A6B] leading-[1]">NAVIGATION REGISTRY</span>
          <span className="font-mono text-[9.5px] font-extrabold text-[#B8436E] tracking-wider mt-0.5 uppercase leading-[1]">PRESS [ M ] KEY</span>
        </div>
      </button>

      {/* Touch-friendly trigger for mobile screens */}
      <button 
        onClick={() => setSiteMapOpen(true)}
        className="fixed bottom-5 right-5 z-40 md:hidden flex w-11 h-11 rounded-full bg-[#B8436E] text-white shadow-lg items-center justify-center cursor-pointer hover:bg-[#A3345E] transition-all"
        aria-label="Open Navigation Index Map"
      >
        <Map className="w-5 h-5 text-white" />
      </button>

      {/* Full-screen keyboard interactive Portal Overlay */}
      <SiteMap isOpen={siteMapOpen} onClose={() => setSiteMapOpen(false)} />

      {/* Vercel Web Analytics tracker & widget controller */}
      <VercelAnalytics />

    </div>
  );
}
