import { SiFacebook, SiX, SiInstagram, SiYoutube } from 'react-icons/si';
import { Heart } from 'lucide-react';

const navSections = [
  {
    title: 'Quick Links',
    links: [
      { label: 'Home', href: '#home' },
      { label: 'About', href: '#about' },
      { label: 'Vision & Values', href: '#vision' },
      { label: 'Manifesto', href: '#manifesto' }
    ]
  },
  {
    title: 'Connect',
    links: [
      { label: 'Leadership', href: '#leadership' },
      { label: 'Updates', href: '#updates' },
      { label: 'Contact', href: '#contact' }
    ]
  }
];

export default function SiteFooter() {
  const currentYear = new Date().getFullYear();
  const appIdentifier = encodeURIComponent(window.location.hostname || 'bharat-punarvikas-party');

  const handleNavClick = (href: string) => {
    const element = document.querySelector(href);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <footer className="border-t bg-muted/30">
      <div className="container py-12 md:py-16">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 md:gap-12">
          {/* Brand Section */}
          <div className="md:col-span-2">
            <div className="flex items-center gap-3 mb-4">
              <img 
                src="/assets/generated/party-logo.dim_512x512.png" 
                alt="Party Logo" 
                className="h-12 w-12 object-contain"
              />
              <div className="flex flex-col">
                <span className="font-display font-bold text-xl text-primary">
                  भारत पुनर्विकास पार्टी
                </span>
                <span className="text-sm text-muted-foreground mt-1">
                  Security, Dignity, Equality & Rights
                </span>
              </div>
            </div>
            <p className="text-sm text-muted-foreground max-w-md mb-6">
              Committed to the development of the last person in society. Building a nation where every citizen has access to security, dignity, equality, and their fundamental rights.
            </p>
            <div className="flex gap-3">
              <a 
                href="#" 
                className="h-9 w-9 rounded-md bg-primary/10 hover:bg-primary/20 flex items-center justify-center transition-colors"
                aria-label="Facebook"
              >
                <SiFacebook className="h-4 w-4 text-primary" />
              </a>
              <a 
                href="#" 
                className="h-9 w-9 rounded-md bg-primary/10 hover:bg-primary/20 flex items-center justify-center transition-colors"
                aria-label="X (Twitter)"
              >
                <SiX className="h-4 w-4 text-primary" />
              </a>
              <a 
                href="#" 
                className="h-9 w-9 rounded-md bg-primary/10 hover:bg-primary/20 flex items-center justify-center transition-colors"
                aria-label="Instagram"
              >
                <SiInstagram className="h-4 w-4 text-primary" />
              </a>
              <a 
                href="#" 
                className="h-9 w-9 rounded-md bg-primary/10 hover:bg-primary/20 flex items-center justify-center transition-colors"
                aria-label="YouTube"
              >
                <SiYoutube className="h-4 w-4 text-primary" />
              </a>
            </div>
          </div>

          {/* Navigation Sections */}
          {navSections.map((section) => (
            <div key={section.title}>
              <h4 className="font-semibold text-sm mb-4">{section.title}</h4>
              <ul className="space-y-2">
                {section.links.map((link) => (
                  <li key={link.href}>
                    <button
                      onClick={() => handleNavClick(link.href)}
                      className="text-sm text-muted-foreground hover:text-foreground transition-colors"
                    >
                      {link.label}
                    </button>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="border-t mt-12 pt-8 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-sm text-muted-foreground text-center md:text-left">
            © {currentYear} भारत पुनर्विकास पार्टी. All rights reserved.
          </p>
          <p className="text-sm text-muted-foreground flex items-center gap-1">
            Built with <Heart className="h-3 w-3 text-primary fill-primary" /> using{' '}
            <a 
              href={`https://caffeine.ai/?utm_source=Caffeine-footer&utm_medium=referral&utm_content=${appIdentifier}`}
              target="_blank"
              rel="noopener noreferrer"
              className="text-primary hover:underline font-medium"
            >
              caffeine.ai
            </a>
          </p>
        </div>
      </div>
    </footer>
  );
}

