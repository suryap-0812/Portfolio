import { useState } from 'react';
import { motion } from 'motion/react';
import { PERSONAL_INFO, LEARNING_DOMAINS } from '../data/portfolioData';
import Timeline3D from './Timeline3D';

const EXPERTISE_DOMAINS = [
  {
    index: '01',
    title: 'AI / Machine Learning & Intelligent Systems',
    subtitle: 'Primary Focus · Models, Agents & RAG',
    featured: true,
    items: [
      'Machine Learning',
      'Deep Learning',
      'Natural Language Processing',
      'Large Language Models (LLMs)',
      'Generative AI',
      'AI Agents',
      'Retrieval-Augmented Generation (RAG)',
      'Computer Vision',
    ],
  },
  {
    index: '02',
    title: 'Programming & Core CS',
    subtitle: 'Problem Solving & Foundations',
    items: [
      'C++',
      'Python',
      'Java',
      'C',
      'Data Structures & Algorithms',
      'Object-Oriented Programming',
      'Database Management Systems',
      'Computer Networks',
      'Operating Systems',
    ],
  },
  {
    index: '03',
    title: 'Backend Engineering & Databases',
    subtitle: 'APIs, Services & Persistence',
    items: [
      'Python',
      'FastAPI',
      'Django',
      'Node.js',
      'REST APIs',
      'MySQL',
      'MongoDB',
      'PostgreSQL',
      'SQLite',
    ],
  },
  {
    index: '04',
    title: 'Cloud & DevOps',
    subtitle: 'Infrastructure, Containers & CI/CD',
    items: [
      'AWS EC2',
      'AWS S3',
      'CloudFront',
      'AWS Lambda',
      'DynamoDB',
      'RDS',
      'EKS',
      'Docker',
      'Kubernetes',
      'Jenkins',
      'CI/CD',
      'Linux',
      'Ubuntu',
      'VMware',
      'Virtual Machines',
      'Load Balancers',
      'Virtual Private Networks',
    ],
  },
  {
    index: '05',
    title: 'Software Engineering & Tools',
    subtitle: 'Frontend, Testing & Local AI Tooling',
    items: [
      'React.js',
      'JavaScript',
      'HTML5',
      'CSS3',
      'Tailwind CSS',
      'Git',
      'GitHub',
      'GitLab',
      'Postman',
      'VS Code',
      'Pytest',
      'Playwright',
      'Ollama',
    ],
  },
];

