/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { motion } from "motion/react";
import { RESEARCH } from "../lib/data";
import { BookOpen, Award, Layers } from "lucide-react";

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
      className="bg-[#050A14] py-24 relative overflow-hidden"
    >
      <div className="max-w-7xl mx-auto px-6">
        
        {/* Section Header */}
        <div className="flex flex-col items-center text-center mb-16">
          <span className="font-mono text-[11px] font-bold text-[#4A9EBF] tracking-[0.25em] uppercase">
            // MATHEMATICAL & SYSTEMS CORE
          </span>
          <h2 className="font-syne font-extrabold text-[#E8F4FD] text-3xl sm:text-4xl mt-3">
            What I Study to Build Better.
          </h2>
          <div className="w-12 h-0.5 bg-[#4A9EBF]/40 mt-4 rounded"></div>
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
              whileHover={{ y: -4, borderColor: "rgba(74, 158, 191, 0.4)" }}
              className="glass-panel p-6 flex flex-col justify-between text-left h-full border-l-[3px] border-l-[#4A9EBF] border-y-[#1A3A5C]/40 border-r-[#1A3A5C]/40 bg-[#0F1E35]/40 backdrop-blur-xl"
            >
              <div>
                {/* Category block */}
                <div className="flex items-center justify-between font-mono text-[9px] tracking-wider mb-4">
                  <span className="text-[#2DD4BF] font-bold uppercase">
                    {card.category}
                  </span>
                  <BookOpen className="w-3.5 h-3.5 text-[#3D6478]" />
                </div>

                {/* Title */}
                <h3 className="font-sans font-semibold text-[#E8F4FD] text-base leading-snug">
                  {card.title}
                </h3>

                {/* Optional Note excerpt italicized review */}
                <p className="font-sans text-xs sm:text-sm text-[#7BA7BC] mt-3.5 leading-relaxed italic border-t border-[#1A3A5C]/20 pt-3">
                  "{card.note}"
                </p>
              </div>

              {/* Source bottom */}
              <div className="font-mono text-[11px] text-[#3D6478] mt-6 flex items-center gap-1">
                <span>AUTHOR:</span>
                <span className="text-[#7BA7BC] font-medium">{card.source}</span>
              </div>

            </motion.div>
          ))}
        </motion.div>

      </div>
    </section>
  );
}
