/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { motion } from "motion/react";
import { TIMELINE } from "../lib/data";
import { Calendar, Award, Compass, TrendingUp } from "lucide-react";

export default function Timeline() {
  return (
    <section
      id="timeline"
      className="bg-[#0A1628] py-24 border-y border-[#1A3A5C]/20 relative overflow-hidden"
    >
      {/* Background linear gradient behind timeline */}
      <div className="absolute inset-0 bg-[radial-gradient(#4A9EBF05_1px,transparent_1px)] bg-[size:32px_32px]"></div>

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        
        {/* Header Section */}
        <div className="flex flex-col items-center text-center mb-20">
          <span className="font-mono text-[11px] font-bold text-[#4A9EBF] tracking-[0.25em] uppercase">
            // HISTORIC RETROSPECTIVE
          </span>
          <h2 className="font-syne font-extrabold text-[#E8F4FD] text-3xl sm:text-4xl mt-3">
            The Build So Far.
          </h2>
          <div className="w-12 h-0.5 bg-[#4A9EBF]/40 mt-4 rounded"></div>
        </div>

        {/* Timeline body columns */}
        <div className="relative w-full max-w-4xl mx-auto">
          
          {/* Vertical core line */}
          <div className="absolute left-4 md:left-1/2 top-0 bottom-0 w-[1px] bg-gradient-to-b from-[#4A9EBF]/40 via-[#2DD4BF]/20 to-transparent transform -translate-x-[0.5px]"></div>

          <div className="flex flex-col gap-12">
            {TIMELINE.map((item, index) => {
              const isEven = index % 2 === 0;

              return (
                <div
                  key={index}
                  className={`relative flex flex-col md:flex-row md:items-center ${
                    isEven ? "md:justify-start" : "md:justify-end"
                  }`}
                >
                  
                  {/* Timeline point on core line */}
                  <div
                    className={`absolute left-4 md:left-1/2 w-3 h-3 rounded-full border-2 bg-[#050A14] transform -translate-x-[6.5px] z-20 ${
                      item.highlight 
                        ? "border-[#2DD4BF] ring-4 ring-[#2DD4BF]/20 scale-125" 
                        : "border-[#4A9EBF]"
                    }`}
                  >
                    {item.highlight && (
                      <span className="absolute inset-0 rounded-full bg-[#2DD4BF] animate-ping opacity-75"></span>
                    )}
                  </div>

                  {/* Entry Card Frame */}
                  <motion.div
                    initial={{ opacity: 0, x: isEven ? -40 : 40 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true, margin: "-80px" }}
                    transition={{ duration: 0.6, ease: "easeOut" }}
                    whileHover={{ y: -3 }}
                    className={`glass-panel p-6 bg-[#0F1E35]/40 border border-[#1A3A5C]/45 w-[calc(100%-2.5rem)] ml-10 md:ml-0 md:w-[44%] text-left ${
                      isEven ? "md:mr-[6%]" : "md:ml-[6%]"
                    }`}
                  >
                    
                    {/* Year badge block */}
                    <div className="flex items-center justify-between mb-3.5">
                      <span className={`font-mono text-xs font-bold px-3 py-1 rounded border ${
                        item.highlight
                          ? "bg-[#2DD4BF]/15 border-[#2DD4BF] text-[#2DD4BF]"
                          : "bg-[#4A9EBF]/10 border-[#4A9EBF]/35 text-[#4A9EBF]"
                      }`}>
                        {item.year}
                      </span>
                      {item.highlight ? (
                        <TrendingUp className="w-4 h-4 text-[#2DD4BF] animate-bounce" />
                      ) : (
                        <Calendar className="w-4 h-4 text-[#3D6478]" />
                      )}
                    </div>

                    {/* Content title */}
                    <h3 className="font-syne font-extrabold text-sm sm:text-base text-[#E8F4FD] uppercase tracking-wide">
                      {item.title}
                    </h3>

                    {/* Content narrative */}
                    <p className="font-sans text-xs sm:text-sm text-[#7BA7BC] mt-2.5 leading-relaxed">
                      {item.desc}
                    </p>

                  </motion.div>

                </div>
              );
            })}
          </div>

        </div>

      </div>
    </section>
  );
}
