/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useEffect, useRef } from "react";
import { motion, AnimatePresence } from "motion/react";
import { X, Github, Linkedin, Twitter, Instagram } from "lucide-react";

// Inline Discord brand SVG icon for bulletproof dependency hygiene
const DiscordIcon = (props: React.SVGProps<SVGSVGElement>) => (
  <svg
    viewBox="0 0 24 24"
    fill="currentColor"
    className={props.className}
    style={{ width: "1.25rem", height: "1.25rem" }}
  >
    <path d="M20.317 4.37a19.791 19.791 0 0 0-4.885-1.515a.074.074 0 0 0-.079.037c-.21.375-.444.864-.608 1.25a18.27 18.27 0 0 0-5.487 0a12.64 12.64 0 0 0-.617-1.25a.077.077 0 0 0-.079-.037A19.736 19.736 0 0 0 3.677 4.37a.07.07 0 0 0-.032.027C.533 9.046-.32 13.58.099 18.057a.082.082 0 0 0 .031.057a19.9 19.9 0 0 0 5.993 3.03a.078.078 0 0 0 .084-.028a14.09 14.09 0 0 0 1.226-1.994a.076.076 0 0 0-.041-.106a13.107 13.107 0 0 1-1.873-.894a.077.077 0 0 1-.008-.128a10.2 10.2 0 0 0 .372-.292a.074.074 0 0 1 .077-.01c3.92 1.793 8.18 1.793 12.061 0a.074.074 0 0 1 .078.009c.12.099.244.19.372.292a.077.077 0 0 1-.006.127a12.299 12.299 0 0 1-1.873.894a.077.077 0 0 0-.041.107c.36.698.772 1.362 1.225 1.993a.076.076 0 0 0 .084.028a19.839 19.839 0 0 0 6.002-3.03a.077.077 0 0 0 .032-.054c.5-5.177-.838-9.674-3.549-13.66a.061.061 0 0 0-.031-.03zM8.02 15.33c-1.183 0-2.157-1.085-2.157-2.419c0-1.333.956-2.419 2.156-2.419c1.21 0 2.176 1.096 2.157 2.42c0 1.333-.956 2.418-2.156 2.418zm7.975 0c-1.183 0-2.157-1.085-2.157-2.419c0-1.333.955-2.419 2.156-2.419c1.21 0 2.176 1.096 2.157 2.42c0 1.333-.946 2.418-2.156 2.418z"/>
  </svg>
);

interface MobileMenuProps {
  isOpen: boolean;
  setIsOpen: (isOpen: boolean) => void;
  navLinks: { label: string; href: string }[];
}

