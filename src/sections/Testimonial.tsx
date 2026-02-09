import { useRef, useLayoutEffect } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowRight, Quote } from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

const Testimonial = () => {
  const sectionRef = useRef<HTMLElement>(null);
  const quoteRef = useRef<HTMLDivElement>(null);
  const imageRef = useRef<HTMLDivElement>(null);
  const lineRef = useRef<HTMLDivElement>(null);
  const headlineRefs = useRef<HTMLDivElement[]>([]);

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
      headlineRefs.current.forEach((line, i) => {
        scrollTl.fromTo(
          line,
          { y: '35vh', opacity: 0 },
          { y: 0, opacity: 1, ease: 'none' },
          i * 0.03
        );
      });

      scrollTl.fromTo(
        imageRef.current,
        { x: '55vw', opacity: 0, scale: 1.05 },
        { x: 0, opacity: 1, scale: 1, ease: 'none' },
        0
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
        quoteRef.current,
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
      id="testimonial"
      className="section-pinned bg-beige z-50"
    >
      {/* Left Quote Block */}
      <div
        ref={quoteRef}
        className="absolute left-[8vw] top-[18vh] w-[40vw]"
      >
        <span className="eyebrow mb-4 block">PROOF</span>

        {/* Quote Icon */}
        <Quote className="w-12 h-12 text-cyan mb-6" strokeWidth={1.5} />

        {/* Quote Text */}
        <div className="mb-8">
          <div
            ref={(el) => {
              if (el) headlineRefs.current[0] = el;
            }}
            className="font-display text-display-2 font-bold text-dark"
          >
            "On time,
          </div>
          <div
            ref={(el) => {
              if (el) headlineRefs.current[1] = el;
            }}
            className="font-display text-display-2 font-bold text-dark"
          >
            every time—
          </div>
          <div
            ref={(el) => {
              if (el) headlineRefs.current[2] = el;
            }}
            className="font-display text-display-2 font-bold text-dark"
          >
            without the
          </div>
          <div
            ref={(el) => {
              if (el) headlineRefs.current[3] = el;
            }}
            className="font-display text-display-2 font-bold text-cyan"
          >
            extra calls."
          </div>
        </div>

        {/* Attribution */}
        <p className="text-dark font-medium mb-8">
          — Logistics Manager, Midwest Retail
        </p>

        <button className="btn-secondary flex items-center gap-2">
          Read the case study
          <ArrowRight className="w-4 h-4" />
        </button>

        {/* Accent Line */}
        <div
          ref={lineRef}
          className="absolute -left-[8vw] top-[54vh] w-[16vw] h-[2px] bg-cyan origin-left"
        />
      </div>

      {/* Right Truck Image */}
      <div
        ref={imageRef}
        className="absolute left-[54vw] top-[10vh] w-[40vw] h-[80vh]"
      >
        <img
          src="/testimonial_truck.jpg"
          alt="Truck on highway"
          className="w-full h-full object-cover"
        />
      </div>
    </section>
  );
};

export default Testimonial;
