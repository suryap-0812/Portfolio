import { motion } from 'motion/react';
import { Github, Linkedin, Mail } from 'lucide-react';
import { HERO_JSON, PERSONAL_INFO } from '../data/portfolioData';

export default function Hero() {
  return (
    <section id="home" className="relative pt-[56px] pb-[84px] overflow-hidden">
      <div className="w-full max-w-[1600px] mx-auto px-4 md:px-8 grid grid-cols-1 lg:grid-cols-[1.08fr_1fr] gap-10 xl:gap-14 items-center">
        
        {/* Left Column: Typography & Content */}
        <div className="flex flex-col justify-center text-left">
          {/* Status pill */}
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4 }}
            className="inline-flex items-center gap-2.5 bg-white border-[2.5px] border-[#0A0A0A] rounded-full shadow-[3px_3px_0_#0A0A0A] px-4 py-1.5 w-fit mb-5"
          >
            <span className="w-[11px] h-[11px] rounded-full bg-[#1FC56A] border-2 border-[#0A0A0A] animate-pulse" />
            <span className="font-display font-bold text-[13px] sm:text-[14px] text-[#0A0A0A]">
              {PERSONAL_INFO.availability}
            </span>
          </motion.div>

          {/* Positioning Eyebrow */}
          <p className="font-mono text-xs sm:text-sm font-bold uppercase tracking-[0.08em] text-[#0A0A0A] mb-3">
            {PERSONAL_INFO.positioning}
          </p>

          {/* Main Headline */}
          <motion.h1
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.08 }}
            className="font-display font-extrabold text-[clamp(38px,5.4vw,74px)] leading-[0.98] tracking-[-0.045em] uppercase text-[#0A0A0A] mb-6"
          >
            <span className="block">ENGINEERING</span>
            <span className="block">
              <span className="neo-hl">INTELLIGENCE.</span>
            </span>
            <span className="block">BUILDING WHAT&apos;S NEXT.</span>
          </motion.h1>

          {/* Introduction */}
          <motion.p
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, delay: 0.16 }}
            className="font-body text-[17px] md:text-[18.5px] font-medium leading-[1.6] text-[#0A0A0A] max-w-[36em] mb-8"
          >
            AI/ML-focused Computer Science undergraduate exploring Machine Learning, Deep Learning, LLMs, and Agentic AI. Interested in building intelligent systems and translating complex ideas into practical, scalable solutions through software engineering and cloud technologies.
          </motion.p>

          {/* Call to Actions */}
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, delay: 0.24 }}
            className="flex flex-wrap gap-4 mb-7"
          >
            <button
              onClick={() => document.getElementById('work')?.scrollIntoView({ behavior: 'smooth' })}
              data-hover-label="PROJECTS"
              className="neo-btn neo-btn-dark px-[26px] py-[14px] text-[16px] sm:text-[17px] cursor-none"
            >
              Explore Projects
            </button>

            <button
              onClick={() => document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' })}
              data-hover-label="CONNECT"
              className="neo-btn px-[26px] py-[14px] text-[16px] sm:text-[17px] cursor-none"
            >
              <Mail size={18} />
              <span>Let&apos;s Connect</span>
            </button>
          </motion.div>

          {/* Supporting Highlights & Socials */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.45, delay: 0.32 }}
            className="flex flex-wrap items-center gap-x-5 gap-y-3 font-display font-bold text-[14px] text-[#0A0A0A]"
          >
            {['AI/ML Enthusiast', 'Exploring Agentic AI', 'Cloud & MLOps'].map((perk) => (
              <span key={perk} className="inline-flex items-center gap-2">
                <span className="inline-grid place-items-center w-[18px] h-[18px] border-2 border-[#0A0A0A] rounded-full text-[10px] bg-white">
                  ✓
                </span>
                {perk}
              </span>
            ))}

            <div className="flex items-center gap-2.5 ml-1">
              <a
                href={PERSONAL_INFO.github}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="GitHub"
                data-hover-label="GITHUB"
                className="p-2 rounded-lg border-2 border-[#0A0A0A] bg-white hover:bg-[#A8F1F5] text-[#0A0A0A] transition-colors cursor-none"
              >
                <Github size={16} />
              </a>
              <a
                href={PERSONAL_INFO.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LinkedIn"
                data-hover-label="LINKEDIN"
                className="p-2 rounded-lg border-2 border-[#0A0A0A] bg-white hover:bg-[#A8F1F5] text-[#0A0A0A] transition-colors cursor-none"
              >
                <Linkedin size={16} />
              </a>
              <a
                href={`mailto:${PERSONAL_INFO.email}`}
                aria-label="Email"
                data-hover-label="EMAIL"
                className="p-2 rounded-lg border-2 border-[#0A0A0A] bg-white hover:bg-[#A8F1F5] text-[#0A0A0A] transition-colors cursor-none"
              >
                <Mail size={16} />
              </a>
            </div>
          </motion.div>
        </div>

        {/* Right Column: Neo-Brutalist Profile Card + Floating Badge */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55, delay: 0.16 }}
          className="relative pb-12"
        >
          <div className="bg-white border-[2.5px] border-[#0A0A0A] rounded-[18px] shadow-[10px_10px_0_#0A0A0A] overflow-hidden">
            {/* Window Title Bar */}
            <div className="bg-[#0A0A0A] px-[18px] py-[13px] flex items-center gap-2">
              <span className="w-3 h-3 rounded-full bg-[#FF5F57]" />
              <span className="w-3 h-3 rounded-full bg-[#FEBC2E]" />
              <span className="w-3 h-3 rounded-full bg-[#28C840]" />
              <span className="ml-3.5 bg-[#2A2A2A] text-[#d4d4d4] font-mono text-xs px-3.5 py-1 rounded-[6px] flex-1 max-w-[260px] text-left">
                surya.dev/profile
              </span>
            </div>

            {/* Window Body */}
            <div className="p-6 text-left">
              <div className="flex justify-between items-start gap-3">
                <div>
                  <small className="block text-xs text-[#555555] font-bold uppercase tracking-wider">
                    Currently Exploring
                  </small>
                  <strong className="font-display text-[clamp(24px,2.8vw,34px)] font-extrabold tracking-[-0.03em] leading-[1.1] text-[#0A0A0A]">
                    AI / ML Engineering
                  </strong>
                </div>
                <span className="bg-[#5FE3EC] border-2 border-[#0A0A0A] rounded-full shadow-[2px_2px_0_#0A0A0A] text-[12px] font-extrabold px-3 py-0.5 text-[#0A0A0A] whitespace-nowrap">
                  2028 Grad
                </span>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5 my-4">
                <div className="border-[2.5px] border-[#0A0A0A] rounded-[12px] p-3.5 bg-[#F3F3F3]">
                  <small className="block text-[12px] font-bold text-[#404040] uppercase">Education · CSE</small>
                  <b className="text-[17px] font-extrabold text-[#0A0A0A] leading-snug block">Sri Eshwar College</b>
                </div>
                <div className="border-[2.5px] border-[#0A0A0A] rounded-[12px] p-3.5 bg-[#0A0A0A] text-white">
                  <small className="block text-[12px] font-bold text-[#A8F1F5] uppercase">Primary Focus</small>
                  <b className="text-[17px] font-extrabold leading-snug block">AI / ML &amp; Agentic AI</b>
                </div>
              </div>

              <p className="font-mono text-xs font-semibold text-[#262626] mb-3">
                Interests: Machine Learning, LLMs, AI Agents, Cloud &amp; MLOps
              </p>

              {/* Clean Developer JSON Block */}
              <pre
                className="border-[2.5px] border-[#0A0A0A] rounded-[12px] bg-[#A8F1F5] p-4 font-mono text-[12.5px] leading-[1.65] text-[#0A0A0A] whitespace-pre-wrap break-words text-left overflow-x-auto"
                aria-label="Developer profile JSON"
              >
                <code>{HERO_JSON}</code>
              </pre>
            </div>
          </div>

          {/* Floating Badge */}
          <motion.div
            whileHover={{ y: -3 }}
            className="absolute right-0 lg:-right-2 bottom-0 flex items-center gap-3 bg-white border-[2.5px] border-[#0A0A0A] rounded-[12px] shadow-[5px_5px_0_#0A0A0A] px-5 py-2.5 pl-3"
          >
            <div className="w-[42px] h-[42px] rounded-full bg-[#0A0A0A] text-[#5FE3EC] grid place-items-center font-extrabold text-[15px]">
              SP
            </div>
            <div className="text-left">
              <small className="block text-xs text-[#555555] leading-tight font-bold">Aspiring Software Engineer</small>
              <b className="text-[17px] leading-tight text-[#0A0A0A]">{PERSONAL_INFO.name}</b>
            </div>
          </motion.div>
        </motion.div>

      </div>
    </section>
  );
}
