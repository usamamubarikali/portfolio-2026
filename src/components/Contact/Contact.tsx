"use client";

import { motion } from "framer-motion";

export default function Contact() {
  return (
    <section className="py-32 px-8 overflow-hidden" id="contact">
      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-20 items-center">
        <motion.div
          initial={{ opacity: 0, x: -50 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, ease: "easeOut" }}
        >
          <span className="font-['JetBrains_Mono'] text-[10px] text-primary tracking-[0.2em] uppercase font-bold block mb-2">
            04 // CONNECT
          </span>
          <h2 className="text-5xl md:text-6xl font-headline font-black mb-8">
            Start a <span className="text-primary italic">Project</span>.
          </h2>
          <p className="text-xl text-on-surface-variant mb-12 leading-relaxed">
            Currently available for senior-level engineering opportunities and specialized architectural consulting.
          </p>
          <div className="flex flex-col gap-6">
            <div className="flex items-center gap-6 group">
              <div className="w-12 h-12 rounded-full border border-outline-variant/30 flex items-center justify-center group-hover:bg-primary/10 transition-colors">
                <span className="material-symbols-outlined text-primary">alternate_email</span>
              </div>
              <div>
                <span className="font-mono text-[10px] uppercase opacity-40">Email Me</span>
                <p className="text-lg font-bold">hello@usamaali.dev</p>
              </div>
            </div>
            <div className="flex items-center gap-6 group">
              <div className="w-12 h-12 rounded-full border border-outline-variant/30 flex items-center justify-center group-hover:bg-primary/10 transition-colors">
                <span className="material-symbols-outlined text-primary">share</span>
              </div>
              <div className="flex gap-4">
                <a href="#" className="text-2xl hover:text-primary transition-colors font-bold">LinkedIn</a>
                <span className="opacity-20">/</span>
                <a href="#" className="text-2xl hover:text-primary transition-colors font-bold">GitHub</a>
              </div>
            </div>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, x: 50 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, ease: "easeOut", delay: 0.2 }}
          className="bg-surface-container-high p-10 rounded-2xl border border-outline-variant/10 shadow-2xl relative"
        >
          <div className="absolute -top-4 -left-4 bg-primary text-on-primary font-mono text-xs px-4 py-1 rounded">
            MESSAGE.EXE
          </div>
          <motion.form 
            className="space-y-6"
            variants={{
              hidden: { opacity: 0 },
              show: {
                opacity: 1,
                transition: { staggerChildren: 0.15, delayChildren: 0.3 }
              }
            }}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true }}
          >
            <motion.div 
              className="space-y-2"
              variants={{
                hidden: { opacity: 0, x: 20 },
                show: { opacity: 1, x: 0, transition: { duration: 0.5, ease: "easeOut" } }
              }}
            >
              <label className="font-['JetBrains_Mono'] text-[10px] uppercase tracking-widest opacity-60">Full Name</label>
              <input 
                type="text" 
                placeholder="John Doe" 
                className="w-full bg-surface border border-outline-variant/20 rounded-lg px-4 py-3 focus:outline-none focus:border-primary transition-colors text-on-surface hover:border-primary/50" 
              />
            </motion.div>
            <motion.div 
              className="space-y-2"
              variants={{
                hidden: { opacity: 0, x: 20 },
                show: { opacity: 1, x: 0, transition: { duration: 0.5, ease: "easeOut" } }
              }}
            >
              <label className="font-['JetBrains_Mono'] text-[10px] uppercase tracking-widest opacity-60">Email Address</label>
              <input 
                type="email" 
                placeholder="john@example.com" 
                className="w-full bg-surface border border-outline-variant/20 rounded-lg px-4 py-3 focus:outline-none focus:border-primary transition-colors text-on-surface hover:border-primary/50" 
              />
            </motion.div>
            <motion.div 
              className="space-y-2"
              variants={{
                hidden: { opacity: 0, x: 20 },
                show: { opacity: 1, x: 0, transition: { duration: 0.5, ease: "easeOut" } }
              }}
            >
              <label className="font-['JetBrains_Mono'] text-[10px] uppercase tracking-widest opacity-60">Project Brief</label>
              <textarea 
                rows={4} 
                placeholder="How can I help you?" 
                className="w-full bg-surface border border-outline-variant/20 rounded-lg px-4 py-3 focus:outline-none focus:border-primary transition-colors text-on-surface hover:border-primary/50"
              ></textarea>
            </motion.div>
            <motion.button 
              type="submit" 
              variants={{
                hidden: { opacity: 0, y: 20 },
                show: { opacity: 1, y: 0, transition: { duration: 0.5, ease: "easeOut" } }
              }}
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              className="w-full py-4 bg-primary text-on-primary font-bold rounded-lg hover:shadow-[0_0_30px_rgba(110,219,168,0.4)] transition-shadow"
            >
              Send Transmission
            </motion.button>
          </motion.form>
        </motion.div>
      </div>
    </section>
  );
}
