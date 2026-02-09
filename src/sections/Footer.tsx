import { Link } from 'lucide-react';

const Footer = () => {
  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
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
    <footer className="bg-dark border-t border-beige/10 py-12">
      <div className="w-full px-8 lg:px-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-12">
          {/* Brand */}
          <div className="lg:col-span-2">
            <img 
              src="/logo.png" 
              alt="IDS Transportation" 
              className="h-16 w-auto object-contain invert mb-4"
            />
            <p className="text-beige/60 max-w-md mb-6">
              Full-truckload and dedicated fleet services across all 50 states. 
              90 trucks, 15+ years of excellence. Real tracking. Real people. Zero noise.
            </p>
            <div className="flex items-center gap-2 text-cyan">
              <div className="w-2 h-2 bg-cyan" />
              <span className="text-sm font-mono">EST. 2009</span>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-display text-sm font-semibold text-beige mb-4 uppercase tracking-wider">
              Quick Links
            </h4>
            <ul className="space-y-3">
              {navItems.map((item) => (
                <li key={item.id}>
                  <button
                    onClick={() => scrollToSection(item.id)}
                    className="text-beige/60 hover:text-cyan transition-colors text-sm"
                  >
                    {item.label}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Legal */}
          <div>
            <h4 className="font-display text-sm font-semibold text-beige mb-4 uppercase tracking-wider">
              Legal
            </h4>
            <ul className="space-y-3">
              <li>
                <a
                  href="/terms"
                  className="text-beige/60 hover:text-cyan transition-colors text-sm flex items-center gap-2"
                >
                  <Link className="w-3 h-3" />
                  Terms & Conditions
                </a>
              </li>
              <li>
                <a
                  href="#"
                  className="text-beige/60 hover:text-cyan transition-colors text-sm"
                >
                  Privacy Policy
                </a>
              </li>
              <li>
                <a
                  href="#"
                  className="text-beige/60 hover:text-cyan transition-colors text-sm"
                >
                  Cookie Policy
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="pt-8 border-t border-beige/10 flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-beige/40 text-sm">
            © {new Date().getFullYear()} IDS Transportation. All rights reserved.
          </p>
          <div className="flex items-center gap-6">
            <span className="text-beige/40 text-sm">
              90 Trucks. 50 States. 15+ Years.
            </span>
            <div className="w-3 h-3 bg-cyan" />
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
