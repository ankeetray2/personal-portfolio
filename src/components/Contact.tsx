/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from "react";
import { motion } from "motion/react";
import { Mail, Linkedin, Github, Twitter, Instagram, CornerDownRight } from "lucide-react";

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

export default function Contact() {
  const contacts = [
    {
      icon: <Mail className="w-5 h-5 text-apricot-accent" />,
      label: "Email Protocol",
      value: "ankitsharma706contact@gmail.com",
      href: "mailto:ankitsharma706contact@gmail.com"
    },
    {
      icon: <Linkedin className="w-5 h-5 text-apricot-accent" />,
      label: "LinkedIn Professional",
      value: "in/ankitsharma706",
      href: "https://www.linkedin.com/in/ankitsharma706/"
    },
    {
      icon: <Github className="w-5 h-5 text-apricot-accent" />,
      label: "GitHub Source Archive",
      value: "ankitsharma706",
      href: "https://github.com/ankitsharma706"
    },
    {
      icon: <Twitter className="w-5 h-5 text-apricot-accent" />,
      label: "X (Twitter) Channel",
      value: "@ankit_sharma708",
      href: "https://x.com/ankit_sharma708"
    },
    {
      icon: <Instagram className="w-5 h-5 text-apricot-accent" />,
      label: "Instagram Presence",
      value: "@oxitasm",
      href: "https://www.instagram.com/oxitasm/"
    },
    {
      icon: <DiscordIcon className="text-apricot-accent" />,
      label: "Discord Server",
      value: "ankitsharma708",
      href: "https://discord.com/users/7786"
    }
  ];

  return (
    <section
      id="contact"
      className="bg-apricot-bg py-24 relative border-t border-apricot-border"
    >
      <div className="max-w-7xl mx-auto px-6 flex flex-col items-center justify-center text-center">
        
        {/* Core title */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6, ease: "easeOut" }}
          className="max-w-2xl select-none"
        >
          <span className="font-mono text-[10px] font-bold text-apricot-accent tracking-[0.25em] uppercase">
            [ OUTBOUND INTERACTION INTERLINK ]
          </span>
          <h2 
            className="font-serif italic font-medium text-apricot-text mt-4 tracking-tight"
            style={{ fontSize: "clamp(28px, 5vw, 48px)", lineHeight: "1.15" }}
          >
            Let's Build Something <br />
            <span className="text-apricot-accent font-roman">
              That Endures.
            </span>
          </h2>

          <p className="font-sans text-base sm:text-lg text-apricot-text-muted mt-6 leading-relaxed max-w-xl mx-auto">
            Open to founding engineer positions, infrastructure architecture roles, 
            technical co-founder discussions, and high-concurrency software designs.
          </p>
        </motion.div>

        {/* Dynamic 6 columns grid of social panels */}
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4 sm:gap-6 w-full max-w-7xl mt-16 font-sans">
          {contacts.map((c, idx) => (
            <motion.a
              key={idx}
              href={c.href}
              target="_blank"
              rel="noopener noreferrer"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-80px" }}
              transition={{ delay: idx * 0.08, duration: 0.5 }}
              whileHover={{ y: -4, borderColor: "#B8436E" }}
              className="premium-card p-4 sm:p-5.5 flex flex-col items-start border border-apricot-border bg-apricot-card rounded relative group text-left outline-none focus:ring-1"
            >
              {/* Box core icon */}
              <div className="w-9 h-9 rounded bg-apricot-secondary border border-apricot-border flex items-center justify-center mb-5">
                {c.icon}
              </div>

              {/* Title category */}
              <span className="font-mono text-[9px] text-apricot-text-dim uppercase font-bold">
                {c.label}
              </span>

              {/* Value entry with break-all, overflow-wrap, hyphens */}
              <span 
                className="text-xs sm:text-sm font-bold text-apricot-text group-hover:text-apricot-accent mt-1 transition-colors block w-full select-text"
                style={{ wordBreak: "break-all", overflowWrap: "break-word", hyphens: "auto" }}
              >
                {c.value}
              </span>

              {/* Link guide bottom indicator */}
              <div className="flex items-center gap-1.5 font-mono text-[9px] text-apricot-accent group-hover:text-apricot-text mt-4 transition-colors select-none">
                <span>CONNECT SECURELY</span>
                <CornerDownRight className="w-3 h-3 group-hover:translate-x-0.5 transition-transform" />
              </div>

            </motion.a>
          ))}
        </div>

        {/* Active status pill */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          className="mt-16 flex items-center gap-2.5 bg-apricot-card border border-apricot-border px-5 py-2.5 rounded shadow-sm select-text"
        >
          <span className="relative flex h-2.5 w-2.5 shrink-0">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
            <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-emerald-500"></span>
          </span>
          <span className="font-mono text-[10px] text-apricot-text font-bold uppercase tracking-wider">
            Available for Select Collaborations — 2026
          </span>
        </motion.div>

      </div>
    </section>
  );
}
