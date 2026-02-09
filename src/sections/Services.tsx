import { useRef, useLayoutEffect } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Truck, Calendar, Package } from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

const services = [
  {
    icon: Truck,
    title: 'Flatbeds',
    description: 'Open-deck trailers for oversized, heavy, or irregularly shaped cargo. Secure tie-downs and professional loading.',
  },
  {
    icon: Package,
    title: 'Conestoga',
    description: 'Rolling tarp system combining the protection of a van with the convenience of a flatbed. Perfect for weather-sensitive freight.',
  },
  {
    icon: Calendar,
    title: 'Stepdeck',
    description: 'Lower deck height for taller loads while maintaining legal height requirements. Ideal for machinery and equipment.',
  },
  {
    icon: Truck,
    title: 'Reefers',
    description: 'Temperature-controlled trailers for perishable goods. Precise climate control from -20°F to 70°F.',
  },
];

const Services = () => {
  const sectionRef = useRef<HTMLElement>(null);
  const headerRef = useRef<HTMLDivElement>(null);
  const cardsRef = useRef<HTMLDivElement>(null);
  const cardRefs = useRef<HTMLDivElement[]>([]);

  useLayoutEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    const ctx = gsap.context(() => {
      // Header animation
      gsap.fromTo(
        headerRef.current,
        { x: '-6vw', opacity: 0 },
        {
          x: 0,
          opacity: 1,
          duration: 0.8,
          ease: 'power2.out',
          scrollTrigger: {
            trigger: section,
            start: 'top 80%',
            end: 'top 40%',
            scrub: 0.4,
          },
        }
      );

      // Cards stagger animation
      cardRefs.current.forEach((card) => {
        gsap.fromTo(
          card,
          { y: '10vh', opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 0.6,
            ease: 'power2.out',
            scrollTrigger: {
              trigger: cardsRef.current,
              start: 'top 80%',
              end: 'top 40%',
              scrub: 0.4,
            },
          }
        );

        // Accent border animation
        const border = card.querySelector('.accent-border');
        if (border) {
          gsap.fromTo(
            border,
            { scaleX: 0 },
            {
              scaleX: 1,
              duration: 0.5,
              ease: 'power2.out',
              scrollTrigger: {
                trigger: card,
                start: 'top 85%',
                end: 'top 60%',
                scrub: 0.3,
              },
            }
          );
        }
      });
    }, section);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      id="services"
      className="relative bg-beige py-24 lg:py-32 z-20"
    >
      <div className="w-full px-8 lg:px-16">
        {/* Header */}
        <div ref={headerRef} className="max-w-2xl mb-16">
          <span className="eyebrow mb-4 block">SERVICES</span>
          <h2 className="font-display text-display-2 font-bold text-dark mb-6">
            Equipment for every load.
          </h2>
          <p className="text-lg text-text-secondary leading-relaxed">
            From standard freight to specialized cargo, our diverse fleet of 90 trucks 
            handles it all with precision and care.
          </p>
        </div>

        {/* Service Cards */}
        <div
          ref={cardsRef}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6"
        >
          {services.map((service, index) => (
            <div
              key={service.title}
              ref={(el) => {
                if (el) cardRefs.current[index] = el;
              }}
              className="group relative bg-white/50 p-8 hover:bg-white transition-colors duration-300"
            >
              {/* Accent Border */}
              <div className="accent-border absolute top-0 left-0 right-0 h-[2px] bg-cyan origin-left" />

              {/* Icon */}
              <div className="mb-6">
                <service.icon className="w-8 h-8 text-cyan" strokeWidth={1.5} />
              </div>

              {/* Content */}
              <h3 className="font-display text-xl font-semibold text-dark mb-3">
                {service.title}
              </h3>
              <p className="text-sm text-text-secondary leading-relaxed mb-6">
                {service.description}
              </p>

              {/* Square Bullet */}
              <div className="square-bullet opacity-0 group-hover:opacity-100 transition-opacity" />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Services;
