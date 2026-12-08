import { useState } from 'react';
import { Mail, MapPin, Send } from 'lucide-react';

const CONTACT_INFO = [
  { icon: Mail, label: 'Email', value: 'surya.pmain2005@gmail.com', href: 'mailto:surya.pmain2005@gmail.com' },
  { icon: MapPin, label: 'Location', value: 'India', href: '#' },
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
    }, 1000);
  };

  return (
    <>
      <section id="contact" className="relative pb-16 px-4 md:px-8">
        <div className="w-full max-w-[1600px] mx-auto">
          <div className="bg-white border-[2.5px] border-[#0A0A0A] rounded-[24px] shadow-[12px_12px_0_#0A0A0A] p-8 md:p-14">

            {/* Header */}
            <div className="text-center max-w-2xl mx-auto mb-12">
              <h2 className="font-display font-extrabold text-[clamp(34px,5vw,56px)] leading-[1] tracking-[-0.04em] uppercase text-[#0A0A0A] mb-5">
                Let’s build something together.
              </h2>
              <p className="font-body text-[18px] text-[#262626] leading-relaxed mb-8">
                I’m looking for internships and junior roles where I can keep learning and ship. Send a note and I’ll reply quickly.
              </p>

              <div className="flex flex-wrap justify-center gap-4">
                <a
                  href="mailto:surya.pmain2005@gmail.com"
                  data-hover-label="EMAIL"
                  className="neo-btn neo-btn-dark px-6 py-3.5 text-[16px] cursor-none"
                >
                  Send an email
                </a>
                <a
                  href="https://github.com/"
                  data-hover-label="GITHUB"
                  className="neo-btn px-6 py-3.5 text-[16px] cursor-none"
                >
                  GitHub
                </a>
                <a
                  href="https://www.linkedin.com/"
                  data-hover-label="LINKEDIN"
                  className="neo-btn px-6 py-3.5 text-[16px] cursor-none"
                >
                  LinkedIn
                </a>
              </div>
            </div>

            {/* Two-Column Info + Form */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start pt-8 border-t-[2.5px] border-[#0A0A0A]">
              <div className="lg:col-span-5 space-y-4 text-left">
                {CONTACT_INFO.map((info) => (
                  <a
                    key={info.label}
                    href={info.href}
                    data-hover-label={info.label.toUpperCase()}
                    className="flex items-center gap-4 p-4 border-[2.5px] border-[#0A0A0A] rounded-xl bg-[#A8F1F5] hover:bg-[#5FE3EC] transition-colors cursor-none"
                  >
                    <div className="w-10 h-10 rounded-lg bg-[#0A0A0A] text-[#5FE3EC] flex items-center justify-center flex-shrink-0">
                      <info.icon size={18} />
                    </div>
                    <div>
                      <span className="font-mono text-xs font-bold uppercase text-[#404040] block">{info.label}</span>
                      <span className="font-display font-bold text-base text-[#0A0A0A]">{info.value}</span>
                    </div>
                  </a>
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
                      placeholder="Tell me about your project or role..."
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

          </div>
        </div>
      </section>

      <footer className="border-t-[2.5px] border-[#0A0A0A] bg-[#0A0A0A] text-[#5FE3EC] text-center py-[22px] font-display font-bold text-[15px]">
        Designed and built by Surya P
      </footer>
    </>
  );
}
