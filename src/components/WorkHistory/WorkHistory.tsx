import styles from './WorkHistory.module.css';

const jobs = [
  {
    role: "Web Developer",
    company: "XYZ Company",
    date: "2020 - Present",
    description: [
      "Architected and implemented scalable frontend solutions using React.js and Next.js.",
      "Spearheaded the migration of legacy architecture to modern standard, improving performance by 40%.",
      "Collaborated with cross-functional teams to deliver accessible and intuitive UI/UX experiences."
    ]
  },
  {
    role: "Frontend Developer",
    company: "ABC Agency",
    date: "2018 - 2020",
    description: [
      "Developed interactive and responsive web applications for various clients.",
      "Integrated RESTful APIs and optimized state management using Redux.",
      "Mentored junior developers and established code quality standards."
    ]
  },
  {
    role: "Junior Web Developer",
    company: "DEF Tech",
    date: "2016 - 2018",
    description: [
      "Assisted in the development of user interfaces utilizing HTML, CSS, and vanilla JS.",
      "Resolved critical bugs and maintained internal dashboard applications.",
      "Participated in daily stand-ups and agile workflow ceremonies."
    ]
  }
];

export default function WorkHistory() {
  return (
    <section className={styles.section} id="work">
      <div className={styles.container}>
        <div className={styles.header}>
          <span className={styles.subtitle}>EXPERIENCE</span>
          <h2 className={styles.title}>Work History</h2>
        </div>
        
        <div className={styles.timeline}>
          {jobs.map((job, index) => (
            <div key={index} className={styles.jobItem}>
              <div className={styles.timelineMarker}>
                <div className={styles.dot}></div>
                {index !== jobs.length - 1 && <div className={styles.line}></div>}
              </div>
              
              <div className={styles.jobContent}>
                <div className={styles.jobHeader}>
                  <h3 className={styles.role}>
                    {job.role} <span className={styles.company}>@ {job.company}</span>
                  </h3>
                  <span className={styles.date}>{job.date}</span>
                </div>
                
                <div className={styles.descriptionCard}>
                  <ul className={styles.bulletPoints}>
                    {job.description.map((point, i) => (
                      <li key={i}>{point}</li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
