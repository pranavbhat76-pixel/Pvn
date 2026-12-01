import { useEffect, useState } from 'react';
import { AnimatePresence } from 'framer-motion';
import Navbar from './components/Navbar.jsx';
import ScrollProgress from './components/ScrollProgress.jsx';
import BackToTop from './components/BackToTop.jsx';
import Footer from './components/Footer.jsx';
import Hero from './sections/Hero.jsx';
import About from './sections/About.jsx';
import Skills from './sections/Skills.jsx';
import Projects from './sections/Projects.jsx';
import Achievements from './sections/Achievements.jsx';
import Education from './sections/Education.jsx';
import Contact from './sections/Contact.jsx';

export default function App() {
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    const t = setTimeout(() => setLoaded(true), 80);
    return () => clearTimeout(t);
  }, []);

  return (
    <>
      <div id="site-bg" aria-hidden="true" />
      <a className="skip-link" href="#main">
        Skip to main content
      </a>
      <ScrollProgress />
      <Navbar />
      <AnimatePresence>
        {loaded && (
          <main id="main">
            <Hero />
            <About />
            <Skills />
            <Projects />
            <Achievements />
            <Education />
            <Contact />
          </main>
        )}
      </AnimatePresence>
      <Footer />
      <BackToTop />
    </>
  );
}
