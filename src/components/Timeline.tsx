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
      className="bg-apricot-secondary/40 py-24 border-y border-apricot-border relative overflow-hidden"
    >
      <div className="absolute inset-0 bg-[radial-gradient(rgba(192,79,131,0.01)_1px,transparent_1px)] bg-[size:32px_32px]"></div>

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        
        {/* Header Section */}
        <div className="flex flex-col items-center text-center mb-20 select-none">
          <span className="font-mono text-[10px] font-bold text-apricot-accent tracking-[0.25em] uppercase">
            [ INDUSTRIAL WORK CHRONICLE REGISTER ]
          </span>
          <h2 
            className="font-serif italic font-medium text-apricot-text mt-3"
            style={{ fontSize: "clamp(28px, 5vw, 48px)", lineHeight: "1.15" }}
          >
            The Historical Build Path
          </h2>
          <div className="w-12 h-px bg-apricot-border mt-4"></div>
        </div>

        {/* Timeline body columns */}
        <div className="relative w-full max-w-4xl mx-auto">
          
          {/* Vertical core line */}
          <div className="absolute left-4 lg:left-1/2 top-0 bottom-0 w-px bg-gradient-to-b from-apricot-accent/40 via-apricot-accent/10 to-transparent transform -translate-x-[0.5px]"></div>

          <div className="flex flex-col gap-12">
            {TIMELINE.map((item, index) => {
              const isEven = index % 2 === 0;

              return (
                <div
                  key={index}
                  className={`relative flex flex-col lg:flex-row lg:items-center ${
                    isEven ? "lg:justify-start" : "lg:justify-end"
                  }`}
                >
                  
                  {/* Timeline point on core line */}
                  <div
                    className={`absolute left-4 lg:left-1/2 w-3 h-3 rounded-full border-2 bg-apricot-card transform -translate-x-[6px] z-20 ${
                      item.highlight 
                        ? "border-apricot-accent ring-4 ring-apricot-accent/10 scale-125" 
                        : "border-apricot-text-dim"
                    }`}
                  >
                    {item.highlight && (
                      <span className="absolute inset-0 rounded-full bg-apricot-accent animate-ping opacity-75"></span>
                    )}
                  </div>

                  {/* Entry Card Frame */}
                  <motion.div
                    initial={{ opacity: 0, x: isEven ? -25 : 25 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true, margin: "-80px" }}
                    transition={{ duration: 0.6, ease: "easeOut" }}
                    whileHover={{ y: -3 }}
                    className={`premium-card p-6 bg-apricot-card border border-apricot-border w-[calc(100%-2.5rem)] ml-10 lg:ml-0 lg:w-[44%] text-left rounded ${
                      isEven ? "lg:mr-[6%]" : "lg:ml-[6%]"
                    }`}
                  >
                    
                    {/* Year badge block */}
                    <div className="flex items-center justify-between mb-3.5 select-none">
                      <span className={`font-mono text-[10px] font-bold px-3 py-1 rounded border ${
                        item.highlight
                          ? "bg-apricot-accent/5 border-apricot-accent text-apricot-accent"
                          : "bg-apricot-secondary border-apricot-border text-apricot-text-muted"
                      }`}>
                        {item.year}
                      </span>
                      {item.highlight ? (
                        <TrendingUp className="w-4 h-4 text-apricot-accent animate-bounce" />
                      ) : (
                        <Calendar className="w-4 h-4 text-apricot-text-dim" />
                      )}
                    </div>

                    {/* Content title */}
                    <h3 className="font-sans font-bold text-sm sm:text-base text-apricot-text uppercase tracking-wide leading-tight">
                      {item.title}
                    </h3>

                    {/* Content narrative */}
                    <p className="font-sans text-xs sm:text-sm text-apricot-text-muted mt-2.5 leading-relaxed">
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
