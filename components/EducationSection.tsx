"use client";

import { motion } from "framer-motion";
import EducationCard from "./EducationCard";
import { educationData } from "./data/educationData";
import { GraduationCap } from "lucide-react";

export default function EducationSection() {
  return (
    <section id="education" className="relative py-32 px-6 bg-[#050505] scroll-mt-20 overflow-hidden">
      {/* لمسة إضاءة خلفية ناعمة لكسر حدة السواد */}
      <div className="absolute top-1/4 -left-20 w-[400px] h-[400px] bg-orange-600/5 blur-[120px] rounded-full pointer-events-none" />

      <div className="max-w-6xl mx-auto relative z-10">
        
        {/* Title Section */}
        <div className="mb-20">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="flex items-center gap-2 mb-4"
          >
            <div className="h-[1px] w-8 bg-orange-500" />
            <span className="text-orange-500 font-bold tracking-[0.3em] uppercase text-[10px]">Academic Journey</span>
          </motion.div>
          
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-5xl md:text-7xl font-black text-white tracking-tighter"
          >
            LEARNING<span className="text-orange-500">_</span>PATH
          </motion.h2>
        </div>

        {/* Layout Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          
          {/* Main List */}
          <div className="lg:col-span-8 flex flex-col gap-6">
            {educationData.map((edu, index) => (
              <EducationCard key={index} edu={edu} index={index} />
            ))}
          </div>

          {/* Side Info / Stats Card */}
          <motion.div 
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className="lg:col-span-4 p-10 rounded-[2.5rem] bg-gradient-to-br from-zinc-900/50 to-orange-950/10 border border-white/5 backdrop-blur-xl flex flex-col justify-between overflow-hidden relative group"
          >
            {/* الخلفية المزخرفة للكارت الجانبي (تحويل للبرتقالي الخافت) */}
            <div className="absolute -right-10 -bottom-10 text-orange-500/[0.03] rotate-12 group-hover:rotate-[20deg] group-hover:scale-110 transition-transform duration-700">
               <GraduationCap size={240} />
            </div>

            <div className="relative z-10">
              <h4 className="text-xl font-black text-white uppercase tracking-tighter mb-4 flex items-center gap-2">
                <span className="w-2 h-2 rounded-full bg-orange-500" />
                Philosophy
              </h4>
              <p className="text-zinc-400 leading-relaxed italic text-sm md:text-base">
                "Continuous learning is the minimum requirement for success in the tech industry."
              </p>
            </div>

            <div className="relative z-10 mt-12 space-y-6">
              <div>
                <span className="block text-5xl font-black text-white tracking-tighter group-hover:text-orange-500 transition-colors">4.0</span>
                <span className="text-[10px] uppercase font-black text-orange-400/60 tracking-[0.2em]">Knowledge Index</span>
              </div>
              <div className="h-px bg-gradient-to-r from-orange-500/30 to-transparent w-full" />
              <p className="text-[10px] text-zinc-600 uppercase font-bold tracking-[0.2em]">Always evolving, always building.</p>
            </div>
          </motion.div>

        </div>
      </div>
    </section>
  );
}