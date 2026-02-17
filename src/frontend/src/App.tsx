import { useEffect } from 'react';
import SiteHeader from './components/SiteHeader';
import SiteFooter from './components/SiteFooter';
import HeroSection from './components/sections/HeroSection';
import AboutSection from './components/sections/AboutSection';
import VisionValuesSection from './components/sections/VisionValuesSection';
import ManifestoSection from './components/sections/ManifestoSection';
import LeadershipSection from './components/sections/LeadershipSection';
import UpdatesSection from './components/sections/UpdatesSection';
import ContactJoinSection from './components/sections/ContactJoinSection';
import { Toaster } from '@/components/ui/sonner';

function App() {
  useEffect(() => {
    // Smooth scroll behavior for anchor links
    document.documentElement.style.scrollBehavior = 'smooth';
    return () => {
      document.documentElement.style.scrollBehavior = 'auto';
    };
  }, []);

  return (
    <div className="min-h-screen flex flex-col">
      <SiteHeader />
      <main className="flex-1">
        <HeroSection />
        <AboutSection />
        <VisionValuesSection />
        <ManifestoSection />
        <LeadershipSection />
        <UpdatesSection />
        <ContactJoinSection />
      </main>
      <SiteFooter />
      <Toaster />
    </div>
  );
}

export default App;

