import { Button } from '@/components/ui/button';
import { ArrowRight, Users } from 'lucide-react';

export default function HeroSection() {
  const handleScroll = (href: string) => {
    const element = document.querySelector(href);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section id="home" className="relative overflow-hidden">
      {/* Background Image with Overlay */}
      <div className="absolute inset-0 z-0">
        <img 
          src="/assets/generated/hero-banner.dim_1600x900.png" 
          alt="Hero Banner" 
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-background/95 via-background/85 to-background/70" />
      </div>

      {/* Content */}
      <div className="container relative z-10 py-20 md:py-32 lg:py-40">
        <div className="max-w-3xl">
          <h1 className="font-display font-bold text-4xl md:text-5xl lg:text-6xl mb-6 animate-fade-in">
            <span className="text-primary">भारत पुनर्विकास पार्टी</span>
          </h1>
          <p className="text-xl md:text-2xl lg:text-3xl font-semibold text-foreground/90 mb-6 animate-fade-in" style={{ animationDelay: '0.1s' }}>
            Security, Dignity, Equality & Rights
          </p>
          <p className="text-lg md:text-xl text-muted-foreground mb-8 animate-fade-in" style={{ animationDelay: '0.2s' }}>
            Development of the Last Person
          </p>
          <p className="text-base md:text-lg text-muted-foreground mb-10 max-w-2xl animate-fade-in" style={{ animationDelay: '0.3s' }}>
            We are committed to building a nation where every citizen, especially the most marginalized, has access to fundamental rights, opportunities, and dignity. Join us in our mission to create an inclusive and prosperous India.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 animate-fade-in" style={{ animationDelay: '0.4s' }}>
            <Button 
              size="lg" 
              onClick={() => handleScroll('#manifesto')}
              className="text-base font-semibold"
            >
              Read Our Manifesto
              <ArrowRight className="ml-2 h-5 w-5" />
            </Button>
            <Button 
              size="lg" 
              variant="outline"
              onClick={() => handleScroll('#contact')}
              className="text-base font-semibold"
            >
              <Users className="mr-2 h-5 w-5" />
              Join the Movement
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
}

