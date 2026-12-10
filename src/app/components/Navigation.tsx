import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Menu, X, Zap } from 'lucide-react';
import { PERSONAL_INFO } from '../data/portfolioData';

const NAV_ITEMS = [
  { id: 'about', label: 'About' },
  { id: 'skills', label: 'Skills' },
  { id: 'experience', label: 'Experience' },
  { id: 'work', label: 'Projects' },
  { id: 'contact', label: 'Contact' },
];

export default function Navigation() {
  const [activeTab, setActiveTab] = useState('home');
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      const mid = window.scrollY + window.innerHeight / 3;
      const allIds = ['home', ...NAV_ITEMS.map(i => i.id)];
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
      initial={{ y: -80, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
      className="sticky top-0 z-50 bg-[#5FE3EC] border-b-[2.5px] border-[#0A0A0A]"
    >
      <div className="w-full max-w-[1600px] mx-auto px-4 md:px-8 h-[72px] flex items-center justify-between">
        {/* Logo */}
        <button
          onClick={() => scrollTo('home')}
          className="flex items-center gap-3 font-display font-extrabold text-[21px] tracking-[-0.01em] text-[#0A0A0A] cursor-none"
          data-hover-label="HOME"
        >
          <span className="grid place-items-center w-[38px] h-[38px] bg-[#0A0A0A] text-[#5FE3EC] rounded-[10px]">
            <Zap size={19} fill="currentColor" />
          </span>
          <span>{PERSONAL_INFO.brand}</span>
        </button>

        {/* Desktop Navigation Menu */}
        <nav className="hidden md:flex items-center gap-[30px]">
          {NAV_ITEMS.map((item) => {
            const active = activeTab === item.id;
            return (
              <button
                key={item.id}
                onClick={() => scrollTo(item.id)}
                data-hover-label={item.label.toUpperCase()}
                className={`font-display font-bold text-[16px] text-[#0A0A0A] cursor-none hover:underline decoration-[3px] underline-offset-[6px] ${
                  active ? 'underline' : ''
                }`}
              >
                {item.label}
              </button>
            );
          })}

          <button
            onClick={() => scrollTo('contact')}
            data-hover-label="HIRE"
            className="neo-btn neo-btn-dark px-5 py-2.5 text-[16px] cursor-none"
          >
            Hire me
          </button>
        </nav>

        {/* Mobile Menu Button */}
        <button
          onClick={() => setIsMobile(!isMobile)}
          className="md:hidden neo-btn p-2 text-[#0A0A0A] cursor-none"
          data-hover-label={isMobile ? 'CLOSE' : 'MENU'}
        >
          {isMobile ? <X size={20} /> : <Menu size={20} />}
        </button>
      </div>

      {/* Mobile Dropdown Panel */}
      <AnimatePresence>
        {isMobile && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.25, ease: 'easeInOut' }}
            className="bg-white border-b-[2.5px] border-[#0A0A0A] overflow-hidden md:hidden"
          >
            <div className="px-6 py-4 flex flex-col gap-2">
              {NAV_ITEMS.map((item) => {
                const active = activeTab === item.id;
                return (
                  <button
                    key={item.id}
                    onClick={() => scrollTo(item.id)}
                    className={`w-full text-left py-3 px-4 font-display font-bold text-base rounded-xl border-[2px] transition-colors ${
                      active
                        ? 'bg-[#5FE3EC] border-[#0A0A0A] text-[#0A0A0A]'
                        : 'border-transparent text-[#0A0A0A] hover:bg-[#A8F1F5]'
                    }`}
                  >
                    {item.label}
                  </button>
                );
              })}

              <button
                onClick={() => scrollTo('contact')}
                className="neo-btn neo-btn-dark w-full py-3 mt-1 text-base"
              >
                Hire me
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.header>
  );
}
