"use client";

import { useEffect, useState } from "react";
import { motion, useMotionValue, useSpring, useTransform } from "framer-motion";
import { TypeAnimation } from "react-type-animation";
import { Github, Linkedin, ArrowRight, Terminal, Globe, Cpu } from "lucide-react";
import AnimatedAvatar from "@/components/AnimatedAvatar";
import Link from "next/link";

export default function HomeSection() {
  const [count, setCount] = useState(0);

  // Parallax Effect المطور
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const mouseXSpring = useSpring(x, { stiffness: 100, damping: 30 });
  const mouseYSpring = useSpring(y, { stiffness: 100, damping: 30 });
  
  const rotateX = useTransform(mouseYSpring, [-0.5, 0.5], ["15deg", "-15deg"]);
  const rotateY = useTransform(mouseXSpring, [-0.5, 0.5], ["-15deg", "15deg"]);

  const handleMouseMove = (e: React.MouseEvent) => {
    const rect = e.currentTarget.getBoundingClientRect();
    x.set(e.clientX / rect.width - 0.5);
    y.set(e.clientY / rect.height - 0.5);
  };

  useEffect(() => {
    let start = 0;
    const end = 100;
    const duration = 2000;
    const increment = end / (duration / 16);
    const counter = setInterval(() => {
      start += increment;
      if (start >= end) {
        clearInterval(counter);
        setCount(end);
      } else {
        setCount(Math.floor(start));
      }
    }, 16);
    return () => clearInterval(counter);
  }, []);

  return (
    <section
      id="home"
      onMouseMove={handleMouseMove}
      className="relative min-h-screen flex flex-col justify-center pt-28 px-6 lg:px-20 bg-[#050505] overflow-hidden"
    >
      {/* Background Glows */}
      <div className="absolute top-[20%] -left-32 w-[500px] h-[500px] bg-orange-600/10 blur-[150px] rounded-full animate-pulse" />
      <div className="absolute bottom-[10%] -right-32 w-[500px] h-[500px] bg-amber-600/5 blur-[150px] rounded-full animate-pulse delay-1000" />

      <div className="relative z-10 max-w-7xl mx-auto w-full grid lg:grid-cols-2 gap-12 items-center">
        
        {/* LEFT SIDE - DYNAMIC AVATAR WITH profile.jpg */}
        <motion.div
          style={{ rotateX, rotateY, transformStyle: "preserve-3d" }}
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1.2, ease: "circOut" }}
          className="relative flex justify-center lg:justify-start group order-2 lg:order-1"
        >
          {/* Cyber Rings */}
          <div className="absolute inset-0 border-[0.5px] border-orange-500/20 rounded-full scale-[1.4] animate-[spin_20s_linear_infinite]" />
          <div className="absolute inset-0 border-[0.5px] border-dashed border-zinc-700 rounded-full scale-[1.2] animate-[spin_30s_linear_infinite_reverse]" />
          
          <div className="relative z-10 p-4" style={{ transform: "translateZ(80px)" }}>
             <div className="relative">
                {/* تم تمرير اسم الصورة هنا كـ Prop إذا كان المكون يدعم ذلك، أو سيتم تعديله داخل المكون نفسه */}
                <AnimatedAvatar /> 
                
                {/* Floating Tech Badges */}
                <motion.div animate={{ y: [0, -10, 0] }} transition={{ repeat: Infinity, duration: 3 }} className="absolute -top-4 -right-4 p-3 bg-zinc-900/90 border border-orange-500/30 rounded-2xl backdrop-blur-md shadow-2xl z-20">
                    <Cpu size={20} className="text-orange-500" />
                </motion.div>
                <motion.div animate={{ y: [0, 10, 0] }} transition={{ repeat: Infinity, duration: 4, delay: 0.5 }} className="absolute -bottom-4 -left-4 p-3 bg-zinc-900/90 border border-zinc-700 rounded-2xl backdrop-blur-md shadow-2xl z-20">
                    <Globe size={20} className="text-zinc-400" />
                </motion.div>
             </div>
          </div>
        </motion.div>

        {/* RIGHT SIDE - CONTENT */}
        <motion.div
          initial={{ opacity: 0, x: 30 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8 }}
          className="order-1 lg:order-2"
        >
          <motion.div 
            className="inline-flex items-center gap-3 px-4 py-1.5 rounded-full bg-orange-500/5 border border-orange-500/20 text-orange-400 text-[10px] font-black tracking-[0.2em] uppercase mb-8"
          >
            <span className="flex h-2 w-2 relative">
              <span className="animate-ping absolute h-full w-full rounded-full bg-orange-400 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2 w-2 bg-orange-600"></span>
            </span>
            System Online: Ready for Innovation
          </motion.div>

          <h1 className="text-5xl md:text-8xl font-black text-white tracking-tighter mb-6 leading-[0.9]">
            AHMED <br /> 
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-orange-400 via-amber-500 to-orange-600">
              TAREK<span className="text-white">_</span>
            </span>
          </h1>

          <div className="flex items-center gap-4 mb-8">
            <Terminal size={20} className="text-orange-500" />
            <TypeAnimation
              sequence={["Full-Stack Engineer", 2000, "Solution Architect", 2000, "Performance Expert", 2000]}
              wrapper="h2"
              speed={50}
              repeat={Infinity}
              className="text-xl md:text-2xl text-zinc-400 font-bold font-mono tracking-tight"
            />
          </div>

          <p className="text-zinc-500 text-lg mb-12 max-w-xl leading-relaxed font-light">
             Engineering <span className="text-white font-medium">high-availability systems</span> and 
             fluid digital interfaces. Specializing in turning complex logic into 
             <span className="text-orange-500 italic"> high-performance reality</span>.
          </p>

          <div className="flex flex-wrap gap-5 mb-12">
            <Link href="#contact">
              <motion.button 
                whileHover={{ scale: 1.02, y: -2 }}
                whileTap={{ scale: 0.98 }}
                className="group relative px-10 py-5 bg-orange-600 text-white rounded-2xl font-black text-sm uppercase tracking-widest flex items-center gap-3 shadow-[0_20px_40px_rgba(234,88,12,0.2)] hover:shadow-orange-600/40 transition-all"
              >
                Hire Me Now
                <ArrowRight size={18} className="group-hover:translate-x-1 transition-transform" />
              </motion.button>
            </Link>

            <Link href="#projects">
              <motion.button 
                whileHover={{ backgroundColor: "rgba(255,255,255,0.05)", y: -2 }}
                className="px-10 py-5 border border-zinc-800 text-zinc-400 hover:text-white rounded-2xl font-bold text-sm uppercase tracking-widest transition-all backdrop-blur-sm"
              >
                View Portfolio
              </motion.button>
            </Link>
          </div>

          <div className="flex gap-4">
            {[
              { icon: Github, link: "https://github.com/Ahmedtarek75" },
              { icon: Linkedin, link: "https://www.linkedin.com/in/ahmed-tarek-7730602a8" }
            ].map((social, i) => (
              <a 
                key={i} 
                href={social.link} 
                className="p-4 rounded-2xl bg-zinc-900/50 border border-white/5 text-zinc-500 hover:text-orange-500 hover:border-orange-500/30 transition-all shadow-xl"
              >
                <social.icon size={20} />
              </a>
            ))}
          </div>
        </motion.div>
      </div>

      {/* FOOTER STATS */}
      <motion.div 
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className="max-w-7xl mx-auto w-full grid grid-cols-2 lg:grid-cols-4 gap-0 mt-24 border border-white/5 bg-zinc-950/50 backdrop-blur-xl rounded-[2.5rem] overflow-hidden shadow-2xl"
      >
        {[
          { label: "Systems Architecture", value: "Pro" },
          { label: "End-to-End Projects", value: "12+" },
          { label: "Code Optimization", value: "99.9%" },
          { label: "Client Satisfaction", value: `${count}%` },
        ].map((stat, i) => (
          <div key={i} className="p-8 border-r border-white/5 last:border-r-0 flex flex-col items-center lg:items-start group hover:bg-orange-600/[0.02] transition-colors">
            <h3 className="text-3xl font-black text-white group-hover:text-orange-500 transition-colors">{stat.value}</h3>
            <p className="text-zinc-600 text-[10px] font-black uppercase tracking-[0.2em]">{stat.label}</p>
          </div>
        ))}
      </motion.div>
    </section>
  );
}