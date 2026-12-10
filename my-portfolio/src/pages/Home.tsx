import { useEffect } from "react";
import { useLocation } from "react-router-dom";
import Hero from "../components/home/Hero";
import Experience from "../components/home/Experience";
import ProjectGrid from "../components/home/ProjectGrid";
import Skills from "../components/home/Skills";
import About from "../components/home/About";

export default function Home() {
  const location = useLocation();

  useEffect(() => {
    if (!location.hash) return;

    const sectionId = location.hash.slice(1);
    const section = document.getElementById(sectionId);

    if (section) {
      window.requestAnimationFrame(() => {
        section.scrollIntoView({ behavior: "smooth", block: "start" });
      });
    }
    // location.key changes on every click, so clicking a link to the
    // section you're already "on" (same hash) still scrolls to it
  }, [location.hash, location.key]);

  return (
    <>
      <section id="home" className="scroll-mt-24">
        <Hero />
      </section>

      <section id="experience" className="scroll-mt-24">
        <Experience />
      </section>

      <section id="projects" className="scroll-mt-24">
        <ProjectGrid />
      </section>

      <section id="skills" className="scroll-mt-24">
        <Skills />
      </section>

      <section id="about" className="scroll-mt-24">
        <About />
      </section>
    </>
  );
}
