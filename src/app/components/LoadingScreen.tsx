import { useEffect, useState } from 'react';
import { motion } from 'motion/react';
import { Code2 } from 'lucide-react';

export default function LoadingScreen() {
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    let startTime: number | null = null;
    const duration = 2200; // Counter takes 2.2 seconds

    const animate = (timestamp: number) => {
      if (!startTime) startTime = timestamp;
      const elapsed = timestamp - startTime;
      const progressValue = Math.min(elapsed / duration, 1);
      
      // Custom cubic easeOut for natural decelerating count speed
      const easeProgress = 1 - Math.pow(1 - progressValue, 3); 
      const currentProgress = Math.floor(easeProgress * 100);
      
      setProgress(currentProgress);

      if (progressValue < 1) {
        requestAnimationFrame(animate);
      } else {
        setProgress(100);
      }
    };

    const frameId = requestAnimationFrame(animate);
    return () => cancelAnimationFrame(frameId);
  }, []);

  return (
    <motion.div
      exit={{ opacity: 0 }}
      transition={{ duration: 0.9, delay: 0.4 }}
      className="fixed inset-0 z-[100] flex items-center justify-center overflow-hidden"
    >
      {/* ── Shutter exit panels ── */}
      <motion.div
        initial={{ x: '0%' }}
        exit={{ x: '-100%' }}
        transition={{ duration: 0.9, ease: [0.76, 0, 0.24, 1] }}
        className="absolute left-0 top-0 w-1/2 h-full bg-[#5FE3EC] border-r-[2.5px] border-[#0A0A0A]"
        style={{
          backgroundImage: 'radial-gradient(rgba(10, 10, 10, 0.22) 1.4px, transparent 1.6px)',
          backgroundSize: '22px 22px',
        }}
      />
      <motion.div
        initial={{ x: '0%' }}
        exit={{ x: '100%' }}
        transition={{ duration: 0.9, ease: [0.76, 0, 0.24, 1] }}
        className="absolute right-0 top-0 w-1/2 h-full bg-[#5FE3EC] border-l-[2.5px] border-[#0A0A0A]"
        style={{
          backgroundImage: 'radial-gradient(rgba(10, 10, 10, 0.22) 1.4px, transparent 1.6px)',
          backgroundSize: '22px 22px',
        }}
      />

      {/* ── Content container ── */}
      <motion.div
        exit={{ opacity: 0, scale: 0.92 }}
        transition={{ duration: 0.4, ease: 'easeInOut' }}
        className="relative z-10 text-center flex flex-col items-center justify-center bg-white border-[2.5px] border-[#0A0A0A] rounded-[20px] shadow-[10px_10px_0_#0A0A0A] px-10 py-9 mx-4"
      >
        {/* Icon */}
        <div className="mb-5 p-4 rounded-[14px] bg-[#0A0A0A] text-[#5FE3EC] border-[2.5px] border-[#0A0A0A]">
          <Code2 className="w-9 h-9" />
        </div>

        {/* Heading */}
        <h1 className="font-display tracking-[-0.03em] text-2xl md:text-3xl mb-3 uppercase text-[#0A0A0A] font-extrabold">
          SURYA.DEV
        </h1>

        {/* Counting Percentage */}
        <div className="relative h-16 overflow-hidden flex items-center justify-center select-none mb-3">
          <span className="font-display text-5xl md:text-6xl text-[#0A0A0A] font-extrabold tracking-tight">
            {progress}%
          </span>
        </div>

        {/* Neo-brutalist progress bar */}
        <div className="relative w-64 h-3 bg-[#A8F1F5] border-[2.5px] border-[#0A0A0A] rounded-full overflow-hidden mb-4">
          <div
            className="absolute left-0 top-0 h-full bg-[#0A0A0A] transition-all duration-75"
            style={{ width: `${progress}%` }}
          />
        </div>

        {/* Status indicator line */}
        <p className="font-mono text-xs tracking-[0.14em] uppercase text-[#0A0A0A] font-semibold">
          {progress < 30 ? 'connecting_modules' : progress < 70 ? 'loading_workspace' : progress < 100 ? 'resolving_assets' : 'ready'}
        </p>
      </motion.div>
    </motion.div>
  );
}
