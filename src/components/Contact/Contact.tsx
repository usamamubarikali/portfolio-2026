import Button from '../Button/Button';
import styles from './Contact.module.css';

export default function Contact() {
  return (
    <section className={styles.section} id="contact">
      <div className={styles.container}>
        <div className={styles.content}>
          <div className={styles.textContent}>
            <span className={styles.subtitle}>CONTACT</span>
            <h2 className={styles.title}>Want a Project?</h2>
            <p className={styles.description}>
              Currently available for new projects and freelance opportunities. 
              Reach out to discuss collaboration, or just to say hi!
            </p>
            
            <div className={styles.directContact}>
              <div className={styles.contactItem}>
                <span className={styles.contactLabel}>Email:</span>
                <a href="mailto:hello@usamaali.com" className={styles.contactLink}>hello@usamaali.com</a>
              </div>
              <div className={styles.contactItem}>
                <span className={styles.contactLabel}>Social:</span>
                <div className={styles.socialLinks}>
                  <a href="#">LinkedIn</a>
                  <a href="#">GitHub</a>
                  <a href="#">Twitter</a>
                </div>
              </div>
            </div>
          </div>
          
          <div className={styles.formContainer}>
            <form className={styles.form}>
              <div className={styles.formGroup}>
                <label htmlFor="name">Name</label>
                <input type="text" id="name" placeholder="John Doe" required />
              </div>
              
              <div className={styles.formGroup}>
                <label htmlFor="email">Email Address</label>
                <input type="email" id="email" placeholder="john@example.com" required />
              </div>
              
              <div className={styles.formGroup}>
                <label htmlFor="message">Message</label>
                <textarea id="message" rows={5} placeholder="Tell me about your project..." required></textarea>
              </div>
              
              <Button variant="primary" className={styles.submitBtn}>
                Send Message
              </Button>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}
