import { useState, useEffect } from 'react';
import { Menu, X } from 'lucide-react';

const Navigation = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 100);
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
      setIsMenuOpen(false);
    }
  };

  const navItems = [
    { label: 'Services', id: 'services' },
    { label: 'Fleet', id: 'fleet' },
    { label: 'Coverage', id: 'coverage' },
    { label: 'Safety', id: 'safety' },
    { label: 'Technology', id: 'technology' },
    { label: 'New Trucks', id: 'new-trucks' },
    { label: 'Contact', id: 'contact' },
  ];

  return (
    <>
      {/* Fixed Navigation */}
      <header
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
          isScrolled
            ? 'bg-beige/90 backdrop-blur-md py-3'
            : 'bg-transparent py-4'
        }`}
      >
        <div className="w-full px-8 lg:px-12 flex items-center justify-between">
          {/* Logo */}
          <button
            onClick={() => scrollToSection('hero')}
            className="flex items-center hover:opacity-80 transition-opacity"
          >
            <img 
              src="/logo.png" 
              alt="IDS Transportation" 
              className="h-14 w-auto object-contain"
            />
          </button>

          {/* Desktop Nav */}
          <nav className="hidden lg:flex items-center gap-8">
            {navItems.map((item) => (
              <button
                key={item.id}
                onClick={() => scrollToSection(item.id)}
                className="text-sm font-medium text-dark/80 hover:text-cyan transition-colors"
              >
                {item.label}
              </button>
            ))}
          </nav>

          {/* CTA + Menu Button */}
          <div className="flex items-center gap-4">
            <button
              onClick={() => scrollToSection('contact')}
              className="hidden md:block btn-primary text-xs"
            >
              Get a quote
            </button>
            <button
              onClick={() => setIsMenuOpen(true)}
              className="p-2 hover:bg-dark/5 transition-colors"
              aria-label="Open menu"
            >
              <Menu className="w-6 h-6 text-dark" />
            </button>
          </div>
        </div>
      </header>

      {/* Full-screen Menu Overlay */}
      <div
        className={`fixed inset-0 z-[100] bg-dark transition-transform duration-500 ${
          isMenuOpen ? 'translate-x-0' : 'translate-x-full'
        }`}
      >
        <div className="w-full h-full flex flex-col px-8 lg:px-16 py-8">
          {/* Menu Header */}
          <div className="flex items-center justify-between mb-16">
            <img 
              src="/logo.png" 
              alt="IDS Transportation" 
              className="h-12 w-auto object-contain invert"
            />
            <button
              onClick={() => setIsMenuOpen(false)}
              className="p-2 hover:bg-beige/10 transition-colors"
              aria-label="Close menu"
            >
              <X className="w-8 h-8 text-beige" />
            </button>
          </div>

          {/* Menu Items */}
          <nav className="flex-1 flex flex-col justify-center">
            {navItems.map((item, index) => (
              <button
                key={item.id}
                onClick={() => scrollToSection(item.id)}
                className="group flex items-center gap-6 py-4 text-left"
                style={{ animationDelay: `${index * 50}ms` }}
              >
                <span className="font-mono text-sm text-cyan">0{index + 1}</span>
                <span className="font-display text-4xl lg:text-5xl font-semibold text-beige group-hover:text-cyan transition-colors">
                  {item.label}
                </span>
              </button>
            ))}
          </nav>

          {/* Menu Footer */}
          <div className="flex items-center justify-between text-beige/60 text-sm">
            <span>IDS Transportation</span>
            <span>15+ Years of Excellence</span>
          </div>
        </div>
      </div>
    </>
  );
};

export default Navigation;
