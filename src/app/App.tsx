import { useEffect, useState } from 'react';
import { AnimatePresence } from 'motion/react';
import Navigation from './components/Navigation';
import LoadingScreen from './components/LoadingScreen';
import Hero from './components/Hero';
import About from './components/About';
import Work from './components/Work';
import Contact from './components/Contact';
import CustomCursor from './components/CustomCursor';
import MarqueeBar from './components/MarqueeBar';

export default function App() {
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => setIsLoading(false), 1100);
    return () => clearTimeout(timer);
  }, []);

  return (
    <>
      <CustomCursor />
      <AnimatePresence mode="wait">
        {isLoading && <LoadingScreen key="loading" />}
      </AnimatePresence>

      <div className="min-h-screen bg-[#F5F3EE] text-[#0C0C0C] overflow-x-clip relative">
        <Navigation />
        <main>
          <Hero />
          <MarqueeBar />
          <About />
          <Work />
          <Contact />
        </main>
      </div>
    </>
  );
}
