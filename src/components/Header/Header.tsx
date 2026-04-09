"use client";

import Link from 'next/link';
import { motion, AnimatePresence } from 'framer-motion';
import { useState } from 'react';

export default function Header() {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  return (
    <>
      <motion.header
        initial={{ y: -100, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
        className="fixed top-0 w-full z-50 bg-[#131313]/60 backdrop-blur-md shadow-[0_20px_40px_rgba(110,219,168,0.05)]"
      >
        <div className="max-w-7xl mx-auto flex justify-between items-center px-8 py-4">
          <div className="flex items-center gap-2 group cursor-pointer">
            <span className="material-symbols-outlined text-[#6edba8]">terminal</span>
            <span className="text-xl font-bold tracking-tighter text-[#6edba8] font-['Plus_Jakarta_Sans']">
              Usama Ali
            </span>
          </div>
          
          <nav className="hidden lg:flex items-center gap-8">
            <Link href="#experience" className="text-[#e5e2e1]/70 font-medium hover:text-[#6edba8] transition-colors font-['Plus_Jakarta_Sans']">
              Experience
            </Link>
            <Link href="#tech" className="text-[#e5e2e1]/70 font-medium hover:text-[#6edba8] transition-colors font-['Plus_Jakarta_Sans']">
              Tech Stack
            </Link>
            <Link href="#projects" className="text-[#e5e2e1]/70 font-medium hover:text-[#6edba8] transition-colors font-['Plus_Jakarta_Sans']">
              Projects
            </Link>
            <Link href="#contact" className="px-5 py-2 rounded-lg bg-gradient-to-br from-primary to-primary-container text-on-primary font-bold tracking-tight hover:shadow-[0_0_20px_rgba(110,219,168,0.3)] transition-all">
              Contact
            </Link>
          </nav>
          
          <button 
            className="lg:hidden text-[#6edba8] z-50"
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          >
            <span className="material-symbols-outlined">
              {isMobileMenuOpen ? "close" : "menu"}
            </span>
          </button>
        </div>
      </motion.header>

      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.3, ease: "easeOut" }}
            className="fixed inset-0 z-40 bg-[#1c1b1b] lg:hidden flex flex-col justify-center items-center gap-8 pt-20"
          >
            <Link onClick={() => setIsMobileMenuOpen(false)} href="#experience" className="text-2xl text-[#e5e2e1] font-bold hover:text-[#6edba8] transition-colors font-['Plus_Jakarta_Sans']">
              Experience
            </Link>
            <Link onClick={() => setIsMobileMenuOpen(false)} href="#tech" className="text-2xl text-[#e5e2e1] font-bold hover:text-[#6edba8] transition-colors font-['Plus_Jakarta_Sans']">
              Tech Stack
            </Link>
            <Link onClick={() => setIsMobileMenuOpen(false)} href="#projects" className="text-2xl text-[#e5e2e1] font-bold hover:text-[#6edba8] transition-colors font-['Plus_Jakarta_Sans']">
              Projects
            </Link>
            <Link onClick={() => setIsMobileMenuOpen(false)} href="#contact" className="px-8 py-4 mt-4 rounded-lg bg-gradient-to-br from-primary to-primary-container text-on-primary font-bold text-xl tracking-tight transition-all">
              Start a Project
            </Link>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
