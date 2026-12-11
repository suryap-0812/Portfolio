import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const TERMS = [
  { text: 'MACHINE LEARNING', italic: false },
  { text: 'Agentic AI', italic: true },
  { text: 'LARGE LANGUAGE MODELS', italic: false },
  { text: 'Cloud & DevOps', italic: true },
  { text: 'RETRIEVAL-AUGMENTED GENERATION', italic: false },
  { text: 'System Design', italic: true },
  { text: 'DEEP LEARNING', italic: false },
  { text: 'MLOps', italic: true },
];

export default function MarqueeBar() {
  const trackRef = useRef<HTMLDivElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!trackRef.current || !containerRef.current) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    const ctx = gsap.context(() => {
      const track = trackRef.current!;
      const totalW = track.scrollWidth / 2;

      const tl = gsap.to(track, {
        x: -totalW,
        ease: 'none',
        duration: 24,
        repeat: -1,
      });

      ScrollTrigger.create({
        trigger: containerRef.current,
        start: 'top bottom',
        end: 'bottom top',
        onUpdate: (self) => {
          const velocity = Math.abs(self.getVelocity());
          const timeScale = 1 + Math.min(velocity / 140, 4);
          gsap.to(tl, { timeScale, duration: 0.15, overwrite: 'auto' });
          gsap.to(tl, { timeScale: 1, delay: 0.2, duration: 0.6, overwrite: 'auto' });
        },
      });
    }, containerRef);

    return () => ctx.revert();
  }, []);

  const items = Array.from({ length: 4 }).flatMap(() => TERMS);

  return (
    <div
      ref={containerRef}
      aria-label="Core Focus Areas"
      className="relative overflow-hidden py-5 select-none bg-[#0C0C0C] border-y border-white/15 text-[#F5F3EE]"
    >
      <div
        ref={trackRef}
        className="flex items-center gap-10 whitespace-nowrap will-change-transform w-max"
      >
        {items.map((item, i) => (
          <span key={i} className="inline-flex items-center gap-10 flex-shrink-0">
            <span
              className={
                item.italic
                  ? 'font-serif italic text-[28px] md:text-[34px] text-[#5FE3EC]'
                  : 'font-display font-bold text-[20px] md:text-[24px] tracking-tight uppercase text-[#F5F3EE]'
              }
            >
              {item.text}
            </span>
            <span className="w-1.5 h-1.5 rounded-full bg-[#5FE3EC]" aria-hidden="true" />
          </span>
        ))}
      </div>
    </div>
  );
}
