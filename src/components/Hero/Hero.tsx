"use client";

import Link from 'next/link';
import { motion, Variants, useScroll, useTransform } from 'framer-motion';
import { useEffect, useState } from "react";
import Particles, { initParticlesEngine } from "@tsparticles/react";
import { loadSlim } from "@tsparticles/slim";

const containerVariants: Variants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.15,
      delayChildren: 0.2,
    },
  },
};

const wordRevealVariants: Variants = {
  hidden: { filter: "blur(10px)", opacity: 0, y: 20 },
  visible: { 
    filter: "blur(0px)", 
    opacity: 1, 
    y: 0,
    transition: { duration: 0.8, ease: [0.16, 1, 0.3, 1] }
  }
};

const itemVariants: Variants = {
  hidden: { opacity: 0, y: 30 },
  visible: { 
    opacity: 1, 
    y: 0,
    transition: { duration: 0.8, ease: "easeOut" }
  },
};

export default function Hero() {
  const [init, setInit] = useState(false);
  const { scrollYProgress } = useScroll();
  const avatarY = useTransform(scrollYProgress, [0, 0.2], [0, 100]);
  const avatarOpacity = useTransform(scrollYProgress, [0, 0.2], [1, 0]);

  useEffect(() => {
    initParticlesEngine(async (engine) => {
      await loadSlim(engine);
    }).then(() => {
      setInit(true);
    });
  }, []);

  return (
    <section className="relative min-h-screen flex items-center px-8 pt-20 overflow-hidden" id="hero">
      {init && (
        <Particles
          id="tsparticles"
          className="absolute inset-0 -z-20 pointer-events-none"
          options={{
            fullScreen: { enable: false, zIndex: -1 },
            particles: {
              number: { value: 60, density: { enable: true, width: 800, height: 800 } },
              color: { value: "#6edba8" },
              links: {
                enable: true,
                color: "#6edba8",
                distance: 150,
                opacity: 0.2,
                width: 1,
              },
              move: { enable: true, speed: 1, direction: "none", random: false, straight: false, outModes: "out" },
              size: { value: { min: 1, max: 3 } },
              opacity: { value: 0.4 },
            },
            interactivity: {
              events: {
                onHover: { enable: true, mode: "grab" },
              },
              modes: {
                grab: { distance: 140, links: { opacity: 0.5 } },
              },
            },
          }}
        />
      )}
      <div className="absolute top-0 right-0 w-full h-full pointer-events-none overflow-hidden -z-10">
        <motion.div 
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ 
            opacity: 1, 
            scale: 1,
            x: [0, 30, 0],
            y: [0, -30, 0]
          }}
          transition={{ 
            opacity: { duration: 2, ease: "easeOut" },
            scale: { duration: 2, ease: "easeOut" },
            x: { duration: 8, repeat: Infinity, ease: "easeInOut" },
            y: { duration: 10, repeat: Infinity, ease: "easeInOut" }
          }}
          className="absolute -top-1/4 -right-1/4 w-[800px] h-[800px] bg-primary/5 blur-[120px] rounded-full"
        />
        <motion.div 
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ 
            opacity: 1, 
            scale: 1,
            x: [0, -30, 0],
            y: [0, 30, 0]
          }}
          transition={{ 
            opacity: { duration: 2, ease: "easeOut", delay: 0.5 },
            scale: { duration: 2, ease: "easeOut", delay: 0.5 },
            x: { duration: 10, repeat: Infinity, ease: "easeInOut", delay: 0.5 },
            y: { duration: 8, repeat: Infinity, ease: "easeInOut", delay: 0.5 }
          }}
          className="absolute bottom-0 left-0 w-[600px] h-[600px] bg-primary-container/5 blur-[100px] rounded-full"
        />
      </div>

      <motion.div 
        className="max-w-4xl mx-auto lg:mx-0 w-full"
        variants={containerVariants}
        initial="hidden"
        animate="visible"
      >
        <motion.div variants={itemVariants} className="mb-6 flex items-center gap-3">
          <span className="font-['JetBrains_Mono'] text-xs text-primary bg-primary/10 px-3 py-1 rounded-full border border-primary/20 tracking-widest uppercase">
            Senior Full-Stack Engineer
          </span>
          <div className="h-[1px] w-12 bg-outline-variant/30"></div>
        </motion.div>

        <motion.h1 
          className="text-6xl md:text-8xl font-black font-headline tracking-tighter text-on-surface mb-6 leading-[0.9] flex flex-wrap"
          variants={{
            hidden: { opacity: 0 },
            visible: { opacity: 1, transition: { staggerChildren: 0.2, delayChildren: 0.4 } }
          }}
        >
          <motion.span variants={wordRevealVariants} className="mr-4">Usama</motion.span>
          <motion.span variants={wordRevealVariants} className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-primary-container">Ali.</motion.span>
        </motion.h1>

        <motion.p variants={itemVariants} className="text-xl md:text-2xl text-on-surface-variant font-body leading-relaxed max-w-2xl mb-12">
          Building <span className="text-on-surface font-semibold underline decoration-primary/40 decoration-2 underline-offset-4">Scalable Full-Stack Solutions</span> &amp; AWS Cloud Architecture that redefine performance benchmarks.
        </motion.p>

        <motion.div variants={itemVariants} className="flex flex-col sm:flex-row gap-6">
          <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
            <Link 
              href="#projects" 
              className="group flex items-center justify-center gap-3 px-8 py-4 bg-gradient-to-br from-primary to-primary-container text-on-primary font-bold rounded shadow-[0_0_20px_rgba(110,219,168,0.2)] hover:shadow-[0_0_40px_rgba(110,219,168,0.4)] transition-shadow"
            >
              View My Work
              <motion.span 
                className="material-symbols-outlined"
                initial={{ x: 0 }}
                whileHover={{ x: 5 }}
              >
                arrow_forward
              </motion.span>
            </Link>
          </motion.div>
          <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
            <Link 
              href="#contact" 
              className="flex items-center justify-center gap-3 px-8 py-4 border border-outline-variant hover:bg-surface-container-high transition-colors font-semibold rounded"
            >
              Let&apos;s Talk
              <span className="material-symbols-outlined">chat_bubble</span>
            </Link>
          </motion.div>
        </motion.div>

        <motion.div variants={itemVariants} className="mt-20 flex gap-12 items-center opacity-40">
          <div className="flex flex-col">
            <span className="font-mono text-xl font-bold">5+</span>
            <span className="font-['JetBrains_Mono'] text-[10px] uppercase tracking-widest">Years Exp.</span>
          </div>
          <div className="flex flex-col">
            <span className="font-mono text-xl font-bold">40+</span>
            <span className="font-['JetBrains_Mono'] text-[10px] uppercase tracking-widest">Deployments</span>
          </div>
          <div className="flex flex-col">
            <span className="font-mono text-xl font-bold">99.9%</span>
            <span className="font-['JetBrains_Mono'] text-[10px] uppercase tracking-widest">Uptime Avg.</span>
          </div>
        </motion.div>
      </motion.div>

      {/* Animated Avatar */}
      <motion.div 
        style={{ y: avatarY, opacity: avatarOpacity }}
        className="absolute bottom-0 right-10 md:right-32 w-64 md:w-[400px] pointer-events-none -z-0 hidden md:block"
        initial={{ y: 100, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 1, ease: "easeOut", delay: 0.5 }}
      >
        <img 
          src="/avatar.png" 
          alt="Avatar" 
          className="w-full h-auto drop-shadow-[0_20px_40px_rgba(110,219,168,0.2)] object-contain opacity-80 mix-blend-screen"
        />
      </motion.div>
    </section>
  );
}