export default function About() {
  const [hoveredDomain, setHoveredDomain] = useState<string | null>('01');

  return (
    <section id="about" className="relative py-24 md:py-32 px-5 md:px-10 text-[#0C0C0C]">
      <div className="w-full max-w-[1600px] mx-auto space-y-28 md:space-y-36">

        {/* ─── 01 / ABOUT ME ─── */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 items-start">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-5 lg:sticky lg:top-28 text-left"
          >
            <p className="font-mono text-xs uppercase tracking-[0.18em] text-[#133A3F] font-bold mb-4">
              [ 01 / ABOUT ME ]
            </p>
            <h2 className="font-display font-extrabold text-[clamp(2.2rem,4.4vw,4rem)] leading-[0.98] tracking-[-0.04em] uppercase text-[#0C0C0C]">
              BUILDING{' '}
              <span className="font-serif italic font-normal lowercase text-[#0C0C0C] underline decoration-white decoration-[4px] underline-offset-[6px]">
                intelligent
              </span>{' '}
              SYSTEMS ON A CS FOUNDATION.
            </h2>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.6, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-7 text-left"
          >
            <p className="font-body text-[18px] md:text-[20px] leading-[1.65] text-[#0C0C0C] font-medium bg-white border-[2.5px] border-[#0C0C0C] rounded-2xl shadow-[6px_6px_0_#0C0C0C] p-6 md:p-8 mb-8">
              I&apos;m a Computer Science undergraduate passionate about building intelligent systems and solving real-world problems through technology. My interests span Machine Learning, Deep Learning, LLMs, and Agentic AI, backed by a foundation in software engineering, cloud computing, and DevOps. I enjoy exploring new technologies, developing practical projects, and continuously strengthening my core computer science fundamentals.
            </p>

            {/* Architectural Key-Value Ledger */}
            <div className="border-[2.5px] border-[#0C0C0C] rounded-2xl shadow-[6px_6px_0_#0C0C0C] bg-white overflow-hidden">
              {[
                { label: 'Positioning', value: PERSONAL_INFO.positioning },
                { label: 'Degree', value: 'B.E. Computer Science & Engineering' },
                { label: 'Institution', value: 'Sri Eshwar College of Engineering (2024 – 2028)' },
                { label: 'Academic Standing', value: `CGPA ${PERSONAL_INFO.cgpa}` },
                { label: 'Location', value: PERSONAL_INFO.location },
              ].map((row) => (
                <div
                  key={row.label}
                  className="grid grid-cols-1 sm:grid-cols-[180px_1fr] gap-1 sm:gap-6 py-4 border-b border-[#0C0C0C]/20 hover:bg-[#A8F1F5] px-4 transition-colors"
                >
                  <span className="font-mono text-xs uppercase tracking-[0.12em] text-[#133A3F] font-bold self-center">
                    {row.label}
                  </span>
                  <span className="font-body text-[15.5px] font-semibold text-[#0C0C0C]">
                    {row.value}
                  </span>
                </div>
              ))}
            </div>
          </motion.div>
        </div>

        {/* ─── 02 / TECHNICAL EXPERTISE ─── */}
        <div id="skills" className="scroll-mt-24">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 border-b border-[#0C0C0C]/25 pb-8 mb-4 text-left">
            <div>
              <p className="font-mono text-xs uppercase tracking-[0.18em] text-[#133A3F] font-bold mb-3">
                [ 02 / TECHNICAL EXPERTISE ]
              </p>
              <h2 className="font-display font-extrabold text-[clamp(2.2rem,4.5vw,4.2rem)] leading-[0.96] tracking-[-0.04em] uppercase text-[#0C0C0C]">
                CAPABILITIES{' '}
                <span className="font-serif italic font-normal lowercase">&amp;</span>{' '}
                STACK.
              </h2>
            </div>
            <p className="font-body text-sm md:text-base text-[#133A3F] font-medium max-w-md">
              Technologies, concepts, and tools I work with across AI/ML, core computer science, backend systems, and cloud infrastructure.
            </p>
          </div>

          <div className="space-y-4">
            {EXPERTISE_DOMAINS.map((domain, idx) => {
              const isActive = hoveredDomain === domain.index;
              return (
                <motion.div
                  key={domain.index}
                  initial={{ opacity: 0, y: 18 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.12 }}
                  transition={{ duration: 0.45, delay: idx * 0.05, ease: [0.16, 1, 0.3, 1] }}
                  onMouseEnter={() => setHoveredDomain(domain.index)}
                  className={`grid grid-cols-1 lg:grid-cols-12 gap-6 py-7 md:py-8 px-5 md:px-7 border-[2.5px] border-[#0C0C0C] rounded-2xl transition-all duration-200 text-left ${
                    domain.featured
                      ? 'bg-[#0C0C0C] text-[#FFFFFF] shadow-[7px_7px_0_#FFFFFF]'
                      : isActive
                      ? 'bg-white shadow-[7px_7px_0_#0C0C0C] -translate-x-0.5 -translate-y-0.5'
                      : 'bg-white shadow-[5px_5px_0_#0C0C0C]'
                  }`}
                >
                  <div className="lg:col-span-5 flex items-start gap-5">
                    <span
                      className={`font-mono text-xs font-bold pt-1.5 ${
                        domain.featured ? 'text-[#5FE3EC]' : 'text-[#133A3F]'
                      }`}
                    >
                      {domain.index}
                    </span>
                    <div>
                      <h3
                        className={`font-display text-xl md:text-2xl font-bold tracking-tight ${
                          domain.featured ? 'text-[#FFFFFF]' : 'text-[#0C0C0C]'
                        }`}
                      >
                        {domain.title}
                      </h3>
                      <p
                        className={`font-mono text-xs uppercase tracking-wider mt-1 ${
                          domain.featured ? 'text-[#5FE3EC]' : 'text-[#133A3F]'
                        }`}
                      >
                        {domain.subtitle}
                      </p>
                    </div>
                  </div>

                  <div className="lg:col-span-7 flex flex-wrap gap-2 items-center">
                    {domain.items.map((item) => (
                      <span
                        key={item}
                        className={`font-mono text-xs md:text-[13px] px-3.5 py-1.5 rounded-full border transition-transform duration-200 hover:-translate-y-0.5 ${
                          domain.featured
                            ? 'border-[#5FE3EC]/60 bg-white/5 text-[#FFFFFF] hover:bg-[#5FE3EC] hover:text-[#0C0C0C]'
                            : 'border-[#0C0C0C] bg-[#A8F1F5] text-[#0C0C0C] hover:bg-[#5FE3EC]'
                        }`}
                      >
                        {item}
                      </span>
                    ))}
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>

        {/* ─── 03 / CURRENTLY EXPLORING ─── */}
        <div>
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 border-b border-[#0C0C0C]/25 pb-8 mb-10 text-left">
            <div>
              <p className="font-mono text-xs uppercase tracking-[0.18em] text-[#133A3F] font-bold mb-3">
                [ 03 / CURRENTLY EXPLORING ]
              </p>
              <h2 className="font-display font-extrabold text-[clamp(2rem,4vw,3.6rem)] leading-[0.98] tracking-[-0.04em] uppercase text-[#0C0C0C]">
                ACTIVE{' '}
                <span className="font-serif italic font-normal lowercase text-[#0C0C0C] underline decoration-white decoration-[4px] underline-offset-[6px]">
                  learning
                </span>{' '}
                FRONTIER.
              </h2>
            </div>
            <p className="font-body text-sm md:text-base text-[#133A3F] font-medium max-w-md">
              Areas of active study, experimentation, and system-building as I deepen my AI/ML and distributed systems foundations.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-6">
            {LEARNING_DOMAINS.map((group, idx) => (
              <motion.div
                key={group.domain}
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{ duration: 0.45, delay: idx * 0.06, ease: [0.16, 1, 0.3, 1] }}
                className="p-7 border-[2.5px] border-[#0C0C0C] rounded-2xl bg-white shadow-[5px_5px_0_#0C0C0C] hover:bg-[#A8F1F5] hover:-translate-x-0.5 hover:-translate-y-0.5 hover:shadow-[7px_7px_0_#0C0C0C] transition-all text-left flex flex-col justify-between"
              >
                <div>
                  <span className="font-mono text-[11px] uppercase tracking-[0.16em] text-[#133A3F] font-bold block mb-3">
                    0{idx + 1} // EXPLORING
                  </span>
                  <h3 className="font-display text-xl font-bold text-[#0C0C0C] mb-5">
                    {group.domain}
                  </h3>
                  <ul className="space-y-2.5">
                    {group.topics.map((topic) => (
                      <li
                        key={topic}
                        className="font-body text-sm font-medium text-[#0C0C0C] flex items-center gap-2.5"
                      >
                        <span className="w-1.5 h-1.5 rounded-full bg-[#0C0C0C] flex-shrink-0" />
                        <span>{topic}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </motion.div>
            ))}
          </div>
        </div>

        {/* ─── 04 / EDUCATION & CREDENTIALS ─── */}
        <Timeline3D />

      </div>
    </section>
  );
}
