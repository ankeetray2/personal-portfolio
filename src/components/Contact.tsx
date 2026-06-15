/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { motion } from "motion/react";
import { Mail, Linkedin, Github, Twitter, CornerDownRight } from "lucide-react";

export default function Contact() {
  const contacts = [
    {
      icon: <Mail className="w-5 h-5 text-[#4A9EBF]" />,
      label: "Email Protocol",
      value: "ankitsharma706contact@gmail.com",
      href: "mailto:ankitsharma706contact@gmail.com"
    },
    {
      icon: <Linkedin className="w-5 h-5 text-[#2DD4BF]" />,
      label: "LinkedIn Networking",
      value: "in/ankitsharma706",
      href: "https://www.linkedin.com/in/ankitsharma706/"
    },
    {
      icon: <Github className="w-5 h-5 text-[#7BA7BC]" />,
      label: "GitHub Source",
      value: "ankitsharma706",
      href: "https://github.com/ankitsharma706"
    },
    {
      icon: <Twitter className="w-5 h-5 text-[#4A9EBF]" />,
      label: "X (Twitter) Feed",
      value: "@ankit_sharma708",
      href: "https://x.com/ankit_sharma708"
    }
  ];

  return (
    <section
      id="contact"
      className="bg-[#0A1628] py-24 relative border-t border-[#1A3A5C]/25"
    >
      <div className="max-w-7xl mx-auto px-6 flex flex-col items-center justify-center text-center">
        
        {/* Core title */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6, ease: "easeOut" }}
          className="max-w-2xl"
        >
          <span className="font-mono text-[11px] font-bold text-[#4A9EBF] tracking-[0.25em] uppercase">
            // METRIC TRANSITION CORE // DISCOVERY
          </span>
          <h2 className="font-syne font-extrabold text-[#E8F4FD] text-4xl sm:text-[56px] leading-[1.05] mt-4 tracking-tight">
            Let's Build Something <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#4A9EBF] via-[#2DD4BF] to-[#E8F4FD]">
              That Matters.
            </span>
          </h2>

          <p className="font-sans text-base sm:text-lg text-[#7BA7BC] mt-6 leading-relaxed">
            Open to founding engineer roles, infrastructure positions, 
            technical co-founder conversations, and serious research 
            collaborations. Not interested in typical CRUD loop sprints.
          </p>
        </motion.div>

        {/* Dynamic 4 columns grid of social panels */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 w-full max-w-5xl mt-16 font-sans">
          {contacts.map((c, idx) => (
            <motion.a
              key={idx}
              href={c.href}
              target="_blank"
              rel="noopener noreferrer"
              initial={{ opacity: 0, y: 25 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-80px" }}
              transition={{ delay: idx * 0.08, duration: 0.5 }}
              whileHover={{ y: -4, borderColor: "rgba(45, 212, 191, 0.5)" }}
              className="glass-panel p-5.5 flex flex-col items-start border border-[#1A3A5C]/40 bg-[#0F1E35]/40 backdrop-blur-xl relative group text-left outline-none focus:ring-1"
            >
              {/* Box core icon */}
              <div className="w-9 h-9 rounded-lg bg-[#050A14] border border-[#1A3A5C]/60 flex items-center justify-center mb-5">
                {c.icon}
              </div>

              {/* Title category */}
              <span className="font-mono text-[10px] text-[#3D6478] uppercase font-bold">
                {c.label}
              </span>

              {/* Value entry */}
              <span className="text-sm font-bold text-[#E8F4FD] group-hover:text-[#2DD4BF] mt-1 transition-colors block text-ellipsis overflow-hidden w-full break-all">
                {c.value}
              </span>

              {/* Link guide bottom indicator */}
              <div className="flex items-center gap-1.5 font-mono text-[9px] text-[#4A9EBF] group-hover:text-[#E8F4FD] mt-4 transition-colors">
                <span>CONNECT CODE</span>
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
          className="mt-16 flex items-center gap-2.5 bg-[#0F1E35] border border-[#1A3A5C] px-5 py-2.5 rounded-full backdrop-blur-md select-text"
        >
          <span className="relative flex h-2.5 w-2.5 shrink-0">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
            <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-emerald-500"></span>
          </span>
          <span className="font-mono text-xs text-[#E8F4FD] font-semibold">
            Available for new opportunities — 2025
          </span>
        </motion.div>

      </div>
    </section>
  );
}
