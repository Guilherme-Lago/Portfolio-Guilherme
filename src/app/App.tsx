import { Navbar }              from './components/Navbar';
import { CursorGlow }           from './components/CursorGlow';
import { HeroSection }          from './components/HeroSection';
import { MainProjectSection }   from './components/MainProjectSection';
import { HowItWorksSection }    from './components/HowItWorksSection';
import { SecuritySection }      from './components/SecuritySection';
import { OtherProjectsSection } from './components/OtherProjectsSection';
import { TechStackSection }     from './components/TechStackSection';
import { AboutSection }         from './components/AboutSection';
import { ContactSection }       from './components/ContactSection';

export default function App() {
  return (
    <div className="min-h-screen bg-black text-white">

      {/* Cursor spotlight — renders above everything, pointer-events: none */}
      <CursorGlow />

      <Navbar />

      {/* pt-16 offsets the fixed navbar so no content is hidden behind it */}
      <main className="pt-16">
        <HeroSection />
        <MainProjectSection />
        <HowItWorksSection />
        <SecuritySection />
        <OtherProjectsSection />
        <TechStackSection />
        <AboutSection />
        <ContactSection />
      </main>

      <footer className="border-t border-white/8 py-8">
        <div className="container mx-auto px-6 text-center text-white/30 text-sm">
          <p>© 2026 — Guilherme Lago · Backend Engineer &amp; Data Analytics</p>
        </div>
      </footer>

    </div>
  );
}
