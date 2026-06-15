/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { motion } from "motion/react";
import { Zap, ShieldAlert, Globe, Star } from "lucide-react";

export default function Vision() {
  const theses = [
    {
      icon: <Zap className="w-5 h-5 text-[#2DD4BF]" />,
      title: "AI & Physical Infrastructure",
      desc: "Embedding autonomous intelligence into city transit loops, regional steel factories, and cargo supply lines — not just visual sandbox software. The next design frontier lies in physical, embedded systems."
    },
    {
      icon: <ShieldAlert className="w-5 h-5 text-[#4A9EBF]" />,
      title: "Compliant DeFi for Everyone",
      desc: "The next billion users of global capital channels will never open a traditional checking account. They will authorize an API. I am building that transactional layer, meeting compliance checks first."
    },
    {
      icon: <Globe className="w-5 h-5 text-[#7BA7BC]" />,
      title: "Sovereign Digital Identity",
      desc: "Every human deserves a fully compiled, verifiable cryptographic credentials file. From contract workers in industrial yards to compliance targets in Texas, with zero external server storage required."
    }
  ];

  return (
    <section
      id="vision"
      className="bg-[#050A14] py-24 relative overflow-hidden"
    >
      <div className="max-w-7xl mx-auto px-6">
        
        {/* Massive pull quote */}
        <div className="max-w-3xl mx-auto flex flex-col items-center justify-center text-center mb-10">
          
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.7, ease: "easeOut" }}
          >
            <h2 className="font-syne font-extrabold text-[#E8F4FD] text-2xl sm:text-4xl leading-[1.25] max-w-2xl mx-auto">
              "The next decade belongs to engineers who can speak the language of both silicon and society."
            </h2>
          </motion.div>

          <span className="font-mono text-xs sm:text-sm text-[#3D6478] uppercase mt-5 block tracking-widest">
            — ANKIT SHARMA
          </span>

          {/* Minimal dividing segment */}
          <div className="w-16 h-[1px] bg-[#4A9EBF]/30 my-12 rounded"></div>

        </div>

        {/* 3 columns map of vision boards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mt-6">
          {theses.map((thesis, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.5, delay: idx * 0.1, ease: "easeOut" }}
              whileHover={{ y: -3 }}
              className="glass-panel p-6 text-left flex flex-col items-start border border-[#1A3A5C]/40 bg-[#0F1E35]/30 backdrop-blur-xl"
            >
              <div className="w-9 h-9 rounded-lg bg-[#050A14] border border-[#1A3A5C]/50 flex items-center justify-center mb-5">
                {thesis.icon}
              </div>

              <h3 className="font-syne font-extrabold text-[#E8F4FD] text-base uppercase tracking-wider mb-2">
                {thesis.title}
              </h3>

              <p className="font-sans text-xs sm:text-sm text-[#7BA7BC] leading-relaxed">
                {thesis.desc}
              </p>
            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
}
