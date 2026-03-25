import Link from 'next/link';
import Button from '../Button/Button';
import styles from './Header.module.css';

export default function Header() {
  return (
    <header className={styles.header}>
      <div className={styles.container}>
        <div className={styles.logo}>
          <Link href="/">Usama Ali.</Link>
        </div>
        
        <nav className={styles.nav}>
          <ul className={styles.navLinks}>
            <li>
              <Link href="#work">Work</Link>
            </li>
            <li>
              <Link href="#resume">Resume</Link>
            </li>
          </ul>
        </nav>
        
        <div className={styles.actions}>
          <Button href="#contact" variant="primary">Hire Me</Button>
        </div>
      </div>
    </header>
  );
}
