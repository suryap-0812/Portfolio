import { motion, AnimatePresence } from 'motion/react';
import { useRef, useState } from 'react';
import { ExternalLink, Github, X, Layers, Terminal, Server } from 'lucide-react';
import { ImageWithFallback } from './figma/ImageWithFallback';
import ParticleCanvas from './ParticleCanvas';

const PROJECTS = [
  {
    title: 'TribeTask',
    sub: 'FEB_2026',
    coord: 'SYS.LOC: X-409 // CORE',
    desc: 'Developed a real-time collaborative task management platform enabling users to form “Tribes” and manage shared tasks efficiently.',
    longDesc: 'Developed a real-time collaborative task management platform enabling users to form “Tribes” and manage shared tasks efficiently. Implemented a responsive ReactJS frontend with WebSocket-based live updates and a scalable NodeJS–PostgreSQL backend for secure group and task management.',
    image: 'https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx0YXNrJTIwbWFuYWdlbWVudHxlbnwxfHx8fDE3NzIxNjY4MTF8MA&ixlib=rb-4.1.0&q=80&w=1080',
    tags: ['ReactJS', 'NodeJS', 'WebSockets', 'PostgreSQL', 'JWT/Session'],
    accent: '#00FFFF',
    liveUrl: '#',
    codeUrl: '#',
    architecture: [
      { name: 'UI Client', desc: 'React / Tailwind CSS' },
      { name: 'Gateway', desc: 'Node.js WebSocket' },
      { name: 'Relational DB', desc: 'PostgreSQL Database' }
    ],
    codeSnippet: `// wsServer.ts - Real-time Collaborative Sync
import { WebSocketServer } from 'ws';
import { verifyToken } from './auth';

const wss = new WebSocketServer({ port: 8080 });

wss.on('connection', (ws, req) => {
  const tribeId = getTribeIdFromURL(req.url);
  joinTribeRoom(tribeId, ws);
  
  ws.on('message', (data) => {
    const taskEvent = JSON.parse(data.toString());
    // Broadcast updates to all other tribe members
    broadcastToTribe(tribeId, taskEvent, ws);
  });
});`
  },
  {
    title: 'CivicBridge AI',
    sub: 'APR_2026',
    coord: 'SYS.LOC: Y-911 // EDGE',
    desc: 'Designed and developed a mobile application for CivicBridge that enables automated form parsing, translation, and voice assistant guidance.',
    longDesc: 'Designed and developed a mobile application for CivicBridge that enables automated form parsing, regional language translation, and interactive voice assistant guidance. The platform allows users and administrators to upload documents, extract complex fields, hear spoken instructions, and access simplified multilingual explanations through a premium interface.',
    image: 'https://images.unsplash.com/photo-1451187580459-43490279c0fa?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1080',
    tags: ['Expo', 'FastAPI', 'NodeJS', 'Tailwind CSS', 'MongoDB'],
    accent: '#00C8FF',
    liveUrl: '#',
    codeUrl: '#',
    architecture: [
      { name: 'Expo Mobile', desc: 'Camera & TTS Engine' },
      { name: 'FastAPI Wrapper', desc: 'Field Extraction' },
      { name: 'Gemini Model', desc: 'Multimodal AI Analysis' }
    ],
    codeSnippet: `# parser_service.py - OCR & Gemini Analysis
from google import genai
from PIL import Image

async def parse_civic_form(image_path: str, lang: str):
    client = genai.Client()
    img = Image.open(image_path)
    
    prompt = f"""
    Extract all fields from this form as structured JSON.
    For each field, generate a friendly voice explanation in: {lang}.
    """
    
    response = await client.models.generate_content(
        model='gemini-2.5-flash',
        contents=[img, prompt]
    )
    return response.text`
  },
  {
    title: 'Price Snapshot',
    sub: 'DEC_2025',
    coord: 'SYS.LOC: Z-502 // CRON',
    desc: 'Developed a full-stack web application to track and compare product prices across multiple vendors with structured data scrapers.',
    longDesc: 'Developed a full-stack web application to track and compare product prices across multiple vendors. Implemented structured data modeling, RESTful services, and persistent storage to manage multiple price records per product, generate lowest-price reports, and analyze historical pricing trends efficiently.',
    image: 'https://images.unsplash.com/photo-1451187580459-43490279c0fa?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1080',
    tags: ['Spring Boot', 'MySQL', 'Thymeleaf', 'Maven'],
    accent: '#5CE1FF',
    liveUrl: '#',
    codeUrl: '#',
    architecture: [
      { name: 'Web View', desc: 'Thymeleaf Templates' },
      { name: 'Spring Boot', desc: 'Scraper Controller' },
      { name: 'Database', desc: 'MySQL Schema' }
    ],
    codeSnippet: `// PriceTrackerController.java - Scraper & Comparator
@RestController
@RequestMapping("/api/prices")
public class PriceTrackerController {
    
    @Autowired
    private ScrapingService scrapingService;
    
    @GetMapping("/compare")
    public ResponseEntity<List<PriceMatch>> getComparison(@RequestParam String query) {
        List<ProductSource> sources = scrapingService.fetchFromAllVendors(query);
        return ResponseEntity.ok(
            PriceComparator.rankLowestToHighest(sources)
        );
    }
}`
  },
];

