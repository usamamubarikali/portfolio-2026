"use client";

import { motion } from "framer-motion";

export default function Skills() {
  return (
    <section className="py-32 px-8" id="tech">
      <div className="max-w-7xl mx-auto">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-20"
        >
          <span className="font-['JetBrains_Mono'] text-[10px] text-primary tracking-[0.2em] uppercase font-bold block mb-2">
            02 // ARSENAL
          </span>
          <h2 className="text-4xl md:text-5xl font-headline font-bold">Tech Stack &amp; Infrastructure</h2>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-12 gap-6">
          {/* Backend (Span 5) */}
          <motion.div 
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="md:col-span-5 bg-surface-container-low p-8 rounded-2xl border border-outline-variant/10"
          >
            <div className="flex items-center gap-4 mb-8">
              <div className="p-3 bg-primary/10 rounded-lg">
                <span className="material-symbols-outlined text-primary">database</span>
              </div>
              <h3 className="font-['Plus_Jakarta_Sans'] font-bold text-xl uppercase tracking-tighter">Backend Systems</h3>
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div className="bg-surface-container-high p-4 rounded border border-outline-variant/5 hover:border-primary/40 transition-colors group">
                <span className="font-['JetBrains_Mono'] text-xs text-primary block mb-2">01. Language</span>
                <span className="text-on-surface font-semibold group-hover:text-primary transition-colors">Python</span>
              </div>
              <div className="bg-surface-container-high p-4 rounded border border-outline-variant/5 hover:border-primary/40 transition-colors group">
                <span className="font-['JetBrains_Mono'] text-xs text-primary block mb-2">02. Framework</span>
                <span className="text-on-surface font-semibold group-hover:text-primary transition-colors">Django</span>
              </div>
              <div className="bg-surface-container-high p-4 rounded border border-outline-variant/5 hover:border-primary/40 transition-colors group">
                <span className="font-['JetBrains_Mono'] text-xs text-primary block mb-2">03. Performance</span>
                <span className="text-on-surface font-semibold group-hover:text-primary transition-colors">FastAPI</span>
              </div>
              <div className="bg-surface-container-high p-4 rounded border border-outline-variant/5 hover:border-primary/40 transition-colors group">
                <span className="font-['JetBrains_Mono'] text-xs text-primary block mb-2">04. Data</span>
                <span className="text-on-surface font-semibold group-hover:text-primary transition-colors">Node.js</span>
              </div>
            </div>
          </motion.div>

          {/* Cloud/DevOps (Span 7) */}
          <motion.div 
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="md:col-span-7 bg-surface-container-high p-8 rounded-2xl border border-primary/10 relative overflow-hidden"
          >
            <motion.div 
              animate={{ 
                scale: [1, 1.2, 1],
                rotate: [0, 90, 0]
              }}
              transition={{ 
                duration: 20, 
                repeat: Infinity,
                ease: "linear"
              }}
              className="absolute top-0 right-0 w-32 h-32 bg-primary/5 rounded-full -translate-y-1/2 translate-x-1/2 blur-2xl"
            />
            <div className="flex items-center gap-4 mb-8">
              <div className="p-3 bg-primary/20 rounded-lg">
                <span className="material-symbols-outlined text-primary">cloud</span>
              </div>
              <h3 className="font-['Plus_Jakarta_Sans'] font-bold text-xl uppercase tracking-tighter">Cloud &amp; Orchestration</h3>
            </div>
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-6">
              <div className="flex flex-col gap-2">
                <span className="font-mono text-primary text-[10px]">provider</span>
                <span className="text-2xl font-headline font-bold">AWS (Lambda, S3)</span>
              </div>
              <div className="flex flex-col gap-2">
                <span className="font-mono text-primary text-[10px]">containerization</span>
                <span className="text-2xl font-headline font-bold">Docker</span>
              </div>
              <div className="flex flex-col gap-2">
                <span className="font-mono text-primary text-[10px]">scaling</span>
                <span className="text-2xl font-headline font-bold">Kubernetes</span>
              </div>
              <div className="flex flex-col gap-2">
                <span className="font-mono text-primary text-[10px]">ci/cd</span>
                <span className="text-2xl font-headline font-bold">GitHub Actions</span>
              </div>
              <div className="flex flex-col gap-2">
                <span className="font-mono text-primary text-[10px]">monitoring</span>
                <span className="text-2xl font-headline font-bold">Datadog</span>
              </div>
            </div>
          </motion.div>

          {/* Frontend (Span 12 Full) */}
          <motion.div 
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="md:col-span-12 bg-surface-container p-12 rounded-2xl border border-outline-variant/10 flex flex-col md:flex-row items-center gap-12"
          >
            <div className="md:w-1/3">
              <h3 className="text-3xl font-headline font-bold mb-4">Frontend Engineering</h3>
              <p className="text-on-surface-variant font-body">Crafting performant, pixel-perfect user experiences with modern reactive frameworks and type-safe architectures.</p>
            </div>
            <motion.div 
              className="md:w-2/3 flex flex-wrap gap-4"
              variants={{
                hidden: { opacity: 0 },
                show: {
                  opacity: 1,
                  transition: { staggerChildren: 0.1 }
                }
              }}
              initial="hidden"
              whileInView="show"
              viewport={{ once: true }}
            >
              {[
                { name: "React", color: "bg-blue-400" },
                { name: "Next.js", color: "bg-on-background" },
                { name: "TypeScript", color: "bg-blue-600" },
                { name: "Tailwind CSS", color: "bg-cyan-400" },
                { name: "Redux Toolkit", color: "bg-orange-500" }
              ].map((skill, index) => (
                <motion.span 
                  key={index}
                  variants={{
                    hidden: { opacity: 0, y: 20 },
                    show: { opacity: 1, y: 0, transition: { duration: 0.4, ease: "easeOut" } }
                  }}
                  whileHover={{ scale: 1.05, y: -5 }}
                  className="px-6 py-3 bg-background border border-outline-variant/20 rounded-full font-bold flex items-center gap-2 cursor-pointer shadow-sm hover:shadow-[0_5px_15px_rgba(110,219,168,0.15)] hover:border-primary/50 transition-colors"
                >
                  <span className={`w-2 h-2 rounded-full ${skill.color}`}></span> {skill.name}
                </motion.span>
              ))}
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
