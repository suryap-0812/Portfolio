import { motion, AnimatePresence } from 'motion/react';
import { useState, useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ExternalLink, X, ArrowUpRight, Layers } from 'lucide-react';
import {
  PROJECTS,
  EXPERIENCE,
  type ProjectItem,
} from '../data/portfolioData';
import MagneticButton from './MagneticButton';

gsap.registerPlugin(ScrollTrigger);

export default function Work() {
  const [activeProject, setActiveProject] = useState<ProjectItem | null>(null);
  const sectionRef = useRef<HTMLElement>(null);
  const rowRefs = useRef<(HTMLDivElement | null)[]>([]);

  useEffect(() => {
    if (!activeProject) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setActiveProject(null);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [activeProject]);

  useEffect(() => {
    if (!sectionRef.current) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    const ctx = gsap.context(() => {
      rowRefs.current.forEach((row) => {
        if (!row) return;
        const visual = row.querySelector('[data-project-visual]');
        if (visual) {
          gsap.fromTo(
            visual,
            { clipPath: 'inset(12% 0% 12% 0%)', y: 24 },
            {
              clipPath: 'inset(0% 0% 0% 0%)',
              y: 0,
              duration: 0.9,
              ease: 'power3.out',
              scrollTrigger: {
                trigger: row,
                start: 'top 80%',
                once: true,
              },
            }
          );
        }
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      id="work"
      ref={sectionRef}
      className="relative py-24 md:py-32 px-5 md:px-10 bg-[#0C0C0C] text-[#F5F3EE]"
    >
      <div className="w-full max-w-[1600px] mx-auto space-y-28 md:space-y-36">

        {/* ─── 05 / PROJECTS SHOWCASE ─── */}
        <div>
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 border-b border-white/15 pb-8 mb-6 text-left">
            <div>
              <p className="font-mono text-xs uppercase tracking-[0.18em] text-[#5FE3EC] mb-3">
                [ 05 / SELECTED PROJECTS ]
              </p>
              <h2 className="font-display font-extrabold text-[clamp(2.4rem,5vw,4.8rem)] leading-[0.94] tracking-[-0.04em] uppercase text-[#F5F3EE]">
                INTELLIGENT{' '}
                <span className="font-serif italic font-normal lowercase text-[#5FE3EC]">
                  systems
                </span>{' '}
                &amp; AI WORK.
              </h2>
            </div>
            <p className="font-body text-sm md:text-base text-[#A8A59E] max-w-md">
              Practical engineering work across Agentic AI, local LLMs, computer vision, and NLP. Select any project to inspect its full system architecture.
            </p>
          </div>

          {/* Asymmetric Editorial Project Rows */}
          <div className="divide-y divide-white/15 border-b border-white/15">
            {PROJECTS.map((project, index) => {
              const isEven = index % 2 === 1;
              return (
                <div
                  key={project.title}
                  ref={(el) => {
                    rowRefs.current[index] = el;
                  }}
                  onClick={() => setActiveProject(project)}
                  data-hover-label="INSPECT"
                  className="group py-12 md:py-16 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-14 items-center cursor-none text-left"
                >
                  {/* Narrative & Contributions Column */}
                  <div className={`lg:col-span-6 ${isEven ? 'lg:order-2' : 'lg:order-1'}`}>
                    <div className="flex flex-wrap items-center gap-3 mb-5 font-mono text-xs uppercase tracking-wider">
                      <span className="text-[#5FE3EC] font-bold">0{index + 1}</span>
                      <span className="text-white/30">/</span>
                      <span className="text-[#A8A59E]">{project.category}</span>
                      {project.status && (
                        <span className="px-3 py-0.5 rounded-full bg-[#5FE3EC] text-[#0C0C0C] font-bold text-[11px]">
                          {project.status}
                        </span>
                      )}
                    </div>

                    <h3 className="font-display text-3xl sm:text-4xl md:text-5xl font-extrabold tracking-tight text-[#F5F3EE] group-hover:text-[#5FE3EC] transition-colors duration-300 mb-4 leading-[1.02]">
                      {project.title}
                    </h3>

                    <p className="font-body text-base md:text-[17.5px] text-[#D4D1C8] leading-relaxed mb-6">
                      {project.desc}
                    </p>

                    <div className="mb-6">
                      <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-[#5FE3EC] mb-2.5">
                        {project.contributionsTitle}
                      </p>
                      <ul className="space-y-1.5">
                        {project.contributions.slice(0, 3).map((item) => (
                          <li
                            key={item}
                            className="font-body text-sm text-[#A8A59E] flex items-start gap-2.5"
                          >
                            <span className="w-1.5 h-1.5 rounded-full bg-[#5FE3EC] mt-2 flex-shrink-0" />
                            <span>{item}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    <div className="flex flex-wrap gap-2 mb-6">
                      {project.tags.slice(0, 6).map((tag) => (
                        <span
                          key={tag}
                          className="font-mono text-xs px-3 py-1 rounded-full border border-white/20 text-[#F5F3EE] group-hover:border-[#5FE3EC]/50 transition-colors"
                        >
                          {tag}
                        </span>
                      ))}
                      {project.tags.length > 6 && (
                        <span className="font-mono text-xs px-3 py-1 rounded-full border border-white/15 text-[#A8A59E]">
                          +{project.tags.length - 6} more
                        </span>
                      )}
                    </div>

                    <span className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-[0.14em] text-[#5FE3EC] group-hover:translate-x-1.5 transition-transform">
                      <span>Inspect Architecture</span>
                      <ArrowUpRight size={15} />
                    </span>
                  </div>

                  {/* Interactive Architecture Visualizer Column */}
                  <div
                    data-project-visual
                    className={`lg:col-span-6 ${isEven ? 'lg:order-1' : 'lg:order-2'}`}
                  >
                    <div className="border-[2.5px] border-[#5FE3EC] rounded-2xl bg-[#141414] shadow-[6px_6px_0_#5FE3EC] p-6 md:p-8 transition-all duration-300 group-hover:-translate-x-0.5 group-hover:-translate-y-0.5 group-hover:shadow-[9px_9px_0_#5FE3EC]">
                      <div className="flex items-center justify-between border-b border-white/15 pb-4 mb-6 font-mono text-xs uppercase tracking-wider">
                        <span className="text-[#5FE3EC] font-bold">SYSTEM_PIPELINE // 0{index + 1}</span>
                        <span className="text-[#A8F1F5]">{project.architecture.length} STAGES</span>
                      </div>

                      <div className="space-y-4">
                        {project.architecture.map((node, nIdx) => (
                          <div key={node.name}>
                            <div className="border-2 border-white/20 rounded-xl bg-[#0C0C0C] p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-2 group-hover:border-[#5FE3EC]/50 transition-colors">
                              <div className="flex items-center gap-3">
                                <span className="font-mono text-xs font-bold text-[#5FE3EC]">
                                  0{nIdx + 1}
                                </span>
                                <span className="font-display font-bold text-base text-[#F5F3EE]">
                                  {node.name}
                                </span>
                              </div>
                              <span className="font-mono text-xs text-[#A8A59E]">
                                {node.desc}
                              </span>
                            </div>

                            {nIdx < project.architecture.length - 1 && (
                              <div className="ml-6 w-[2px] h-4 bg-white/15 relative overflow-hidden">
                                <div className="w-full h-1/2 bg-[#5FE3EC] animate-pulse" />
                              </div>
                            )}
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* ─── 06 / EXPERIENCE ─── */}
        <div id="experience" className="scroll-mt-24">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 border-b border-white/15 pb-8 mb-10 text-left">
            <div>
              <p className="font-mono text-xs uppercase tracking-[0.18em] text-[#5FE3EC] mb-3">
                [ 06 / EXPERIENCE ]
              </p>
              <h2 className="font-display font-extrabold text-[clamp(2rem,4.2vw,3.8rem)] leading-[0.98] tracking-[-0.04em] uppercase text-[#F5F3EE]">
                ENGINEERING{' '}
                <span className="font-serif italic font-normal lowercase text-[#5FE3EC]">
                  background.
                </span>
              </h2>
            </div>
            <p className="font-body text-sm md:text-base text-[#A8A59E] max-w-md">
              Hands-on full-stack software delivery experience supporting my transition toward AI/ML and intelligent systems.
            </p>
          </div>

          {EXPERIENCE.map((exp) => (
            <motion.div
              key={exp.organization + exp.role}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
              className="border-[2.5px] border-[#5FE3EC] rounded-2xl shadow-[6px_6px_0_#5FE3EC] bg-[#141414] p-7 md:p-10 text-left"
            >
              <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6 border-b border-white/10 pb-6 mb-8">
                <div>
                  <span className="font-mono text-xs uppercase tracking-widest text-[#5FE3EC] block mb-2">
                    {exp.organization} · {exp.date}
                  </span>
                  <h3 className="font-display text-2xl md:text-3xl font-bold text-[#F5F3EE]">
                    {exp.role}
                  </h3>
                </div>

                <MagneticButton
                  href={exp.liveUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  data-hover-label="DEMO"
                  className="editorial-btn editorial-btn-light cursor-none"
                >
                  <ExternalLink size={14} />
                  <span>Live Demo</span>
                </MagneticButton>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-8">
                {exp.highlights.map((item) => (
                  <div
                    key={item}
                    className="p-4 border border-white/10 bg-[#0C0C0C] font-body text-sm md:text-[15px] text-[#D4D1C8] leading-relaxed"
                  >
                    {item}
                  </div>
                ))}
              </div>

              <div className="flex flex-wrap gap-2">
                {exp.technologies.map((tech) => (
                  <span
                    key={tech}
                    className="font-mono text-xs px-3 py-1 rounded-full border border-white/15 text-[#A8A59E]"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </motion.div>
          ))}
        </div>

      </div>

      {/* ─── Project Architecture Drawer Modal ─── */}
      <AnimatePresence>
        {activeProject && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            onClick={() => setActiveProject(null)}
            className="fixed inset-0 z-[100] flex items-center justify-center p-4 md:p-8 cursor-none"
            style={{ backgroundColor: 'rgba(12, 12, 12, 0.85)', backdropFilter: 'blur(8px)' }}
          >
            <motion.div
              initial={{ scale: 0.96, opacity: 0, y: 12 }}
              animate={{ scale: 1, opacity: 1, y: 0 }}
              exit={{ scale: 0.96, opacity: 0, y: 12 }}
              transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
              onClick={(e) => e.stopPropagation()}
              className="relative w-full max-w-4xl max-h-[88vh] overflow-y-auto bg-white text-[#0C0C0C] border-[3px] border-[#0C0C0C] rounded-[20px] shadow-[12px_12px_0_#0C0C0C] p-6 md:p-10 text-left"
            >
              <button
                onClick={() => setActiveProject(null)}
                aria-label="Close project details"
                data-hover-label="CLOSE"
                className="absolute right-6 top-6 p-2.5 rounded-full border border-[#0C0C0C] hover:bg-[#0C0C0C] hover:text-white transition-colors cursor-none"
              >
                <X size={16} />
              </button>

              <div className="flex flex-wrap items-center gap-3 mb-4 pr-12 font-mono text-xs uppercase tracking-wider">
                <span className="text-[#133A3F] font-semibold">{activeProject.category}</span>
                {activeProject.status && (
                  <span className="px-3 py-0.5 rounded-full bg-[#0C0C0C] text-[#5FE3EC] font-bold">
                    {activeProject.status}
                  </span>
                )}
              </div>

              <h3 className="font-display text-3xl md:text-4xl font-extrabold tracking-tight text-[#0C0C0C] mb-4">
                {activeProject.title}
              </h3>

              <p className="font-body text-base md:text-lg text-[#161616] leading-relaxed mb-8">
                {activeProject.desc}
              </p>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
                <div className="border border-[#0C0C0C] p-5 bg-[#A8F1F5]">
                  <h4 className="font-mono text-xs font-bold uppercase tracking-wider text-[#0C0C0C] mb-3">
                    {activeProject.contributionsTitle}
                  </h4>
                  <ul className="space-y-2.5">
                    {activeProject.contributions.map((c) => (
                      <li key={c} className="font-body text-sm text-[#0C0C0C] flex items-start gap-2.5">
                        <span className="w-1.5 h-1.5 rounded-full bg-[#0C0C0C] mt-2 flex-shrink-0" />
                        <span>{c}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="border border-[#0C0C0C] p-5 bg-[#0C0C0C] text-white">
                  <h4 className="font-mono text-xs font-bold uppercase tracking-wider text-[#5FE3EC] mb-3 flex items-center gap-2">
                    <Layers size={14} /> System Architecture
                  </h4>
                  <div className="space-y-3">
                    {activeProject.architecture.map((node, nIdx) => (
                      <div key={node.name} className="border border-white/15 p-3">
                        <div className="font-mono text-xs font-bold text-[#5FE3EC] mb-0.5">
                          0{nIdx + 1} // {node.name.toUpperCase()}
                        </div>
                        <div className="font-body text-xs text-[#D4D1C8]">{node.desc}</div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              <div>
                <h4 className="font-mono text-xs font-bold uppercase tracking-wider text-[#133A3F] mb-3">
                  Technologies
                </h4>
                <div className="flex flex-wrap gap-2">
                  {activeProject.tags.map((tag) => (
                    <span
                      key={tag}
                      className="font-mono text-xs px-3 py-1 rounded-full border border-[#0C0C0C] bg-[#5FE3EC] text-[#0C0C0C] font-semibold"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
