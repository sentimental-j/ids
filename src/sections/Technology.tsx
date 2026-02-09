import { useRef, useLayoutEffect } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowRight, Check } from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

const techFeatures = [
  'Live map tracking',
  'Automated status updates',
  'Delivery confirmation with photo',
  'ETA notifications',
  '24/7 dispatch support',
];

const Technology = () => {
  const sectionRef = useRef<HTMLElement>(null);
  const imageRef = useRef<HTMLDivElement>(null);
  const contentRef = useRef<HTMLDivElement>(null);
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
        { x: '-50vw', opacity: 0 },
        { x: 0, opacity: 1, ease: 'none' },
        0
      );

      scrollTl.fromTo(
        contentRef.current,
        { x: '40vw', opacity: 0 },
        { x: 0, opacity: 1, ease: 'none' },
        0
      );

      scrollTl.fromTo(
        lineRef.current,
        { scaleY: 0 },
        { scaleY: 1, ease: 'none' },
        0.1
      );

      // SETTLE (30-70%): Hold

      // EXIT (70-100%)
      scrollTl.fromTo(
        imageRef.current,
        { x: 0, opacity: 1 },
        { x: '-10vw', opacity: 0, ease: 'power2.in' },
        0.7
      );

      scrollTl.fromTo(
        contentRef.current,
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
      id="technology"
      className="section-pinned bg-beige z-[80]"
    >
      {/* Left Image */}
      <div
        ref={imageRef}
        className="absolute left-0 top-0 w-[46vw] h-full"
      >
        <img
          src="/tracking_truck.jpg"
          alt="Modern truck technology"
          className="w-full h-full object-cover"
        />
      </div>

      {/* Right Content */}
      <div
        ref={contentRef}
        className="absolute left-[54vw] top-[18vh] w-[38vw]"
      >
        {/* Accent Line */}
        <div
          ref={lineRef}
          className="absolute -left-[2vw] top-0 w-[2px] h-[18vh] bg-cyan origin-top"
        />

        <span className="eyebrow mb-4 block">TECHNOLOGY</span>

        <h2 className="font-display text-display-2 font-bold text-dark mb-6">
          Real-time tracking.
          <br />
          Real peace of mind.
        </h2>

        <p className="text-lg text-text-secondary leading-relaxed mb-8">
          Know where your shipment is, when it arrives, and what's next—
          without calling. Our technology keeps you informed every mile.
        </p>

        <ul className="space-y-4 mb-10">
          {techFeatures.map((feature) => (
            <li key={feature} className="flex items-start gap-3">
              <Check className="w-5 h-5 text-cyan mt-0.5 flex-shrink-0" strokeWidth={2} />
              <span className="text-dark">{feature}</span>
            </li>
          ))}
        </ul>

        <button className="btn-secondary flex items-center gap-2">
          Request a demo link
          <ArrowRight className="w-4 h-4" />
        </button>
      </div>
    </section>
  );
};

export default Technology;
