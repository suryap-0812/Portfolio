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
        <div className="border-b border-[#0C0C0C]/25 pb-8 mb-12 text-left">
          <p className="font-mono text-xs uppercase tracking-[0.18em] text-[#133A3F] font-bold mb-3">
            [ 04 / EDUCATION ]
          </p>
          <h2 className="font-display font-extrabold text-[clamp(2rem,4vw,3.6rem)] leading-[0.98] tracking-[-0.04em] uppercase text-[#0C0C0C]">
            ACADEMIC{' '}
            <span className="font-serif italic font-normal lowercase underline decoration-white decoration-[4px] underline-offset-[6px]">foundation.</span>
          </h2>
        </div>

        <div ref={containerRef} className="relative pl-8 md:pl-14">
          <div className="absolute left-[7px] md:left-[11px] top-0 bottom-0 w-[2px] bg-[#0C0C0C]/20">
            <div ref={trackRef} className="w-full h-full bg-[#0C0C0C] origin-top" />
          </div>

          <div className="divide-y divide-[#0C0C0C]/20 bg-white px-6 md:px-8 border-[2.5px] border-[#0C0C0C] rounded-2xl shadow-[6px_6px_0_#0C0C0C]">
            {EDUCATION.map((edu, i) => (
              <motion.div
                key={edu.institution + edu.degree}
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.45, delay: i * 0.08 }}
                className="relative py-7 flex flex-col md:flex-row md:items-center justify-between gap-4 text-left"
              >
                <span className="absolute -left-[53px] md:-left-[81px] top-9 w-3 h-3 rounded-full bg-white border-2 border-[#0C0C0C]" />

                <div>
                  <span className="font-mono text-xs uppercase tracking-widest text-[#133A3F] font-bold block mb-1">
                    {edu.period}
                  </span>
                  <h3 className="font-display text-xl md:text-2xl font-bold text-[#0C0C0C]">
                    {edu.institution}
                  </h3>
                  <p className="font-body text-sm md:text-base text-[#161616] font-medium mt-0.5">
                    {edu.degree}
                  </p>
                </div>

                <span className="font-mono text-xs md:text-sm font-bold px-4 py-2 border-2 border-[#0C0C0C] rounded-xl bg-[#A8F1F5] text-[#0C0C0C] w-fit">
                  {edu.score}
                </span>
              </motion.div>
            ))}
          </div>
        </div>
      </div>

      {/* Achievements & Certifications Ledger */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 pt-4 border-t border-[#0C0C0C]/25">
        {/* Achievements */}
        <div className="text-left pt-6">
          <p className="font-mono text-xs uppercase tracking-[0.18em] text-[#133A3F] font-bold mb-5">
            [ ACHIEVEMENTS ]
          </p>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {ACHIEVEMENTS.map((ach) => (
              <div
                key={ach.title}
                className="p-6 border-[2.5px] border-[#0C0C0C] rounded-2xl shadow-[5px_5px_0_#0C0C0C] bg-white hover:bg-[#A8F1F5] transition-colors"
              >
                <h3 className="font-display text-lg font-bold text-[#0C0C0C] mb-3">
                  {ach.title}
                </h3>
                <ul className="space-y-1.5 font-mono text-xs font-semibold text-[#0C0C0C]">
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
          <p className="font-mono text-xs uppercase tracking-[0.18em] text-[#133A3F] font-bold mb-5">
            [ CERTIFICATIONS ]
          </p>
          <div className="divide-y divide-[#0C0C0C]/20 border-[2.5px] border-[#0C0C0C] rounded-2xl shadow-[5px_5px_0_#0C0C0C] bg-white px-6">
            {CERTIFICATIONS.map((cert) => (
              <div
                key={cert.title}
                className="py-3.5 flex flex-col sm:flex-row sm:items-center justify-between gap-1"
              >
                <span className="font-body text-sm md:text-base font-semibold text-[#0C0C0C]">
                  {cert.title}
                </span>
                <span className="font-mono text-xs uppercase tracking-wider text-[#133A3F] font-semibold">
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
