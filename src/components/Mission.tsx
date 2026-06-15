/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { motion } from "motion/react";
import { Hexagon, Diamond, ArrowUpRight } from "lucide-react";

export default function Mission() {
  const cards = [
    {
      icon: <Hexagon className="w-5 h-5 text-[#4A9EBF]" />,
      title: "Systems over features",
      desc: "Infrastructure compounds. A single well-designed endpoint, a robust caching protocol, or a compliant data structure moves entire fields, while features expire."
    },
    {
      icon: <Diamond className="w-5 h-5 text-[#2DD4BF]" />,
      title: "Real problems over elegant problems",
      desc: "Steel production shifts. City traffic delays. Regulatory AML compliance. Impact in the dirt is the ultimate software metric, not academic perfection."
    },
    {
      icon: <ArrowUpRight className="w-5 h-5 text-[#7BA7BC]" />,
      title: "Ship things that work in production",
      desc: "Not prototypes. Not sandbox demos. I build production-grade, hardened server architectures deployed to real infrastructure, engineered to scale from day one."
    }
  ];

  const parentVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.12
      }
    }
  };

  const cardVariants = {
    hidden: { opacity: 0, x: 30 },
    visible: {
      opacity: 1,
      x: 0,
      transition: { duration: 0.5, ease: "easeOut" }
    }
  };

  return (
    <section
      id="mission"
      className="bg-[#0A1628] py-24 border-y border-[#1A3A5C]/20 relative overflow-hidden"
    >
      {/* Visual top border accent */}
      <div className="absolute top-0 left-0 w-full h-[1px] bg-gradient-to-r from-transparent via-[#4A9EBF]/30 to-transparent"></div>

      <div className="max-w-7xl mx-auto px-6">
        
        {/* Label block */}
        <div className="mb-12">
          <span className="font-mono text-[11px] font-bold text-[#4A9EBF] tracking-widest uppercase">
            // CRITICAL MISSION PATH
          </span>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 items-start">
          
          {/* Left Description Column */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.6, ease: "easeOut" }}
            className="lg:col-span-6 flex flex-col text-left"
          >
            <h2 className="font-syne font-extrabold text-[#E8F4FD] text-3xl sm:text-5xl leading-tight">
              Most engineers build features. <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#4A9EBF] to-[#2DD4BF]">
                I build foundations.
              </span>
            </h2>

            <p className="font-sans text-[#7BA7BC] text-base sm:text-lg mt-8 leading-relaxed">
              The infrastructure layer is where real engineering leverage lives. A well-designed 
              API, data model, or microservice boundary can move an entire industry. I think 
              exclusively in systems, not modules — focusing on horizontal scaling patterns, 
              strict type boundaries, and fault tolerance before writing a single line of client code.
            </p>

            <p className="font-sans text-[#7BA7BC] text-sm sm:text-base mt-6 leading-relaxed">
              My work spans regulated, heavy-industry sectors that most standard developers avoid as separate 
              disciplines: machine learning architectures for national smart city logistics, bipartite 
              graph allocation engines for steel manufacturing, and bank-grade fintech transaction pipelines 
              for US liquidity compliance. These aren't simple API glue-jobs; they are deep, fully compiled systems.
            </p>
          </motion.div>

          {/* Right Tenet Cards Column */}
          <motion.div
            variants={parentVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-100px" }}
            className="lg:col-span-6 flex flex-col gap-4"
          >
            {cards.map((card, idx) => (
              <motion.div
                key={idx}
                variants={cardVariants}
                whileHover={{ y: -4, borderColor: "rgba(74, 158, 191, 0.5)" }}
                className="glass-panel p-6 flex gap-5 text-left border border-[#1A3A5C]/40 bg-[#0F1E35]/40 backdrop-blur-xl"
              >
                <div className="flex-shrink-0 w-10 h-10 rounded-lg bg-[#050A14] flex items-center justify-center border border-[#1A3A5C]/30">
                  {card.icon}
                </div>
                <div className="flex flex-col">
                  <h3 className="font-syne font-bold text-sm text-[#E8F4FD] uppercase tracking-wider">
                    {card.title}
                  </h3>
                  <p className="font-sans text-xs text-[#7BA7BC] mt-2 leading-relaxed">
                    {card.desc}
                  </p>
                </div>
              </motion.div>
            ))}
          </motion.div>

        </div>
      </div>
    </section>
  );
}
