/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { motion } from "motion/react";
import { RESEARCH } from "../lib/data";
import { BookOpen } from "lucide-react";

export default function Research() {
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
    hidden: { opacity: 0, y: 25 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.5, ease: "easeOut" }
    }
  };

  return (
    <section
      id="research"
      className="bg-apricot-secondary py-24 relative overflow-hidden"
    >
      <div className="max-w-7xl mx-auto px-6">
        
        {/* Section Header */}
        <div className="flex flex-col items-center text-center mb-16 select-none">
          <span className="font-mono text-[11px] font-bold text-apricot-accent tracking-[0.25em] uppercase">
            // MATHEMATICAL & SYSTEMS CORE
          </span>
          <h2 
            className="font-serif italic font-medium text-apricot-text mt-3"
            style={{ fontSize: "clamp(28px, 5vw, 48px)", lineHeight: "1.15" }}
          >
            What I Study to Build Better.
          </h2>
          <hr className="w-12 h-px border-none bg-apricot-border mt-4 mx-auto" />
        </div>

        {/* 3-Column Grid */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
        >
          {RESEARCH.map((card, index) => (
            <motion.div
              key={index}
              variants={cardVariants}
              whileHover={{ y: -4, borderColor: "#B8436E" }}
              className="premium-card p-6 flex flex-col justify-between text-left h-full border border-apricot-border border-l-2 border-l-apricot-accent bg-apricot-card rounded transition-all duration-300 min-w-0"
              style={{ wordBreak: "break-word" }}
            >
              <div>
                {/* Category block */}
                <div className="flex items-center justify-between font-mono text-[10px] tracking-wider mb-4">
                  <span className="text-apricot-accent font-bold uppercase">
                    {card.category}
                  </span>
                  <BookOpen className="w-3.5 h-3.5 text-apricot-text-dim" />
                </div>

                {/* Title */}
                <h3 className="font-serif font-bold text-apricot-text text-lg leading-snug">
                  {card.title}
                </h3>

                {/* Optional Note excerpt italicized review */}
                <p className="font-sans text-xs sm:text-sm text-apricot-text-muted mt-3.5 leading-relaxed italic border-t border-apricot-border/40 pt-3">
                  "{card.note}"
                </p>
              </div>

              {/* Source bottom */}
              <div className="font-mono text-[10px] text-apricot-text-dim mt-6 flex items-center gap-1 uppercase tracking-wider">
                <span>AUTHOR:</span>
                <span className="text-apricot-text font-medium">{card.source}</span>
              </div>

            </motion.div>
          ))}
        </motion.div>

      </div>
    </section>
  );
}
