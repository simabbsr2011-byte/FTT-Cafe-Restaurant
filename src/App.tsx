import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { ExperienceStrip } from './components/ExperienceStrip';
import { MenuSection } from './components/MenuSection';
import { AboutSection } from './components/AboutSection';
import { ChefSection } from './components/ChefSection';
import { SpecialExperiences } from './components/SpecialExperiences';
import { GallerySection } from './components/GallerySection';
import { ReservationSection } from './components/ReservationSection';
import { ContactSection } from './components/ContactSection';
import { Footer } from './components/Footer';

export function App() {
  return (
    <div className="min-h-screen bg-[#0F0A07] text-[#FBF7F2]">
      <Navbar />
      <main>
        <Hero />
        <ExperienceStrip />
        <MenuSection />
        <AboutSection />
        <ChefSection />
        <SpecialExperiences />
        <GallerySection />
        <ReservationSection />
        <ContactSection />
      </main>
      <Footer />
    </div>
  );
}

export default App;
