"use client";

import { motion, Variants } from "framer-motion";

const projects = [
  {
    title: "Portfolio",
    description: "A high-editorial engineering portfolio built with pure CSS and Material 3 design tokens, optimized for lighthouse scores.",
    tags: ["React", "Tailwind", "Next.js"],
    imageUrl: "https://lh3.googleusercontent.com/aida-public/AB6AXuCeFYk00iQNcaitCfZBCQzHpR-UN-UJf7g_2Jr8b1SDOEa5xl9tmBy-VJ4eCsbaeZbcThAs3qk3VCaJyDoyyNryATuUO3LqcwxU0r7XsVp63_bbrPxUj9eIiptroe1h-0D6DZS_nN3TmLSV8CATgGyuVzNsCZT3kRIIhEBN1dOBi4f5jnNxbPswGcwPRpqiG5pB8CQeHfOPr2xzHcjVO-K1511xd8BTXw1TM1RBduPkjt6fXEO9WcmepLkg8TQ2H-YI3ihJ7ERrvQ",
    link: "#"
  },
  {
    title: "E-commerce",
    description: "Full-stack headless commerce platform featuring automated inventory management and Stripe integration.",
    tags: ["Python", "FastAPI", "PostgreSQL"],
    imageUrl: "https://lh3.googleusercontent.com/aida-public/AB6AXuBWDGY-Nrj50NxMuFwi8MM7a8XhMZVHysoMT2CULvg3gspWyNDI-7aIyLTu_Qg_3sq3ldRVy1kAiaC7bagPYPLE8zye1gIDkLCR9eCZGHdjznLCrXmLiKJT3L08UIMlMYHRv56AtORLsLocayAit5YrftxDxwAHV8COA6uOqltQmNn14NCBmXFMpJ8PBx_Fy3ZK6R02Edp4nCCw9ydlWmv1-SkacYXEGgFCRoBzpxek687NLVqSJYZb7pBza8_alsOHq1jdXOsA0Q",
    link: "#"
  },
  {
    title: "COMSATS Chatbot",
    description: "NLP-driven university assistant handling 5000+ daily queries with 95% intent accuracy using RAG architecture.",
    tags: ["LangChain", "OpenAI", "Docker"],
    imageUrl: "https://lh3.googleusercontent.com/aida-public/AB6AXuCd4Rko11neS9jf16yg9kPg_RQWqui-ORZroST2peCwYdScVB1rGJh2CmQgRiBUEPJVV5twZ-ZX2bA0Ab9HZGmFUYD-7WXIACwMRU1VnrordxrpvCLoD6OuuYS03IGasiMm9P5gDZ-O78u3LIb0Zl-tintVp6tgDxKepSp7Fi0piOJpw8EyhcpI-q1a4Q36tDCC_gUHVgtDtgLSNS_zFqoKFZ9DK6Jo7JBaxNPhpXlpH1GL7xsVEtpgsmB1rsxDzvSsgPlvK5T-TA",
    link: "#"
  }
];

const containerVariants: Variants = {
  hidden: { opacity: 0 },
  show: {
    opacity: 1,
    transition: {
      staggerChildren: 0.2
    }
  }
};

const cardVariants: Variants = {
  hidden: { opacity: 0, y: 50 },
  show: { 
    opacity: 1, 
    y: 0,
    transition: { duration: 0.6, ease: "easeOut" }
  }
};

export default function FeaturedProjects() {
  return (
    <section className="py-32 px-8 bg-surface-container-low" id="projects">
      <div className="max-w-7xl mx-auto">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-6"
        >
          <div>
            <span className="font-['JetBrains_Mono'] text-[10px] text-primary tracking-[0.2em] uppercase font-bold block mb-2">
              03 // SELECTED WORK
            </span>
            <h2 className="text-4xl md:text-5xl font-headline font-bold">Featured Projects</h2>
          </div>
          <p className="text-on-surface-variant max-w-sm md:text-right">
            A collection of high-impact systems designed for scalability, performance, and reliability.
          </p>
        </motion.div>

        <motion.div 
          variants={containerVariants}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: "-100px" }}
          className="grid grid-cols-1 md:grid-cols-3 gap-8"
        >
          {projects.map((project, index) => (
            <motion.article 
              variants={cardVariants}
              key={index} 
              className="bg-surface p-2 rounded-xl border border-outline-variant/10 hover:border-primary/30 transition-all group lg:hover:shadow-[0_20px_40px_rgba(110,219,168,0.15)]"
              whileHover={{ y: -10, scale: 1.02 }}
              transition={{ duration: 0.3, ease: "easeOut" }}
            >
              <div className="relative overflow-hidden rounded-lg aspect-video mb-6">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img 
                  alt={project.title}
                  src={project.imageUrl}
                  className="w-full h-full object-cover grayscale group-hover:grayscale-0 group-hover:scale-105 transition-all duration-500" 
                />
                <div className="absolute inset-0 bg-gradient-to-t from-surface to-transparent opacity-60"></div>
              </div>
              <div className="px-6 pb-6">
                <div className="flex justify-between items-start mb-4">
                  <h3 className="text-2xl font-bold font-headline">{project.title}</h3>
                  <a href={project.link} className="text-primary hover:text-white transition-colors">
                    <span className="material-symbols-outlined">open_in_new</span>
                  </a>
                </div>
                <p className="text-on-surface-variant text-sm leading-relaxed mb-8">
                  {project.description}
                </p>
                <div className="flex flex-wrap gap-x-3 gap-y-2">
                  {project.tags.map((tag, i) => (
                    <span key={i} className="flex items-center">
                      <span className="font-['JetBrains_Mono'] text-[10px] text-primary">{tag}</span>
                      {i < project.tags.length - 1 && (
                        <span className="font-['JetBrains_Mono'] text-[10px] opacity-40 ml-3">·</span>
                      )}
                    </span>
                  ))}
                </div>
              </div>
            </motion.article>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
