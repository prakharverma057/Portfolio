import Navigation from "./components/Navigation";
import HeroSection from "./components/sections/HeroSection";
import SkillsSection from "./components/sections/SkillsSection";
import EventsSection from "./components/sections/EventsSection";
import ProjectsSection from "./components/sections/ProjectsSection";
import ExperienceSection from "./components/sections/ExperienceSection";
import CertificatesSection from "./components/sections/CertificatesSection";
import ContactSection from "./components/sections/ContactSection";
import Footer from "./components/Footer";
import ScrollToTop from "./components/ScrollToTop";
import CursorTrail from "./components/CursorTrail";

// ThemeProvider is mounted once in main.tsx.
const App = () => {
  return (
    <div className="relative min-h-screen overflow-x-hidden bg-bg text-fg transition-colors duration-500">
      {/* Ambient background: one soft top light + fine grain. Nothing else. */}
      <div className="pointer-events-none absolute inset-x-0 top-0 z-0 h-[120vh] overflow-hidden" aria-hidden>
        <div className="absolute left-1/2 top-[-30vh] h-[80vh] w-[120vw] -translate-x-1/2 rounded-[100%] bg-[radial-gradient(closest-side,rgb(99_102_241/0.10),transparent)] dark:bg-[radial-gradient(closest-side,rgb(139_147_255/0.10),transparent)]" />
        <div className="grid-pattern absolute inset-0 text-fg opacity-[0.035] [mask-image:radial-gradient(ellipse_70%_60%_at_50%_0%,black,transparent)] dark:opacity-[0.05]" />
      </div>
      <div className="bg-noise pointer-events-none fixed inset-0 z-0 opacity-[0.025] mix-blend-multiply dark:opacity-[0.04] dark:mix-blend-screen" aria-hidden />

      <div className="relative z-10">
        <CursorTrail />
        <Navigation />
        <main>
          <HeroSection />
          <SkillsSection />
          <ExperienceSection />
          <CertificatesSection />
          <EventsSection />
          <ProjectsSection />
          <ContactSection />
        </main>
        <Footer />
        <ScrollToTop />
      </div>
    </div>
  );
};

export default App;
