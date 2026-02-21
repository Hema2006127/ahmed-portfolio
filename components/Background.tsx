"use client";

import { useEffect, useState } from "react";
import { motion } from "framer-motion";

export default function Background() {
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  // الحالة قبل التثبيت (SSR)
  if (!mounted) {
    return <div className="fixed inset-0 bg-[#020617] -z-10" />;
  }

  return (
    <div className="fixed inset-0 bg-[#020617] -z-10 overflow-hidden">
      
      {/* 1. Ambient Glow (إضاءة خافتة في الزوايا) */}
      <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] bg-emerald-900/10 blur-[120px] rounded-full pointer-events-none" />
      <div className="absolute bottom-[-10%] right-[-10%] w-[40%] h-[40%] bg-slate-900/20 blur-[120px] rounded-full pointer-events-none" />

      {/* 2. Emerald Floating Particles */}
      {[...Array(25)].map((_, i) => (
        <motion.div
          key={i}
          className="absolute rounded-full bg-emerald-500"
          style={{
            // أحجام متفاوتة للنقط
            width: Math.random() * 3 + 1 + "px",
            height: Math.random() * 3 + 1 + "px",
            // توزيع عشوائي أولي
            left: `${Math.random() * 100}%`,
            top: `${Math.random() * 100}%`,
            // إضافة فلتر التوهج
            filter: "blur(1px)",
            boxShadow: "0 0 10px rgba(16, 185, 129, 0.5)",
          }}
          animate={{
            y: [0, -40, 0],
            x: [0, Math.random() * 20 - 10, 0],
            opacity: [0.1, 0.4, 0.1],
            scale: [1, 1.2, 1],
          }}
          transition={{
            duration: Math.random() * 10 + 10, // حركة أبطأ وأهدأ
            repeat: Infinity,
            ease: "easeInOut",
          }}
        />
      ))}

      {/* 3. Subtle Grid Overlay (اختياري: يعطي طابع تقني) */}
      <div className="absolute inset-0 bg-[url('https://grainy-gradients.vercel.app/noise.svg')] opacity-[0.03] brightness-100 contrast-150 pointer-events-none" />
    </div>
  );
}