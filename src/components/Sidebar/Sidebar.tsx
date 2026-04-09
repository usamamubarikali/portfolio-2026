"use client";

import Link from 'next/link';
import { motion, useScroll, useSpring } from 'framer-motion';

const navVariants = {
  hidden: { opacity: 0, x: -20 },
  visible: { opacity: 1, x: 0 }
};

export default function Sidebar() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 100,
    damping: 30,
    restDelta: 0.001
  });

  return (
    <motion.aside 
      initial={{ opacity: 0, x: -50 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ duration: 0.8, ease: "easeOut" }}
      className="fixed left-0 top-0 h-screen z-40 hidden lg:flex flex-col bg-[#1c1b1b] w-64 border-r border-[#3e4942]/15"
    >
      <div className="p-8 pt-24">
        <div className="text-[#6edba8] font-mono mb-12 flex flex-col gap-1">
          <span className="font-['JetBrains_Mono'] uppercase tracking-widest text-[10px] opacity-50">
            Identity
          </span>
          <span className="text-lg font-bold">[00] .navigation {}</span>
        </div>
        <motion.nav 
          initial="hidden"
          animate="visible"
          variants={{
            visible: { transition: { staggerChildren: 0.1, delayChildren: 0.3 } }
          }}
          className="flex flex-col gap-2"
        >
          <motion.div variants={navVariants}>
            <Link
              href="#experience"
              className="flex items-center gap-4 px-4 py-3 text-[#e5e2e1]/60 hover:bg-[#2a2a2a]/50 hover:text-[#6edba8] transition-all group"
            >
              <span className="material-symbols-outlined text-sm transition-transform group-hover:scale-110">history_edu</span>
              <span className="font-['JetBrains_Mono'] uppercase tracking-widest text-xs">
                Experience
              </span>
            </Link>
          </motion.div>
          
          <motion.div variants={navVariants}>
            <Link
              href="#tech"
              className="flex items-center gap-4 px-4 py-3 text-[#e5e2e1]/60 hover:bg-[#2a2a2a]/50 hover:text-[#6edba8] transition-all group"
            >
              <span className="material-symbols-outlined text-sm transition-transform group-hover:scale-110">layers</span>
              <span className="font-['JetBrains_Mono'] uppercase tracking-widest text-xs">
                Tech Stack
              </span>
            </Link>
          </motion.div>
          
          <motion.div variants={navVariants}>
            <Link
              href="#projects"
              className="flex items-center gap-4 px-4 py-3 text-[#e5e2e1]/60 hover:bg-[#2a2a2a]/50 hover:text-[#6edba8] transition-all group"
            >
              <span className="material-symbols-outlined text-sm transition-transform group-hover:scale-110">code</span>
              <span className="font-['JetBrains_Mono'] uppercase tracking-widest text-xs">
                Projects
              </span>
            </Link>
          </motion.div>
          
          <motion.div variants={navVariants}>
            <Link
              href="#contact"
              className="flex items-center gap-4 px-4 py-3 text-[#e5e2e1]/60 hover:bg-[#2a2a2a]/50 hover:text-[#6edba8] transition-all group"
            >
              <span className="material-symbols-outlined text-sm transition-transform group-hover:scale-110">mail</span>
              <span className="font-['JetBrains_Mono'] uppercase tracking-widest text-xs">
                Contact
              </span>
            </Link>
          </motion.div>
        </motion.nav>
      </div>
      
      <div className="mt-auto p-8 opacity-40 hover:opacity-100 transition-opacity">
        <div className="h-1 w-full bg-outline-variant/20 rounded-full overflow-hidden flex">
          <motion.div 
            className="h-full bg-primary origin-left"
            style={{ scaleX, width: "100%" }}
          />
        </div>
        <p className="font-mono text-[10px] mt-2 text-primary">SCROLL_PROGRESS</p>
      </div>
    </motion.aside>
  );
}
