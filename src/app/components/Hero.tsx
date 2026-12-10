import { useEffect, useState } from 'react';
import { motion } from 'motion/react';
import { Github, Linkedin, Mail } from 'lucide-react';

const TERMINAL_LINES = [
  '$ cat info.json',
  '{',
  '  "name": "Surya P",',
  '  "role": "Full Stack Intern",',
  '  "skills": 7,',
  '  "open_to_work": true',
  '}',
];

function TypingTerminal() {
  const [text, setText] = useState('');

  useEffect(() => {
    let li = 0;
    let ci = 0;
    const out: string[] = [];
    let timer: ReturnType<typeof setTimeout>;

    const step = () => {
      if (li >= TERMINAL_LINES.length) {
        setText(out.join('\n'));
        return;
      }
      const line = TERMINAL_LINES[li];
      ci++;
      const current = [...out, line.slice(0, ci)].join('\n');
      setText(current);

      if (ci >= line.length) {
        out.push(line);
        li++;
        ci = 0;
        timer = setTimeout(step, line.startsWith('$') ? 450 : 130);
      } else {
        timer = setTimeout(step, 30);
      }
    };

    timer = setTimeout(step, 400);
    return () => clearTimeout(timer);
  }, []);

  return (
    <div
      className="border-[2.5px] border-[#0A0A0A] rounded-[12px] bg-[#A8F1F5] p-4 min-h-[168px] font-mono text-[13px] leading-[1.7] text-[#0A0A0A] whitespace-pre-wrap break-words text-left"
      aria-label="Terminal showing Surya's profile"
    >
      {text}
      <span className="inline-block w-2 h-4 bg-[#0A0A0A] align-[-2px] ml-0.5 animate-pulse" />
    </div>
  );
}

