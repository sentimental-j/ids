import { useRef, useLayoutEffect } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowRight } from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

const fleetStats = [
  '90 modern trucks in our fleet',
  'Average fleet age under 4 years',
  '24/7 roadside support',
  'Certified drivers, continuous training',
];

const Fleet = () => {
  const sectionRef = useRef<HTMLElement>(null);
  const contentRef = useRef<HTMLDivElement>(null);
  const imageRef = useRef<HTMLDivElement>(null);
  const lineRef = useRef<HTMLDivElement>(null);
  const headlineRef = useRef<HTMLHeadingElement>(null);
  const bodyRef = useRef<HTMLDivElement>(null);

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
        { x: '50vw', opacity: 0, scale: 1.04 },
        { x: 0, opacity: 1, scale: 1, ease: 'none' },
        0
      );

      scrollTl.fromTo(
        headlineRef.current,
        { x: '-40vw', opacity: 0 },
        { x: 0, opacity: 1, ease: 'none' },
        0
      );

      scrollTl.fromTo(
        bodyRef.current,
        { y: '6vh', opacity: 0 },
        { y: 0, opacity: 1, ease: 'none' },
        0.1
      );

      scrollTl.fromTo(
        lineRef.current,
        { scaleX: 0 },
        { scaleX: 1, ease: 'none' },
        0.15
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

      scrollTl.fromTo(
        lineRef.current,
        { scaleX: 1 },
        { scaleX: 0, transformOrigin: 'left' },
        0.7
      );
    }, section);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      id="fleet"
      className="section-pinned bg-beige z-30"
    >
      {/* Left Content */}
      <div
        ref={contentRef}
        className="absolute left-[8vw] top-[14vh] w-[34vw]"
      >
        <span className="eyebrow mb-4 block">THE FLEET</span>

        <h2
          ref={headlineRef}
          className="font-display text-display-2 font-bold text-dark mb-6"
        >
          Modern trucks.
          <br />
          Experienced drivers.
        </h2>

        <div ref={bodyRef}>
          <p className="text-lg text-text-secondary leading-relaxed mb-8">
            Flatbeds, Conestoga, Stepdeck, and Reefers—maintained in-house and 
            inspected daily. Our fleet of 90 trucks delivers reliability on every mile.
          </p>

          <ul className="space-y-4 mb-10">
            {fleetStats.map((stat) => (
              <li key={stat} className="flex items-start gap-3">
                <div className="square-bullet mt-1 flex-shrink-0" />
                <span className="text-dark">{stat}</span>
              </li>
            ))}
          </ul>

          <button className="btn-secondary flex items-center gap-2">
            View equipment specs
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>

        {/* Accent Line */}
        <div
          ref={lineRef}
          className="absolute -left-[8vw] top-[58vh] w-[18vw] h-[2px] bg-cyan origin-left"
        />
      </div>

      {/* Right Image */}
      <div
        ref={imageRef}
        className="absolute left-[54vw] top-[10vh] w-[38vw] h-[80vh]"
      >
        <img
          src="/fleet_driver.jpg"
          alt="Fleet of trucks"
          className="w-full h-full object-cover"
        />
      </div>
    </section>
  );
};

export default Fleet;
