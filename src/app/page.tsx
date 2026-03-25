import Hero from "@/components/Hero/Hero";
import WorkHistory from "@/components/WorkHistory/WorkHistory";
import Skills from "@/components/Skills/Skills";
import FeaturedProjects from "@/components/FeaturedProjects/FeaturedProjects";
import Contact from "@/components/Contact/Contact";
import styles from "./page.module.css";

export default function Home() {
  return (
    <main className={styles.main}>
      <Hero />
      <WorkHistory />
      <Skills />
      <FeaturedProjects />
      <Contact />
      {/* Dynamic sections will be placed here */}
    </main>
  );
}
