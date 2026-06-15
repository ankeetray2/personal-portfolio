/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from "react";
import { motion } from "motion/react";
import { DOMAINS } from "../lib/data";
import { Building2, Landmark, Brain, Link2, Network, Factory } from "lucide-react";

const iconMap: Record<string, React.ReactNode> = {
  Building2: <Building2 className="w-5 h-5 text-apricot-accent" />,
  Landmark: <Landmark className="w-5 h-5 text-apricot-accent" />,
  Brain: <Brain className="w-5 h-5 text-apricot-accent" />,
  Link2: <Link2 className="w-5 h-5 text-apricot-accent" />,
  Network: <Network className="w-5 h-5 text-apricot-accent" />,
  Factory: <Factory className="w-5 h-5 text-apricot-accent" />
};

export default function Domains() {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.06
      }
    }
  };

  const cardVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.5, ease: "easeOut" }
    }
  };

  return (
    <section
      id="domains"
      className="bg-apricot-bg py-24 relative overflow-hidden"
    >
      <div className="max-w-7xl mx-auto px-6">
        
        {/* Section Header */}
        <div className="flex flex-col items-center text-center mb-16">
          <span className="font-mono text-[10px] font-bold text-apricot-accent tracking-[0.25em] uppercase">
            [ SYSTEM VERTICAL ANALYSIS REGISTER ]
          </span>
          <h2 
            className="font-serif italic font-medium text-apricot-text mt-3"
            style={{ fontSize: "clamp(28px, 5vw, 48px)", lineHeight: "1.15" }}
          >
            Core Engineering Verticals & Domains
          </h2>
          <div className="w-12 h-px bg-apricot-border mt-4"></div>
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
              whileHover={{ y: -4, borderColor: "#B8436E" }}
              className="premium-card p-6 flex flex-col justify-between text-left h-full border border-apricot-border bg-apricot-card relative overflow-hidden group min-w-0"
              style={{ wordBreak: "break-word" }}
            >
              <div>
                <div className="flex items-center justify-between w-full mb-6">
                  <div className="w-10 h-10 rounded bg-apricot-secondary flex items-center justify-center border border-apricot-border">
                    {iconMap[domain.icon]}
                  </div>
                  {/* Small absolute indicator dot */}
                  <div className="w-1.5 h-1.5 rounded-full bg-apricot-accent"></div>
                </div>

                <h3 className="font-sans font-bold text-base text-apricot-text mb-3">
                  {domain.title}
                </h3>

                <p className="font-sans text-xs sm:text-sm text-apricot-text-muted leading-relaxed mb-6 line-clamp-3 hover:line-clamp-none transition-all duration-300">
                  {domain.desc}
                </p>
              </div>

              {/* Tags block */}
              <div className="flex flex-wrap gap-1.5 mt-auto border-t border-apricot-border pt-4">
                {domain.tags.map((tag) => (
                  <span
                    key={tag}
                    className="font-mono text-[10px] text-apricot-text-muted bg-apricot-secondary border border-apricot-border hover:text-apricot-text hover:border-apricot-accent rounded px-2.5 py-0.5 transition-colors duration-200"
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
