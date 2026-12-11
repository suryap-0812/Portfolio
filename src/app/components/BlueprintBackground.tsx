import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

export default function BlueprintBackground() {
  const isoRef = useRef<SVGGElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!isoRef.current || !containerRef.current) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    const ctx = gsap.context(() => {
      gsap.to(isoRef.current, {
        y: 45,
        rotation: 8,
        transformOrigin: '50% 50%',
        ease: 'none',
        scrollTrigger: {
          trigger: containerRef.current,
          start: 'top top',
          end: 'bottom top',
          scrub: true,
        },
      });
    }, containerRef);

    return () => ctx.revert();
  }, []);

  return (
    <div
      ref={containerRef}
      aria-hidden="true"
      className="absolute inset-0 pointer-events-none overflow-hidden select-none z-0"
    >
      <svg
        className="w-full h-full"
        viewBox="0 0 1440 900"
        preserveAspectRatio="xMidYMid slice"
        fill="none"
      >
        <defs>
          {/* Fine minor grid */}
          <pattern id="bp-minor" width="24" height="24" patternUnits="userSpaceOnUse">
            <path
              d="M 24 0 L 0 0 0 24"
              stroke="rgba(12, 12, 12, 0.065)"
              strokeWidth="0.75"
            />
          </pattern>

          {/* Major architectural grid */}
          <pattern id="bp-major" width="120" height="120" patternUnits="userSpaceOnUse">
            <rect width="120" height="120" fill="url(#bp-minor)" />
            <path
              d="M 120 0 L 0 0 0 120"
              stroke="rgba(12, 12, 12, 0.14)"
              strokeWidth="1"
            />
          </pattern>

          {/* Diagonal hatch pattern for blueprint blocks */}
          <pattern id="bp-hatch" width="8" height="8" patternUnits="userSpaceOnUse" patternTransform="rotate(45)">
            <line x1="0" y1="0" x2="0" y2="8" stroke="rgba(12, 12, 12, 0.14)" strokeWidth="1" />
          </pattern>
        </defs>

        {/* Base blueprint grid */}
        <rect width="1440" height="900" fill="url(#bp-major)" />

        {/* Left schematic trace lines & hatched strip */}
        <g stroke="rgba(12, 12, 12, 0.2)" strokeWidth="1">
          <path d="M 48 160 L 140 160 L 180 200 L 180 420 L 120 480 L 48 480" />
          <path d="M 64 560 L 168 560 L 210 602 L 210 760" />
          <rect x="240" y="96" width="96" height="16" fill="url(#bp-hatch)" stroke="rgba(12, 12, 12, 0.18)" />
          <circle cx="84" cy="120" r="14" />
          <circle cx="84" cy="120" r="4" fill="rgba(12, 12, 12, 0.16)" />
        </g>

        {/* Right schematic trace lines & hatched blocks */}
        <g stroke="rgba(12, 12, 12, 0.2)" strokeWidth="1">
          <path d="M 1392 140 L 1280 140 L 1220 200 L 1220 460 L 1300 540 L 1392 540" />
          <path d="M 1360 280 L 1260 280 L 1220 320" />
          <rect x="1140" y="340" width="80" height="24" fill="url(#bp-hatch)" stroke="rgba(12, 12, 12, 0.18)" />
          <rect x="1280" y="420" width="48" height="48" fill="url(#bp-hatch)" stroke="rgba(12, 12, 12, 0.18)" />
          <circle cx="1356" cy="96" r="10" />
          <circle cx="1356" cy="96" r="22" strokeDasharray="3 3" />
        </g>

        {/* Registration crosshairs */}
        <g stroke="rgba(12, 12, 12, 0.32)" strokeWidth="1.2">
          <path d="M 180 112 V 128 M 172 120 H 188" />
          <path d="M 456 112 V 128 M 448 120 H 464" />
          <path d="M 1140 112 V 128 M 1132 120 H 1148" />
          <path d="M 240 692 V 708 M 232 700 H 248" />
          <path d="M 1140 692 V 708 M 1132 700 H 1148" />
        </g>

        {/* Central Isometric Wireframe Cube / Architectural Geometry */}
        <g ref={isoRef} transform="translate(720, 420)" stroke="rgba(12, 12, 12, 0.22)" strokeWidth="1.2">
          {/* Outer isometric cube */}
          <polygon points="0,-210 182,-105 182,105 0,210 -182,105 -182,-105" fill="none" />
          <line x1="0" y1="-210" x2="0" y2="210" />
          <line x1="-182" y1="-105" x2="182" y2="105" />
          <line x1="182" y1="-105" x2="-182" y2="105" />
          <line x1="0" y1="0" x2="0" y2="-210" />
          <line x1="0" y1="0" x2="182" y2="105" />
          <line x1="0" y1="0" x2="-182" y2="105" />

          {/* Inner nested isometric cube */}
          <polygon points="0,-115 100,-57 100,57 0,115 -100,57 -100,-57" fill="url(#bp-hatch)" fillOpacity="0.35" />
          <line x1="-100" y1="-57" x2="0" y2="0" />
          <line x1="100" y1="-57" x2="0" y2="0" />
          <line x1="0" y1="115" x2="0" y2="0" />

          {/* Diagonal construction guides */}
          <line x1="-260" y1="0" x2="260" y2="0" strokeDasharray="4 6" stroke="rgba(12, 12, 12, 0.14)" />
          <line x1="0" y1="-260" x2="0" y2="260" strokeDasharray="4 6" stroke="rgba(12, 12, 12, 0.14)" />
          <circle cx="0" cy="0" r="150" strokeDasharray="3 5" stroke="rgba(12, 12, 12, 0.14)" />
        </g>
      </svg>
    </div>
  );
}
