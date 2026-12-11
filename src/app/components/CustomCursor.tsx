import { useEffect, useRef, useCallback } from 'react';
import gsap from 'gsap';

export default function CustomCursor() {
  const dotRef = useRef<HTMLDivElement>(null);
  const ringRef = useRef<HTMLDivElement>(null);
  const ringVisualRef = useRef<HTMLDivElement>(null);
  const labelRef = useRef<HTMLDivElement>(null);

  const setRingState = useCallback((state: 'normal' | 'hover' | 'click', labelText: string = '') => {
    const r = ringRef.current;
    const rv = ringVisualRef.current;
    const d = dotRef.current;
    const l = labelRef.current;
    if (!r || !rv || !d || !l) return;

    if (state === 'hover') {
      if (labelText) {
        gsap.to(r, { width: 84, height: 84, duration: 0.28, ease: 'power2.out' });
        gsap.to(rv, {
          backgroundColor: '#FFFFFF',
          borderColor: '#0C0C0C',
          borderWidth: 2,
          duration: 0.28,
          ease: 'power2.out',
        });
        l.textContent = labelText;
        gsap.to(l, { scale: 1, opacity: 1, duration: 0.22, ease: 'back.out(1.4)' });
      } else {
        gsap.to(r, { width: 54, height: 54, duration: 0.28, ease: 'power2.out' });
        gsap.to(rv, {
          backgroundColor: 'rgba(255, 255, 255, 0.35)',
          borderColor: '#0C0C0C',
          borderWidth: 1.5,
          duration: 0.28,
          ease: 'power2.out',
        });
        gsap.to(l, { scale: 0, opacity: 0, duration: 0.18, ease: 'power2.out' });
      }
      gsap.to(d, { scale: 0, duration: 0.18, ease: 'power2.out' });
    } else if (state === 'click') {
      gsap.to(r, { width: 46, height: 46, duration: 0.18, ease: 'power3.out' });
      gsap.to(rv, {
        backgroundColor: 'rgba(95, 227, 236, 0.4)',
        borderColor: '#0C0C0C',
        borderWidth: 2,
        duration: 0.18,
        ease: 'power3.out',
      });
      gsap.to(d, { scale: 0, duration: 0.12 });
      gsap.to(l, { scale: 0, opacity: 0, duration: 0.12 });
    } else {
      gsap.to(r, { width: 32, height: 32, duration: 0.28, ease: 'power2.out' });
      gsap.to(rv, {
        backgroundColor: 'transparent',
        borderColor: '#0C0C0C',
        borderWidth: 1.5,
        duration: 0.28,
        ease: 'power2.out',
      });
      gsap.to(d, { scale: 1, duration: 0.18, ease: 'power2.out' });
      gsap.to(l, { scale: 0, opacity: 0, duration: 0.18, ease: 'power2.out' });
    }
  }, []);

  useEffect(() => {
    if (!dotRef.current || !ringRef.current || !ringVisualRef.current) return;

    const xDot = gsap.quickTo(dotRef.current, 'x', { duration: 0.1, ease: 'power3.out' });
    const yDot = gsap.quickTo(dotRef.current, 'y', { duration: 0.1, ease: 'power3.out' });
    const xRing = gsap.quickTo(ringRef.current, 'x', { duration: 0.22, ease: 'power3.out' });
    const yRing = gsap.quickTo(ringRef.current, 'y', { duration: 0.22, ease: 'power3.out' });

    const isDownRef = { current: false };

    const onMove = (e: MouseEvent) => {
      xDot(e.clientX);
      yDot(e.clientY);
      xRing(e.clientX);
      yRing(e.clientY);

      const el = document.elementFromPoint(e.clientX, e.clientY);
      const hoverEl = el?.closest('a,button,[role="button"],input,textarea,select,[data-hover]');
      const hoverLabelEl = el?.closest('[data-hover-label]');
      const labelText = hoverLabelEl ? hoverLabelEl.getAttribute('data-hover-label') || '' : '';

      if (!isDownRef.current) {
        if (labelText) setRingState('hover', labelText);
        else setRingState(hoverEl ? 'hover' : 'normal');
      }
    };

    const onDown = () => {
      isDownRef.current = true;
      setRingState('click');
    };

    const onUp = (e: MouseEvent) => {
      isDownRef.current = false;
      const el = document.elementFromPoint(e.clientX, e.clientY);
      const hoverEl = el?.closest('a,button,[role="button"],input,textarea,select,[data-hover]');
      const hoverLabelEl = el?.closest('[data-hover-label]');
      const labelText = hoverLabelEl ? hoverLabelEl.getAttribute('data-hover-label') || '' : '';
      if (labelText) setRingState('hover', labelText);
      else setRingState(hoverEl ? 'hover' : 'normal');
    };

    window.addEventListener('mousemove', onMove, { passive: true });
    window.addEventListener('mousedown', onDown);
    window.addEventListener('mouseup', onUp);

    xDot(-200);
    yDot(-200);
    xRing(-200);
    yRing(-200);

    return () => {
      window.removeEventListener('mousemove', onMove);
      window.removeEventListener('mousedown', onDown);
      window.removeEventListener('mouseup', onUp);
    };
  }, [setRingState]);

  return (
    <div className="hidden md:block">
      <div
        ref={dotRef}
        style={{
          position: 'fixed',
          left: 0,
          top: 0,
          width: 7,
          height: 7,
          background: '#0C0C0C',
          borderRadius: '50%',
          boxShadow: '0 0 0 1.5px rgba(255, 255, 255, 0.65)',
          pointerEvents: 'none',
          zIndex: 9999,
          transform: 'translate(-50%, -50%)',
        }}
      />
      <div
        ref={ringRef}
        style={{
          position: 'fixed',
          left: 0,
          top: 0,
          width: 32,
          height: 32,
          borderRadius: '50%',
          pointerEvents: 'none',
          zIndex: 9998,
          transform: 'translate(-50%, -50%)',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
        }}
      >
        <div
          ref={ringVisualRef}
          style={{
            position: 'absolute',
            inset: 0,
            borderRadius: '50%',
            border: '1.5px solid #0C0C0C',
            boxShadow: '0 0 0 1px rgba(255, 255, 255, 0.45)',
            pointerEvents: 'none',
          }}
        />
        <div
          ref={labelRef}
          style={{
            fontFamily: '"JetBrains Mono", monospace',
            fontSize: '9px',
            fontWeight: 700,
            letterSpacing: '0.1em',
            color: '#0C0C0C',
            opacity: 0,
            transform: 'scale(0)',
            pointerEvents: 'none',
            textAlign: 'center',
            whiteSpace: 'nowrap',
          }}
        />
      </div>
    </div>
  );
}
