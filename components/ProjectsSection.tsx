"use client";
import { useState } from "react";
import { projectsData } from "./data/projectsData";
import ProjectCard from "./ProjectCard";
import { motion } from "framer-motion";

const ProjectsSection = () => {
  const [expandedId, setExpandedId] = useState<string>(projectsData[0].id);

  return (
    // تم التغيير إلى الأسود الصريح #050505 ليتماشى مع الهوية الجديدة
    <section id="projects" className="py-32 bg-[#050505] min-h-screen scroll-mt-20 relative overflow-hidden">
      
      {/* عناصر خلفية جمالية (توهج خفيف خلف المشاريع) */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-orange-600/5 blur-[120px] rounded-full pointer-events-none" />

      <div className="container mx-auto px-6 relative z-10">
        
        {/* Header Section */}
        <div className="text-center mb-24">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
            >
              <h2 className="text-5xl md:text-7xl font-black text-white mb-6 tracking-tighter uppercase leading-none">
                Featured <span className="text-transparent bg-clip-text bg-gradient-to-r from-orange-400 to-amber-600">Architectures</span>
              </h2>
              <p className="text-zinc-500 font-light text-lg max-w-2xl mx-auto">
                Explore a collection of high-performance applications built with focus on 
                <span className="text-zinc-300 font-medium"> scalability</span> and 
                <span className="text-orange-500/80 italic"> user-centric design</span>.
              </p>
              <div className="w-24 h-1 bg-gradient-to-r from-orange-600 to-transparent mx-auto mt-8 rounded-full" />
            </motion.div>
        </div>

        {/* Projects Layout - Accordion Style */}
        <motion.div 
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 0.8 }}
          className="flex flex-col lg:flex-row gap-5 max-w-7xl mx-auto h-auto lg:h-[600px]"
        >
          {projectsData.map((project) => (
            <ProjectCard
              key={project.id}
              project={project}
              isExpanded={expandedId === project.id}
              onExpand={setExpandedId}
            />
          ))}
        </motion.div>

        {/* Footer Hint */}
        <div className="mt-20 text-center">
           <motion.p 
             animate={{ opacity: [0.3, 0.6, 0.3] }}
             transition={{ repeat: Infinity, duration: 3 }}
             className="text-zinc-600 text-[10px] font-black font-mono tracking-[0.3em] uppercase"
           >
             Interactive Experience // Click to Expand
           </motion.p>
        </div>

      </div>
    </section>
  );
};

export default ProjectsSection;