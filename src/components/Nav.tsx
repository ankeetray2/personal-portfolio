/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Menu, X, ArrowUpRight } from "lucide-react";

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

  return (
    <>
      <nav
        id="top-nav"
        className={`fixed top-0 left-0 w-full z-50 transition-all duration-300 ${
          isScrolled
            ? "bg-[#050A14]/80 backdrop-blur-xl border-b border-[#1A3A5C]/40 py-4"
            : "bg-transparent border-b border-transparent py-6"
        }`}
      >
        <div className="max-w-7xl mx-auto px-6 flex items-center justify-between">
          {/* Logo / Name */}
          <a
            href="#"
            className="font-syne font-bold text-base tracking-tight text-[#E8F4FD] transition-colors hover:text-[#4A9EBF] focus-ring rounded"
          >
            Ankit Sharma
          </a>

          {/* Desktop Nav Items */}
          <div className="hidden md:flex items-center gap-8">
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="relative font-sans text-sm text-[#7BA7BC] hover:text-[#E8F4FD] transition-colors py-1 duration-200 focus-ring rounded"
                onMouseEnter={() => setHoveredLink(link.href)}
                onMouseLeave={() => setHoveredLink(null)}
              >
                {link.label}
                {hoveredLink === link.href && (
                  <motion.span
                    layoutId="nav-underline"
                    className="absolute bottom-0 left-0 w-full h-[2px] bg-[#4A9EBF]"
                    transition={{ type: "spring", stiffness: 300, damping: 30 }}
                  />
                )}
              </a>
            ))}
          </div>

          {/* GitHub CTA Web */}
          <div className="hidden md:block">
            <a
              href="https://github.com/ankitsharma706"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-1 font-mono text-xs text-[#E8F4FD] bg-[#0F1E35] hover:bg-[#1A3A5C] px-4 py-2 border border-[#1A3A5C] hover:border-[#4A9EBF] rounded-lg transition-all focus-ring"
            >
              GitHub <ArrowUpRight className="w-3.5 h-3.5 text-[#4A9EBF]" />
            </a>
          </div>

          {/* Hamburger trigger */}
          <button
            id="mobile-menu-toggle"
            aria-label="Toggle navigation menu"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="md:hidden text-[#7BA7BC] hover:text-[#E8F4FD] hover:bg-[#0F1E35] p-2 rounded-lg transition-colors focus-ring"
          >
            {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </nav>

      {/* Mobile Menu Fullscreen Overlay */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            id="mobile-nav-popup"
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.3, ease: "easeOut" }}
            className="fixed inset-0 top-[72px] z-40 bg-[#050A14] flex flex-col justify-between p-8 border-t border-[#1A3A5C]/40 md:hidden overflow-y-auto"
          >
            <div className="flex flex-col gap-6 mt-6">
              {navLinks.map((link, idx) => (
                <motion.a
                  key={link.href}
                  href={link.href}
                  onClick={() => setMobileMenuOpen(false)}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: idx * 0.05 }}
                  className="font-syne font-bold text-2xl text-[#E8F4FD] hover:text-[#4A9EBF] active:text-[#4A9EBF] transition-colors focus-ring"
                >
                  {link.label}
                </motion.a>
              ))}
            </div>

            <div className="flex flex-col gap-4 border-t border-[#1A3A5C]/30 pt-8 mt-12 mb-6">
              <a
                href="https://github.com/ankitsharma706"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-center gap-2 font-mono text-sm text-[#E8F4FD] bg-[#0F1E35] hover:bg-[#1A3A5C] px-5 py-3.5 border border-[#1A3A5C] rounded-xl transition-all"
              >
                Launch GitHub Workspace <ArrowUpRight className="w-4 h-4 text-[#4A9EBF]" />
              </a>

              <div className="text-center font-mono text-[10px] text-[#3D6478]">
                LATENCY ACCELERATOR · BHUBANESWAR
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
