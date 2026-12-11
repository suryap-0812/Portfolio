import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Menu, X } from 'lucide-react';
import { PERSONAL_INFO } from '../data/portfolioData';
import MagneticButton from './MagneticButton';

const NAV_ITEMS = [
  { id: 'about', label: 'About' },
  { id: 'skills', label: 'Expertise' },
  { id: 'experience', label: 'Experience' },
  { id: 'work', label: 'Projects' },
  { id: 'contact', label: 'Contact' },
];

export default function Navigation() {
  const [activeTab, setActiveTab] = useState('home');
  const [isMobile, setIsMobile] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 32);
      const mid = window.scrollY + window.innerHeight / 3;
      const allIds = ['home', ...NAV_ITEMS.map((i) => i.id)];
      for (let i = allIds.length - 1; i >= 0; i--) {
        const s = document.getElementById(allIds[i]);
        if (s && s.offsetTop <= mid) {
          setActiveTab(allIds[i]);
          break;
        }
      }
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const scrollTo = (id: string) => {
    setIsMobile(false);
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <motion.header
      initial={{ y: -60, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
      className={`sticky top-0 z-50 transition-colors duration-300 border-b ${
        scrolled
          ? 'bg-[#F5F3EE]/92 backdrop-blur-md border-[#0C0C0C]/15'
          : 'bg-[#F5F3EE] border-transparent'
      }`}
    >
      <div className="w-full max-w-[1600px] mx-auto px-5 md:px-10 h-[76px] flex items-center justify-between">
        {/* Brand */}
        <button
          onClick={() => scrollTo('home')}
          className="flex items-center gap-3 font-display font-extrabold text-[19px] tracking-tight text-[#0C0C0C] cursor-none"
          data-hover-label="HOME"
        >
          <span className="w-3 h-3 rounded-full bg-[#00D8E8] border border-[#0C0C0C]" />
          <span>{PERSONAL_INFO.brand}</span>
        </button>

        {/* Desktop Nav */}
        <nav className="hidden md:flex items-center gap-8" aria-label="Primary Navigation">
          {NAV_ITEMS.map((item) => {
            const active = activeTab === item.id;
            return (
              <button
                key={item.id}
                onClick={() => scrollTo(item.id)}
                data-hover-label={item.label.toUpperCase()}
                data-active={active}
                className="nav-link-draw font-mono text-xs uppercase tracking-[0.12em] font-semibold text-[#0C0C0C] cursor-none"
              >
                {item.label}
              </button>
            );
          })}

          <MagneticButton
            onClick={() => scrollTo('contact')}
            data-hover-label="CONNECT"
            className="editorial-btn editorial-btn-solid !py-2.5 !px-5 !text-xs cursor-none"
          >
            <span>Let&apos;s Talk</span>
          </MagneticButton>
        </nav>

        {/* Mobile Menu Button */}
        <button
          onClick={() => setIsMobile(!isMobile)}
          aria-label={isMobile ? 'Close menu' : 'Open menu'}
          className="md:hidden p-2 border border-[#0C0C0C] rounded-full text-[#0C0C0C] cursor-none"
        >
          {isMobile ? <X size={18} /> : <Menu size={18} />}
        </button>
      </div>

      {/* Mobile Dropdown */}
      <AnimatePresence>
        {isMobile && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
            className="bg-[#0C0C0C] text-[#F5F3EE] border-b border-white/15 overflow-hidden md:hidden"
          >
            <div className="px-6 py-6 flex flex-col gap-3">
              {NAV_ITEMS.map((item) => {
                const active = activeTab === item.id;
                return (
                  <button
                    key={item.id}
                    onClick={() => scrollTo(item.id)}
                    className={`w-full text-left py-2.5 px-3 font-display text-xl font-bold uppercase tracking-tight transition-colors ${
                      active ? 'text-[#5FE3EC]' : 'text-[#F5F3EE]'
                    }`}
                  >
                    {item.label}
                  </button>
                );
              })}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.header>
  );
}
