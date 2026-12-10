import { useState } from 'react';
import { motion } from 'motion/react';
import { Mail, Phone, Github, Linkedin, Send } from 'lucide-react';
import { PERSONAL_INFO } from '../data/portfolioData';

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
    }, 900);
  };

  return (
    <>
      <section id="contact" className="relative pb-16 px-4 md:px-8 scroll-mt-24">
        <div className="w-full max-w-[1600px] mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.12 }}
            transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
            className="bg-white border-[2.5px] border-[#0A0A0A] rounded-[24px] shadow-[12px_12px_0_#0A0A0A] p-8 md:p-14"
          >

            {/* Header */}
            <div className="text-center max-w-3xl mx-auto mb-12">
              <h2 className="font-display font-extrabold text-[clamp(32px,4.8vw,54px)] leading-[1.02] tracking-[-0.04em] uppercase text-[#0A0A0A] mb-5">
                LET&apos;S BUILD SOMETHING INTELLIGENT.
              </h2>
              <p className="font-body text-[17.5px] md:text-[18.5px] text-[#262626] leading-relaxed mb-8">
                I&apos;m always interested in connecting with people working on AI, Machine Learning, software engineering, and cloud technologies. Open to internship opportunities, collaborations, and meaningful technical discussions.
              </p>

              <div className="flex flex-wrap justify-center gap-4">
                <a
                  href={`mailto:${PERSONAL_INFO.email}`}
                  data-hover-label="EMAIL"
                  className="neo-btn neo-btn-dark px-7 py-3.5 text-[16px] cursor-none"
                >
                  Get in Touch
                </a>
                <a
                  href={PERSONAL_INFO.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  data-hover-label="GITHUB"
                  className="neo-btn px-6 py-3.5 text-[16px] cursor-none"
                >
                  <Github size={17} />
                  <span>GitHub</span>
                </a>
                <a
                  href={PERSONAL_INFO.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  data-hover-label="LINKEDIN"
                  className="neo-btn px-6 py-3.5 text-[16px] cursor-none"
                >
                  <Linkedin size={17} />
                  <span>LinkedIn</span>
                </a>
              </div>
            </div>

            {/* Two-Column Info + Form */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start pt-8 border-t-[2.5px] border-[#0A0A0A]">
              <div className="lg:col-span-5 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-1 gap-4 text-left">
                {CONTACT_LINKS.map((info, idx) => (
                  <motion.a
                    key={info.label}
                    initial={{ opacity: 0, x: -12 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true, amount: 0.2 }}
                    transition={{ duration: 0.35, delay: idx * 0.06 }}
                    whileHover={{ x: 4 }}
                    whileTap={{ scale: 0.98 }}
                    href={info.href}
                    target={info.external ? '_blank' : undefined}
                    rel={info.external ? 'noopener noreferrer' : undefined}
                    data-hover-label={info.label.toUpperCase()}
                    className="flex items-center gap-4 p-4 border-[2.5px] border-[#0A0A0A] rounded-xl bg-[#A8F1F5] hover:bg-[#5FE3EC] transition-colors cursor-none shadow-[3px_3px_0_#0A0A0A]"
                  >
                    <div className="w-10 h-10 rounded-lg bg-[#0A0A0A] text-[#5FE3EC] flex items-center justify-center flex-shrink-0">
                      <info.icon size={18} />
                    </div>
                    <div className="min-w-0">
                      <span className="font-mono text-xs font-bold uppercase text-[#404040] block">
                        {info.label}
                      </span>
                      <span className="font-display font-bold text-sm sm:text-base text-[#0A0A0A] break-all">
                        {info.value}
                      </span>
                    </div>
                  </motion.a>
                ))}
              </div>

              <div className="lg:col-span-7 text-left">
                <form onSubmit={handleSubmit} className="space-y-4">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label htmlFor="c-name" className="block font-display font-bold text-sm text-[#0A0A0A] mb-1.5">
                        Name
                      </label>
                      <input
                        type="text"
                        id="c-name"
                        required
                        value={form.name}
                        onChange={e => setForm({ ...form, name: e.target.value })}
                        placeholder="Your name"
                        data-hover-label="NAME"
                        className="w-full px-4 py-3 border-[2.5px] border-[#0A0A0A] rounded-xl bg-[#F3F3F3] focus:bg-white text-[#0A0A0A] font-body text-sm outline-none cursor-none placeholder-[#666666]"
                      />
                    </div>
                    <div>
                      <label htmlFor="c-email" className="block font-display font-bold text-sm text-[#0A0A0A] mb-1.5">
                        Email
                      </label>
                      <input
                        type="email"
                        id="c-email"
                        required
                        value={form.email}
                        onChange={e => setForm({ ...form, email: e.target.value })}
                        placeholder="you@example.com"
                        data-hover-label="EMAIL"
                        className="w-full px-4 py-3 border-[2.5px] border-[#0A0A0A] rounded-xl bg-[#F3F3F3] focus:bg-white text-[#0A0A0A] font-body text-sm outline-none cursor-none placeholder-[#666666]"
                      />
                    </div>
                  </div>

                  <div>
                    <label htmlFor="c-msg" className="block font-display font-bold text-sm text-[#0A0A0A] mb-1.5">
                      Message
                    </label>
                    <textarea
                      id="c-msg"
                      required
                      rows={4}
                      value={form.message}
                      onChange={e => setForm({ ...form, message: e.target.value })}
                      placeholder="Share an internship opportunity, AI/ML project, or collaboration idea..."
                      data-hover-label="MESSAGE"
                      className="w-full px-4 py-3 border-[2.5px] border-[#0A0A0A] rounded-xl bg-[#F3F3F3] focus:bg-white text-[#0A0A0A] font-body text-sm outline-none resize-none cursor-none placeholder-[#666666]"
                    />
                  </div>

                  <button
                    type="submit"
                    disabled={sending}
                    data-hover-label="SEND"
                    className="neo-btn neo-btn-dark w-full py-3.5 text-base disabled:opacity-60 cursor-none"
                  >
                    {sending ? (
                      <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin" />
                    ) : sent ? (
                      <span>✓ Message sent!</span>
                    ) : (
                      <>
                        <Send size={15} />
                        <span>Send message</span>
                      </>
                    )}
                  </button>
                </form>
              </div>
            </div>

          </motion.div>
        </div>
      </section>

      <footer className="border-t-[2.5px] border-[#0A0A0A] bg-[#0A0A0A] text-[#5FE3EC] text-center py-[22px] px-4 font-display font-bold text-[15px]">
        Designed and built by {PERSONAL_INFO.name} · {PERSONAL_INFO.identity} (AI/ML &amp; Cloud)
      </footer>
    </>
  );
}
