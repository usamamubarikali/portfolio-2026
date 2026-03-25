import styles from './Skills.module.css';

const skillCategories = [
  {
    title: "Frontend Engineering",
    description: "Empowering user experiences through scalable and performant frontend architectures.",
    skills: ["React", "Next.js", "TypeScript", "Tailwind CSS", "Framer Motion", "Zustand"]
  },
  {
    title: "Backend & Database",
    description: "Building robust APIs and managing structured data for seamless integration.",
    skills: ["Node.js", "Express", "NestJS", "PostgreSQL", "MongoDB", "GraphQL"]
  },
  {
    title: "Architecture & Design",
    description: "Bridging the gap between engineering and user-centeric design principles.",
    skills: ["System Design", "Micro-frontends", "Figma", "Storybook", "UI/UX"]
  },
  {
    title: "Tooling & Infrastructure",
    description: "Ensuring code quality, automated deployments, and reliable hosting.",
    skills: ["Git", "Docker", "Jest", "Cypress", "CI/CD", "AWS / Vercel"]
  }
];

export default function Skills() {
  return (
    <section className={styles.section} id="skills">
      <div className={styles.container}>
        <div className={styles.header}>
          <span className={styles.subtitle}>SKILLS</span>
          <h2 className={styles.title}>Skills, Tools &amp; Infrastructure</h2>
        </div>

        <div className={styles.grid}>
          {skillCategories.map((category, index) => (
            <div key={index} className={styles.card}>
              <h3 className={styles.cardTitle}>{category.title}</h3>
              <p className={styles.cardDescription}>{category.description}</p>
              
              <div className={styles.skillTags}>
                {category.skills.map((skill, i) => (
                  <span key={i} className={styles.tag}>
                    {skill}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
