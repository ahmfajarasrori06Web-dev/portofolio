import { useEffect } from "react";
import Navbar from "./components/Navbar.jsx";
import Hero from "./components/Hero.jsx";
import About from "./components/About.jsx";
import Skills from "./components/Skills.jsx";
import Projects from "./components/Projects.jsx";
import Contact from "./components/Contact.jsx";
import Footer from "./components/Footer.jsx";

export default function App() {
  useEffect(() => {
    const revealPending = () => {
      document.querySelectorAll(".reveal:not(.is-visible)").forEach((element) => {
        if (element.getBoundingClientRect().bottom < window.innerHeight + 120) {
          element.classList.add("is-visible");
        }
      });
    };

    revealPending();
    window.addEventListener("scroll", revealPending, { passive: true });
    return () => window.removeEventListener("scroll", revealPending);
  }, []);

  return (
    <>
      <a className="skip-link" href="#main">
        Lewati ke konten
      </a>
      <Navbar />
      <main id="main">
        <Hero />
        <About />
        <Skills />
        <Projects />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