export default function Hero() {
  return (
    <section id="home" className="relative pt-[60px] pb-[84px] overflow-hidden">
      <div className="w-full max-w-[1600px] mx-auto px-4 md:px-8 grid grid-cols-1 lg:grid-cols-[1.05fr_1fr] gap-10 xl:gap-14 items-center">
        
        {/* Left Column: Typography & Content */}
        <div className="flex flex-col justify-center text-left">
          {/* Status pill */}
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45 }}
            className="inline-flex items-center gap-2.5 bg-white border-[2.5px] border-[#0A0A0A] rounded-full shadow-[3px_3px_0_#0A0A0A] px-4 py-1.5 w-fit mb-6"
          >
            <span className="w-[11px] h-[11px] rounded-full bg-[#1FC56A] border-2 border-[#0A0A0A] animate-pulse" />
            <span className="font-display font-bold text-[14px] text-[#0A0A0A]">
              Open to Software Engineering Internships & Full-Time Roles
            </span>
          </motion.div>

          {/* Headline */}
          <motion.h1
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.1 }}
            className="font-display font-extrabold text-[clamp(44px,6.4vw,82px)] leading-[0.98] tracking-[-0.045em] uppercase text-[#0A0A0A] mb-6"
          >
            <span className="block">SURYA P TURNS</span>
            <span className="block">
              <span className="neo-hl">IDEAS</span> INTO
            </span>
            <span className="block">WORKING APPS.</span>
          </motion.h1>

          {/* Lead */}
          <motion.p
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="font-body text-[18px] md:text-[19px] font-medium leading-[1.6] text-[#0A0A0A] max-w-[29em] mb-8"
          >
            Full stack developer intern building fast, friendly web apps with React, Node.js and Spring Boot, from the database to the button you click.
          </motion.p>

          {/* Call to Actions */}
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.3 }}
            className="flex flex-wrap gap-[18px] mb-7"
          >
            <button
              onClick={() => document.getElementById('work')?.scrollIntoView({ behavior: 'smooth' })}
              data-hover-label="WORK"
              className="neo-btn neo-btn-dark px-[26px] py-[14px] text-[17px] cursor-none"
            >
              See my work
            </button>

            <button
              onClick={() => document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' })}
              data-hover-label="TALK"
              className="neo-btn px-[26px] py-[14px] text-[17px] cursor-none"
            >
              <Mail size={18} />
              <span>Get in touch</span>
            </button>
          </motion.div>

          {/* Perks & Socials */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.5, delay: 0.4 }}
            className="flex flex-wrap items-center gap-x-6 gap-y-3 font-display font-bold text-[14px] text-[#0A0A0A]"
          >
            {['Quick to learn', 'Ships on time', 'Open to remote'].map((perk) => (
              <span key={perk} className="inline-flex items-center gap-2">
                <span className="inline-grid place-items-center w-[18px] h-[18px] border-2 border-[#0A0A0A] rounded-full text-[10px] bg-white">
                  ✓
                </span>
                {perk}
              </span>
            ))}

            <div className="flex items-center gap-3 ml-1">
              {[
                { icon: Github, label: 'GitHub', href: '#' },
                { icon: Linkedin, label: 'LinkedIn', href: '#' },
                { icon: Mail, label: 'Email', href: 'mailto:surya.p2024cse@sece.ac.in' },
              ].map((s) => (
                <a
                  key={s.label}
                  href={s.href}
                  aria-label={s.label}
                  data-hover-label={s.label.toUpperCase()}
                  className="p-1.5 rounded-lg border-2 border-[#0A0A0A] bg-white hover:bg-[#A8F1F5] text-[#0A0A0A] transition-colors cursor-none"
                >
                  <s.icon size={15} />
                </a>
              ))}
            </div>
          </motion.div>
        </div>

        {/* Right Column: Neo-Brutalist Profile Window + Floating Badge */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="relative pb-12"
        >
          <div className="bg-white border-[2.5px] border-[#0A0A0A] rounded-[18px] shadow-[10px_10px_0_#0A0A0A] overflow-hidden anim-float">
            {/* Window Title Bar */}
            <div className="bg-[#0A0A0A] px-[18px] py-[14px] flex items-center gap-2">
              <span className="w-3 h-3 rounded-full bg-[#FF5F57]" />
              <span className="w-3 h-3 rounded-full bg-[#FEBC2E]" />
              <span className="w-3 h-3 rounded-full bg-[#28C840]" />
              <span className="ml-3.5 bg-[#2A2A2A] text-[#aaaaaa] font-mono text-xs px-3.5 py-1 rounded-[6px] flex-1 max-w-[260px] text-left">
                surya.dev/profile
              </span>
            </div>

            {/* Window Body */}
            <div className="p-6 text-left">
              <div className="flex justify-between items-start gap-3">
                <div>
                  <small className="block text-xs text-[#555555] font-bold">Currently</small>
                  <strong className="font-display text-[clamp(26px,3.2vw,36px)] font-extrabold tracking-[-0.03em] leading-[1.1] text-[#0A0A0A]">
                    Full Stack Intern
                  </strong>
                </div>
                <span className="bg-[#5FE3EC] border-2 border-[#0A0A0A] rounded-full shadow-[2px_2px_0_#0A0A0A] text-[13px] font-extrabold px-3 py-0.5 text-[#0A0A0A] whitespace-nowrap">
                  Available
                </span>
              </div>

              <div className="grid grid-cols-2 gap-3.5 my-4">
                <div className="border-[2.5px] border-[#0A0A0A] rounded-[12px] p-3.5 bg-[#F3F3F3]">
                  <small className="block text-[13px] font-bold text-[#404040]">Campus</small>
                  <b className="text-[20px] font-extrabold text-[#0A0A0A]">Sri Eshwar</b>
                </div>
                <div className="border-[2.5px] border-[#0A0A0A] rounded-[12px] p-3.5 bg-[#0A0A0A] text-white">
                  <small className="block text-[13px] font-bold opacity-80">Main stack</small>
                  <b className="text-[20px] font-extrabold">React + Spring</b>
                </div>
              </div>

              <TypingTerminal />
            </div>
          </div>

          {/* Floating Badge */}
          <div className="absolute right-0 lg:-right-2 bottom-0 flex items-center gap-3 bg-white border-[2.5px] border-[#0A0A0A] rounded-[12px] shadow-[5px_5px_0_#0A0A0A] px-5 py-2.5 pl-3">
            <div className="w-[42px] h-[42px] rounded-full bg-[#0A0A0A] text-[#5FE3EC] grid place-items-center font-extrabold text-[15px]">
              SP
            </div>
            <div className="text-left">
              <small className="block text-xs text-[#555555] leading-tight font-bold">Ready to start</small>
              <b className="text-[17px] leading-tight text-[#0A0A0A]">Surya P</b>
            </div>
          </div>
        </motion.div>

      </div>
    </section>
  );
}
