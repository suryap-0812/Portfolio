import { motion } from 'motion/react';
import {
  Brain,
  Code,
  Cloud,
  Container,
  Server,
  Database,
  Cpu,
  Wrench,
  Layout,
  Compass,
} from 'lucide-react';
import {
  PERSONAL_INFO,
  SKILL_CATEGORIES,
  LEARNING_DOMAINS,
} from '../data/portfolioData';
import Timeline3D from './Timeline3D';

const CATEGORY_ICONS: Record<string, typeof Brain> = {
  'AI / ML & Intelligent Systems': Brain,
  'Programming Languages': Code,
  'Cloud Computing': Cloud,
  'DevOps & Infrastructure': Container,
  'Backend Development': Server,
  Databases: Database,
  'Core Computer Science': Cpu,
  'Developer Tools': Wrench,
  'Frontend Development': Layout,
};

export default function About() {
  return (
    <section id="about" className="relative py-[96px] px-4 md:px-8">
      <div className="w-full max-w-[1600px] mx-auto space-y-24">

        {/* ─── 1. About Me ─── */}
        <div>
          <h2 className="font-display font-extrabold text-[clamp(34px,4.8vw,58px)] leading-[1] tracking-[-0.04em] uppercase text-[#0A0A0A] mb-10 text-left">
            About Me
          </h2>

          <div className="grid grid-cols-1 lg:grid-cols-[1.15fr_1fr] gap-10 xl:gap-14 items-start">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.45 }}
              whileTap={{ y: -4 }}
              className="neo-card p-7 md:p-9 text-left"
            >
              <span className="inline-block font-mono text-xs font-bold uppercase bg-[#5FE3EC] border-2 border-[#0A0A0A] rounded-full px-3 py-0.5 text-[#0A0A0A] mb-5">
                Engineering Background &amp; Direction
              </span>
              <p className="font-body text-[17.5px] md:text-[18.5px] text-[#0A0A0A] leading-[1.7] font-medium">
                I&apos;m a Computer Science undergraduate passionate about building intelligent systems and solving real-world problems through technology. My interests span Machine Learning, Deep Learning, LLMs, and Agentic AI, backed by a foundation in software engineering, cloud computing, and DevOps. I enjoy exploring new technologies, developing practical projects, and continuously strengthening my core computer science fundamentals.
              </p>
            </motion.div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-left">
              <motion.div
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.4, delay: 0.06 }}
                whileTap={{ y: -5 }}
                className="neo-card px-6 py-5 sm:col-span-2"
              >
                <small className="block font-bold text-[13px] uppercase tracking-wider text-[#555555]">
                  Primary Positioning
                </small>
                <b className="font-display text-[19px] md:text-[21px] font-extrabold tracking-[-0.01em] text-[#0A0A0A]">
                  {PERSONAL_INFO.positioning}
                </b>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.4, delay: 0.12 }}
                whileTap={{ y: -5 }}
                className="neo-card px-6 py-5"
              >
                <small className="block font-bold text-[13px] uppercase tracking-wider text-[#555555]">
                  Education
                </small>
                <b className="font-display text-[17px] font-extrabold text-[#0A0A0A] block mt-0.5">
                  B.E. Computer Science &amp; Engineering
                </b>
                <span className="font-body text-sm font-semibold text-[#404040]">
                  Sri Eshwar College of Engineering (2024 – 2028)
                </span>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.4, delay: 0.18 }}
                whileTap={{ y: -5 }}
                className="neo-card px-6 py-5"
              >
                <small className="block font-bold text-[13px] uppercase tracking-wider text-[#555555]">
                  Academic Standing &amp; Location
                </small>
                <b className="font-display text-[17px] font-extrabold text-[#0A0A0A] block mt-0.5">
                  CGPA: 8.0
                </b>
                <span className="font-body text-sm font-semibold text-[#404040]">
                  Up to 4th semester · {PERSONAL_INFO.location}
                </span>
              </motion.div>
            </div>
          </div>
        </div>

        {/* ─── 2. Technical Skills ─── */}
        <div id="skills" className="scroll-mt-24">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10 text-left">
            <div>
              <h2 className="font-display font-extrabold text-[clamp(32px,4.5vw,52px)] leading-[1] tracking-[-0.04em] uppercase text-[#0A0A0A]">
                Technical Skills
              </h2>
              <p className="font-body text-base font-medium text-[#0A0A0A] mt-3 max-w-2xl">
                Technologies, concepts, and tools I work with across AI/ML, cloud infrastructure, backend engineering, and core computer science.
              </p>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {SKILL_CATEGORIES.map((cat, idx) => {
              const Icon = CATEGORY_ICONS[cat.title] || Code;
              const isFeatured = Boolean(cat.featured);

              return (
                <motion.div
                  key={cat.title}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.12 }}
                  transition={{ duration: 0.4, delay: Math.min(idx * 0.05, 0.25) }}
                  whileHover={{ y: -4 }}
                  whileTap={{ y: -7, scale: 0.99 }}
                  data-hover-label={cat.tag}
                  className={`neo-card p-6 md:p-7 text-left flex flex-col justify-between cursor-none ${
                    isFeatured
                      ? 'md:col-span-2 lg:col-span-3 !bg-[#0A0A0A] !text-white hover:!bg-[#111111]'
                      : ''
                  }`}
                >
                  <div>
                    <div className="flex justify-between items-center mb-5">
                      <div className="flex items-center gap-3">
                        <div
                          className={`w-10 h-10 rounded-xl border-2 flex items-center justify-center ${
                            isFeatured
                              ? 'bg-[#5FE3EC] border-[#5FE3EC] text-[#0A0A0A]'
                              : 'bg-[#5FE3EC] border-[#0A0A0A] text-[#0A0A0A]'
                          }`}
                        >
                          <Icon className="w-5 h-5" />
                        </div>
                        <h3
                          className={`font-display text-xl md:text-2xl font-extrabold ${
                            isFeatured ? 'text-white' : 'text-[#0A0A0A]'
                          }`}
                        >
                          {cat.title}
                        </h3>
                      </div>

                      <span
                        className={`font-mono text-xs font-bold rounded-full px-3 py-0.5 border-2 ${
                          isFeatured
                            ? 'bg-[#5FE3EC] border-[#5FE3EC] text-[#0A0A0A]'
                            : 'bg-[#A8F1F5] border-[#0A0A0A] text-[#0A0A0A]'
                        }`}
                      >
                        {cat.tag}
                      </span>
                    </div>

                    <div className="flex flex-wrap gap-2">
                      {cat.items.map((item) => (
                        <span
                          key={item}
                          className={`font-display text-[13.5px] font-bold px-3.5 py-1 rounded-full border-2 transition-transform duration-150 hover:-translate-y-0.5 hover:scale-[1.03] ${
                            isFeatured
                              ? 'bg-[#171717] border-[#5FE3EC] text-[#A8F1F5]'
                              : 'bg-[#F3F3F3] border-[#0A0A0A] text-[#0A0A0A]'
                          }`}
                        >
                          {item}
                        </span>
                      ))}
                    </div>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>

        {/* ─── 3. Current Learning & Exploration ─── */}
        <div>
          <div className="mb-10 text-left">
            <div className="inline-flex items-center gap-2 bg-white border-2 border-[#0A0A0A] rounded-full px-3.5 py-1 mb-3 shadow-[3px_3px_0_#0A0A0A]">
              <Compass size={14} className="text-[#0A0A0A]" />
              <span className="font-mono text-xs font-bold uppercase text-[#0A0A0A]">
                Continuous Growth
              </span>
            </div>
            <h2 className="font-display font-extrabold text-[clamp(30px,4.2vw,48px)] leading-[1] tracking-[-0.04em] uppercase text-[#0A0A0A]">
              Current Learning &amp; Exploration
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-6">
            {LEARNING_DOMAINS.map((group, idx) => (
              <motion.div
                key={group.domain}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.4, delay: idx * 0.06 }}
                whileHover={{ y: -4 }}
                whileTap={{ y: -2 }}
                className="neo-card p-6 text-left flex flex-col justify-between"
              >
                <div>
                  <span className="inline-block font-mono text-xs font-bold uppercase bg-[#5FE3EC] border-2 border-[#0A0A0A] rounded-full px-3 py-0.5 text-[#0A0A0A] mb-4">
                    Exploring
                  </span>
                  <h3 className="font-display text-xl font-extrabold text-[#0A0A0A] mb-4">
                    {group.domain}
                  </h3>
                  <ul className="space-y-2">
                    {group.topics.map((topic) => (
                      <li
                        key={topic}
                        className="font-body text-[14.5px] font-semibold text-[#262626] flex items-center gap-2"
                      >
                        <span className="w-1.5 h-1.5 rounded-full bg-[#0A0A0A] flex-shrink-0" />
                        <span>{topic}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </motion.div>
            ))}
          </div>
        </div>

        {/* ─── 4. Education Timeline ─── */}
        <Timeline3D />

      </div>
    </section>
  );
}
