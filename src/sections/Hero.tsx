import { useEffect, useRef, useLayoutEffect } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowRight } from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

const Hero = () => {
  const sectionRef = useRef<HTMLElement>(null);
  const imageRef = useRef<HTMLDivElement>(null);
  const contentRef = useRef<HTMLDivElement>(null);
  const lineRef = useRef<HTMLDivElement>(null);
  const eyebrowRef = useRef<HTMLSpanElement>(null);
  const headlineRefs = useRef<HTMLDivElement[]>([]);
  const bodyRef = useRef<HTMLParagraphElement>(null);
  const ctaRef = useRef<HTMLDivElement>(null);
  const bulletRef = useRef<HTMLDivElement>(null);

  // Auto-play entrance animation on load
  useEffect(() => {
    const tl = gsap.timeline({ defaults: { ease: 'power3.out' } });

    // Image fade in + scale
    tl.fromTo(
      imageRef.current,
      { opacity: 0, scale: 1.06 },
      { opacity: 1, scale: 1, duration: 1 }
    );

    // Accent line draw
    tl.fromTo(
      lineRef.current,
      { scaleY: 0 },
      { scaleY: 1, duration: 0.6 },
      0.2
    );

    // Eyebrow fade + slide
    tl.fromTo(
      eyebrowRef.current,
      { y: 12, opacity: 0 },
      { y: 0, opacity: 1, duration: 0.5 },
      0.3
    );

    // Headline lines stagger
    headlineRefs.current.forEach((line, i) => {
      tl.fromTo(
        line,
        { y: 28, opacity: 0 },
        { y: 0, opacity: 1, duration: 0.6 },
        0.4 + i * 0.08
      );
    });

    // Body + CTA
    tl.fromTo(
      bodyRef.current,
      { y: 16, opacity: 0 },
      { y: 0, opacity: 1, duration: 0.5 },
      0.7
    );

    tl.fromTo(
      ctaRef.current,
      { y: 16, opacity: 0 },
      { y: 0, opacity: 1, duration: 0.5 },
      0.76
    );

    // Square bullet
    tl.fromTo(
      bulletRef.current,
      { scale: 0, opacity: 0 },
      { scale: 1, opacity: 1, duration: 0.4 },
      0.9
    );

    return () => {
      tl.kill();
    };
  }, []);

  // Scroll-driven exit animation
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
          onLeaveBack: () => {
            // Reset all elements to visible when scrolling back to top
            gsap.set(imageRef.current, { x: 0, opacity: 1 });
            gsap.set(contentRef.current, { x: 0, opacity: 1 });
            gsap.set(lineRef.current, { scaleY: 1 });
          },
        },
      });

      // ENTRANCE (0-30%): Hold - already visible from load animation
      // SETTLE (30-70%): Hold

      // EXIT (70-100%)
      scrollTl.fromTo(
        imageRef.current,
        { x: 0, opacity: 1 },
        { x: '-18vw', opacity: 0, ease: 'power2.in' },
        0.7
      );

      scrollTl.fromTo(
        contentRef.current,
        { x: 0, opacity: 1 },
        { x: '10vw', opacity: 0, ease: 'power2.in' },
        0.7
      );

      scrollTl.fromTo(
        lineRef.current,
        { scaleY: 1 },
        { scaleY: 0, transformOrigin: 'top' },
        0.7
      );
    }, section);

    return () => ctx.revert();
  }, []);

  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section
      ref={sectionRef}
      id="hero"
      className="section-pinned bg-beige z-10"
    >
      {/* Left Image */}
      <div
        ref={imageRef}
        className="absolute left-0 top-0 w-[46vw] h-full"
      >
        <img
          src="/hero_driver.jpg"
          alt="Professional truck driver"
          className="w-full h-full object-cover"
        />
      </div>

      {/* Right Content */}
      <div
        ref={contentRef}
        className="absolute left-[46vw] top-0 w-[54vw] h-full flex flex-col justify-center px-[6vw]"
      >
        {/* Accent Line */}
        <div
          ref={lineRef}
          className="absolute left-[6vw] top-[10vh] w-[2px] h-[22vh] bg-cyan origin-top"
        />

        {/* Eyebrow */}
        <span ref={eyebrowRef} className="eyebrow mb-6">
          IDS TRANSPORTATION
        </span>

        {/* Headline */}
        <div className="max-w-[38vw] mb-8">
          <div
            ref={(el) => {
              if (el) headlineRefs.current[0] = el;
            }}
            className="font-display text-display-1 font-bold text-dark"
          >
            Freight moves faster
          </div>
          <div
            ref={(el) => {
              if (el) headlineRefs.current[1] = el;
            }}
            className="font-display text-display-1 font-bold text-dark"
          >
            when the system
          </div>
          <div
            ref={(el) => {
              if (el) headlineRefs.current[2] = el;
            }}
            className="font-display text-display-1 font-bold text-dark"
          >
            is <span className="relative inline-block"><span className="relative z-10">simple</span><span className="absolute inset-0 bg-cyan/30 -skew-x-3"></span></span>.
          </div>
        </div>

        {/* Body */}
        <p
          ref={bodyRef}
          className="text-lg text-text-secondary max-w-[32vw] mb-10 leading-relaxed"
        >
          Full-truckload and dedicated fleet services across all 50 states. 
          Real tracking. Real people. Zero noise. 90 trucks, 15+ years of excellence.
        </p>

        {/* CTAs */}
        <div ref={ctaRef} className="flex items-center gap-6 mb-12">
          <button
            onClick={() => scrollToSection('contact')}
            className="btn-primary flex items-center gap-2"
          >
            Get a quote
            <ArrowRight className="w-4 h-4" />
          </button>
          <button
            onClick={() => scrollToSection('services')}
            className="text-sm font-medium text-dark hover:text-cyan transition-colors flex items-center gap-2"
          >
            View services
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>

        {/* Square Bullet */}
        <div ref={bulletRef} className="square-bullet" />
      </div>
    </section>
  );
};

export default Hero;
