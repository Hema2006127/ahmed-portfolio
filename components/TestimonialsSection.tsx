"use client";

import { motion, Variants } from "framer-motion";
import { Quote, Star } from "lucide-react";

const testimonials = [
  {
    name: "Ahmed Rayan",
    role: "CEO at TechFlow",
    content: "Ibrahim is an exceptional developer. The Flutter app he built exceeded our expectations in terms of performance and UI smoothness.",
    rating: 5,
    image: "https://api.dicebear.com/7.x/avataaars/svg?seed=Ahmed"
  },
  {
    name: "Sarah Johnson",
    role: "Product Manager",
    content: "The attention to detail in the Web Architecture Ibrahim designed is outstanding. Clean code and very scalable solutions.",
    rating: 5,
    image: "https://api.dicebear.com/7.x/avataaars/svg?seed=Sarah"
  },
  {
    name: "Khaled Ali",
    role: "Startup Founder",
    content: "Working with Ibrahim was a breeze. He understands the business requirements and translates them into high-quality technical products.",
    rating: 5,
    image: "https://api.dicebear.com/7.x/avataaars/svg?seed=Khaled"
  }
];

const containerVariants: Variants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.2 }
  }
};

const cardVariants: Variants = {
  hidden: { opacity: 0, y: 30, scale: 0.95 },
  visible: { 
    opacity: 1, 
    y: 0, 
    scale: 1,
    transition: { duration: 0.6, ease: [0.22, 1, 0.36, 1] }
  }
};

export default function TestimonialsSection() {
  return (
    <section id="testimonials" className="relative py-32 px-6 lg:px-20 bg-[#050505] overflow-hidden">
      
      {/* Amber Background Glows */}
      <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-orange-600/5 blur-[120px] rounded-full animate-pulse pointer-events-none" />
      <div className="absolute bottom-0 left-0 w-[500px] h-[500px] bg-amber-600/5 blur-[120px] rounded-full animate-pulse delay-1000 pointer-events-none" />

      <div className="relative z-10 max-w-7xl mx-auto">
        
        {/* Section Header */}
        <div className="text-center mb-24">
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className="inline-block px-4 py-1.5 mb-6 rounded-full border border-orange-500/20 bg-orange-500/5 backdrop-blur-md"
          >
            <span className="text-orange-500 font-black font-mono text-[10px] uppercase tracking-[0.3em]">
              Success Stories
            </span>
          </motion.div>
          
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-5xl md:text-7xl font-black text-white mt-4 tracking-tighter uppercase leading-none"
          >
            Client <span className="text-transparent bg-clip-text bg-gradient-to-r from-orange-400 to-amber-600">Voices.</span>
          </motion.h2>
          <p className="text-zinc-500 mt-8 max-w-xl mx-auto text-lg font-light leading-relaxed">
            Real feedback from partners who transformed their ideas into <span className="text-white">robust digital realities</span> through our collaboration.
          </p>
        </div>

        {/* Testimonials Grid */}
        <motion.div 
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          className="grid md:grid-cols-2 lg:grid-cols-3 gap-8"
        >
          {testimonials.map((item, i) => (
            <motion.div
              key={i}
              variants={cardVariants}
              whileHover={{ 
                y: -12, 
                transition: { duration: 0.3, ease: "easeOut" } 
              }}
              className="group relative p-10 rounded-[3rem] bg-zinc-900/20 border border-white/5 backdrop-blur-2xl hover:border-orange-500/30 transition-all duration-500 shadow-2xl overflow-hidden"
            >
              {/* Decorative Quote Icon (Orange) */}
              <div className="absolute top-10 right-10 text-orange-500/5 group-hover:text-orange-500/10 transition-colors duration-500 pointer-events-none">
                <Quote size={80} fill="currentColor" />
              </div>

              {/* Star Rating (Amber) */}
              <div className="flex gap-1 mb-8">
                {[...Array(item.rating)].map((_, starIdx) => (
                  <Star 
                    key={starIdx} 
                    size={14} 
                    className="fill-orange-500 text-orange-500" 
                  />
                ))}
              </div>

              {/* Review Content */}
              <p className="text-zinc-300 text-lg leading-relaxed mb-12 relative z-10 font-light italic">
                "{item.content}"
              </p>

              {/* Footer: Client Info */}
              <div className="flex items-center gap-4 border-t border-white/5 pt-10">
                <div className="relative flex-shrink-0">
                   <div className="absolute inset-0 bg-orange-600 rounded-2xl blur-lg opacity-0 group-hover:opacity-20 transition-opacity duration-500" />
                   <img 
                    src={item.image} 
                    alt={item.name} 
                    className="relative w-14 h-14 rounded-2xl border border-zinc-800 group-hover:border-orange-500/50 transition-all duration-500 object-cover grayscale group-hover:grayscale-0"
                  />
                </div>
                <div>
                  <h4 className="text-white font-black text-sm uppercase tracking-wider group-hover:text-orange-400 transition-colors duration-300">
                    {item.name}
                  </h4>
                  <p className="text-zinc-600 text-[10px] font-mono tracking-widest uppercase mt-1">
                    {item.role}
                  </p>
                </div>
              </div>

              {/* Hover Glow Overlay */}
              <div className="absolute inset-0 rounded-[3rem] bg-gradient-to-tr from-orange-500/5 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-700 pointer-events-none" />
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}