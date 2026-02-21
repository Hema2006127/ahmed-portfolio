"use client";

import { motion } from "framer-motion";
import { CheckCircle2, GraduationCap } from "lucide-react";
import { Education } from "./data/educationData";

export default function EducationCard({ edu, index }: { edu: Education; index: number }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ delay: index * 0.1, duration: 0.5 }}
      className="group relative p-8 rounded-[2rem] bg-[#0A0A0A]/60 border border-white/5 hover:border-orange-500/30 transition-all duration-500 overflow-hidden backdrop-blur-xl"
    >
      {/* التأثير الضوئي البرتقالي عند التحويم */}
      <div className="absolute inset-0 bg-gradient-to-br from-orange-500/5 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />

      <div className="flex flex-col md:flex-row items-start gap-6 relative z-10">
        
        {/* حاوية الشعار (Logo) */}
        <div className="relative shrink-0 w-20 h-20 rounded-2xl overflow-hidden bg-zinc-950 border border-white/10 flex items-center justify-center group-hover:border-orange-500/40 transition-all duration-500 shadow-2xl">
          {edu.logo ? (
            <img 
              src={edu.logo} 
              alt={edu.institution}
              className="w-full h-full object-contain p-2 grayscale group-hover:grayscale-0 group-hover:scale-110 transition-all duration-500"
            />
          ) : (
            <GraduationCap size={32} className="text-orange-500/50" />
          )}
        </div>
        
        <div className="flex-1">
          <div className="flex flex-col mb-4">
            <div className="flex items-center gap-2 mb-2">
               <span className="text-[10px] font-mono text-orange-500 font-bold tracking-[0.2em] uppercase">
                {edu.duration}
              </span>
              {!edu.isCompleted && (
                 <span className="px-2 py-0.5 rounded-full bg-orange-500/10 border border-orange-500/20 text-[9px] text-orange-400 font-black uppercase animate-pulse">
                    On-Going
                 </span>
              )}
            </div>
            
            <h3 className="text-2xl font-black text-white tracking-tight group-hover:text-orange-400 transition-colors duration-300 uppercase">
              {edu.title}
            </h3>
            <p className="text-zinc-500 font-medium text-sm md:text-base italic">{edu.institution}</p>
          </div>
          
          <p className="text-zinc-400 text-sm leading-relaxed group-hover:text-zinc-200 transition-colors duration-300 line-clamp-3 font-light">
            {edu.description}
          </p>
        </div>
      </div>

      {/* أيقونة حالة الإتمام */}
      {edu.isCompleted && (
        <div className="absolute top-8 right-8 opacity-10 group-hover:opacity-100 group-hover:scale-110 transition-all duration-500">
          <CheckCircle2 size={22} className="text-orange-500" />
        </div>
      )}

      {/* الخط الجمالي السفلي */}
      <div className="absolute bottom-0 left-0 w-0 h-[2px] bg-gradient-to-r from-orange-600 via-amber-400 to-transparent group-hover:w-full transition-all duration-700 ease-in-out" />
    </motion.div>
  );
}