"use client";

import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";
import AboutFeatures from "./AboutFeatures";

export default function AboutSection() {
  const containerRef = useRef<HTMLDivElement>(null);
  
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start end", "end start"],
  });

  // تحريك العناصر الهندسية في الخلفية
  const y1 = useTransform(scrollYProgress, [0, 1], [0, -100]);
  const y2 = useTransform(scrollYProgress, [0, 1], [0, 100]);
  const rotate = useTransform(scrollYProgress, [0, 1], [0, 45]);

  return (
    <section
      id="about"
      ref={containerRef}
      // التغيير هنا: الخلفية أصبحت أسود كربوني عميق جداً
      className="relative py-40 px-6 scroll-mt-28 bg-[#050505] overflow-hidden"
    >
      {/* --- Decorative Background Elements (Cyber Amber) --- */}
      <motion.div 
        style={{ y: y1, rotate }}
        className="absolute top-20 right-[10%] w-64 h-64 border border-orange-500/10 rounded-[3rem] pointer-events-none"
      />
      
      {/* توهج كهرماني خافت جداً يكسر حدة السواد في الخلفية */}
      <motion.div 
        style={{ y: y2 }}
        className="absolute bottom-20 left-[5%] w-64 h-64 bg-orange-950/10 blur-[120px] rounded-full pointer-events-none"
      />

      <div className="relative z-10 max-w-6xl mx-auto">
        <div className="flex flex-col items-center text-center mb-32">
          
          {/* Badge - Amber Glow Style */}
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className="flex items-center gap-2 px-4 py-2 mb-8 rounded-full border border-orange-500/20 bg-orange-500/5 backdrop-blur-md"
          >
            <span className="w-1.5 h-1.5 rounded-full bg-orange-500 animate-pulse" />
            <span className="text-[10px] font-black uppercase tracking-[0.3em] text-orange-400">
              The System Architect
            </span>
          </motion.div>

          {/* Title - Ahmed Tarek Identity */}
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="text-6xl md:text-8xl font-black mb-12 tracking-tighter text-white"
          >
            Crafting <span className="text-transparent bg-clip-text bg-gradient-to-b from-orange-400 to-orange-700">Excellence.</span>
          </motion.h2>

          {/* Bio Paragraph */}
          <div className="relative max-w-4xl">
            <motion.p
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              transition={{ duration: 1, delay: 0.2 }}
              viewport={{ once: true }}
              className="text-2xl md:text-4xl font-light leading-[1.4] text-zinc-500 text-balance"
            >
              I’m <span className="text-white font-medium border-b-2 border-orange-500/20">Ahmed Tarek</span>, 
              a software engineer dedicated to building <span className="text-zinc-200">robust digital infrastructures</span>. 
              Beyond just coding, I architect <span className="text-orange-400 italic">solutions</span> 
              where performance meets precision, and complex logic becomes seamless reality.
            </motion.p>
            
            {/* علامة اقتباس جمالية ضخمة */}
            <span className="absolute -top-10 -left-10 text-[15rem] text-orange-500/[0.03] font-serif pointer-events-none select-none">
              “
            </span>
          </div>
        </div>

        {/* Features Component Grid */}
        <motion.div 
          initial={{ opacity: 0, y: 100 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 1 }}
          viewport={{ once: true, margin: "-100px" }}
          className="relative"
        >
          {/* خط إضاءة علوي برتقالي متوهج */}
          <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-orange-500/40 to-transparent" />
          <AboutFeatures />
        </motion.div>
      </div>

      {/* Decorative Side Line */}
      <div className="absolute left-0 top-1/2 -translate-y-1/2 w-px h-1/2 bg-gradient-to-b from-transparent via-orange-900/20 to-transparent" />
    </section>
  );
}