export default function MobileMenu({ isOpen, setIsOpen, navLinks }: MobileMenuProps) {
  const closeButtonRef = useRef<HTMLButtonElement | null>(null);
  const menuRef = useRef<HTMLDivElement | null>(null);

  // Body scroll lock
  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [isOpen]);

  // Escape key close & focus trap
  useEffect(() => {
    if (!isOpen) return;

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setIsOpen(false);
      }
      
      // Basic focus trap inside the menu
      if (e.key === "Tab" && menuRef.current) {
        const focusableElements = menuRef.current.querySelectorAll(
          'a[href], button:not([disabled])'
        );
        const firstElement = focusableElements[0] as HTMLElement;
        const lastElement = focusableElements[focusableElements.length - 1] as HTMLElement;

        if (e.shiftKey) {
          if (document.activeElement === firstElement) {
            lastElement.focus();
            e.preventDefault();
          }
        } else {
          if (document.activeElement === lastElement) {
            firstElement.focus();
            e.preventDefault();
          }
        }
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    
    // Set initial focus to the close button or first link
    setTimeout(() => {
      closeButtonRef.current?.focus();
    }, 100);

    return () => {
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [isOpen, setIsOpen]);

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          id="mobile-menu"
          role="dialog"
          aria-modal="true"
          aria-label="Navigation menu"
          ref={menuRef}
          initial={{ x: "100%" }}
          animate={{ x: 0 }}
          exit={{ x: "100%" }}
          transition={{ duration: 0.3, ease: [0.25, 0.46, 0.45, 0.94] }}
          className="fixed inset-0 z-[100] bg-[#FEFCF8] flex flex-col justify-between p-6 overflow-y-auto"
        >
          {/* Header row in mobile menu overlay */}
          <div className="flex items-center justify-between h-14 border-b border-[#E0D0BE] pb-2 select-none">
            <span className="font-serif font-bold text-lg tracking-tight text-[#1E1610]">
              Ankit Sharma
            </span>
            <button
              ref={closeButtonRef}
              onClick={() => setIsOpen(false)}
              className="flex justify-center items-center w-11 h-11 text-[#1E1610] hover:text-[#B8436E] focus-visible:outline-2 focus-visible:outline-[#B8436E] transition-colors cursor-pointer"
              aria-label="Close navigation menu"
            >
              <X className="w-6 h-6" />
            </button>
          </div>

          {/* Nav Links */}
          <div className="flex flex-col items-center justify-center my-auto py-8">
            {navLinks.map((link, i) => (
              <motion.a
                key={link.label}
                href={link.href}
                onClick={() => setIsOpen(false)}
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.05 + 0.1 }}
                className="font-serif italic text-[32px] font-light text-[#1E1610] py-5 border-b border-[#E0D0BE] w-full text-center hover:text-[#B8436E] transition-colors focus-visible:outline-2 focus-visible:outline-[#B8436E]"
              >
                {link.label}
              </motion.a>
            ))}
          </div>

          {/* Footer of the mobile menu overlay */}
          <div className="border-t border-[#E0D0BE] pt-6 flex flex-col items-center gap-4">
            <a
              href="mailto:ankitwhatsapps@gmail.com"
              className="font-mono text-xs text-[#7A6A5E] hover:text-[#B8436E] transition-colors break-all"
            >
              ankitwhatsapps@gmail.com
            </a>
            
            {/* Social Icons row */}
            <div className="flex items-center gap-6 mt-2">
              <a 
                href="https://github.com/ankitsharma706" 
                target="_blank" 
                rel="noreferrer noopener"
                className="w-11 h-11 flex items-center justify-center border border-[#E0D0BE] rounded-full text-[#7A6A5E] hover:text-[#B8436E] hover:border-[#B8436E] transition-colors"
                aria-label="GitHub Profile"
              >
                <Github className="w-5 h-5" />
              </a>
              <a 
                href="https://linkedin.com/in/ankit-sharma-bhubaneswar" 
                target="_blank" 
                rel="noreferrer noopener"
                className="w-11 h-11 flex items-center justify-center border border-[#E0D0BE] rounded-full text-[#7A6A5E] hover:text-[#B8436E] hover:border-[#B8436E] transition-colors"
                aria-label="LinkedIn Profile"
              >
                <Linkedin className="w-5 h-5" />
              </a>
              <a 
                href="https://twitter.com" 
                target="_blank" 
                rel="noreferrer noopener"
                className="w-11 h-11 flex items-center justify-center border border-[#E0D0BE] rounded-full text-[#7A6A5E] hover:text-[#B8436E] hover:border-[#B8436E] transition-colors"
                aria-label="Twitter Profile"
              >
                <Twitter className="w-5 h-5" />
              </a>
              <a 
                href="https://www.instagram.com/oxitasm/" 
                target="_blank" 
                rel="noreferrer noopener"
                className="w-11 h-11 flex items-center justify-center border border-[#E0D0BE] rounded-full text-[#7A6A5E] hover:text-[#B8436E] hover:border-[#B8436E] transition-colors"
                aria-label="Instagram Profile"
              >
                <Instagram className="w-5 h-5" />
              </a>
              <a 
                href="https://discord.com/users/7786" 
                target="_blank" 
                rel="noreferrer noopener"
                className="w-11 h-11 flex items-center justify-center border border-[#E0D0BE] rounded-full text-[#7A6A5E] hover:text-[#B8436E] hover:border-[#B8436E] transition-colors"
                aria-label="Discord Profile"
              >
                <DiscordIcon className="w-5 h-5 text-current" />
              </a>
            </div>
            
            <div className="text-[9px] font-mono text-[#B0A090] uppercase tracking-[0.16em] mt-2 select-none">
              LATENCY ACCELERATOR · BHUBANESWAR
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
