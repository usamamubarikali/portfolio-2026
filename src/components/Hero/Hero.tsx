import Button from '../Button/Button';
import styles from './Hero.module.css';

export default function Hero() {
  return (
    <section className={styles.hero} id="resume">
      <div className={styles.container}>
        <div className={styles.content}>
          <div className={styles.tagline}>
            <span className={styles.sparkle}>✨</span> Senior Front-end Engineer
          </div>
          
          <h1 className={styles.title}>Usama Ali</h1>
          <p className={styles.subtitle}>Crafting Scalable, Intuitive Interfaces</p>
          
          <div className={styles.badges}>
            <span className={styles.badge}>✔️ React.js/Next.js Architecture</span>
            <span className={styles.badge}>✔️ Design Systems & UI/UX</span>
          </div>
          
          <div className={styles.info}>
            <span className={styles.location}>📍 Dubai, UAE</span>
            <span className={styles.status}>
              <span className={styles.statusDot}></span> Available for new projects
            </span>
          </div>
          
          <div className={styles.socialLinks}>
            <a href="#" className={styles.socialLink}>github</a>
            <a href="#" className={styles.socialLink}>linkedin</a>
            <a href="#" className={styles.socialLink}>blog</a>
            <a href="#" className={styles.socialLink}>email</a>
          </div>

          <div className={styles.actions}>
            <Button variant="primary" href="/resume.pdf">Download Resume</Button>
            <Button variant="secondary" href="https://github.com">GitHub</Button>
            <Button variant="secondary" href="https://linkedin.com">LinkedIn</Button>
          </div>
        </div>
      </div>
    </section>
  );
}
