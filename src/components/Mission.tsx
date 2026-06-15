/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { motion } from "motion/react";
import { Hexagon, Diamond, ArrowUpRight } from "lucide-react";

export default function Mission() {
  const cards = [
    {
      icon: <Hexagon className="w-5 h-5 text-apricot-accent" />,
      title: "Systems over features",
      desc: "Infrastructure compounds. A single well-designed endpoint, a robust caching protocol, or a compliant data structure moves entire fields, while superficial client features expire."
    },
    {
      icon: <Diamond className="w-5 h-5 text-apricot-accent" />,
      title: "Real problems over elegant ones",
      desc: "Steel production shifts. City traffic delays. Regulatory AML compliance. Impact in the dirt is the ultimate software metric, not academic playground perfection."
    },
    {
      icon: <ArrowUpRight className="w-5 h-5 text-apricot-accent" />,
      title: "Hardened high-integrity code",
      desc: "Not simple prototypes. I build production-grade, tightly spec'd systems deployed to real infrastructure, engineered to comply with strict regulatory guidelines from day one."
    }
  ];

  const parentVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1
      }
    }
  };

  const cardVariants = {
    hidden: { opacity: 0, x: 20 },
    visible: {
      opacity: 1,
      x: 0,
      transition: { duration: 0.5, ease: "easeOut" }
    }
  };

  return (
    <section
      id="mission"
      className="bg-apricot-secondary/40 py-24 border-y border-apricot-border relative overflow-hidden"
    >
      <div className="max-w-7xl mx-auto px-6">
        
        {/* Label block */}
        <div className="mb-12">
          <span className="font-mono text-[10px] font-bold text-apricot-accent tracking-widest uppercase">
            [ INDUSTRIAL WORKSPACE PHILOSOPHY ]
          </span>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 items-start">
          
          {/* Left Description Column */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.6, ease: "easeOut" }}
            className="lg:col-span-6 flex flex-col text-left"
          >
            <h2 
              className="font-serif italic font-medium text-apricot-text leading-[1.12]"
              style={{ fontSize: "clamp(28px, 5vw, 48px)", lineHeight: "1.15" }}
            >
              Most engineers build features. <br />
              <span className="text-apricot-accent not-italic font-sans font-extrabold tracking-tighter">
                I build foundations.
              </span>
            </h2>

            <p className="font-sans text-apricot-text-muted text-sm sm:text-base mt-8 leading-relaxed">
              The infrastructure layer is where real software leverage lives. A well-designed 
              data ledger model, caching system, or schema boundary outlives front-end trends. I think 
              exclusively in systems, not sandboxes — prioritizing horizontal scaling plans, strict boundary 
              constraints, and absolute correctness before writing client assets.
            </p>

            <p className="font-sans text-apricot-text-muted text-xs sm:text-sm mt-6 leading-relaxed">
              My engineering portfolio covers heavy-industry and regulated sectors that demand more than 
              standard developer recipes: machine learning pipelines for Indian municipal transit metrics, 
              graph allocations for steel plant labor markets, and compliance clearing systems for US digital banking. 
              These are designed to strict laws, standard schemas, and hard physical parameters.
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
                whileHover={{ y: -3, borderColor: "#B8436E" }}
                className="premium-card p-6 flex gap-5 text-left border border-apricot-border bg-apricot-card"
              >
                <div className="flex-shrink-0 w-10 h-10 rounded bg-apricot-secondary flex items-center justify-center border border-apricot-border text-apricot-accent">
                  {card.icon}
                </div>
                <div className="flex flex-col">
                  <h3 className="font-sans font-bold text-xs uppercase tracking-wider text-apricot-text">
                    {card.title}
                  </h3>
                  <p className="font-sans text-xs text-apricot-text-muted mt-2 leading-relaxed">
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
