import { useState } from 'react';
import { MotionConfig } from 'framer-motion';
import { AmbientEffects } from './components/AmbientEffects';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { About } from './components/About';
import { Skills } from './components/Skills';
import { Projects } from './components/Projects';
import { Services } from './components/Services';
import { WhyWorkWithMe } from './components/WhyWorkWithMe';
import { Contact } from './components/Contact';
import { Footer } from './components/Footer';

export function App() {
  const [selectedProjectType, setSelectedProjectType] = useState('');

  const handleSelectService = (projectType: string) => {
    setSelectedProjectType(projectType);
    const contactEl = document.getElementById('contact');
    if (contactEl) {
      contactEl.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-screen bg-[#080808] text-white relative">
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-[100] focus:rounded-full focus:bg-violet-600 focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:text-white"
        >
          Skip to main content
        </a>

        <AmbientEffects />
        <Navbar />

        <main id="main-content" className="relative z-20">
          <Hero />
          <About />
          <Skills />
          <Projects />
          <Services onSelectService={handleSelectService} />
          <WhyWorkWithMe />
          <Contact preselectedProjectType={selectedProjectType} />
        </main>

        <Footer />
      </div>
    </MotionConfig>
  );
}

export default App;
