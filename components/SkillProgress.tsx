"use client";

import { motion } from "framer-motion";

type Props = {
  name: string;
  level: number;
};

export default function SkillProgress({ name, level }: Props) {
  return (
    <div className="mb-6">
      {/* النصوص التوضيحية */}
      <div className="flex justify-between items-end mb-3">
        <span className="text-zinc-300 text-xs font-bold tracking-wider uppercase">
          {name}
        </span>
        <span className="text-orange-500 font-mono text-xs font-black">
          {level}%
        </span>
      </div>

      {/* شريط التقدم */}
      <div className="w-full h-[6px] bg-zinc-900 rounded-full overflow-hidden border border-white/5">
        <motion.div
          initial={{ width: 0 }}
          whileInView={{ width: `${level}%` }}
          transition={{ 
            duration: 1.5, 
            ease: [0.4, 0, 0.2, 1], // حركة انسيابية احترافية
            delay: 0.1 
          }}
          viewport={{ once: true }}
          className="relative h-full bg-gradient-to-r from-orange-600 via-amber-500 to-orange-400 rounded-full"
        >
          {/* تأثير الـ Glossy الخفيف على الشريط */}
          <div className="absolute inset-0 bg-[linear-gradient(90deg,transparent_0%,rgba(255,255,255,0.1)_50%,transparent_100%)] animate-[shimmer_2s_infinite] shadow-[0_0_15px_rgba(234,88,12,0.4)]" />
        </motion.div>
      </div>
    </div>
  );
}