import { useRef, useLayoutEffect } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowRight, Check } from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

const sustainabilityFeatures = [
  'Optimized dispatch routing',
  'Speed governance & idle reduction',
  'Preventive maintenance program',
  'Fuel-efficient driving techniques',
  'Regular emissions testing',
];

const Sustainability = () => {
  const sectionRef = useRef<HTMLElement>(null);
  const contentRef = useRef<HTMLDivElement>(null);
  const imageRef = useRef<HTMLDivElement>(null);
  const lineRef = useRef<HTMLDivElement>(null);

  useLayoutEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    const ctx = gsap.context(() => {
      const scrollTl = gsap.timeline({
        scrollTrigger: {
          trigger: section,
          start: 'top top',
          end: '+=130%',
          pin: true,
          scrub: 0.6,
        },
      });

      // ENTRANCE (0-30%)
      scrollTl.fromTo(
        imageRef.current,
        { x: '55vw', opacity: 0, scale: 1.05 },
        { x: 0, opacity: 1, scale: 1, ease: 'none' },
        0
      );

      scrollTl.fromTo(
        contentRef.current,
        { x: '-40vw', opacity: 0 },
        { x: 0, opacity: 1, ease: 'none' },
        0
      );

      scrollTl.fromTo(
        lineRef.current,
        { scaleX: 0 },
        { scaleX: 1, ease: 'none' },
        0.1
      );

      // SETTLE (30-70%): Hold

      // EXIT (70-100%)
      scrollTl.fromTo(
        contentRef.current,
        { x: 0, opacity: 1 },
        { x: '-10vw', opacity: 0, ease: 'power2.in' },
        0.7
      );

      scrollTl.fromTo(
        imageRef.current,
        { x: 0, opacity: 1 },
        { x: '10vw', opacity: 0, ease: 'power2.in' },
        0.7
      );
    }, section);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      id="sustainability"
      className="section-pinned bg-beige z-[70]"
    >
      {/* Left Content */}
      <div
        ref={contentRef}
        className="absolute left-[8vw] top-[18vh] w-[38vw]"
      >
        <span className="eyebrow mb-4 block">SUSTAINABILITY</span>

        <h2 className="font-display text-display-2 font-bold text-dark mb-6">
          Smarter routes.
          <br />
          Lower emissions.
        </h2>

        <p className="text-lg text-text-secondary leading-relaxed mb-8">
          Route optimization, speed governance, and regular maintenance to 
          reduce fuel and waste. We're committed to a greener future.
        </p>

        <ul className="space-y-4 mb-10">
          {sustainabilityFeatures.map((feature) => (
            <li key={feature} className="flex items-start gap-3">
              <Check className="w-5 h-5 text-cyan mt-0.5 flex-shrink-0" strokeWidth={2} />
              <span className="text-dark">{feature}</span>
            </li>
          ))}
        </ul>

        <button className="btn-secondary flex items-center gap-2">
          See our sustainability notes
          <ArrowRight className="w-4 h-4" />
        </button>

        {/* Accent Line */}
        <div
          ref={lineRef}
          className="absolute -left-[8vw] top-[54vh] w-[16vw] h-[2px] bg-cyan origin-left"
        />
      </div>

      {/* Right Image */}
      <div
        ref={imageRef}
        className="absolute left-[54vw] top-[10vh] w-[40vw] h-[80vh]"
      >
        <img
          src="/sustainability_truck.jpg"
          alt="Truck on tree-lined road"
          className="w-full h-full object-cover"
        />
      </div>
    </section>
  );
};

export default Sustainability;
