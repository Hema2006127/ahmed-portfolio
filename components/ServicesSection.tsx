"use client";
import ServiceCard from "./ServiceCard";
import { servicesData } from "./data/servicesData";
import { motion } from "framer-motion";

const ServicesSection = () => {
  return (
    // التغيير للأسود الكربوني #050505 ليتناسق مع الهوية الجديدة
    <section id="services" className="relative py-32 bg-[#050505] scroll-mt-20 overflow-hidden">
      
      {/* لمسة خلفية: وهج برتقالي خافت جداً ليعطي عمق */}
      <div className="absolute top-0 right-0 w-[400px] h-[400px] bg-orange-600/5 blur-[120px] rounded-full pointer-events-none" />

      <div className="container mx-auto px-6 relative z-10">
        {/* Header Section */}
        <div className="flex flex-col items-center text-center mb-24">
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-orange-500/20 bg-orange-500/5 mb-6"
          >
            <span className="w-2 h-2 rounded-full bg-orange-500 animate-pulse" />
            <span className="text-[10px] font-black font-mono uppercase tracking-[0.2em] text-orange-400">
              Expertise & Solutions
            </span>
          </motion.div>

          <h2 className="text-4xl md:text-6xl font-black text-white mb-6 tracking-tight leading-none uppercase">
            Services I <span className="text-transparent bg-clip-text bg-gradient-to-r from-orange-400 to-amber-600">Offer</span>
          </h2>

          <div className="w-24 h-1 bg-gradient-to-r from-orange-600 to-transparent rounded-full mb-8" />

          <p className="text-zinc-500 max-w-2xl mx-auto text-lg md:text-xl font-light leading-relaxed">
            Delivering <span className="text-white font-medium">high-performance</span> software solutions focused on scalability, 
            cutting-edge architecture, and seamless user experiences.
          </p>
        </div>
        
        {/* Services Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-7xl mx-auto">
          {servicesData.map((service, index) => (
            <ServiceCard 
              key={service.id} 
              service={service} 
              index={index} 
            />
          ))}
        </div>

        {/* Bottom Call to Action */}
        <div className="mt-20 text-center">
          <p className="text-zinc-600 text-[10px] font-black font-mono tracking-[0.3em] uppercase">
            Ready to build something extraordinary?
          </p>
        </div>
      </div>
    </section>
  );
};

export default ServicesSection;