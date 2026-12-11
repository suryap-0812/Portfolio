import { useState } from 'react';
import { motion } from 'motion/react';
import { Mail, Phone, Github, Linkedin, ArrowUpRight, Send } from 'lucide-react';
import { PERSONAL_INFO } from '../data/portfolioData';
import MagneticButton from './MagneticButton';

const CONTACT_LINKS = [
  {
    icon: Mail,
    label: 'Email',
    value: PERSONAL_INFO.email,
    href: `mailto:${PERSONAL_INFO.email}`,
    external: false,
  },
  {
    icon: Phone,
    label: 'Phone',
    value: PERSONAL_INFO.phone,
    href: `tel:${PERSONAL_INFO.phone.replace(/\s+/g, '')}`,
    external: false,
  },
  {
    icon: Linkedin,
    label: 'LinkedIn',
    value: 'linkedin.com/in/surya-p08',
    href: PERSONAL_INFO.linkedin,
    external: true,
  },
  {
    icon: Github,
    label: 'GitHub',
    value: 'github.com/suryap-0812',
    href: PERSONAL_INFO.github,
    external: true,
  },
];

export default function Contact() {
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
        className="relative py-24 md:py-32 px-5 md:px-10 bg-[#F5F3EE] text-[#0C0C0C] scroll-mt-24"
      >
        <div className="w-full max-w-[1600px] mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
            className="border-b border-[#0C0C0C]/20 pb-12 mb-14 text-left"
          >
            <p className="font-mono text-xs uppercase tracking-[0.18em] text-[#52504A] mb-4">
              [ 07 / CONTACT ]
            </p>
            <h2 className="font-display font-extrabold text-[clamp(2.5rem,6.4vw,6rem)] leading-[0.94] tracking-[-0.04em] uppercase text-[#0C0C0C] mb-6 max-w-[14em]">
              LET&apos;S BUILD SOMETHING{' '}
              <span className="font-serif italic font-normal lowercase underline decoration-[#00D8E8] decoration-[4px] underline-offset-[8px]">
                intelligent.
              </span>
            </h2>
            <p className="font-body text-[17.5px] md:text-[19px] text-[#161616] max-w-2xl leading-relaxed mb-8">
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

          {/* Ledger + Form */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
            <div className="lg:col-span-5 divide-y divide-[#0C0C0C]/15 border-y border-[#0C0C0C]/15 text-left">
              {CONTACT_LINKS.map((info) => (
                <a
                  key={info.label}
                  href={info.href}
                  target={info.external ? '_blank' : undefined}
                  rel={info.external ? 'noopener noreferrer' : undefined}
                  data-hover-label={info.label.toUpperCase()}
                  className="group flex items-center justify-between py-5 px-2 hover:bg-[#ECE8DF]/80 transition-colors cursor-none"
                >
                  <div className="flex items-center gap-4 min-w-0">
                    <info.icon size={17} className="text-[#0C0C0C] flex-shrink-0" />
                    <div className="min-w-0">
                      <span className="font-mono text-[11px] uppercase tracking-wider text-[#52504A] block">
                        {info.label}
                      </span>
                      <span className="font-body text-sm md:text-base font-semibold text-[#0C0C0C] break-all">
                        {info.value}
                      </span>
                    </div>
                  </div>
                  <ArrowUpRight
                    size={16}
                    className="text-[#52504A] group-hover:text-[#0C0C0C] group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform flex-shrink-0"
                  />
                </a>
              ))}
            </div>

            <div className="lg:col-span-7 text-left">
              <form onSubmit={handleSubmit} className="space-y-5">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div>
                    <label
                      htmlFor="c-name"
                      className="block font-mono text-xs uppercase tracking-wider text-[#52504A] mb-2"
                    >
                      Name
                    </label>
                    <input
                      type="text"
                      id="c-name"
                      required
                      value={form.name}
                      onChange={(e) => setForm({ ...form, name: e.target.value })}
                      placeholder="Your name"
                      className="w-full px-4 py-3.5 border border-[#0C0C0C]/25 bg-white focus:border-[#0C0C0C] text-[#0C0C0C] font-body text-sm outline-none cursor-none placeholder-[#8C8982]"
                    />
                  </div>
                  <div>
                    <label
                      htmlFor="c-email"
                      className="block font-mono text-xs uppercase tracking-wider text-[#52504A] mb-2"
                    >
                      Email
                    </label>
                    <input
                      type="email"
                      id="c-email"
                      required
                      value={form.email}
                      onChange={(e) => setForm({ ...form, email: e.target.value })}
                      placeholder="you@example.com"
                      className="w-full px-4 py-3.5 border border-[#0C0C0C]/25 bg-white focus:border-[#0C0C0C] text-[#0C0C0C] font-body text-sm outline-none cursor-none placeholder-[#8C8982]"
                    />
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="c-msg"
                    className="block font-mono text-xs uppercase tracking-wider text-[#52504A] mb-2"
                  >
                    Message
                  </label>
                  <textarea
                    id="c-msg"
                    required
                    rows={4}
                    value={form.message}
                    onChange={(e) => setForm({ ...form, message: e.target.value })}
                    placeholder="Share an internship opportunity, AI/ML project, or collaboration idea..."
                    className="w-full px-4 py-3.5 border border-[#0C0C0C]/25 bg-white focus:border-[#0C0C0C] text-[#0C0C0C] font-body text-sm outline-none resize-none cursor-none placeholder-[#8C8982]"
                  />
                </div>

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
              </form>
            </div>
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
