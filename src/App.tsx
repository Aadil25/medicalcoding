import { useCountUp } from './hooks/useCountUp';
import { useRevealOnScroll } from './hooks/useRevealOnScroll';
import { useScrollEngine } from './hooks/useScrollEngine';
import { LogoDefs } from './components/LogoDefs';
import { ProgressBar } from './components/ProgressBar';
import { Nav } from './components/Nav';
import { Hero } from './components/Hero';
import { CodesMarquee } from './components/CodesMarquee';
import { Statement } from './components/Statement';
import { StatsBand } from './components/StatsBand';
import { Services } from './components/Services';
import { Specialties } from './components/Specialties';
import { Process } from './components/Process';
import { Dashboard } from './components/Dashboard';
import { CodingDemo } from './components/CodingDemo';
import { CoverageRail } from './components/CoverageRail';
import { WhyChoose } from './components/WhyChoose';
import { Compliance } from './components/Compliance';
import { Engagement } from './components/Engagement';
import { Locations } from './components/Locations';
import { Faq } from './components/Faq';
import { Contact } from './components/Contact';
import { Footer } from './components/Footer';

export function App() {
  useRevealOnScroll();
  useCountUp();
  useScrollEngine();

  return (
    <>
      <ProgressBar />
      <LogoDefs />
      <Nav />
      <main id="top">
        <Hero />
        <CodesMarquee />
        <Statement />
        <StatsBand />
        <Services />
        <Specialties />
        <Process />
        <Dashboard />
        <CodingDemo />
        <CoverageRail />
        <WhyChoose />
        <Compliance />
        <Engagement />
        <Locations />
        <Faq />
        <Contact />
      </main>
      <Footer />
    </>
  );
}

export default App;
