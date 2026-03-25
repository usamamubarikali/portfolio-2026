import Button from '../Button/Button';
import styles from './FeaturedProjects.module.css';

const projects = [
  {
    title: "E-Commerce Dashboard",
    description: "A comprehensive admin dashboard with real-time analytics, inventory management, and user roles.",
    tags: ["Next.js", "TypeScript", "Tailwind CSS", "Recharts"],
    gradient: "linear-gradient(135deg, #1e3a8a 0%, #3b82f6 100%)",
    liveUrl: "#",
    githubUrl: "#"
  },
  {
    title: "FinTech Web App",
    description: "Secure and responsive web application for managing personal finances and tracking investments.",
    tags: ["React", "Redux", "Node.js", "PostgreSQL"],
    gradient: "linear-gradient(135deg, #064e3b 0%, #10b981 100%)",
    liveUrl: "#",
    githubUrl: "#"
  },
  {
    title: "AI Chat Interface",
    description: "Modern chat interface featuring AI agent conversations, typing indicators, and markdown support.",
    tags: ["Next.js", "OpenAI SDK", "Zustand", "Framer Motion"],
    gradient: "linear-gradient(135deg, #4c1d95 0%, #8b5cf6 100%)",
    liveUrl: "#",
    githubUrl: "#"
  }
];

export default function FeaturedProjects() {
  return (
    <section className={styles.section} id="projects">
      <div className={styles.container}>
        <div className={styles.header}>
          <span className={styles.subtitle}>PORTFOLIO</span>
          <h2 className={styles.title}>Featured Projects</h2>
        </div>

        <div className={styles.grid}>
          {projects.map((project, index) => (
            <div key={index} className={styles.card}>
              <div 
                className={styles.imagePlaceholder} 
                style={{ background: project.gradient }}
              >
                {/* Decorative overlay to make the placeholder look better */}
                <div className={styles.imageOverlay}></div>
              </div>
              
              <div className={styles.content}>
                <h3 className={styles.projectTitle}>{project.title}</h3>
                <p className={styles.projectDescription}>{project.description}</p>
                
                <div className={styles.tags}>
                  {project.tags.map((tag, i) => (
                    <span key={i} className={styles.tag}>{tag}</span>
                  ))}
                </div>
                
                <div className={styles.actions}>
                  <Button variant="primary" href={project.liveUrl} className={styles.btn}>Live Demo</Button>
                  <Button variant="secondary" href={project.githubUrl} className={styles.btn}>GitHub</Button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
