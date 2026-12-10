import { motion, AnimatePresence } from 'motion/react';
import { useState } from 'react';
import { ExternalLink, X, Layers, Briefcase, Trophy, Award } from 'lucide-react';
import {
  PROJECTS,
  EXPERIENCE,
  ACHIEVEMENTS,
  CERTIFICATIONS,
  type ProjectItem,
} from '../data/portfolioData';

function ProjectCell({
  project,
  index,
  onOpenDetails,
}: {
  project: ProjectItem;
  index: number;
  onOpenDetails: () => void;
}) {
  return (
    <motion.article
      whileHover={{ y: -4 }}
      whileTap={{ y: -7 }}
      onClick={onOpenDetails}
      data-hover-label="DETAILS"
      className="grid-cell flex flex-col justify-between gap-4 min-h-[380px] cursor-none text-left"
    >
      <div>
        {/* Top Meta Bar */}
        <div className="flex flex-wrap items-center justify-between gap-2 mb-4">
          <span className="font-mono text-xs font-bold uppercase bg-[#A8F1F5] border-2 border-[#0A0A0A] rounded-full px-3 py-0.5 text-[#0A0A0A]">
            {project.category}
          </span>
          {project.status ? (
            <span className="font-mono text-xs font-bold uppercase bg-[#0A0A0A] text-[#5FE3EC] border-2 border-[#0A0A0A] rounded-full px-3 py-0.5">
              {project.status}
            </span>
          ) : (
            <span className="font-mono text-xs font-bold bg-white border-2 border-[#0A0A0A] rounded-full px-2.5 py-0.5 text-[#0A0A0A]">
              0{index + 1}
            </span>
          )}
        </div>

        {/* Title */}
        <h3 className="font-display text-[24px] text-[#0A0A0A] font-extrabold mb-2.5 tracking-[-0.03em] leading-tight">
          {project.title}
        </h3>

        {/* Description */}
        <p className="font-body text-[#262626] text-[15px] leading-relaxed mb-4">
          {project.desc}
        </p>

        {/* Key Contributions / Planned Capabilities Preview */}
        <div className="border-t-2 border-[#0A0A0A]/15 pt-3 mb-4">
          <p className="font-mono text-[11px] font-bold uppercase tracking-wider text-[#555555] mb-2">
            {project.contributionsTitle}
          </p>
          <ul className="space-y-1.5">
            {project.contributions.slice(0, 3).map((item) => (
              <li key={item} className="font-body text-[13.5px] text-[#0A0A0A] flex items-start gap-2">
                <span className="w-1.5 h-1.5 rounded-full bg-[#0A0A0A] mt-2 flex-shrink-0" />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>

      {/* Tags */}
      <div className="flex flex-wrap gap-1.5 pt-2">
        {project.tags.slice(0, 6).map((tag) => (
          <span
            key={tag}
            className="border-2 border-[#0A0A0A] rounded-full px-2.5 py-0.5 font-display text-[12px] font-bold bg-[#5FE3EC] text-[#0A0A0A]"
          >
            {tag}
          </span>
        ))}
        {project.tags.length > 6 && (
          <span className="border-2 border-[#0A0A0A] rounded-full px-2.5 py-0.5 font-mono text-[12px] font-bold bg-[#F3F3F3] text-[#0A0A0A]">
            +{project.tags.length - 6} more
          </span>
        )}
      </div>
    </motion.article>
  );
}

export default function Work() {
  const [activeProject, setActiveProject] = useState<ProjectItem | null>(null);

  return (
    <section id="work" className="relative pb-[96px] px-4 md:px-8">
      <div className="w-full max-w-[1600px] mx-auto space-y-24">

        {/* ─── 1. Projects (Primary Focus: AI/ML & Agentic AI) ─── */}
        <div>
          <div className="mb-10 text-left">
            <h2 className="font-display font-extrabold text-[clamp(34px,4.8vw,58px)] leading-[1] tracking-[-0.04em] uppercase text-[#0A0A0A]">
              AI &amp; Engineering Projects
            </h2>
            <p className="font-body text-base font-medium text-[#0A0A0A] mt-3 max-w-2xl">
              Practical systems built across Agentic AI, local LLMs, computer vision, NLP, and backend engineering. Click any card to inspect its architecture.
            </p>
          </div>

          <div className="editorial-grid grid-cols-1 lg:grid-cols-3 gap-7">
            {PROJECTS.map((p, i) => (
              <ProjectCell
                key={p.title}
                project={p}
                index={i}
                onOpenDetails={() => setActiveProject(p)}
              />
            ))}
          </div>
        </div>

        {/* ─── 2. Experience (Software Engineering Background) ─── */}
        <div id="experience" className="scroll-mt-24">
          <h2 className="font-display font-extrabold text-[clamp(32px,4.5vw,52px)] leading-[1] tracking-[-0.04em] uppercase text-[#0A0A0A] mb-8 text-left">
            Experience
          </h2>

          <div className="space-y-6">
            {EXPERIENCE.map((exp) => (
              <div
                key={exp.organization + exp.role}
                className="neo-card p-7 md:p-9 text-left"
              >
                <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 border-b-2 border-[#0A0A0A]/15 pb-5 mb-6">
                  <div className="flex items-start gap-4">
                    <div className="w-12 h-12 rounded-xl bg-[#0A0A0A] text-[#5FE3EC] flex items-center justify-center flex-shrink-0">
                      <Briefcase size={22} />
                    </div>
                    <div>
                      <h3 className="font-display text-xl md:text-2xl font-extrabold text-[#0A0A0A]">
                        {exp.role}
                      </h3>
                      <p className="font-display text-base font-bold text-[#404040]">
                        {exp.organization} · {exp.date}
                      </p>
                    </div>
                  </div>

                  <a
                    href={exp.liveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    data-hover-label="LIVE DEMO"
                    className="neo-btn neo-btn-dark px-5 py-2.5 text-sm w-fit cursor-none"
                  >
                    <ExternalLink size={15} />
                    <span>Live Demo</span>
                  </a>
                </div>

                <ul className="grid grid-cols-1 md:grid-cols-2 gap-3.5 mb-6">
                  {exp.highlights.map((item) => (
                    <li
                      key={item}
                      className="font-body text-[15px] text-[#0A0A0A] bg-[#F3F3F3] border-2 border-[#0A0A0A] rounded-xl p-4 flex items-start gap-2.5"
                    >
                      <span className="w-2 h-2 rounded-full bg-[#0A0A0A] mt-2 flex-shrink-0" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>

                <div className="flex flex-wrap gap-2">
                  {exp.technologies.map((tech) => (
                    <span
                      key={tech}
                      className="border-2 border-[#0A0A0A] rounded-full px-3 py-0.5 font-display text-xs font-bold bg-[#A8F1F5] text-[#0A0A0A]"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* ─── 3. Achievements & Certifications ─── */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-7">
          {/* Achievements */}
          <div className="neo-card p-7 md:p-8 text-left">
            <div className="flex items-center gap-3 mb-6">
              <div className="w-10 h-10 rounded-xl bg-[#5FE3EC] border-2 border-[#0A0A0A] flex items-center justify-center text-[#0A0A0A]">
                <Trophy size={20} />
              </div>
              <h3 className="font-display text-2xl font-extrabold text-[#0A0A0A] uppercase">
                Achievements
              </h3>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {ACHIEVEMENTS.map((ach) => (
                <div
                  key={ach.title}
                  className="p-5 border-[2.5px] border-[#0A0A0A] rounded-xl bg-[#A8F1F5] flex flex-col justify-between"
                >
                  <h4 className="font-display text-lg font-extrabold text-[#0A0A0A] mb-2">
                    {ach.title}
                  </h4>
                  <ul className="space-y-1">
                    {ach.details.map((d) => (
                      <li key={d} className="font-mono text-xs sm:text-[13px] font-bold text-[#0A0A0A]">
                        {d}
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>

          {/* Certifications */}
          <div className="neo-card p-7 md:p-8 text-left">
            <div className="flex items-center gap-3 mb-6">
              <div className="w-10 h-10 rounded-xl bg-[#0A0A0A] text-[#5FE3EC] flex items-center justify-center">
                <Award size={20} />
              </div>
              <h3 className="font-display text-2xl font-extrabold text-[#0A0A0A] uppercase">
                Certifications
              </h3>
            </div>

            <ul className="space-y-3 font-body text-[15px] text-[#0A0A0A]">
              {CERTIFICATIONS.map((cert) => (
                <li
                  key={cert.title}
                  className="flex flex-col sm:flex-row sm:items-center justify-between gap-1 border-b-2 border-[#0A0A0A]/15 pb-2.5 last:border-b-0 last:pb-0 font-bold"
                >
                  <span>{cert.title}</span>
                  <span className="font-mono text-xs bg-[#5FE3EC] border-2 border-[#0A0A0A] rounded-full px-3 py-0.5 text-[#0A0A0A] w-fit">
                    {cert.issuer}
                    {cert.year ? ` (${cert.year})` : ''}
                  </span>
                </li>
              ))}
            </ul>
          </div>
        </div>

      </div>

      {/* ─── Project Details Modal Overlay ─── */}
      <AnimatePresence>
        {activeProject && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            onClick={() => setActiveProject(null)}
            className="fixed inset-0 z-[100] flex items-center justify-center p-4 md:p-6 lg:p-10 cursor-none"
            style={{ backgroundColor: 'rgba(10, 10, 10, 0.72)', backdropFilter: 'blur(6px)' }}
          >
            <motion.div
              initial={{ scale: 0.96, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.96, opacity: 0 }}
              transition={{ duration: 0.2 }}
              className="relative w-full max-w-5xl max-h-[88vh] overflow-y-auto bg-white border-[3px] border-[#0A0A0A] rounded-[20px] shadow-[12px_12px_0_#0A0A0A] p-6 md:p-10 text-left"
              onClick={(e) => e.stopPropagation()}
            >
              {/* Close Button */}
              <button
                onClick={() => setActiveProject(null)}
                data-hover-label="EXIT"
                className="neo-btn absolute right-5 top-5 z-[110] p-2 cursor-none"
              >
                <X size={16} />
              </button>

              <div className="flex flex-wrap items-center gap-2.5 mb-4 pr-12">
                <span className="bg-[#5FE3EC] border-2 border-[#0A0A0A] rounded-full px-3 py-0.5 font-mono text-xs font-bold text-[#0A0A0A]">
                  {activeProject.category}
                </span>
                {activeProject.status && (
                  <span className="bg-[#0A0A0A] text-[#5FE3EC] border-2 border-[#0A0A0A] rounded-full px-3 py-0.5 font-mono text-xs font-bold">
                    {activeProject.status}
                  </span>
                )}
              </div>

              <h3 className="font-display text-3xl md:text-4xl text-[#0A0A0A] font-extrabold mb-4 tracking-tight">
                {activeProject.title}
              </h3>

              <p className="font-body text-[#0A0A0A] text-base md:text-lg font-medium leading-relaxed mb-7">
                {activeProject.desc}
              </p>

              <div className="grid grid-cols-1 lg:grid-cols-2 gap-7 mb-7">
                {/* Contributions / Planned Capabilities */}
                <div className="border-[2.5px] border-[#0A0A0A] rounded-xl bg-[#F3F3F3] p-5">
                  <h4 className="font-mono text-xs font-bold tracking-wider uppercase text-[#0A0A0A] mb-3">
                    {activeProject.contributionsTitle}
                  </h4>
                  <ul className="space-y-2.5">
                    {activeProject.contributions.map((c) => (
                      <li key={c} className="font-body text-sm text-[#0A0A0A] flex items-start gap-2.5">
                        <span className="w-2 h-2 rounded-full bg-[#0A0A0A] mt-1.5 flex-shrink-0" />
                        <span>{c}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* System Architecture */}
                <div className="border-[2.5px] border-[#0A0A0A] rounded-xl bg-[#A8F1F5] p-5">
                  <h4 className="font-mono text-xs font-bold tracking-wider uppercase text-[#0A0A0A] mb-3 flex items-center gap-2">
                    <Layers size={14} /> System Architecture
                  </h4>
                  <div className="space-y-3 font-mono text-xs md:text-sm text-[#0A0A0A]">
                    {activeProject.architecture.map((node, nIdx) => (
                      <div key={node.name} className="bg-white border-2 border-[#0A0A0A] rounded-lg p-3">
                        <div className="font-extrabold mb-0.5">
                          0{nIdx + 1}. {node.name.toUpperCase()}
                        </div>
                        <div className="text-[#333333]">{node.desc}</div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              {/* Full Tech Stack */}
              <div>
                <h4 className="font-mono text-xs font-bold uppercase tracking-wider text-[#555555] mb-3">
                  Technologies Used
                </h4>
                <div className="flex flex-wrap gap-2">
                  {activeProject.tags.map((tag) => (
                    <span
                      key={tag}
                      className="px-3 py-1 font-display text-xs font-bold rounded-full bg-[#5FE3EC] border-2 border-[#0A0A0A] text-[#0A0A0A]"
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
