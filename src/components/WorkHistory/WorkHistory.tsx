"use client";

import { motion, useScroll, useSpring } from "framer-motion";
import { useRef } from "react";

const jobs = [
  {
    role: "Senior Backend Engineer",
    company: "Foodie",
    date: "2022 — Present",
    colorClass: "bg-primary text-primary ring-background",
    description: [
      <>Engineered infrastructure achieving a <strong className="text-primary">5x improvement in response times</strong> across core service endpoints.</>,
      <>Architected complex <strong className="text-primary">MongoDB query optimization</strong> strategies, reducing database load by 40% during peak hours.</>,
      <>Lead developer for multi-tenant SaaS integration, managing high-throughput food delivery logistics.</>
    ]
  },
  {
    role: "Full-Stack Engineer",
    company: "Volocopter GmbH",
    date: "2020 — 2022",
    colorClass: "bg-outline-variant group-hover:bg-primary ring-background",
    description: [
      <>Developed mission-critical dashboards for urban air mobility fleet monitoring. Utilized React and FastAPI to provide real-time telemetry visualization with sub-second latency.</>
    ]
  },
  {
    role: "Software Developer",
    company: "Folio3",
    date: "2018 — 2020",
    colorClass: "bg-outline-variant group-hover:bg-primary ring-background",
    description: [
      <>Contributed to enterprise-level ERP solutions, focusing on Python/Django backends and Angular frontends. Streamlined deployment pipelines using early-stage Docker configurations.</>
    ]
  }
];

export default function WorkHistory() {
  const containerRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start center", "end center"]
  });

  const scaleY = useSpring(scrollYProgress, {
    stiffness: 100,
    damping: 30,
    restDelta: 0.001
  });

  return (
    <section className="py-32 px-8 bg-surface-container-low" id="experience">
      <div className="max-w-5xl mx-auto" ref={containerRef}>
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          className="mb-16"
        >
          <span className="font-['JetBrains_Mono'] text-[10px] text-primary tracking-[0.2em] uppercase font-bold block mb-2">
            01 // CAREER PATH
          </span>
          <h2 className="text-4xl font-headline font-bold">Work History</h2>
        </motion.div>

        <div className="relative">
          {/* Timeline Track Base */}
          <div className="absolute left-6 md:left-1/2 top-0 bottom-0 w-[2px] bg-outline-variant/10 -translate-x-1/2"></div>
          {/* Timeline Track Animated */}
          <motion.div 
            className="absolute left-6 md:left-1/2 top-0 bottom-0 w-[2px] bg-primary -translate-x-1/2 origin-top"
            style={{ scaleY }}
          />
          
          {jobs.map((job, index) => {
            const isEven = index % 2 === 0;
            return (
              <motion.div 
                key={index}
                initial={{ opacity: 0, x: isEven ? -50 : 50 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, margin: "-100px" }}
                transition={{ duration: 0.6, ease: "easeOut" }}
                className="relative grid grid-cols-1 md:grid-cols-2 gap-6 md:gap-8 mb-24 items-start group"
              >
                <div className={`absolute left-6 md:left-1/2 w-4 h-4 rounded-full -translate-x-1/2 ring-4 z-10 transition-colors ${job.colorClass}`}></div>
                
                <div className={isEven ? "pl-16 md:pl-0 md:text-right md:pr-12" : "pl-16 md:pl-12 md:order-2 text-left"}>
                  <span className="font-mono text-primary text-sm mb-1 block">
                    {job.date}
                  </span>
                  <h3 className="text-2xl font-bold text-on-surface">{job.role}</h3>
                  <span className="text-on-surface-variant font-medium">{job.company}</span>
                </div>
                
                <motion.div 
                  className={isEven 
                    ? "ml-16 md:ml-0 md:pl-12 bg-surface-container-high p-8 rounded-xl shadow-xl shadow-black/20 border border-outline-variant/10 transition-colors" 
                    : "ml-16 md:ml-0 md:order-1 md:text-right md:pr-12 bg-surface-container-high p-8 rounded-xl shadow-xl shadow-black/20 border border-outline-variant/10 transition-colors"
                  }
                  whileHover={{ 
                    scale: 1.02,
                    borderColor: "rgba(110,219,168,0.3)",
                    boxShadow: "0 25px 50px -12px rgba(0, 0, 0, 0.5), 0 0 20px rgba(110,219,168,0.1)"
                  }}
                  transition={{ duration: 0.3 }}
                >
                  <ul className="space-y-4 text-on-surface-variant leading-relaxed text-left">
                    {job.description.map((point, i) => (
                      <li key={i} className={isEven ? "flex gap-3" : "flex gap-3 md:justify-end"}>
                        {isEven ? <span className="text-primary font-bold">·</span> : null}
                        <span className={isEven ? "" : "md:text-right text-left w-full"}>{point}</span>
                        {!isEven ? <span className="text-primary font-bold hidden md:block">·</span> : null}
                      </li>
                    ))}
                  </ul>
                </motion.div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
