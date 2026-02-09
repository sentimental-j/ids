import { useRef, useLayoutEffect } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Star } from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

const trucks = [
  {
    name: 'Volvo VNL',
    year: '2025-2026',
    image: '/truck_volvo.jpg',
    features: ['I-Save fuel efficiency', 'Volvo Active Driver Assist', 'Premium cab comfort'],
  },
  {
    name: 'Peterbilt 579',
    year: '2025-2026',
    image: '/truck_peterbilt.jpg',
    features: ['PACCAR Powertrain', 'Aerodynamic design', 'Spacious sleeper'],
  },
  {
    name: 'Kenworth T680',
    year: '2025-2026',
    image: '/truck_kenworth.jpg',
    features: ['PACCAR MX-13 engine', 'Driver performance assistant', 'Luxury interior'],
  },
  {
    name: 'Freightliner Cascadia',
    year: '2025-2026',
    image: '/truck_freightliner.jpg',
    features: ['Detroit Powertrain', 'Intelligent powertrain management', 'Advanced safety systems'],
  },
];

const NewTrucks = () => {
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
      });
    }, section);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      id="new-trucks"
      className="relative bg-beige py-24 lg:py-32 z-[90]"
    >
      <div className="w-full px-8 lg:px-16">
        {/* Header */}
        <div ref={headerRef} className="max-w-3xl mb-16">
          <span className="eyebrow mb-4 block">NEW EQUIPMENT</span>
          <h2 className="font-display text-display-2 font-bold text-dark mb-6">
            2025-2026 Fleet.
            <span className="text-cyan"> The latest. The greatest.</span>
          </h2>
          <p className="text-lg text-text-secondary leading-relaxed">
            We're investing in the newest, most advanced trucks on the road. 
            Better fuel efficiency, enhanced safety features, and superior driver comfort.
          </p>
        </div>

        {/* Truck Cards */}
        <div
          ref={cardsRef}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6"
        >
          {trucks.map((truck, index) => (
            <div
              key={truck.name}
              ref={(el) => {
                if (el) cardRefs.current[index] = el;
              }}
              className="group relative bg-white overflow-hidden"
            >
              {/* Image */}
              <div className="relative h-48 overflow-hidden">
                <img
                  src={truck.image}
                  alt={truck.name}
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                />
                <div className="absolute top-4 left-4">
                  <span className="px-3 py-1 bg-cyan text-dark text-xs font-mono font-medium">
                    {truck.year}
                  </span>
                </div>
              </div>

              {/* Content */}
              <div className="p-6">
                <h3 className="font-display text-xl font-semibold text-dark mb-3">
                  {truck.name}
                </h3>
                <ul className="space-y-2">
                  {truck.features.map((feature) => (
                    <li key={feature} className="flex items-start gap-2 text-sm text-text-secondary">
                      <Star className="w-4 h-4 text-cyan mt-0.5 flex-shrink-0" fill="#2EC3E5" />
                      {feature}
                    </li>
                  ))}
                </ul>
              </div>

              {/* Accent Border */}
              <div className="absolute bottom-0 left-0 right-0 h-[2px] bg-cyan transform scale-x-0 group-hover:scale-x-100 transition-transform origin-left" />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default NewTrucks;
