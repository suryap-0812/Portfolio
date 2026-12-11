import { useEffect, useState } from 'react';
import { motion } from 'motion/react';

export default function LoadingScreen() {
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    let startTime: number | null = null;
    const duration = 900;

    const animate = (timestamp: number) => {
      if (!startTime) startTime = timestamp;
      const elapsed = timestamp - startTime;
      const progressValue = Math.min(elapsed / duration, 1);
      const easeProgress = 1 - Math.pow(1 - progressValue, 3);
      setProgress(Math.floor(easeProgress * 100));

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
      transition={{ duration: 0.65, delay: 0.25 }}
      className="fixed inset-0 z-[100] flex items-center justify-center overflow-hidden"
    >
      {/* Editorial curtain panels */}
      <motion.div
        initial={{ y: '0%' }}
        exit={{ y: '-100%' }}
        transition={{ duration: 0.75, ease: [0.76, 0, 0.24, 1] }}
        className="absolute inset-x-0 top-0 h-1/2 bg-[#0C0C0C] border-b border-white/10"
      />
      <motion.div
        initial={{ y: '0%' }}
        exit={{ y: '100%' }}
        transition={{ duration: 0.75, ease: [0.76, 0, 0.24, 1] }}
        className="absolute inset-x-0 bottom-0 h-1/2 bg-[#0C0C0C] border-t border-white/10"
      />

      {/* Center Editorial Mark */}
      <motion.div
        exit={{ opacity: 0, scale: 0.96 }}
        transition={{ duration: 0.3, ease: 'easeInOut' }}
        className="relative z-10 w-full max-w-xl px-8 flex flex-col items-center text-center"
      >
        <p className="font-mono text-xs tracking-[0.28em] uppercase text-[#5FE3EC] mb-4">
          [ PORTFOLIO // 2026 ]
        </p>

        <h1 className="font-display text-4xl sm:text-5xl font-extrabold tracking-tight uppercase text-[#F5F3EE] mb-2">
          SURYA <span className="font-serif italic font-normal lowercase text-[#5FE3EC]">p.</span>
        </h1>

        <div className="font-mono text-5xl sm:text-6xl font-bold text-[#F5F3EE] tabular-nums my-6">
          {String(progress).padStart(2, '0')}%
        </div>

        <div className="w-56 h-[2px] bg-white/15 overflow-hidden">
          <div
            className="h-full bg-[#5FE3EC] transition-all duration-75"
            style={{ width: `${progress}%` }}
          />
        </div>
      </motion.div>
    </motion.div>
  );
}
