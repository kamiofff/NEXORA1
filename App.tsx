import { CustomCursor } from '@/components/CustomCursor';
import { ScrollProgress, Preloader } from '@/components/Chrome';
import { Navigation } from '@/components/Navigation';
import { Hero } from '@/components/Hero';
import { About } from '@/components/About';
import { Skills } from '@/components/Skills';
import { Projects } from '@/components/Projects';
import { InteractiveDemo } from '@/components/InteractiveDemo';
import { Experience } from '@/components/Experience';
import { Contact, Footer } from '@/components/Contact';

function App() {
  return (
    <>
      <Preloader />
      <CustomCursor />
      <ScrollProgress />
      <div className="noise-overlay" />
      <Navigation />

      <main className="relative z-10">
        <Hero />
        <About />
        <Skills />
        <Projects />
        <InteractiveDemo />
        <Experience />
        <Contact />
      </main>

      <Footer />
    </>
  );
}

export default App;
