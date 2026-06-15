/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { Mail, Linkedin, Github, Twitter, Heart } from "lucide-react";

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer
      id="bottom-footer"
      className="bg-[#050A14] py-12 border-t border-[#1A3A5C]/20 relative z-10"
    >
      <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 md:grid-cols-3 gap-8 items-center">
        
        {/* Left Column Identity */}
        <div className="flex flex-col items-start text-left md:text-left">
          <span className="font-syne font-bold text-base text-[#E8F4FD]">
            Ankit Sharma
          </span>
          <span className="font-mono text-[10px] text-[#3D6478] tracking-wider uppercase mt-1">
            Bhubaneswar & Jamshedpur, India
          </span>
        </div>

        {/* Center Column Copyright Credentials */}
        <div className="flex flex-col items-center justify-center font-mono text-[11px] text-[#3D6478] text-center gap-1">
          <span>
            © {currentYear} Ankit Sharma. All rights reserved.
          </span>
          <span className="text-[10px]">
            Built with React & Tailwind · Deployed on Cloud Run Container
          </span>
        </div>

        {/* Right Column Social Control Panel */}
        <div className="flex items-center justify-center md:justify-end gap-5">
          
          <a
            href="mailto:ankitsharma706contact@gmail.com"
            aria-label="Send direct email to Ankit Sharma"
            className="text-[#3D6478] hover:text-[#4A9EBF] transition-colors focus-ring p-1 rounded"
          >
            <Mail className="w-4 h-4" />
          </a>

          <a
            href="https://github.com/ankitsharma706"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Visit Open Source code repositories"
            className="text-[#3D6478] hover:text-[#7BA7BC] transition-colors focus-ring p-1 rounded"
          >
            <Github className="w-4 h-4" />
          </a>

          <a
            href="https://www.linkedin.com/in/ankitsharma706/"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Connect on LinkedIn professional networking"
            className="text-[#3D6478] hover:text-[#2DD4BF] transition-colors focus-ring p-1 rounded"
          >
            <Linkedin className="w-4 h-4" />
          </a>

          <a
            href="https://x.com/ankit_sharma708"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Follow technical tweets on X"
            className="text-[#3D6478] hover:text-[#4A9EBF] transition-colors focus-ring p-1 rounded"
          >
            <Twitter className="w-4 h-4" />
          </a>

        </div>

      </div>
    </footer>
  );
}
