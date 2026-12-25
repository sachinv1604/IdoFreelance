import { useState, useEffect } from 'react';
import { motion, useScroll, useSpring } from 'framer-motion';
import Navbar from './components/navbar';
import Hero from './components/hero';
import Services from './components/services';
import GraphicDesigning from './components/graphic-designing';
import WebDevelopment from './components/web-development';
import Pricing from './components/pricing';
import Contact from './components/contact';
import Footer from './components/footer';
import PrivacyPolicy from './components/privacy-policy';
import Terms from './components/terms';

function App() {
  const [view, setView] = useState('home');
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 180,
    damping: 28,
    restDelta: 0.001,
  });

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [view]);

  return (
    <div className="min-h-screen bg-[#F7F8F5] text-[#072B17] selection:bg-[#557D14]/25 selection:text-[#072B17] relative">
      {/* Top scroll telemetry progress bar */}
      {view === 'home' && (
        <motion.div
          className="fixed top-0 left-0 right-0 h-[3px] bg-gradient-to-r from-[#072B17] via-[#557D14] to-[#82B823] origin-left z-[60]"
          style={{ scaleX }}
        />
      )}

      {view === 'home' ? (
        <>
          <Navbar />
          <main>
            <Hero />
            <Services />
            <WebDevelopment />
            <GraphicDesigning />
            <Pricing />
            <Contact />
          </main>
          <Footer setView={setView} />
        </>
      ) : view === 'privacy' ? (
        <PrivacyPolicy onBack={() => setView('home')} />
      ) : (
        <Terms onBack={() => setView('home')} />
      )}
    </div>
  );
}

export default App;
