import { useDarkMode } from './hooks/useDarkMode';
import { SEO } from './components/SEO';
import { BackgroundEffects } from './components/BackgroundEffects';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { About } from './components/About';
import { Skills } from './components/Skills';
import { Projects } from './components/Projects';
import { Achievements } from './components/Achievements';
import { Education } from './components/Education';
import { Contact } from './components/Contact';
import { Footer } from './components/Footer';

function App() {
  const { theme, toggleTheme } = useDarkMode();

  return (
    <>
      {/* SEO Optimization */}
      <SEO
        title="Rumaana Jahangeer | CSE Student, Web Developer & AI Enthusiast"
        description="Personal portfolio website of Rumaana Jahangeer, a Computer Science Engineering student at Muffakham Jah College of Engineering and Technology (MJCET). Specializing in web development, front-end design, and AI/ML applications."
      />

      {/* Modern animated backdrop */}
      <BackgroundEffects />

      {/* Sticky header navbar */}
      <Navbar theme={theme} toggleTheme={toggleTheme} />

      {/* Main Container */}
      <div className="relative text-slate-800 dark:text-zinc-100 selection:bg-purple-500/30">
        
        {/* Hero Section */}
        <Hero />

        {/* Outer Section Wrap for alignment & padding */}
        <main className="max-w-7xl mx-auto px-6 md:px-12 space-y-12">
          
          {/* About Me Section */}
          <About />

          {/* Skills Section */}
          <Skills />

          {/* Projects Section */}
          <Projects />

          {/* Achievements Section */}
          <Achievements />

          {/* Education & Interests Section */}
          <Education />

          {/* Contact Section */}
          <Contact />

        </main>

        {/* Footer */}
        <Footer />
      </div>
    </>
  );
}

export default App;
