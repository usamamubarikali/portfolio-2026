import Sidebar from "@/components/Sidebar/Sidebar";
import Hero from "@/components/Hero/Hero";
import WorkHistory from "@/components/WorkHistory/WorkHistory";
import Skills from "@/components/Skills/Skills";
import FeaturedProjects from "@/components/FeaturedProjects/FeaturedProjects";
import Contact from "@/components/Contact/Contact";

export default function Home() {
  return (
    <>
      <Sidebar />
      <main className="lg:pl-64">
        <Hero />
        <WorkHistory />
        <Skills />
        <FeaturedProjects />
        <Contact />
      </main>
    </>
  );
}
