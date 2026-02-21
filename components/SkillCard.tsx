"use client";

import { motion, useMotionValue, useSpring, useTransform } from "framer-motion";
import SkillProgress from "./SkillProgress";

type Skill = {
  name: string;
  level: number;
};

type Props = {
  category: string;
  skills: Skill[];
};

export default function SkillCard({ category, skills }: Props) {
  // تأثير الـ 3D Tilt المحسن
  const x = useMotionValue(0);
  const y = useMotionValue(0);

  const springConfig = { stiffness: 150, damping: 20 };
  const mouseXSpring = useSpring(x, springConfig);
  const mouseYSpring = useSpring(y, springConfig);

  const rotateX = useTransform(mouseYSpring, [-0.5, 0.5], ["12deg", "-12deg"]);
  const rotateY = useTransform(mouseXSpring, [-0.5, 0.5], ["-12deg", "12deg"]);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const width = rect.width;
    const height = rect.height;
    const mouseX = e.clientX - rect.left;
    const mouseY = e.clientY - rect.top;

    const xPct = mouseX / width - 0.5;
    const yPct = mouseY / height - 0.5;

    x.set(xPct);
    y.set(yPct);
  };

  const handleMouseLeave = () => {
    x.set(0);
    y.set(0);
  };

  return (
    <motion.div
      style={{
        rotateX,
        rotateY,
        transformStyle: "preserve-3d",
      }}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.8, ease: "easeOut" }}
      viewport={{ once: true }}
      className="relative group bg-[#0A0A0A]/80 backdrop-blur-xl p-8 rounded-[2.5rem] 
                 border border-white/5 hover:border-orange-500/20 
                 transition-colors duration-500 cursor-default overflow-hidden"
    >
      {/* 1. Dynamic Background Spotlight (Amber Glow) */}
      <div 
        className="absolute inset-0 rounded-[2.5rem] opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none"
        style={{
          background: `radial-gradient(circle at center, rgba(234, 88, 12, 0.08) 0%, transparent 70%)`
        }} 
      />

      {/* 2. Side Glow Line (Neon Orange) */}
      <div className="absolute left-0 top-1/2 -translate-y-1/2 w-[2px] h-0 bg-orange-600 group-hover:h-1/2 transition-all duration-700 rounded-full shadow-[0_0_15px_rgba(234,88,12,0.6)]" />

      <div className="relative z-10" style={{ transform: "translateZ(60px)" }}>
        
        {/* Category Header */}
        <div className="flex items-center gap-3 mb-10">
          <div className="w-2 h-2 rounded-full bg-orange-500 shadow-[0_0_10px_rgba(234,88,12,1)] animate-pulse" />
          <h3 className="text-xs font-black text-zinc-500 group-hover:text-orange-400 transition-colors uppercase tracking-[0.4em]">
            {category}
          </h3>
        </div>

        {/* Skills List */}
        <div className="space-y-8">
          {skills.map((skill, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, x: -10 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ delay: index * 0.1 + 0.2 }}
            >
              {/* ملاحظة: تأكد من تعديل الألوان داخل SkillProgress أيضاً */}
              <SkillProgress
                name={skill.name}
                level={skill.level}
              />
            </motion.div>
          ))}
        </div>
      </div>

      {/* Corner Accent Tag */}
      <div className="absolute top-6 right-8 text-[9px] font-mono text-zinc-800 group-hover:text-orange-500/30 transition-colors uppercase tracking-[0.2em]">
        Technical_Node v2.0
      </div>
    </motion.div>
  );
}