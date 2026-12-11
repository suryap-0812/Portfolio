import { useState } from 'react';
import { motion } from 'motion/react';
import { Mail, Phone, Github, Linkedin, ArrowUpRight, Send } from 'lucide-react';
import { PERSONAL_INFO } from '../data/portfolioData';
import MagneticButton from './MagneticButton';

const CONTACT_LINKS = [
  {
    index: '01',
    icon: Mail,
    label: 'Email',
    value: PERSONAL_INFO.email,
    href: `mailto:${PERSONAL_INFO.email}`,
    external: false,
  },
  {
    index: '02',
    icon: Phone,
    label: 'Phone',
    value: PERSONAL_INFO.phone,
    href: `tel:${PERSONAL_INFO.phone.replace(/\s+/g, '')}`,
    external: false,
  },
  {
    index: '03',
    icon: Linkedin,
    label: 'LinkedIn',
    value: 'linkedin.com/in/surya-p08',
    href: PERSONAL_INFO.linkedin,
    external: true,
  },
  {
    index: '04',
    icon: Github,
    label: 'GitHub',
    value: 'github.com/suryap-0812',
    href: PERSONAL_INFO.github,
    external: true,
  },
];

const TOPICS = [
  'AI/ML Internship',
  'Agentic AI / LLM',
  'Cloud & DevOps',
  'Full-Time Role',
];

