/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, useEffect } from "react";
import { motion } from "motion/react";
import { ArrowUpRight } from "lucide-react";
import MobileMenu from "./MobileMenu";

export default function Nav() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [hoveredLink, setHoveredLink] = useState<string | null>(null);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navLinks = [
    { label: "Mission", href: "#mission" },
    { label: "Domains", href: "#domains" },
    { label: "Projects", href: "#projects" },
    { label: "Architecture", href: "#architecture" },
    { label: "Timeline", href: "#timeline" },
    { label: "Research", href: "#research" },
    { label: "Stack", href: "#stack" },
    { label: "Contact", href: "#contact" }
  ];

  // Specific 3 links for tablet layout
  const tabletLinks = [
    { label: "Work", href: "#projects" },
    { label: "Stack", href: "#stack" },
    { label: "Contact", href: "#contact" }
  ];

  return (
    <>
      <nav
        id="top-nav"
        className={`fixed top-0 left-0 w-full z-50 overflow-hidden transition-all duration-300 ${
          isScrolled
            ? "bg-apricot-bg/95 backdrop-blur-md border-b border-apricot-border h-14 sm:h-16"
            : "bg-transparent border-b border-transparent h-14 sm:h-16"
        }`}
      >
        <div className="max-w-[1280px] mx-auto w-full h-full px-5 sm:px-6 flex items-center justify-between">
          
          {/* Nav Left - Logo and optional subtitle / pill */}
          <div className="flex items-center gap-3 flex-shrink-0 whitespace-nowrap overflow-hidden">
            <a
              href="#"
              className="font-serif font-bold text-base sm:text-lg tracking-tight text-apricot-text transition-colors hover:text-apricot-accent focus-ring rounded"
            >
              Ankit Sharma
            </a>
            
            {/* Engineer · Builder subtitle: hide < 900px */}
            <span className="hidden min-[900px]:inline font-mono text-[9px] uppercase tracking-widest text-apricot-text-dim border-l border-apricot-border pl-2.5 whitespace-nowrap">
              Engineer · Builder
            </span>

            {/* "Open to Work" pill: hide < 1024px */}
            <div className="hidden lg:flex items-center gap-1.5 bg-green-50 text-[10px] text-green-700 font-mono px-2 py-0.5 rounded border border-green-200/60 uppercase tracking-wider whitespace-nowrap">
              <span className="w-1.5 h-1.5 rounded-full bg-green-500 animate-pulse" />
              Open to Work
            </div>
          </div>

          {/* Nav Center/Right - desktop and tablet links */}
          
          {/* Tablet Only Links (640px to 1023px) */}
          <div className="hidden sm:max-lg:flex items-center gap-6 whitespace-nowrap">
            {tabletLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="relative font-mono text-[11px] uppercase tracking-wider text-apricot-text-muted hover:text-apricot-text transition-colors py-1 focus-ring rounded"
              >
                {link.label}
              </a>
            ))}
          </div>

          {/* Desktop Only Links (>= 1024px) */}
          <div className="hidden lg:flex items-center gap-6 xl:gap-8 whitespace-nowrap">
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="relative font-mono text-xs uppercase tracking-wider text-apricot-text-muted hover:text-apricot-text transition-colors py-1 duration-200 focus-ring rounded"
                onMouseEnter={() => setHoveredLink(link.href)}
                onMouseLeave={() => setHoveredLink(null)}
              >
                {link.label}
                {hoveredLink === link.href && (
                  <motion.span
                    layoutId="nav-underline"
                    className="absolute bottom-0 left-0 w-full h-[1px] bg-apricot-accent"
                    transition={{ type: "spring", stiffness: 300, damping: 30 }}
                  />
                )}
              </a>
            ))}
          </div>

          {/* GitHub CTA on right - Desktop only */}
          <div className="hidden lg:block whitespace-nowrap flex-shrink-0">
            <a
              href="https://github.com/ankitsharma706"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-1 font-mono text-xs text-apricot-text bg-apricot-card hover:bg-apricot-secondary px-3.5 py-1.5 border border-apricot-border hover:border-apricot-accent rounded transition-all focus-ring"
            >
              GitHub <ArrowUpRight className="w-3.5 h-3.5 text-apricot-accent" />
            </a>
          </div>

          {/* Mobile Hamburger Menu button - Hidden on Tablet & Desktop (>= 640px) */}
          <button
            onClick={() => setMobileMenuOpen(true)}
            className="sm:hidden flex flex-col justify-center items-center w-11 h-11 gap-[5px] focus-visible:outline-2 focus-visible:outline-apricot-accent cursor-pointer"
            aria-label="Open navigation menu"
            aria-expanded={mobileMenuOpen}
          >
            <span className="w-6 h-[1.5px] bg-[#1E1610] transition-transform" />
            <span className="w-6 h-[1.5px] bg-[#1E1610] transition-transform" />
            <span className="w-6 h-[1.5px] bg-[#1E1610] transition-transform" />
          </button>
        </div>
      </nav>

      {/* Shared Mobile Menu Overlay component */}
      <MobileMenu
        isOpen={mobileMenuOpen}
        setIsOpen={setMobileMenuOpen}
        navLinks={navLinks}
      />
    </>
  );
}
