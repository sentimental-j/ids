import { useRef, useLayoutEffect } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowRight, MapPin } from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

const stats = [
  { value: '50', label: 'States Served' },
  { value: '90', label: 'Trucks' },
  { value: '15+', label: 'Years Experience' },
];

const Coverage = () => {
  const sectionRef = useRef<HTMLElement>(null);
  const mapRef = useRef<HTMLDivElement>(null);
  const contentRef = useRef<HTMLDivElement>(null);
  const lineRef = useRef<HTMLDivElement>(null);
  const statsRef = useRef<HTMLDivElement>(null);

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
        mapRef.current,
        { x: '-60vw', opacity: 0 },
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

      scrollTl.fromTo(
        statsRef.current,
        { y: '5vh', opacity: 0 },
        { y: 0, opacity: 1, ease: 'none' },
        0.15
      );

      // SETTLE (30-70%): Hold

      // EXIT (70-100%)
      scrollTl.fromTo(
        mapRef.current,
        { y: 0, opacity: 1 },
        { y: '-8vh', opacity: 0, ease: 'power2.in' },
        0.7
      );

      scrollTl.fromTo(
        contentRef.current,
        { y: 0, opacity: 1 },
        { y: '6vh', opacity: 0, ease: 'power2.in' },
        0.7
      );
    }, section);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      id="coverage"
      className="section-pinned bg-beige z-40"
    >
      {/* Left Map */}
      <div
        ref={mapRef}
        className="absolute left-[6vw] top-[18vh] w-[52vw] h-[64vh]"
      >
        <div className="relative w-full h-full">
          {/* US Map SVG */}
          <svg
            viewBox="0 0 960 600"
            className="w-full h-full"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
          >
            {/* Simplified US outline */}
            <path
              d="M150,150 L250,140 L350,135 L450,130 L550,125 L650,120 L750,115 L850,110 L880,200 L890,300 L885,400 L870,500 L800,520 L700,530 L600,535 L500,540 L400,545 L300,550 L200,555 L150,550 L120,450 L100,350 L90,250 L100,200 L150,150Z"
              fill="#E8E4DC"
              stroke="#2EC3E5"
              strokeWidth="2"
            />
            {/* Hub markers */}
            <circle cx="750" cy="180" r="8" fill="#2EC3E5" />
            <circle cx="680" cy="280" r="8" fill="#2EC3E5" />
            <circle cx="550" cy="320" r="8" fill="#2EC3E5" />
            <circle cx="420" cy="250" r="8" fill="#2EC3E5" />
            <circle cx="280" cy="200" r="8" fill="#2EC3E5" />
            <circle cx="180" cy="350" r="8" fill="#2EC3E5" />
            {/* Connection lines */}
            <path
              d="M750,180 L680,280 L550,320 L420,250 L280,200"
              stroke="#2EC3E5"
              strokeWidth="1"
              strokeDasharray="5,5"
              fill="none"
              opacity="0.5"
            />
          </svg>

          {/* Hub labels */}
          <div className="absolute top-[25%] right-[15%] flex items-center gap-2">
            <MapPin className="w-4 h-4 text-cyan" />
            <span className="text-xs font-mono text-dark">Northeast Hub</span>
          </div>
          <div className="absolute top-[50%] left-[45%] flex items-center gap-2">
            <MapPin className="w-4 h-4 text-cyan" />
            <span className="text-xs font-mono text-dark">Midwest Hub</span>
          </div>
          <div className="absolute bottom-[30%] left-[15%] flex items-center gap-2">
            <MapPin className="w-4 h-4 text-cyan" />
            <span className="text-xs font-mono text-dark">West Coast Hub</span>
          </div>
        </div>
      </div>

      {/* Right Content */}
      <div
        ref={contentRef}
        className="absolute left-[62vw] top-[18vh] w-[30vw]"
      >
        {/* Accent Line */}
        <div
          ref={lineRef}
          className="absolute -left-[2vw] top-0 w-[2px] h-[18vh] bg-cyan origin-top"
        />

        <span className="eyebrow mb-4 block">COVERAGE</span>

        <h2 className="font-display text-display-2 font-bold text-dark mb-6">
          All 50 states,
          <br />
          connected.
        </h2>

        <p className="text-lg text-text-secondary leading-relaxed mb-8">
          Strategic hubs across the nation with direct lanes to every corner 
          of the country. From coast to coast, we deliver.
        </p>

        <button className="btn-secondary flex items-center gap-2 mb-12">
          See lane availability
          <ArrowRight className="w-4 h-4" />
        </button>

        {/* Stats */}
        <div ref={statsRef} className="flex gap-8">
          {stats.map((stat) => (
            <div key={stat.label}>
              <div className="font-display text-4xl font-bold text-cyan mb-1">
                {stat.value}
              </div>
              <div className="text-sm text-text-secondary">{stat.label}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Coverage;
