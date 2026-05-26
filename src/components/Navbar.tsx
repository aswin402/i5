import { useEffect, useState } from 'react';
import { ThemeToggleButton } from './ThemeToggleButton';

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      const offset = 80; // height of navbar + breathing room
      const bodyRect = document.body.getBoundingClientRect().top;
      const elementRect = element.getBoundingClientRect().top;
      const elementPosition = elementRect - bodyRect;
      const offsetPosition = elementPosition - offset;

      window.scrollTo({
        top: offsetPosition,
        behavior: 'smooth',
      });
    }
  };

  return (
    <nav 
      className={`fixed top-0 left-0 right-0 h-16 z-50 flex items-center justify-between px-6 transition-all duration-300 ${
        scrolled 
          ? 'border-b border-border/40 bg-background/80 backdrop-blur-md shadow-sm' 
          : 'bg-transparent border-b border-transparent'
      }`}
    >
      <div className="flex items-center gap-2 cursor-pointer" onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}>
        {/* Brand Logo - clean green indicator */}
        <div className="w-8 h-8 rounded-lg bg-gradient-to-tr from-primary to-emerald-400 flex items-center justify-center text-primary-foreground font-heading font-black text-lg shadow-sm shadow-primary/20">
          i5
        </div>
        <span className="text-lg font-heading font-extrabold tracking-tight text-foreground hover:opacity-85 transition-opacity">
          celestialabs
        </span>
      </div>

      {/* Middle Links - scroll targets */}
      <div className="hidden md:flex items-center gap-6">
        <button 
          onClick={() => scrollToSection('architecture')}
          className="text-sm font-semibold text-muted-foreground hover:text-primary transition-colors cursor-pointer"
        >
          Architecture
        </button>
        <button 
          onClick={() => scrollToSection('layers')}
          className="text-sm font-semibold text-muted-foreground hover:text-primary transition-colors cursor-pointer"
        >
          Layers
        </button>
        <button 
          onClick={() => scrollToSection('features')}
          className="text-sm font-semibold text-muted-foreground hover:text-primary transition-colors cursor-pointer"
        >
          Modules
        </button>
        <button 
          onClick={() => scrollToSection('comparison')}
          className="text-sm font-semibold text-muted-foreground hover:text-primary transition-colors cursor-pointer"
        >
          Paradigm
        </button>
        <button 
          onClick={() => scrollToSection('workflows')}
          className="text-sm font-semibold text-muted-foreground hover:text-primary transition-colors cursor-pointer"
        >
          Workflows
        </button>
      </div>

      {/* Right side controls */}
      <div className="flex items-center gap-3">
        <ThemeToggleButton />
        <button 
          onClick={() => scrollToSection('cta')}
          className="bg-primary hover:bg-primary/95 text-primary-foreground px-4 py-2 rounded-xl text-xs font-bold tracking-wide transition-all shadow-sm hover:shadow hover:scale-[1.02] active:scale-[0.98] cursor-pointer"
        >
          Book Demo
        </button>
      </div>
    </nav>
  );
}
