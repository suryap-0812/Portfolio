import { useRef, useEffect } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { EDUCATION } from '../data/portfolioData';

gsap.registerPlugin(ScrollTrigger);

export default function Timeline3D() {
  const containerRef = useRef<HTMLDivElement>(null);
  const indicatorRef = useRef<HTMLDivElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const itemRefs = useRef<(HTMLDivElement | null)[]>([]);

  useEffect(() => {
    if (!containerRef.current || !indicatorRef.current || !trackRef.current) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        trackRef.current,
        { scaleY: 0 },
        {
          scaleY: 1,
          ease: 'none',
          scrollTrigger: {
            trigger: containerRef.current,
            start: 'top center',
            end: 'bottom center',
            scrub: true,
          },
        }
      );

      gsap.to(indicatorRef.current, {
        y: () => (containerRef.current ? containerRef.current.offsetHeight - 40 : 0),
        ease: 'none',
        scrollTrigger: {
          trigger: containerRef.current,
          start: 'top center',
          end: 'bottom center',
          scrub: true,
        },
      });

      itemRefs.current.forEach((item) => {
        if (!item) return;

        ScrollTrigger.create({
          trigger: item,
          start: 'top center+=80',
          end: 'bottom center-=50',
          onEnter: () => {
            gsap.to(item, { opacity: 1, x: 0, duration: 0.45, ease: 'power2.out' });
          },
          onLeaveBack: () => {
            gsap.to(item, { opacity: 0.45, x: -10, duration: 0.4, ease: 'power2.out' });
          },
        });

        gsap.set(item, { opacity: 0.45, x: -10 });
      });
    }, containerRef);

    return () => ctx.revert();
  }, []);

  return (
    <div id="education" className="relative pt-4 scroll-mt-24">
      <div className="mb-10 text-left">
        <h2 className="font-display font-extrabold text-[clamp(30px,4.2vw,48px)] leading-[1] tracking-[-0.04em] uppercase text-[#0A0A0A]">
          Education
        </h2>
      </div>

      <div ref={containerRef} className="relative pl-12 md:pl-20 py-4">
        {/* Vertical line track */}
        <div
          className="absolute left-[18px] md:left-[28px] top-0 bottom-0 w-[3px]"
          style={{ background: 'rgba(10, 10, 10, 0.2)' }}
        >
          <div ref={trackRef} className="w-full h-full bg-[#0A0A0A] origin-top" />
        </div>

        {/* Indicator Dot */}
        <div
          ref={indicatorRef}
          className="absolute left-[10px] md:left-[20px] top-0 w-5 h-5 rounded-full border-[2.5px] border-[#0A0A0A] flex items-center justify-center z-20 pointer-events-none bg-[#5FE3EC]"
        >
          <div className="w-2 h-2 bg-[#0A0A0A] rounded-full" />
        </div>

        {/* Education Items */}
        <div className="flex flex-col gap-6">
          {EDUCATION.map((edu, i) => (
            <div
              key={edu.institution + edu.degree}
              ref={(el) => {
                itemRefs.current[i] = el;
              }}
              className="relative flex items-center gap-6 cursor-none"
              data-hover-label="EDU"
            >
              {/* Node Dot */}
              <div className="absolute -left-[36px] md:-left-[58px] top-1/2 -translate-y-1/2">
                <div className="w-3 h-3 rounded-full bg-white border-2 border-[#0A0A0A]" />
              </div>

              {/* Content Card */}
              <div className="neo-card px-6 py-5 w-full text-left flex flex-col md:flex-row md:items-center md:justify-between gap-3">
                <div>
                  <span className="inline-block font-mono text-xs font-bold bg-[#A8F1F5] border-2 border-[#0A0A0A] rounded-full px-3 py-0.5 text-[#0A0A0A] mb-2">
                    {edu.period}
                  </span>
                  <h3 className="font-display font-extrabold text-lg md:text-xl text-[#0A0A0A]">
                    {edu.institution}
                  </h3>
                  <p className="font-body text-sm md:text-base font-semibold text-[#262626] mt-0.5">
                    {edu.degree}
                  </p>
                </div>

                <div className="md:text-right flex-shrink-0">
                  <span className="inline-block font-mono text-xs md:text-sm font-bold bg-[#5FE3EC] border-2 border-[#0A0A0A] rounded-xl px-4 py-2 text-[#0A0A0A]">
                    {edu.score}
                  </span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