function ProjectCell({ 
  project, 
  index, 
  onOpenDetails 
}: { 
  project: typeof PROJECTS[0]; 
  index: number; 
  onOpenDetails: () => void;
}) {
  return (
    <article
      onClick={onOpenDetails}
      data-hover-label="VIEW"
      className="grid-cell flex flex-col justify-between gap-3.5 min-h-[340px] cursor-none text-left"
    >
      <div>
        {/* Dotted cyan preview container */}
        <div
          className="relative h-[140px] w-full mb-4 overflow-hidden border-[2.5px] border-[#0A0A0A] rounded-[12px] bg-[#A8F1F5]"
          style={{
            backgroundImage: 'radial-gradient(rgba(10, 10, 10, 0.25) 1.4px, transparent 1.6px)',
            backgroundSize: '16px 16px',
          }}
        >
          <ImageWithFallback 
            src={project.image} 
            alt={project.title} 
            className="w-full h-full object-cover opacity-90 hover:scale-105 transition-transform duration-300" 
          />
          <span className="absolute top-2.5 right-2.5 bg-white border-2 border-[#0A0A0A] rounded-full px-2.5 py-0.5 font-mono text-[11px] font-bold text-[#0A0A0A]">
            0{index + 1}
          </span>
        </div>

        {/* Title */}
        <h3 className="font-display text-[24px] text-[#0A0A0A] font-extrabold mb-2 tracking-[-0.03em]">
          {project.title}
        </h3>

        {/* Desc */}
        <p className="font-body text-[#262626] text-[15px] leading-relaxed">
          {project.desc}
        </p>
      </div>

      {/* Tags */}
      <div className="flex flex-wrap gap-2 pt-2">
        {project.tags.slice(0, 3).map(tag => (
          <span
            key={tag}
            className="border-2 border-[#0A0A0A] rounded-full px-3 py-0.5 font-display text-[13px] font-bold bg-[#5FE3EC] text-[#0A0A0A]"
          >
            {tag}
          </span>
        ))}
      </div>
    </article>
  );
}

