import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Menu, X, Infinity } from 'lucide-react';

export default function Navigation() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId);
    if (element) {
      const offsetTop = element.offsetTop - 80;
      window.scrollTo({
        top: offsetTop,
        behavior: 'smooth'
      });
    }
    setIsMenuOpen(false);
  };

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-white/80 backdrop-blur-md border-b border-border">
      <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
        <div className="flex items-center space-x-2">
          <Infinity className="text-primary text-2xl" />
          <span className="text-xl font-semibold tracking-tight">Elysium</span>
        </div>
        
        <div className="hidden md:flex items-center space-x-8">
          <button 
            onClick={() => scrollToSection('features')}
            className="text-muted-foreground hover:text-foreground transition-colors"
            data-testid="link-features"
          >
            Features
          </button>
          <button 
            onClick={() => scrollToSection('pricing')}
            className="text-muted-foreground hover:text-foreground transition-colors"
            data-testid="link-pricing"
          >
            Pricing
          </button>
          <button 
            onClick={() => scrollToSection('security')}
            className="text-muted-foreground hover:text-foreground transition-colors"
            data-testid="link-security"
          >
            Security
          </button>
          <Button 
            className="px-6 py-2 rounded-full btn-primary font-medium"
            data-testid="button-get-started-nav"
          >
            Get Started
          </Button>
        </div>
        
        <Button
          variant="ghost"
          size="sm"
          className="md:hidden"
          onClick={() => setIsMenuOpen(!isMenuOpen)}
          data-testid="button-menu-toggle"
        >
          {isMenuOpen ? <X className="text-xl" /> : <Menu className="text-xl" />}
        </Button>
      </div>
      
      {isMenuOpen && (
        <div className="md:hidden bg-white border-t border-border">
          <div className="px-6 py-4 space-y-4">
            <button 
              onClick={() => scrollToSection('features')}
              className="block text-muted-foreground hover:text-foreground transition-colors"
              data-testid="mobile-link-features"
            >
              Features
            </button>
            <button 
              onClick={() => scrollToSection('pricing')}
              className="block text-muted-foreground hover:text-foreground transition-colors"
              data-testid="mobile-link-pricing"
            >
              Pricing
            </button>
            <button 
              onClick={() => scrollToSection('security')}
              className="block text-muted-foreground hover:text-foreground transition-colors"
              data-testid="mobile-link-security"
            >
              Security
            </button>
            <Button 
              className="w-full btn-primary font-medium"
              data-testid="button-get-started-mobile"
            >
              Get Started
            </Button>
          </div>
        </div>
      )}
    </nav>
  );
}
