"use client";
import { motion, AnimatePresence } from "framer-motion";
import { Project } from "./data/projectsData";
import { Smartphone, ExternalLink } from "lucide-react";

interface ProjectCardProps {
  project: Project;
  isExpanded: boolean;
  onExpand: (id: string) => void;
}

const ProjectCard = ({ project, isExpanded, onExpand }: ProjectCardProps) => {
  return (
    <motion.div
      layout
      onClick={() => onExpand(project.id)}
      className={`relative h-[600px] rounded-[2.5rem] overflow-hidden cursor-pointer transition-all duration-700 ease-[cubic-bezier(0.4,0,0.2,1)] bg-[#0A0A0A] border border-white/5 ${
        isExpanded
          ? "flex-[4] shadow-[0_20px_50px_rgba(234,88,12,0.15)] border-orange-500/20"
          : "flex-1 hover:border-orange-500/30"
      }`}
    >
      {!isExpanded && (
        <div className="absolute inset-0 z-10 flex items-center justify-center">
          <motion.div
            layout
            className="origin-center rotate-90 whitespace-nowrap text-xl font-black text-zinc-800 uppercase tracking-[0.4em] group-hover:text-orange-500/20 transition-colors"
          >
            {project.title}
          </motion.div>
        </div>
      )}

      <div className="flex h-full w-full">
        <AnimatePresence>
          {isExpanded && (
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              className="flex-[1.5] p-10 flex flex-col justify-center gap-6 bg-gradient-to-r from-black to-transparent"
            >
              <div className="flex items-center gap-3 text-orange-500">
                <Smartphone size={18} />
                <span className="text-[10px] font-black uppercase tracking-[0.2em]">
                  {project.category}
                </span>
              </div>

              <h3 className="text-4xl md:text-5xl font-black text-white tracking-tighter">
                {project.title}
              </h3>

              <p className="text-zinc-500 leading-relaxed text-sm font-light max-w-md">
                {project.description}
              </p>

              <div className="flex flex-wrap gap-2">
                {project.tags.map((tag) => (
                  <span
                    key={tag}
                    className="px-3 py-1 bg-orange-500/5 text-orange-400 text-[9px] font-bold uppercase tracking-wider rounded-lg border border-orange-500/10"
                  >
                    {tag}
                  </span>
                ))}
              </div>

              <motion.button 
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="mt-4 flex items-center gap-2 text-white bg-orange-600 w-fit px-8 py-4 rounded-2xl font-black text-xs uppercase tracking-widest hover:bg-orange-500 shadow-lg shadow-orange-600/20 transition-all"
              >
                Explore Case <ExternalLink size={14} />
              </motion.button>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Phone Side */}
        <div
          className={`relative flex-1 flex items-center justify-center p-6 transition-all duration-700 ${
            !isExpanded ? "opacity-10 grayscale brightness-50" : "opacity-100"
          }`}
        >
          {/* جهاز الموبايل بتصميم أغمق وأفخم */}
          <div className="relative w-[280px] h-[560px] bg-black rounded-[3rem] border-[10px] border-zinc-900 shadow-2xl overflow-hidden shadow-orange-500/5">
            
            {/* Dynamic Island / Notch */}
            <div className="absolute top-0 left-1/2 -translate-x-1/2 w-28 h-7 bg-zinc-900 rounded-b-3xl z-20 flex items-center justify-center">
                <div className="w-10 h-1 bg-zinc-800 rounded-full" />
            </div>

            {/* Scrollable Screenshots */}
            <div className="h-full w-full overflow-y-scroll snap-y snap-mandatory scrollbar-hide">
              {project.screenshots.map((img, idx) => (
                <img
                  key={idx}
                  src={img}
                  className="w-full h-auto snap-start"
                  alt={`Project slide ${idx}`}
                />
              ))}
            </div>
          </div>
          
          {/* توهج خلف الموبايل ليبرزه */}
          {isExpanded && (
            <div className="absolute inset-0 bg-orange-600/5 blur-[100px] -z-10 rounded-full animate-pulse" />
          )}
        </div>
      </div>
    </motion.div>
  );
};

export default ProjectCard;