export default function Work() {
  const [activeProject, setActiveProject] = useState<typeof PROJECTS[0] | null>(null);

  return (
    <section id="work" className="relative pb-[100px] px-4 md:px-8">
      <div className="w-full max-w-[1600px] mx-auto">
        
        {/* Header */}
        <h2 className="font-display font-extrabold text-[clamp(36px,5vw,60px)] leading-[1] tracking-[-0.04em] uppercase text-[#0A0A0A] mb-11 text-left">
          Selected work
        </h2>

        {/* 3-Column Neo-Brutalist Grid */}
        <div className="editorial-grid grid-cols-1 md:grid-cols-3 gap-7">
          {PROJECTS.map((p, i) => (
            <ProjectCell 
              key={p.title} 
              project={p} 
              index={i} 
              onOpenDetails={() => setActiveProject(p)}
            />
          ))}
        </div>

        {/* ─── Extra Details / Achievements ─── */}
        <div className="mt-14 grid grid-cols-1 lg:grid-cols-3 gap-7">
          {/* Column 1: Achievements */}
          <div className="neo-card p-7 text-left">
            <span className="inline-block font-mono text-xs font-bold uppercase bg-[#5FE3EC] border-2 border-[#0A0A0A] rounded-full px-3 py-0.5 text-[#0A0A0A] mb-5">
              Achievements
            </span>
            <ul className="space-y-5">
              <li>
                <h4 className="font-display text-base font-extrabold text-[#0A0A0A] mb-1">
                  Eureka! 2025 Zonal Rounds
                </h4>
                <p className="font-body text-sm text-[#333333]">
                  Shortlisted for regional selection phases, hosted by E-Cell, IIT Bombay (2025).
                </p>
              </li>
              <li>
                <h4 className="font-display text-base font-extrabold text-[#0A0A0A] mb-1">
                  Smart India Hackathon (SIH) 2025
                </h4>
                <p className="font-body text-sm text-[#333333]">
                  Selected in internal campus rounds for final submissions (2025).
                </p>
              </li>
            </ul>
          </div>

          {/* Column 2: Profiles */}
          <div className="neo-card p-7 text-left">
            <span className="inline-block font-mono text-xs font-bold uppercase bg-[#A8F1F5] border-2 border-[#0A0A0A] rounded-full px-3 py-0.5 text-[#0A0A0A] mb-5">
              Coding Metrics
            </span>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
              <a
                href="#"
                className="p-4 border-2 border-[#0A0A0A] rounded-xl bg-[#F3F3F3] hover:bg-[#5FE3EC] transition-colors text-left cursor-none"
                data-hover-label="LEETCODE"
              >
                <span className="font-display text-base font-extrabold text-[#0A0A0A] block mb-1">Leetcode</span>
                <span className="font-mono text-xs text-[#333333]">1551 Rating / 133 Solved</span>
              </a>
              <a
                href="#"
                className="p-4 border-2 border-[#0A0A0A] rounded-xl bg-[#F3F3F3] hover:bg-[#5FE3EC] transition-colors text-left cursor-none"
                data-hover-label="SKILLRACK"
              >
                <span className="font-display text-base font-extrabold text-[#0A0A0A] block mb-1">Skillrack</span>
                <span className="font-mono text-xs text-[#333333]">1009 Problems Solved</span>
              </a>
            </div>
          </div>

          {/* Column 3: Certifications */}
          <div className="neo-card p-7 text-left">
            <span className="inline-block font-mono text-xs font-bold uppercase bg-[#5FE3EC] border-2 border-[#0A0A0A] rounded-full px-3 py-0.5 text-[#0A0A0A] mb-5">
              Certifications
            </span>
            <ul className="space-y-3 font-body text-sm text-[#0A0A0A]">
              <li className="flex justify-between border-b-2 border-[#0A0A0A]/15 pb-1.5 font-semibold">
                <span>Data Structures &amp; Algorithms</span>
                <span className="font-mono text-xs text-[#555555]">Udemy (2025)</span>
              </li>
              <li className="flex justify-between border-b-2 border-[#0A0A0A]/15 pb-1.5 font-semibold">
                <span>ReactJS Masterclass</span>
                <span className="font-mono text-xs text-[#555555]">Udemy (2024)</span>
              </li>
              <li className="flex justify-between border-b-2 border-[#0A0A0A]/15 pb-1.5 font-semibold">
                <span>C++ Training Completion</span>
                <span className="font-mono text-xs text-[#555555]">Udemy (2024)</span>
              </li>
              <li className="flex justify-between font-semibold">
                <span>Deep Learning Basics</span>
                <span className="font-mono text-xs text-[#555555]">NVIDIA (2025)</span>
              </li>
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
            style={{ backgroundColor: 'rgba(10, 10, 10, 0.7)', backdropFilter: 'blur(6px)' }}
          >
            {/* Modal Box */}
            <motion.div
              initial={{ scale: 0.96, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.96, opacity: 0 }}
              transition={{ duration: 0.2 }}
              className="relative w-full max-w-6xl h-[88vh] md:h-[80vh] flex flex-col lg:flex-row bg-white border-[3px] border-[#0A0A0A] rounded-[20px] shadow-[12px_12px_0_#0A0A0A] overflow-hidden"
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

              {/* Left Side: System Deconstruction */}
              <div className="w-full lg:w-1/2 p-6 md:p-10 overflow-y-auto flex flex-col justify-between border-b-[2.5px] lg:border-b-0 lg:border-r-[2.5px] border-[#0A0A0A] text-left">
                <div>
                  <div className="flex items-center gap-3 mb-4 font-mono text-xs font-bold">
                    <span className="bg-[#5FE3EC] border-2 border-[#0A0A0A] rounded-full px-3 py-0.5 text-[#0A0A0A]">
                      {activeProject.sub}
                    </span>
                    <span className="text-[#555555]">{projectPath(activeProject.title)}</span>
                  </div>

                  <h3 className="font-display text-3xl md:text-4xl text-[#0A0A0A] font-extrabold mb-5 tracking-tight uppercase">
                    {activeProject.title}
                  </h3>

                  <div className="font-body text-[#262626] text-sm md:text-base leading-relaxed space-y-4 mb-7">
                    <p className="font-semibold text-[#0A0A0A]">{activeProject.desc}</p>
                    <p>{activeProject.longDesc}</p>
                  </div>

                  {/* Pipeline map */}
                  <div className="mb-7">
                    <h4 className="font-mono text-xs font-bold tracking-wider uppercase text-[#0A0A0A] mb-3 flex items-center gap-2">
                      <Layers size={14} /> System Architecture
                    </h4>
                    
                    <div className="border-[2.5px] border-[#0A0A0A] rounded-xl bg-[#A8F1F5] p-4 font-mono text-xs md:text-sm text-[#0A0A0A] space-y-3">
                      {activeProject.architecture.map((node, nIdx) => (
                        <div key={node.name} className="flex items-start justify-between">
                          <div className="flex items-center gap-3">
                            <span className="font-extrabold">0{nIdx + 1}</span>
                            <span className="font-bold">{node.name.toUpperCase()}</span>
                          </div>
                          <span className="text-[#262626]">{node.desc}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>

                {/* Footer and Launch triggers */}
                <div>
                  <div className="flex flex-wrap gap-2 mb-6">
                    {activeProject.tags.map((tag) => (
                      <span key={tag} className="px-3 py-1 font-display text-xs font-bold rounded-full bg-[#5FE3EC] border-2 border-[#0A0A0A] text-[#0A0A0A]">
                        {tag}
                      </span>
                    ))}
                  </div>

                  <div className="flex gap-4">
                    <a
                      href={activeProject.liveUrl}
                      data-hover-label="LAUNCH"
                      className="neo-btn neo-btn-dark flex-1 py-3 px-5 text-sm cursor-none"
                    >
                      Live Demo
                    </a>
                    <a
                      href={activeProject.codeUrl}
                      data-hover-label="SOURCE"
                      className="neo-btn py-3 px-5 text-sm cursor-none"
                    >
                      <Github size={14} /> Read Code
                    </a>
                  </div>
                </div>
              </div>

              {/* Right Side: Code & Diagnostics */}
              <div className="w-full lg:w-1/2 bg-[#0A0A0A] p-6 md:p-10 flex flex-col justify-between overflow-hidden relative text-left">
                <div className="relative z-10 flex flex-col h-full">
                  
                  {/* File tab header */}
                  <div className="flex items-center justify-between border-b border-white/15 pb-4 mb-5">
                    <div className="flex items-center gap-2">
                      <Terminal size={14} className="text-[#5FE3EC]" />
                      <span className="font-mono text-sm text-white">{activeProject.title.toLowerCase().replace(' ', '_')}.config</span>
                    </div>
                    <div className="flex items-center gap-3 font-mono text-xs text-[#A8F1F5]">
                      <span>{activeProject.codeSnippet.length}B</span>
                      <div className="flex gap-1.5">
                        <span className="w-2.5 h-2.5 rounded-full bg-[#FF5F57]" />
                        <span className="w-2.5 h-2.5 rounded-full bg-[#FEBC2E]" />
                        <span className="w-2.5 h-2.5 rounded-full bg-[#28C840]" />
                      </div>
                    </div>
                  </div>

                  {/* Preformatted Code Content */}
                  <div className="flex-1 overflow-auto p-5 border-2 border-[#5FE3EC]/30 rounded-xl bg-[#141414] font-mono text-xs md:text-sm leading-relaxed text-[#A8F1F5]">
                    <pre className="whitespace-pre-wrap select-all">
                      <code>{activeProject.codeSnippet}</code>
                    </pre>
                  </div>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}

function projectPath(title: string) {
  return `C:\\SYS\\PROJECTS\\${title.toUpperCase().replace(' ', '_')}\\MAIN`;
}
