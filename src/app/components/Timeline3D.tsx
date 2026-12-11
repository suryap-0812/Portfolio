import { useRef, useEffect } from 'react';
import { motion } from 'motion/react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { EDUCATION, ACHIEVEMENTS, CERTIFICATIONS } from '../data/portfolioData';

gsap.registerPlugin(ScrollTrigger);

export default function Timeline3D() {
  const containerRef = useRef<HTMLDivElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!containerRef.current || !trackRef.current) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        trackRef.current,
        { scaleY: 0 },
        {
          scaleY: 1,
          ease: 'none',
          scrollTrigger: {
            trigger: containerRef.current,
            start: 'top 75%',
            end: 'bottom 65%',
            scrub: true,
          },
        }
      );
    }, containerRef);

    return () => ctx.revert();
  }, []);

  return (
    <div id="education" className="scroll-mt-24 space-y-24">
      {/* Education Timeline */}
      <div>
        <div className="border-b border-[#0C0C0C]/20 pb-8 mb-12 text-left">
          <p className="font-mono text-xs uppercase tracking-[0.18em] text-[#52504A] mb-3">
            [ 04 / EDUCATION ]
          </p>
          <h2 className="font-display font-extrabold text-[clamp(2rem,4vw,3.6rem)] leading-[0.98] tracking-[-0.04em] uppercase text-[#0C0C0C]">
            ACADEMIC{' '}
            <span className="font-serif italic font-normal lowercase">foundation.</span>
          </h2>
        </div>

        <div ref={containerRef} className="relative pl-8 md:pl-14">
          <div className="absolute left-[7px] md:left-[11px] top-0 bottom-0 w-[1px] bg-[#0C0C0C]/15">
            <div ref={trackRef} className="w-full h-full bg-[#00D8E8] origin-top" />
          </div>

          <div className="divide-y divide-[#0C0C0C]/15">
            {EDUCATION.map((edu, i) => (
              <motion.div
                key={edu.institution + edu.degree}
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.45, delay: i * 0.08 }}
                className="relative py-7 flex flex-col md:flex-row md:items-center justify-between gap-4 text-left"
              >
                <span className="absolute -left-[29px] md:-left-[49px] top-9 w-2.5 h-2.5 rounded-full bg-[#0C0C0C] border-2 border-[#00D8E8]" />

                <div>
                  <span className="font-mono text-xs uppercase tracking-widest text-[#52504A] block mb-1">
                    {edu.period}
                  </span>
                  <h3 className="font-display text-xl md:text-2xl font-bold text-[#0C0C0C]">
                    {edu.institution}
                  </h3>
                  <p className="font-body text-sm md:text-base text-[#161616] mt-0.5">
                    {edu.degree}
                  </p>
                </div>

                <span className="font-mono text-xs md:text-sm font-bold px-4 py-2 border border-[#0C0C0C]/25 bg-[#ECE8DF]/70 text-[#0C0C0C] w-fit">
                  {edu.score}
                </span>
              </motion.div>
            ))}
          </div>
        </div>
      </div>

      {/* Achievements & Certifications Ledger */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 pt-4 border-t border-[#0C0C0C]/20">
        {/* Achievements */}
        <div className="text-left pt-6">
          <p className="font-mono text-xs uppercase tracking-[0.18em] text-[#52504A] mb-6">
            [ ACHIEVEMENTS ]
          </p>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {ACHIEVEMENTS.map((ach) => (
              <div
                key={ach.title}
                className="p-6 border border-[#0C0C0C]/20 bg-[#ECE8DF]/50 hover:bg-[#5FE3EC]/25 transition-colors"
              >
                <h3 className="font-display text-lg font-bold text-[#0C0C0C] mb-3">
                  {ach.title}
                </h3>
                <ul className="space-y-1.5 font-mono text-xs text-[#161616]">
                  {ach.details.map((d) => (
                    <li key={d}>{d}</li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>

        {/* Certifications */}
        <div className="text-left pt-6">
          <p className="font-mono text-xs uppercase tracking-[0.18em] text-[#52504A] mb-6">
            [ CERTIFICATIONS ]
          </p>
          <div className="divide-y divide-[#0C0C0C]/15 border-y border-[#0C0C0C]/15">
            {CERTIFICATIONS.map((cert) => (
              <div
                key={cert.title}
                className="py-3.5 flex flex-col sm:flex-row sm:items-center justify-between gap-1"
              >
                <span className="font-body text-sm md:text-base font-semibold text-[#0C0C0C]">
                  {cert.title}
                </span>
                <span className="font-mono text-xs uppercase tracking-wider text-[#52504A]">
                  {cert.issuer}
                  {cert.year ? ` · ${cert.year}` : ''}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
