import { useEffect } from "react";
import { Header } from "./components/Header";
import { Hero } from "./components/Hero";
import { Introduction } from "./components/Introduction";
import { About } from "./components/About";
import { Expertise } from "./components/Expertise";
import { Experience } from "./components/Experience";
import { Projects } from "./components/Projects";
import { Education } from "./components/Education";
import { ProfessionalDevelopment } from "./components/ProfessionalDevelopment";
import { Memberships } from "./components/Memberships";
import { Systems } from "./components/Systems";
import { Interests } from "./components/Interests";
import { Contact } from "./components/Contact";
import { Footer } from "./components/Footer";
import { useActiveSection } from "./hooks/useActiveSection";
import { sectionIds } from "./data/site";

function App() {
  const activeSection = useActiveSection(sectionIds);

  useEffect(() => {
    const scrollToHash = () => {
      const id = window.location.hash.replace("#", "");
      if (!id) {
        return;
      }
      window.requestAnimationFrame(() => {
        document.getElementById(id)?.scrollIntoView({ block: "start" });
      });
    };

    scrollToHash();
    window.addEventListener("hashchange", scrollToHash);

    return () => window.removeEventListener("hashchange", scrollToHash);
  }, []);

  return (
    <div className="min-h-screen bg-ivory">
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:bg-gold focus:px-4 focus:py-2 focus:text-[10px] focus:font-semibold focus:uppercase focus:tracking-[0.2em] focus:text-navy"
      >
        Skip to content
      </a>
      <Header activeSection={activeSection} />
      <main id="main">
        <Hero />
        <Introduction />
        <About />
        <Expertise />
        <Experience />
        <Projects />
        <Education />
        <ProfessionalDevelopment />
        <Memberships />
        <Systems />
        <Interests />
        <Contact />
      </main>
      <Footer />
    </div>
  );
}

export default App;
