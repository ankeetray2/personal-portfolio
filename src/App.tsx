/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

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

export default function App() {
  return (
    <div className="relative min-h-screen bg-[#050A14] overflow-x-hidden font-sans text-[#E8F4FD] antialiased">
      
      {/* Nav Header */}
      <Nav />

      {/* Sections Array */}
      <main id="main-studio-dashboard">
        {/* Section 1 - Ambient Hero & Constellation Grid */}
        <Hero />

        {/* Strategic Collaboration Partners Marquee */}
        <CollaborationMarquee />

        {/* Live Multi-Persona Review Board Audits Grid */}
        <ReviewBoard />

        {/* Section 2 - Core Beliefs Systems & Philosophy */}
        <Mission />

        {/* Section 3 - Target Research Domains Verticals */}
        <Domains />

        {/* Section 4 - Projects Catalogue & Interactive AI Generation Labs */}
        <Projects />

        {/* Section 4.5 - Engineering Log & Interactive Incident Registries */}
        <EngineeringLog />

        {/* Section 5 - Network Architecture Maps & SVGs */}
        <Architecture />

        {/* Section 6 - Multi-Year Development Timeline */}
        <Timeline />

        {/* Section 7 - Academic Publication & Reading Index */}
        <Research />

        {/* Section 8 - Native Animation Metrics Display */}
        <Metrics />

        {/* Section 9 - Complete Technology Stacks & Badges */}
        <TechStack />

        {/* Section 10 - Editorial Manifesto & Futuristic Vision Cards */}
        <Vision />

        {/* Section 11 - Outreach Forms, Social Matrices & Status Indicators */}
        <Contact />
      </main>

      {/* Layout footer credit benchmarks */}
      <Footer />

    </div>
  );
}
