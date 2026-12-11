import { useState, useEffect } from "react";
import { MotionConfig } from "framer-motion";
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import About from "./components/About";
import AITraining from "./components/AITraining";
import Experience from "./components/Experience";
import Projects from "./components/Projects";
import Services from "./components/Services";
import Skills from "./components/Skills";
import Contact from "./components/Contact";
import Footer from "./components/Footer";
import ScrollProgress from "./components/ScrollProgress";
import Background from "./components/Background";
import QuickView from "./components/QuickView";

function App() {
  const [activeSection, setActiveSection] = useState("home");

  // Highlight the nav item for the section currently in view.
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => entries.forEach((e) => e.isIntersecting && setActiveSection(e.target.id)),
      { rootMargin: "-45% 0px -50% 0px" }
    );
    document.querySelectorAll("section[id]").forEach((s) => observer.observe(s));
    return () => observer.disconnect();
  }, []);

  return (
    <MotionConfig reducedMotion="user">
      <div className="relative min-h-screen overflow-x-clip">
        <a
          href="#about"
          className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-[100001] focus:bg-primary focus:text-onaccent focus:px-4 focus:py-2 focus:rounded"
        >
          Skip to content
        </a>
        <Background />
        <ScrollProgress />
        <Navbar activeSection={activeSection} />
        <main className="relative z-10">
          <Hero />
          <About />
          <AITraining />
          <Experience />
          <Projects />
          <Services />
          <Skills />
          <Contact />
        </main>
        <div className="relative z-10">
          <Footer />
        </div>
        <QuickView />
      </div>
    </MotionConfig>
  );
}

export default App;
