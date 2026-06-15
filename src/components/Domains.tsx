/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from "react";
import { motion } from "motion/react";
import { DOMAINS } from "../lib/data";
import { Building2, Landmark, Brain, Link2, Network, Factory } from "lucide-react";

const iconMap: Record<string, React.ReactNode> = {
  Building2: <Building2 className="w-5 h-5 text-[#4A9EBF]" />,
  Landmark: <Landmark className="w-5 h-5 text-[#2DD4BF]" />,
  Brain: <Brain className="w-5 h-5 text-[#7BA7BC]" />,
  Link2: <Link2 className="w-5 h-5 text-[#4A9EBF]" />,
  Network: <Network className="w-5 h-5 text-[#2DD4BF]" />,
  Factory: <Factory className="w-5 h-5 text-[#7BA7BC]" />
};

export default function Domains() {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.08
      }
    }
  };

  const cardVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.5, ease: "easeOut" }
    }
  };

  return (
    <section
      id="domains"
      className="bg-[#050A14] py-24 relative overflow-hidden"
    >
      <div className="max-w-7xl mx-auto px-6">
        
        {/* Section Header */}
        <div className="flex flex-col items-center text-center mb-16">
          <span className="font-mono text-[11px] font-bold text-[#4A9EBF] tracking-[0.25em] uppercase">
            // SPECIALIZED DISCIPLINES
          </span>
          <h2 className="font-syne font-extrabold text-[#E8F4FD] text-3xl sm:text-4xl mt-3">
            Six Verticals. One Engineer.
          </h2>
          <div className="w-12 h-0.5 bg-[#4A9EBF]/40 mt-4 rounded"></div>
        </div>

        {/* 3x2 Grid */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
        >
          {DOMAINS.map((domain, index) => (
            <motion.div
              key={index}
              variants={cardVariants}
              whileHover={{ y: -5, borderColor: `${domain.color}80` }}
              className="glass-panel p-6 flex flex-col justify-between text-left h-full border border-[#1A3A5C]/40 bg-[#0F1E35]/40 backdrop-blur-xl relative overflow-hidden group"
            >
              {/* Subtle top light effect */}
              <div
                className="absolute top-0 left-0 w-full h-[2px] transition-opacity duration-300 opacity-60 group-hover:opacity-100"
                style={{
                  background: `linear-gradient(90deg, transparent, ${domain.color}, transparent)`
                }}
              ></div>

              <div>
                <div className="flex items-center justify-between w-full mb-6">
                  <div className="w-10 h-10 rounded-lg bg-[#050A14] flex items-center justify-center border border-[#1A3A5C]/40">
                    {iconMap[domain.icon]}
                  </div>
                  {/* Small absolute indicator dot */}
                  <div
                    className="w-1.5 h-1.5 rounded-full animate-pulse"
                    style={{ backgroundColor: domain.color }}
                  ></div>
                </div>

                <h3 className="font-syne font-bold text-lg text-[#E8F4FD] mb-3">
                  {domain.title}
                </h3>

                <p className="font-sans text-xs sm:text-sm text-[#7BA7BC] leading-relaxed mb-6">
                  {domain.desc}
                </p>
              </div>

              {/* Tags block */}
              <div className="flex flex-wrap gap-1.5 mt-auto border-t border-[#1A3A5C]/20 pt-4">
                {domain.tags.map((tag) => (
                  <span
                    key={tag}
                    className="font-mono text-[10px] text-[#7BA7BC] bg-[#050A14] border border-[#1A3A5C]/60 hover:text-[#E8F4FD] hover:border-[#4A9EBF]/40 rounded px-2.5 py-0.5 transition-colors duration-200"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </motion.div>
          ))}
        </motion.div>

      </div>
    </section>
  );
}
