"use client";

import { motion } from "framer-motion";
import { skillsData } from "./data/skillsData";
import SkillCard from "./SkillCard";

// أنيميشن ظهور الحاويات بتتابع
const containerVariants = {
  hidden: { opacity: 0 },
  show: {
    opacity: 1,
    transition: {
      staggerChildren: 0.15,
    },
  },
};

export default function SkillsSection() {
  return (
    <section
      id="skills"
      className="relative py-32 px-6 bg-[#050505] overflow-hidden scroll-mt-28"
    >
      {/* عناصر جمالية في الخلفية (Glow Effects) */}
      <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-orange-600/5 blur-[120px] rounded-full pointer-events-none" />
      <div className="absolute bottom-0 left-0 w-[300px] h-[300px] bg-amber-600/5 blur-[100px] rounded-full pointer-events-none" />

      <div className="relative z-10 max-w-6xl mx-auto">
        
        {/* Title Section */}
        <div className="text-left mb-20 space-y-4">
          <motion.span 
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="text-orange-500 font-black tracking-[0.4em] uppercase text-[10px]"
          >
            Technical Arsenal
          </motion.span>
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-5xl md:text-7xl font-black text-white tracking-tighter leading-tight uppercase"
          >
            SKILLS <span className="text-zinc-800">&</span> <br /> 
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-orange-400 via-amber-500 to-orange-600">
              TECHNOLOGIES.
            </span>
          </motion.h2>
        </div>

        {/* Grid System (Cards) */}
        <motion.div 
          variants={containerVariants}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true }}
          className="grid grid-cols-1 md:grid-cols-3 gap-8"
        >
          {skillsData.map((category, index) => (
            <SkillCard
              key={index}
              category={category.category}
              skills={category.skills}
            />
          ))}
        </motion.div>

        {/* --- Advanced Bottom Banner --- */}
        <motion.div 
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          viewport={{ once: true }}
          className="relative mt-24 p-8 md:p-12 rounded-[2.5rem] border border-dashed border-zinc-800 bg-zinc-900/10 backdrop-blur-sm overflow-hidden group"
        >
          {/* تأثير الـ Scanning (شعاع برتقالي متحرك) */}
          <motion.div 
            animate={{ top: ["-100%", "200%"] }}
            transition={{ duration: 4, repeat: Infinity, ease: "linear" }}
            className="absolute left-0 w-full h-20 bg-gradient-to-b from-transparent via-orange-500/10 to-transparent pointer-events-none"
          />

          <div className="relative z-10 flex flex-col md:flex-row items-center justify-between gap-10">
            
            {/* القول المأثور (Quote) */}
            <div className="flex flex-col gap-3 text-center md:text-left">
              <motion.p 
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                transition={{ duration: 1, delay: 0.3 }}
                className="text-zinc-500 text-lg md:text-xl italic font-light tracking-wide max-w-xl"
              >
                "Always <span className="text-orange-500 font-bold not-italic">learning</span>, 
                always <span className="text-amber-400 font-bold not-italic">building</span>, 
                always pushing limits."
              </motion.p>
              <div className="h-[1px] w-12 bg-orange-500/40 group-hover:w-full transition-all duration-1000 ease-in-out" />
            </div>

            {/* نظام الحالة (System Status) */}
            <div className="flex items-center gap-6">
              <div className="hidden sm:flex flex-col items-end opacity-40">
                <span className="text-[9px] font-mono text-zinc-500 uppercase tracking-[0.2em]">Deployment State</span>
                <span className="text-[9px] font-mono text-orange-400 uppercase tracking-[0.2em]">Kernel Optimized</span>
              </div>

              <div className="flex gap-4 bg-black/40 p-4 rounded-3xl border border-white/5 shadow-inner backdrop-blur-md">
                {[
                  { color: "bg-orange-600", shadow: "shadow-orange-600/40", delay: 0 },
                  { color: "bg-amber-500", shadow: "shadow-amber-500/40", delay: 0.2 },
                  { color: "bg-orange-400", shadow: "shadow-orange-400/40", delay: 0.4 },
                ].map((dot, i) => (
                  <motion.div
                    key={i}
                    animate={{
                      scale: [1, 1.2, 1],
                      opacity: [0.3, 1, 0.3],
                    }}
                    transition={{
                      duration: 2,
                      repeat: Infinity,
                      delay: dot.delay,
                      ease: "easeInOut"
                    }}
                    className={`h-2.5 w-2.5 rounded-full ${dot.color} ${dot.shadow} shadow-[0_0_12px]`}
                  />
                ))}
              </div>
            </div>
          </div>
        </motion.div>
      </div>

      <style jsx>{`
        @keyframes shine {
          0% { transform: translateX(-100%); }
          100% { transform: translateX(100%); }
        }
      `}</style>
    </section>
  );
}