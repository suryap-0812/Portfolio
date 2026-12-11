import { useRef, useEffect } from 'react';
import { motion } from 'motion/react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Github, Linkedin, Mail, ArrowDownRight } from 'lucide-react';
import { HERO_JSON, PERSONAL_INFO } from '../data/portfolioData';
import MagneticButton from './MagneticButton';

gsap.registerPlugin(ScrollTrigger);

export default function Hero() {
  const sectionRef = useRef<HTMLElement>(null);
  const orbitRef = useRef<SVGSVGElement>(null);

  useEffect(() => {
    if (!sectionRef.current || !orbitRef.current) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    const ctx = gsap.context(() => {
      gsap.to(orbitRef.current, {
        rotation: 90,
        ease: 'none',
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top top',
          end: 'bottom top',
          scrub: true,
        },
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      id="home"
      ref={sectionRef}
      className="relative min-h-[calc(100vh-76px)] flex flex-col justify-between pt-6 pb-10 px-5 md:px-10 overflow-hidden"
    >
      <div className="w-full max-w-[1600px] mx-auto flex-1 flex flex-col justify-between gap-10">
        {/* Top Editorial Metadata Strip */}
        <motion.div
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
          className="flex flex-wrap items-center justify-between gap-4 border-b border-[#0C0C0C]/15 pb-4 font-mono text-[11px] sm:text-xs uppercase tracking-[0.14em] text-[#52504A]"
        >
          <div className="flex items-center gap-3">
            <span className="font-bold text-[#0C0C0C]">[ 00 / INDEX ]</span>
            <span className="hidden sm:inline">—</span>
            <span className="text-[#0C0C0C] font-semibold">{PERSONAL_INFO.name}</span>
          </div>

          <div className="hidden lg:block font-semibold text-[#0C0C0C]">
            {PERSONAL_INFO.positioning}
          </div>

          <div className="inline-flex items-center gap-2 text-[#0C0C0C] font-semibold">
            <span className="w-2 h-2 rounded-full bg-[#00D8E8] animate-pulse" />
            <span>{PERSONAL_INFO.availability}</span>
          </div>
        </motion.div>

        {/* Oversized Expressive Editorial Headline */}
        <div className="relative py-2 md:py-4">
          <h1 className="font-display font-extrabold text-[clamp(2.8rem,7.8vw,7.4rem)] leading-[0.92] tracking-[-0.04em] uppercase text-[#0C0C0C] text-left">
            <span className="block overflow-hidden">
              <motion.span
                initial={{ y: '110%' }}
                animate={{ y: '0%' }}
                transition={{ duration: 0.75, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
                className="inline-block"
              >
                ENGINEERING
              </motion.span>
            </span>

            <span className="block overflow-hidden">
              <motion.span
                initial={{ y: '110%' }}
                animate={{ y: '0%' }}
                transition={{ duration: 0.75, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
                className="inline-flex flex-wrap items-baseline gap-x-4 md:gap-x-6"
              >
                <span className="font-serif italic font-normal lowercase tracking-[-0.02em] text-[clamp(3.3rem,8.6vw,8.2rem)] text-[#0C0C0C] underline decoration-[#00D8E8] decoration-[4px] md:decoration-[6px] underline-offset-[8px]">
                  intelligence.
                </span>
              </motion.span>
            </span>

            <span className="block overflow-hidden">
              <motion.span
                initial={{ y: '110%' }}
                animate={{ y: '0%' }}
                transition={{ duration: 0.75, delay: 0.3, ease: [0.16, 1, 0.3, 1] }}
                className="inline-block"
              >
                BUILDING WHAT&apos;S NEXT.
              </motion.span>
            </span>
          </h1>
        </div>

        {/* Lower Asymmetric Spread: Intro & CTAs (Left) + Architectural System Matrix (Right) */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-end">
          {/* Left 7 Cols */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, delay: 0.42, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-7 flex flex-col justify-between text-left"
          >
            <p className="font-body text-[17px] md:text-[19px] leading-[1.65] text-[#161616] max-w-[38em] mb-7">
              AI/ML-focused Computer Science undergraduate exploring Machine Learning, Deep Learning, LLMs, and Agentic AI. Interested in building intelligent systems and translating complex ideas into practical, scalable solutions through software engineering and cloud technologies.
            </p>

            {/* Magnetic CTAs */}
            <div className="flex flex-wrap items-center gap-4 mb-7">
              <MagneticButton
                onClick={() => document.getElementById('work')?.scrollIntoView({ behavior: 'smooth' })}
                data-hover-label="PROJECTS"
                className="editorial-btn editorial-btn-solid cursor-none"
              >
                <span>Explore Projects</span>
                <ArrowDownRight size={15} />
              </MagneticButton>

              <MagneticButton
                onClick={() => document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' })}
                data-hover-label="CONNECT"
                className="editorial-btn cursor-none"
              >
                <Mail size={15} />
                <span>Let&apos;s Connect</span>
              </MagneticButton>
            </div>

            {/* Highlights & Socials */}
            <div className="flex flex-wrap items-center justify-between gap-4 border-t border-[#0C0C0C]/15 pt-5">
              <div className="flex flex-wrap items-center gap-x-5 gap-y-2 font-mono text-xs uppercase tracking-wider text-[#0C0C0C]">
                {['AI/ML Enthusiast', 'Exploring Agentic AI', 'Cloud & MLOps'].map((item) => (
                  <span key={item} className="inline-flex items-center gap-2">
                    <span className="w-1.5 h-1.5 bg-[#00D8E8] rounded-full" />
                    {item}
                  </span>
                ))}
              </div>

              <div className="flex items-center gap-3">
                <a
                  href={PERSONAL_INFO.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="GitHub"
                  data-hover-label="GITHUB"
                  className="p-2.5 rounded-full border border-[#0C0C0C]/25 hover:border-[#0C0C0C] hover:bg-[#5FE3EC] text-[#0C0C0C] transition-colors cursor-none"
                >
                  <Github size={16} />
                </a>
                <a
                  href={PERSONAL_INFO.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="LinkedIn"
                  data-hover-label="LINKEDIN"
                  className="p-2.5 rounded-full border border-[#0C0C0C]/25 hover:border-[#0C0C0C] hover:bg-[#5FE3EC] text-[#0C0C0C] transition-colors cursor-none"
                >
                  <Linkedin size={16} />
                </a>
                <a
                  href={`mailto:${PERSONAL_INFO.email}`}
                  aria-label="Email"
                  data-hover-label="EMAIL"
                  className="p-2.5 rounded-full border border-[#0C0C0C]/25 hover:border-[#0C0C0C] hover:bg-[#5FE3EC] text-[#0C0C0C] transition-colors cursor-none"
                >
                  <Mail size={16} />
                </a>
              </div>
            </div>
          </motion.div>

          {/* Right 5 Cols: Editorial Profile & System Matrix */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.48, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-5 relative bg-[#0C0C0C] text-[#F5F3EE] p-6 md:p-7 border border-[#0C0C0C] text-left"
          >
            {/* Scroll-responsive geometric SVG orbital */}
            <svg
              ref={orbitRef}
              className="absolute top-4 right-4 w-12 h-12 text-[#5FE3EC] opacity-80 pointer-events-none"
              viewBox="0 0 64 64"
              fill="none"
              aria-hidden="true"
            >
              <circle cx="32" cy="32" r="28" stroke="currentColor" strokeWidth="1" strokeDasharray="4 4" />
              <circle cx="32" cy="32" r="14" stroke="currentColor" strokeWidth="1" />
              <line x1="32" y1="0" x2="32" y2="64" stroke="currentColor" strokeWidth="0.75" opacity="0.5" />
              <line x1="0" y1="32" x2="64" y2="32" stroke="currentColor" strokeWidth="0.75" opacity="0.5" />
            </svg>

            <div className="flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.16em] text-[#5FE3EC] mb-4">
              <span>SURYA.DEV // PROFILE_MANIFEST</span>
            </div>

            <div className="grid grid-cols-2 gap-4 border-y border-white/15 py-3.5 mb-4 font-mono text-xs">
              <div>
                <span className="block text-[10px] uppercase tracking-wider text-[#A8A59E]">Exploring</span>
                <span className="font-semibold text-[#F5F3EE]">AI / ML Engineering</span>
              </div>
              <div>
                <span className="block text-[10px] uppercase tracking-wider text-[#A8A59E]">Education</span>
                <span className="font-semibold text-[#F5F3EE]">Sri Eshwar · 2028</span>
              </div>
            </div>

            <pre
              className="font-mono text-[11.5px] sm:text-[12px] leading-[1.6] text-[#5FE3EC] whitespace-pre-wrap break-words overflow-x-auto"
              aria-label="Developer profile JSON"
            >
              <code>{HERO_JSON}</code>
            </pre>
          </motion.div>
        </div>
      </div>

      {/* Bottom Scroll Indicator */}
      <div className="w-full max-w-[1600px] mx-auto mt-8 pt-4 border-t border-[#0C0C0C]/10 flex items-center justify-between font-mono text-[11px] uppercase tracking-[0.16em] text-[#52504A]">
        <span>INDIA · B.E. CSE (CGPA 8.0)</span>
        <button
          onClick={() => document.getElementById('about')?.scrollIntoView({ behavior: 'smooth' })}
          data-hover-label="SCROLL"
          className="inline-flex items-center gap-2 text-[#0C0C0C] font-semibold hover:text-[#00D8E8] transition-colors cursor-none"
        >
          <span>Scroll to Explore</span>
          <span className="inline-block animate-bounce">↓</span>
        </button>
      </div>
    </section>
  );
}
