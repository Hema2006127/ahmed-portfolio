"use client";

import { Code2, Rocket, Server, Layout, ArrowUpRight } from "lucide-react";
import { LucideIcon } from "lucide-react";
import { motion, useMotionValue, useMotionTemplate, useSpring } from "framer-motion";

type Feature = {
  title: string;
  description: string;
  icon: LucideIcon;
  size: string; 
};

const features: Feature[] = [
  { 
    title: "System Architecture", 
    description: "Designing resilient backends and scalable systems with high availability.", 
    icon: Server,
    size: "md:col-span-2" 
  },
  { 
    title: "Full-Stack Dev", 
    description: "Mastering the end-to-end lifecycle of modern web applications.", 
    icon: Layout,
    size: "md:col-span-1" 
  },
  { 
    title: "Logic Engineering", 
    description: "Turning complex business requirements into clean, maintainable code.", 
    icon: Code2,
    size: "md:col-span-1" 
  },
  { 
    title: "Extreme Optimization", 
    description: "Refining every millisecond to achieve peak performance and lightning speed.", 
    icon: Rocket,
    size: "md:col-span-2" 
  },
];

function FeatureCard({ feature, index }: { feature: Feature; index: number }) {
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);

  const springConfig = { damping: 25, stiffness: 150 };
  const dx = useSpring(mouseX, springConfig);
  const dy = useSpring(mouseY, springConfig);

  function handleMouseMove({ currentTarget, clientX, clientY }: React.MouseEvent) {
    let { left, top } = currentTarget.getBoundingClientRect();
    mouseX.set(clientX - left);
    mouseY.set(clientY - top);
  }

  const Icon = feature.icon;

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.9 }}
      whileInView={{ opacity: 1, scale: 1 }}
      viewport={{ once: true }}
      transition={{ delay: index * 0.1, duration: 0.5 }}
      onMouseMove={handleMouseMove}
      // تحديث الخلفية والحدود لثيم الكهرمان الأسود
      className={`group relative rounded-[2.5rem] border border-white/[0.05] bg-zinc-950/40 p-8 overflow-hidden backdrop-blur-sm ${feature.size}`}
    >
      {/* 1. Interactive Spotlight (Amber Glow) */}
      <motion.div
        className="pointer-events-none absolute -inset-px rounded-[2.5rem] opacity-0 transition duration-500 group-hover:opacity-100"
        style={{
          background: useMotionTemplate`
            radial-gradient(
              600px circle at ${dx}px ${dy}px,
              rgba(249, 115, 22, 0.1),
              transparent 80%
            )
          `,
        }}
      />

      <div className="relative z-10 flex flex-col h-full justify-between">
        <div>
          {/* 2. Floating Icon with Amber/Orange Glow */}
          <motion.div 
            whileHover={{ rotate: [0, -10, 10, 0], scale: 1.1 }}
            className="mb-8 inline-flex h-16 w-16 items-center justify-center rounded-2xl bg-orange-600/10 border border-orange-500/20 group-hover:bg-orange-600/20 transition-all duration-500"
          >
            <Icon className="text-orange-500 drop-shadow-[0_0_8px_rgba(249,115,22,0.5)]" size={30} />
          </motion.div>

          <h3 className="text-2xl font-black text-white mb-4 tracking-tight">
            {feature.title}
          </h3>
          <p className="text-zinc-400 text-sm leading-relaxed max-w-[280px] group-hover:text-zinc-200 transition-colors">
            {feature.description}
          </p>
        </div>

        {/* 3. Aesthetic Corner Badge */}
        <div className="absolute top-6 right-6 opacity-0 group-hover:opacity-100 transition-all duration-500 translate-y-2 group-hover:translate-y-0">
          <div className="p-2 rounded-full bg-white/5 border border-white/10">
            <ArrowUpRight size={16} className="text-orange-400" />
          </div>
        </div>
      </div>

      {/* 4. Glass Border Highlight */}
      <div className="absolute inset-0 rounded-[2.5rem] border border-white/[0.03] group-hover:border-orange-500/30 transition-colors pointer-events-none" />
    </motion.div>
  );
}

export default function AboutFeatures() {
  return (
    <div className="max-w-7xl mx-auto px-6 py-10">
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {features.map((feature, index) => (
          <FeatureCard key={index} feature={feature} index={index} />
        ))}
      </div>
    </div>
  );
}