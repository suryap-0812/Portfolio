import { useRef } from 'react';
import { Code, Server, Database, Wrench, BookOpen, Trophy } from 'lucide-react';
import Timeline3D from './Timeline3D';

const SKILLS = [
  { icon: Code, title: 'Languages', desc: 'C++, C, Java, JavaScript, HTML, CSS, Python', tag: 'LAN' },
  { icon: Server, title: 'Technologies', desc: 'Spring Boot, NodeJS, Express, ReactJS, TailwindCSS, Django', tag: 'TEC' },
  { icon: Database, title: 'Databases', desc: 'SQL, MongoDB', tag: 'DBS' },
  { icon: Wrench, title: 'Tools', desc: 'Git, GitHub, Postman, Docker', tag: 'TLS' },
  { icon: BookOpen, title: 'Core Concepts', desc: 'Data Structures & Algorithms, OOP, DBMS', tag: 'DYN' },
  { icon: Trophy, title: 'Profiles', desc: 'Leetcode: 1551 Max Rating, 133 solved · Skillrack: 1009 solved', tag: 'PRF' },
];

export default function About() {
  const ref = useRef<HTMLDivElement>(null);

  return (
    <section id="about" ref={ref} className="relative py-[100px] px-4 md:px-8">
      <div className="w-full max-w-[1600px] mx-auto">

        {/* Section Heading */}
        <h2 className="font-display font-extrabold text-[clamp(36px,5vw,60px)] leading-[1] tracking-[-0.04em] uppercase text-[#0A0A0A] mb-11 max-w-[14em] text-left">
          Student by day, builder the rest of it.
        </h2>

        {/* Bio + Facts 2-Column Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-[1.1fr_1fr] gap-12 items-start mb-20">
          <div className="text-left space-y-5 font-body text-[18px] text-[#0A0A0A] leading-[1.65]">
            <p>
              I’m a full stack developer intern studying Computer Science at Sri Eshwar College of Engineering (2024–2028). I like taking an idea from a database table all the way to a screen someone enjoys using.
            </p>
            <p>
              Recently, I worked as a Full Stack Intern at Aptitude Guru Hem, where I developed an integrated role-based College ERP platform supporting online UPI payments and automated attendance flows. I solve problems in C++ and Java, and ship products with React, Node.js, Spring Boot, and PostgreSQL.
            </p>
          </div>

          <div className="grid gap-[18px] text-left">
            <div className="neo-card px-6 py-[22px]">
              <small className="block font-bold text-[14px] text-[#555555]">Role</small>
              <b className="font-display text-[21px] font-extrabold tracking-[-0.01em] text-[#0A0A0A]">Full Stack Developer Intern</b>
            </div>
            <div className="neo-card px-6 py-[22px]">
              <small className="block font-bold text-[14px] text-[#555555]">Campus</small>
              <b className="font-display text-[21px] font-extrabold tracking-[-0.01em] text-[#0A0A0A]">Sri Eshwar College of Engineering</b>
            </div>
            <div className="neo-card px-6 py-[22px]">
              <small className="block font-bold text-[14px] text-[#555555]">Main stack</small>
              <b className="font-display text-[21px] font-extrabold tracking-[-0.01em] text-[#0A0A0A]">React, Node.js, Spring Boot, PostgreSQL</b>
            </div>
          </div>
        </div>

        {/* Stats Row */}
        <div className="editorial-grid grid-cols-1 md:grid-cols-3 mb-20">
          {[
            { label: 'Selected Systems Built', value: '10+', ref: 'SYS.01' },
            { label: 'Completed Credentials', value: '04', ref: 'CRE.02' },
            { label: 'Coding Challenges', value: '1142+', ref: 'DSA.03' },
          ].map((s, i) => (
            <div key={i} className="grid-cell flex flex-col justify-between text-left min-h-[160px]">
              <div className="flex justify-between items-center font-mono text-xs font-bold text-[#555555]">
                <span>{s.ref}</span>
                <span className="bg-[#5FE3EC] border-2 border-[#0A0A0A] rounded-full px-2.5 py-0.5 text-[#0A0A0A]">
                  OK
                </span>
              </div>
              <div className="font-display text-5xl font-extrabold text-[#0A0A0A] tracking-tight my-3">
                {s.value}
              </div>
              <div className="font-display text-sm font-bold uppercase tracking-wide text-[#0A0A0A]">
                {s.label}
              </div>
            </div>
          ))}
        </div>

        {/* Skills Grid */}
        <div className="mb-20">
          <h3 className="font-display font-extrabold text-2xl md:text-3xl uppercase tracking-[-0.03em] text-[#0A0A0A] mb-8 text-left">
            Skills &amp; Tech Stack
          </h3>

          <div className="editorial-grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3">
            {SKILLS.map((sk) => (
              <div
                key={sk.title}
                data-hover-label={sk.title.toUpperCase()}
                className="grid-cell flex flex-col justify-between cursor-none min-h-[210px] text-left"
              >
                <div className="flex justify-between items-center mb-4">
                  <div className="w-10 h-10 rounded-xl bg-[#5FE3EC] border-2 border-[#0A0A0A] grid place-items-center text-[#0A0A0A]">
                    <sk.icon className="w-5 h-5" />
                  </div>
                  <span className="font-mono text-xs font-bold bg-[#A8F1F5] border-2 border-[#0A0A0A] rounded-full px-3 py-0.5 text-[#0A0A0A]">
                    {sk.tag}
                  </span>
                </div>

                <div>
                  <h4 className="font-display text-xl font-extrabold text-[#0A0A0A] mb-2">
                    {sk.title}
                  </h4>
                  <p className="font-body text-[15px] text-[#262626] leading-relaxed">
                    {sk.desc}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Timeline */}
        <Timeline3D />

      </div>
    </section>
  );
}
