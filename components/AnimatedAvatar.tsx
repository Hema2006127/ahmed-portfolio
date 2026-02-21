"use client";

import Image from "next/image";
import { motion } from "framer-motion";

const MotionImage = motion(Image);

export default function AnimatedAvatar() {
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.8 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 1 }}
      className="relative w-[280px] h-[280px] md:w-[380px] md:h-[380px] mx-auto"
    >
      {/* 1. Dynamic Orange Glow */}
      <div className="absolute inset-0 rounded-full bg-orange-600/15 blur-[60px] animate-pulse pointer-events-none" />
      
      {/* 2. Outer Spinning Ring */}
      <motion.div 
        animate={{ rotate: 360 }}
        transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
        className="absolute -inset-4 md:-inset-8 rounded-full border-2 border-dashed border-orange-500/10 pointer-events-none"
      />

      {/* 3. The Main Image Container */}
      <div className="group relative w-full h-full rounded-full overflow-hidden border-[6px] border-zinc-900 shadow-2xl transition-all duration-500 hover:border-orange-500/30">
        
        {/* Background Layer to prevent flickering */}
        <div className="absolute inset-0 bg-zinc-800" />

        <MotionImage
          src="/profile.jpg" // 👈 تأكد من وجود الملف في public/profile.jpg
          alt="Ahmed Tarek"
          fill
          sizes="(max-width: 768px) 280px, 380px"
          priority
          className="rounded-full object-cover grayscale-[20%] group-hover:grayscale-0 transition-all duration-700 scale-105 group-hover:scale-110"
        />
        
        {/* Tech Overlay Gradient */}
        <div className="absolute inset-0 bg-gradient-to-t from-orange-950/40 via-transparent to-transparent opacity-60 group-hover:opacity-30 transition-opacity" />
      </div>

      {/* 4. Status Badge (Available for work) */}
      <motion.div 
        initial={{ y: 20, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ delay: 1.2 }}
        className="absolute bottom-6 right-6 md:bottom-10 md:right-10 bg-[#050505] border border-orange-500/50 p-2 md:p-3 rounded-2xl shadow-2xl z-20"
      >
        <div className="relative flex items-center justify-center">
          <div className="absolute w-3 h-3 bg-orange-500 rounded-full animate-ping opacity-75" />
          <div className="relative w-2.5 h-2.5 bg-orange-500 rounded-full" />
        </div>
      </motion.div>

      {/* 5. Decorative Small Circle */}
      <div className="absolute -top-4 -left-4 w-12 h-12 border border-orange-500/20 rounded-full blur-[1px] animate-bounce duration-[3000ms]" />
    </motion.div>
  );
}