export default function Contact() {
  const [topic, setTopic] = useState(TOPICS[0]);
  const [form, setForm] = useState({ name: '', email: '', message: '' });
  const [sending, setSending] = useState(false);
  const [sent, setSent] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSending(true);
    setTimeout(() => {
      setSending(false);
      setSent(true);
      setForm({ name: '', email: '', message: '' });
      setTimeout(() => setSent(false), 4000);
    }, 800);
  };

  return (
    <>
      <section
        id="contact"
        className="relative py-24 md:py-32 px-5 md:px-10 text-[#0C0C0C] scroll-mt-24"
      >
        <div className="w-full max-w-[1600px] mx-auto">
          {/* Top Editorial Statement */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
            className="border-b border-[#0C0C0C]/25 pb-12 mb-14 text-left"
          >
            <p className="font-mono text-xs uppercase tracking-[0.18em] text-[#133A3F] font-bold mb-4">
              [ 07 / CONTACT ]
            </p>
            <h2 className="font-display font-extrabold text-[clamp(2.5rem,6.4vw,6rem)] leading-[0.94] tracking-[-0.04em] uppercase text-[#0C0C0C] mb-6 max-w-[14em]">
              LET&apos;S BUILD SOMETHING{' '}
              <span className="font-serif italic font-normal lowercase underline decoration-white decoration-[5px] underline-offset-[8px]">
                intelligent.
              </span>
            </h2>
            <p className="font-body text-[17.5px] md:text-[19px] text-[#0C0C0C] font-medium max-w-2xl leading-relaxed mb-8">
              I&apos;m always interested in connecting with people working on AI, Machine Learning, software engineering, and cloud technologies. Open to internship opportunities, collaborations, and meaningful technical discussions.
            </p>

            <div className="flex flex-wrap gap-4">
              <MagneticButton
                href={`mailto:${PERSONAL_INFO.email}`}
                data-hover-label="EMAIL"
                className="editorial-btn editorial-btn-solid cursor-none"
              >
                <span>Get in Touch</span>
                <ArrowUpRight size={15} />
              </MagneticButton>
              <MagneticButton
                href={PERSONAL_INFO.github}
                target="_blank"
                rel="noopener noreferrer"
                data-hover-label="GITHUB"
                className="editorial-btn cursor-none"
              >
                <Github size={15} />
                <span>GitHub</span>
              </MagneticButton>
              <MagneticButton
                href={PERSONAL_INFO.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                data-hover-label="LINKEDIN"
                className="editorial-btn cursor-none"
              >
                <Linkedin size={15} />
                <span>LinkedIn</span>
              </MagneticButton>
            </div>
          </motion.div>

          {/* Architectural Spread: Dark Transmission Dossier + White Brief Form */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-stretch">
            {/* Left 5 Cols: Dark Ink Transmission Dossier */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
              className="lg:col-span-5 bg-[#0C0C0C] text-white border-[2.5px] border-[#0C0C0C] rounded-[20px] shadow-[8px_8px_0_#FFFFFF] p-7 md:p-9 flex flex-col justify-between text-left"
            >
              <div>
                <div className="flex items-center justify-between border-b border-white/15 pb-4 mb-6 font-mono text-xs uppercase tracking-wider">
                  <span className="text-[#5FE3EC] font-bold">DIRECT_CHANNELS // ACTIVE</span>
                  <span className="inline-flex items-center gap-2 text-[#A8F1F5]">
                    <span className="w-2 h-2 rounded-full bg-[#1FC56A] animate-pulse" />
                    ONLINE
                  </span>
                </div>

                <div className="divide-y divide-white/12">
                  {CONTACT_LINKS.map((info) => (
                    <a
                      key={info.label}
                      href={info.href}
                      target={info.external ? '_blank' : undefined}
                      rel={info.external ? 'noopener noreferrer' : undefined}
                      data-hover-label={info.label.toUpperCase()}
                      className="group flex items-center justify-between py-4 px-2 hover:bg-white/5 transition-colors cursor-none"
                    >
                      <div className="flex items-center gap-4 min-w-0">
                        <span className="font-mono text-xs text-[#5FE3EC] font-bold">
                          {info.index}
                        </span>
                        <div className="w-9 h-9 rounded-full bg-[#5FE3EC] text-[#0C0C0C] flex items-center justify-center flex-shrink-0 group-hover:scale-105 transition-transform">
                          <info.icon size={16} />
                        </div>
                        <div className="min-w-0">
                          <span className="font-mono text-[10.5px] uppercase tracking-wider text-[#A8F1F5] block">
                            {info.label}
                          </span>
                          <span className="font-body text-sm md:text-[15px] font-semibold text-white group-hover:text-[#5FE3EC] transition-colors break-all">
                            {info.value}
                          </span>
                        </div>
                      </div>
                      <ArrowUpRight
                        size={16}
                        className="text-white/50 group-hover:text-[#5FE3EC] group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all flex-shrink-0"
                      />
                    </a>
                  ))}
                </div>
              </div>

              <div className="mt-8 pt-4 border-t border-white/15 flex flex-wrap items-center justify-between gap-2 font-mono text-[11px] uppercase tracking-wider text-[#A8F1F5]">
                <span>INDIA · B.E. CSE (2028)</span>
                <span className="text-[#5FE3EC]">{PERSONAL_INFO.identity}</span>
              </div>
            </motion.div>

            {/* Right 7 Cols: Architectural Inquiry Brief Form */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.5, delay: 0.08, ease: [0.16, 1, 0.3, 1] }}
              className="lg:col-span-7 relative bg-white border-[2.5px] border-[#0C0C0C] rounded-[20px] shadow-[8px_8px_0_#0C0C0C] p-7 md:p-10 text-left"
            >
              {/* Registration corner marks */}
              <span className="absolute top-2.5 left-3 font-mono text-xs text-[#0C0C0C]/40 select-none">+</span>
              <span className="absolute top-2.5 right-3 font-mono text-xs text-[#0C0C0C]/40 select-none">+</span>
              <span className="absolute bottom-2.5 left-3 font-mono text-xs text-[#0C0C0C]/40 select-none">+</span>
              <span className="absolute bottom-2.5 right-3 font-mono text-xs text-[#0C0C0C]/40 select-none">+</span>

              <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#0C0C0C]/15 pb-4 mb-6 font-mono text-xs uppercase tracking-wider">
                <span className="font-bold text-[#0C0C0C]">INQUIRY_BRIEF // SEND_NOTE</span>
                <span className="text-[#133A3F] font-semibold">TOPIC: {topic.toUpperCase()}</span>
              </div>

              {/* Interactive Topic Selector */}
              <div className="mb-6">
                <span className="block font-mono text-[11px] uppercase tracking-wider text-[#133A3F] font-bold mb-2.5">
                  00 // Select Focus
                </span>
                <div className="flex flex-wrap gap-2">
                  {TOPICS.map((t) => {
                    const active = topic === t;
                    return (
                      <button
                        key={t}
                        type="button"
                        onClick={() => setTopic(t)}
                        data-hover-label="SELECT"
                        className={`font-mono text-xs px-3.5 py-1.5 rounded-full border border-[#0C0C0C] transition-colors cursor-none ${
                          active
                            ? 'bg-[#5FE3EC] text-[#0C0C0C] font-bold shadow-[2px_2px_0_#0C0C0C]'
                            : 'bg-[#F5F8F9] text-[#0C0C0C] hover:bg-[#A8F1F5]'
                        }`}
                      >
                        {t}
                      </button>
                    );
                  })}
                </div>
              </div>

              <form onSubmit={handleSubmit} className="space-y-6">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                  <div>
                    <label
                      htmlFor="c-name"
                      className="block font-mono text-[11px] uppercase tracking-wider text-[#133A3F] font-bold mb-1.5"
                    >
                      01 // Name
                    </label>
                    <input
                      type="text"
                      id="c-name"
                      required
                      value={form.name}
                      onChange={(e) => setForm({ ...form, name: e.target.value })}
                      placeholder="Your name"
                      className="w-full px-0 py-3 border-b-2 border-[#0C0C0C]/30 focus:border-[#0C0C0C] bg-transparent text-[#0C0C0C] font-body text-base font-medium outline-none cursor-none placeholder-[#52504A]/70 transition-colors"
                    />
                  </div>
                  <div>
                    <label
                      htmlFor="c-email"
                      className="block font-mono text-[11px] uppercase tracking-wider text-[#133A3F] font-bold mb-1.5"
                    >
                      02 // Email
                    </label>
                    <input
                      type="email"
                      id="c-email"
                      required
                      value={form.email}
                      onChange={(e) => setForm({ ...form, email: e.target.value })}
                      placeholder="you@example.com"
                      className="w-full px-0 py-3 border-b-2 border-[#0C0C0C]/30 focus:border-[#0C0C0C] bg-transparent text-[#0C0C0C] font-body text-base font-medium outline-none cursor-none placeholder-[#52504A]/70 transition-colors"
                    />
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="c-msg"
                    className="block font-mono text-[11px] uppercase tracking-wider text-[#133A3F] font-bold mb-1.5"
                  >
                    03 // Message
                  </label>
                  <textarea
                    id="c-msg"
                    required
                    rows={3}
                    value={form.message}
                    onChange={(e) => setForm({ ...form, message: e.target.value })}
                    placeholder="Share an internship opportunity, AI/ML project, or collaboration idea..."
                    className="w-full px-0 py-3 border-b-2 border-[#0C0C0C]/30 focus:border-[#0C0C0C] bg-transparent text-[#0C0C0C] font-body text-base font-medium outline-none resize-none cursor-none placeholder-[#52504A]/70 transition-colors"
                  />
                </div>

                <div className="pt-2">
                  <MagneticButton
                    type="submit"
                    disabled={sending}
                    data-hover-label="SEND"
                    className="editorial-btn editorial-btn-solid w-full sm:w-auto disabled:opacity-60 cursor-none"
                  >
                    {sending ? (
                      <span className="w-4 h-4 border-2 border-current border-t-transparent rounded-full animate-spin" />
                    ) : sent ? (
                      <span>✓ Message sent</span>
                    ) : (
                      <>
                        <Send size={14} />
                        <span>Send Message</span>
                      </>
                    )}
                  </MagneticButton>
                </div>
              </form>
            </motion.div>
          </div>
        </div>
      </section>

      <footer className="bg-[#0C0C0C] text-[#F5F3EE] border-t border-white/10 py-8 px-5 md:px-10">
        <div className="w-full max-w-[1600px] mx-auto flex flex-col sm:flex-row items-center justify-between gap-4 font-mono text-xs uppercase tracking-wider text-[#A8A59E]">
          <span>© 2026 {PERSONAL_INFO.name} · {PERSONAL_INFO.identity}</span>
          <span className="text-[#5FE3EC]">AI/ML · Agentic AI · Cloud &amp; DevOps</span>
        </div>
      </footer>
    </>
  );
}
