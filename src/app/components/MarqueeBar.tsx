import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const SKILLS = [
  'Python',
  'C++',
  'Machine Learning',
  'Deep Learning',
  'LLMs',
  'Agentic AI',
  'RAG',
  'FastAPI',
  'Docker',
  'Kubernetes',
  'AWS',
  'PostgreSQL',
];

export default function MarqueeBar() {
    const trackRef = useRef<HTMLDivElement>(null);
    const containerRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        if (!trackRef.current || !containerRef.current) return;

        const track = trackRef.current;
        const totalW = track.scrollWidth / 2;

        const tl = gsap.to(track, {
            x: -totalW,
            ease: "none",
            duration: 18,
            repeat: -1,
        });

        ScrollTrigger.create({
            trigger: containerRef.current,
            start: "top bottom",
            end: "bottom top",
            onUpdate: (self) => {
                const velocity = Math.abs(self.getVelocity());
                const timeScale = 1 + velocity / 150;
                gsap.to(tl, {
                    timeScale: timeScale,
                    duration: 0.1,
                    overwrite: "auto"
                });

                gsap.to(tl, {
                    timeScale: 1,
                    delay: 0.2,
                    duration: 0.5,
                    overwrite: "auto"
                });
            }
        });

        return () => {
            tl.kill();
            ScrollTrigger.getAll().forEach(t => t.kill());
        };
    }, []);

    const items = Array.from({ length: 4 }).flatMap(() => SKILLS);

    return (
        <div
            ref={containerRef}
            aria-label="Skills"
            className="relative overflow-hidden py-4 select-none bg-[#0A0A0A] border-y-[2.5px] border-[#0A0A0A] text-[#5FE3EC]"
        >
            <div ref={trackRef} className="flex items-center gap-10 whitespace-nowrap will-change-transform w-max font-display font-extrabold text-[26px] md:text-[28px] uppercase tracking-[-0.01em]">
                {items.map((skill, i) => (
                    <span key={i} className="inline-flex items-center gap-10 flex-shrink-0">
                        <span>{skill}</span>
                        <span className="text-white text-xl" aria-hidden="true">✦</span>
                    </span>
                ))}
            </div>
        </div>
    );
}
