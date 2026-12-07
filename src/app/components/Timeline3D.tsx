import { useRef, useEffect } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const ACHIEVEMENTS = [
  { year: '2025', role: 'Eureka! 2025 Zonal Rounds Shortlist', org: 'E-Cell, IIT Bombay' },
  { year: '2025', role: 'Smart India Hackathon (SIH) Shortlist', org: 'Internal Round Selection' },
  { year: '2025', role: 'Mastering Data Structures & Algorithms using C and C++', org: 'Udemy' },
  { year: '2025', role: 'Getting Started with Deep Learning', org: 'NVIDIA' },
  { year: '2024', role: 'Completion Of C++ Training', org: 'Udemy' },
  { year: '2024', role: 'ReactJS Masterclass', org: 'Udemy' },
];

export default function Timeline3D() {
  const containerRef = useRef<HTMLDivElement>(null);
  const indicatorRef = useRef<HTMLDivElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const itemRefs = useRef<(HTMLDivElement | null)[]>([]);

  useEffect(() => {
    if (!containerRef.current || !indicatorRef.current || !trackRef.current) return;

    // Line drawing animation
    gsap.fromTo(trackRef.current,
      { scaleY: 0 },
      {
        scaleY: 1,
        ease: "none",
        scrollTrigger: {
          trigger: containerRef.current,
          start: "top center",
          end: "bottom center",
          scrub: true,
        }
      }
    );

    // Indicator Ring tracing the scroll
    gsap.to(indicatorRef.current, {
      y: () => containerRef.current!.offsetHeight - 40,
      ease: "none",
      scrollTrigger: {
        trigger: containerRef.current,
        start: "top center",
        end: "bottom center",
        scrub: true,
      }
    });

    // Fade and slide items when indicator passes them
    itemRefs.current.forEach((item) => {
      if (!item) return;

      ScrollTrigger.create({
        trigger: item,
        start: "top center+=50",
        end: "bottom center-=50",
        onEnter: () => {
          gsap.to(item, { opacity: 1, x: 0, duration: 0.5, ease: "power2.out" });
        },
        onLeaveBack: () => {
          gsap.to(item, { opacity: 0.3, x: -12, duration: 0.5, ease: "power2.out" });
        }
      });

      // Initial state
      gsap.set(item, { opacity: 0.3, x: -12 });
    });

    return () => {
      ScrollTrigger.getAll().forEach(t => t.kill());
    };
  }, []);

  return (
    <div className="relative pt-4">
      {/* Header */}
      <div className="mb-10 text-left">
        <h3 className="font-display text-2xl md:text-3xl font-extrabold text-[#0A0A0A] uppercase tracking-[-0.03em]">
          Achievements &amp; Timeline
        </h3>
      </div>

      {/* Timeline Container */}
      <div ref={containerRef} className="relative pl-20 md:pl-36 py-4">

        {/* Vertical line track */}
        <div
          className="absolute left-[62px] md:left-[114px] top-0 bottom-0 w-[3px]"
          style={{ background: 'rgba(10, 10, 10, 0.2)' }}
        >
          <div ref={trackRef} className="w-full h-full bg-[#0A0A0A] origin-top" />
        </div>

        {/* Indicator Dot */}
        <div
          ref={indicatorRef}
          className="absolute left-[54px] md:left-[106px] top-0 w-5 h-5 rounded-full border-[2.5px] border-[#0A0A0A] flex items-center justify-center z-20 pointer-events-none bg-[#5FE3EC]"
        >
          <div className="w-2 h-2 bg-[#0A0A0A] rounded-full" />
        </div>

        {/* Timeline Items */}
        <div className="flex flex-col gap-6">
          {ACHIEVEMENTS.map((a, i) => (
            <div
              key={i}
              ref={el => itemRefs.current[i] = el}
              className="relative flex items-center gap-6 group cursor-none"
              data-hover-label="AWARD"
            >
              {/* Year Marker (Left of the line) */}
              <div className="absolute -left-[82px] md:-left-[136px] w-[54px] text-right">
                <span className="inline-block font-mono text-xs font-bold bg-white border-2 border-[#0A0A0A] rounded-full px-2.5 py-0.5 text-[#0A0A0A]">
                  {a.year}
                </span>
              </div>

              {/* Node Dot on the line */}
              <div className="absolute -left-[25px] md:-left-[33px] top-1/2 -translate-y-1/2">
                <div className="w-3 h-3 rounded-full bg-white border-2 border-[#0A0A0A]" />
              </div>

              {/* Content Card */}
              <div className="neo-card px-6 py-4 w-full text-left">
                <h4 className="font-display font-extrabold text-base md:text-lg text-[#0A0A0A]">
                  {a.role}
                </h4>
                <p className="font-mono text-xs uppercase tracking-wider text-[#555555] font-semibold mt-1">
                  {a.org}
                </p>
              </div>
            </div>
          ))}
        </div>

      </div>
    </div>
  );
}
