"use client";
import { useState } from "react";
import { motion, AnimatePresence, Variants } from "framer-motion";
import { Mail, Linkedin, Github, Phone, CheckCircle2, Sparkles } from "lucide-react";

const ContactSection = () => {
  const [status, setStatus] = useState<"idle" | "sending" | "success" | "error">("idle");

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setStatus("sending");
    const formData = new FormData(e.currentTarget);
    formData.append("access_key", "c8e66b5e-c182-4bbc-8384-71b453897867"); 

    try {
      const response = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        body: formData
      });
      const data = await response.json();
      if (data.success) setStatus("success");
      else setStatus("error");
    } catch {
      setStatus("error");
    }
  };

  const containerVariants: Variants = {
    hidden: { opacity: 0 },
    visible: { opacity: 1, transition: { staggerChildren: 0.1 } }
  };

  const itemVariants: Variants = {
    hidden: { x: -20, opacity: 0 },
    visible: { x: 0, opacity: 1, transition: { type: "spring", stiffness: 100 } }
  };

  const contactLinks = [
    { 
      icon: <Mail className="w-5 h-5" />, 
      label: "Direct Mail", 
      value: "ahmedtarek2006zatn@gmail.com", 
      href: "mailto:ahmedtarek75@example.com" 
    },
    { 
      icon: <Linkedin className="w-5 h-5" />, 
      label: "Linkedin Profile", 
      value: "Ahmed Tarek", 
      href: "https://www.linkedin.com/in/ahmed-tarek-7730602a8" 
    },
    { 
      icon: <Github className="w-5 h-5" />, 
      label: "Source Repo", 
      value: "Ahmedtarek75", 
      href: "https://github.com/Ahmedtarek75" 
    },
    { 
      icon: <Phone className="w-5 h-5" />, 
      label: "WhatsApp", 
      value: "+20 128 0357433", 
      href: "https://wa.me/201280357433" 
    },
  ];

  return (
    <section id="contact" className="relative py-24 bg-[#050505] overflow-hidden scroll-mt-20">
      {/* Amber Background Glow - استبدال الكحلي بتوهج كهرماني دافئ */}
      <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-orange-600/5 blur-[120px] rounded-full -z-10" />

      <div className="container mx-auto px-6 relative z-10">
        <motion.div 
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="grid lg:grid-cols-2 gap-16 items-center"
        >
          {/* الجانب الأيسر: معلومات التواصل */}
          <div className="space-y-10">
            <motion.div variants={itemVariants} className="space-y-6">
              <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-orange-500/20 bg-orange-500/5">
                <Sparkles className="w-4 h-4 text-orange-400" />
                <span className="text-xs font-semibold text-orange-400/80">Available for Opportunities</span>
              </div>
              <h2 className="text-6xl font-black text-white tracking-tighter leading-none">
                LET&apos;S <br />
                <span className="text-orange-500">WORK TOGETHER.</span>
              </h2>
              <p className="text-zinc-500 text-lg max-w-md font-light">
                Ready to bring your ideas to life? Let&apos;s build something extraordinary.
              </p>
            </motion.div>

            <motion.div variants={itemVariants} className="space-y-4">
              {contactLinks.map((item, i) => (
                <a 
                  key={i}
                  href={item.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-4 p-4 rounded-2xl bg-zinc-900/20 border border-white/5 hover:border-orange-500/30 transition-all group"
                >
                  <div className="w-10 h-10 rounded-xl bg-black flex items-center justify-center text-zinc-500 group-hover:bg-orange-600 group-hover:text-white transition-all shadow-xl">
                    {item.icon}
                  </div>
                  <div className="flex flex-col">
                    <span className="text-[10px] uppercase tracking-widest text-zinc-600 font-bold">{item.label}</span>
                    <span className="text-zinc-200 text-sm font-medium">{item.value}</span>
                  </div>
                </a>
              ))}
            </motion.div>
          </div>

          {/* الجانب الأيمن: الفورم */}
          <motion.div variants={itemVariants} className="relative">
            {/* توهج تحت الفورم */}
            <div className="absolute -inset-1 bg-orange-500/10 blur-3xl rounded-[2.5rem]" />
            
            <div className="relative bg-zinc-950 p-8 md:p-10 rounded-[2.5rem] border border-white/10 shadow-2xl">
              <h3 className="text-xl font-bold text-white mb-8 flex items-center gap-2">
                <div className="w-2 h-2 rounded-full bg-orange-500 animate-pulse" />
                Quick Message
              </h3>
              
              <AnimatePresence mode="wait">
                {status === "success" ? (
                  <motion.div initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }} className="py-12 text-center space-y-4">
                    <CheckCircle2 className="w-16 h-16 text-orange-500 mx-auto" />
                    <h4 className="text-white text-xl font-bold">Message Delivered!</h4>
                    <p className="text-zinc-500 text-sm">Thank you Ahmed, I will get back to you shortly.</p>
                    <button onClick={() => setStatus("idle")} className="text-orange-500 text-sm font-bold mt-4 hover:underline">Send Another</button>
                  </motion.div>
                ) : (
                  <form onSubmit={handleSubmit} className="space-y-6">
                    <div className="grid md:grid-cols-2 gap-6">
                      <div className="space-y-2">
                        <label className="text-[10px] uppercase tracking-widest text-zinc-600 ml-1">Identity</label>
                        <input name="name" type="text" required placeholder="Full Name" className="w-full bg-[#050505] border border-white/5 rounded-xl px-4 py-3 text-white outline-none focus:border-orange-500 transition-all placeholder:text-zinc-800" />
                      </div>
                      <div className="space-y-2">
                        <label className="text-[10px] uppercase tracking-widest text-zinc-600 ml-1">Email</label>
                        <input name="email" type="email" required placeholder="example@email.com" className="w-full bg-[#050505] border border-white/5 rounded-xl px-4 py-3 text-white outline-none focus:border-orange-500 transition-all placeholder:text-zinc-800" />
                      </div>
                    </div>

                    <div className="space-y-2">
                      <label className="text-[10px] uppercase tracking-widest text-zinc-600 ml-1">Message Body</label>
                      <textarea name="message" required rows={4} placeholder="Tell me about your project..." className="w-full bg-[#050505] border border-white/5 rounded-xl px-4 py-3 text-white outline-none focus:border-orange-500 transition-all resize-none placeholder:text-zinc-800" />
                    </div>

                    <button 
                      disabled={status === "sending"}
                      className="w-full py-4 rounded-xl bg-orange-600 text-white font-bold text-sm shadow-lg shadow-orange-900/20 hover:bg-orange-500 transition-all disabled:bg-zinc-900 disabled:text-zinc-700 hover:-translate-y-1 active:translate-y-0"
                    >
                      {status === "sending" ? "Sending..." : "Send Message"}
                    </button>
                  </form>
                )}
              </AnimatePresence>
            </div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
};

export default ContactSection;