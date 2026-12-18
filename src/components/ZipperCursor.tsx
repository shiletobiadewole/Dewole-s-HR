import React, {useEffect, useRef, useState} from 'react';

interface ZipperCursorProps {
  enabled: boolean;
}

export const ZipperCursor: React.FC<ZipperCursorProps> = ({enabled}) => {
  const cursorRef = useRef<HTMLDivElement | null>(null);
  const posRef = useRef({x: -100, y: -100, tx: -100, ty: -100});
  const [visible, setVisible] = useState(false);
  const [interactive, setInteractive] = useState(false);
  const [pressed, setPressed] = useState(false);
  const [eligibleDevice, setEligibleDevice] = useState(false);

  useEffect(() => {
    const finePointer = window.matchMedia('(pointer: fine)');
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
    const lowPower =
      typeof navigator !== 'undefined' &&
      typeof navigator.hardwareConcurrency === 'number' &&
      navigator.hardwareConcurrency <= 2;

    const evaluate = () => {
      const ok = enabled && finePointer.matches && !reducedMotion.matches && !lowPower;
      setEligibleDevice(ok);
      if (ok) {
        document.documentElement.classList.add('zipper-cursor-active');
      } else {
        document.documentElement.classList.remove('zipper-cursor-active');
      }
    };

    evaluate();
    finePointer.addEventListener('change', evaluate);
    reducedMotion.addEventListener('change', evaluate);

    return () => {
      document.documentElement.classList.remove('zipper-cursor-active');
      finePointer.removeEventListener('change', evaluate);
      reducedMotion.removeEventListener('change', evaluate);
    };
  }, [enabled]);

  useEffect(() => {
    if (!eligibleDevice) return;

    let rafId = 0;

    const handleMove = (e: MouseEvent) => {
      posRef.current.tx = e.clientX;
      posRef.current.ty = e.clientY;

      const target = e.target as HTMLElement | null;
      if (
        target &&
        target.closest('input, textarea, select, [contenteditable="true"]')
      ) {
        setVisible(false);
        return;
      }

      setVisible(true);
      const isControl = Boolean(
        target?.closest('a, button, [role="button"], summary'),
      );
      setInteractive(isControl);
    };

    const handleLeave = () => setVisible(false);
    const handleDown = () => setPressed(true);
    const handleUp = () => setPressed(false);

    const tick = () => {
      const p = posRef.current;
      p.x += (p.tx - p.x) * 0.34;
      p.y += (p.ty - p.y) * 0.34;
      if (cursorRef.current) {
        cursorRef.current.style.transform = `translate3d(${p.x}px, ${p.y}px, 0)`;
      }
      rafId = requestAnimationFrame(tick);
    };

    window.addEventListener('mousemove', handleMove, {passive: true});
    document.addEventListener('mouseleave', handleLeave);
    window.addEventListener('mousedown', handleDown);
    window.addEventListener('mouseup', handleUp);
    rafId = requestAnimationFrame(tick);

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener('mousemove', handleMove);
      document.removeEventListener('mouseleave', handleLeave);
      window.removeEventListener('mousedown', handleDown);
      window.removeEventListener('mouseup', handleUp);
    };
  }, [eligibleDevice]);

  if (!eligibleDevice || !visible) return null;

  return (
    <div
      ref={cursorRef}
      aria-hidden="true"
      className="fixed top-0 left-0 pointer-events-none z-[120] -ml-[9px] -mt-[4px]"
    >
      <div
        className={`transition-transform duration-150 ease-out ${
          pressed ? 'scale-90' : interactive ? 'scale-110' : 'scale-100'
        }`}
      >
        <svg width="20" height="32" viewBox="0 0 20 32" fill="none">
          {/* Bag zipper slider head */}
          <rect
            x="4.5"
            y="1"
            width="11"
            height="9.5"
            rx="1.8"
            fill={interactive ? '#FC3636' : '#202020'}
            stroke="#F3E4C9"
            strokeWidth="1.2"
          />
          <line x1="7" y1="5.7" x2="13" y2="5.7" stroke="#F3E4C9" strokeWidth="1" />
          {/* Bag zipper pull tab */}
          <path
            d="M6.2 12H13.8L15 26C15 28.4 12.8 30 10 30C7.2 30 5 28.4 5 26L6.2 12Z"
            fill={interactive ? '#FC3636' : '#8B5E3C'}
            stroke="#F3E4C9"
            strokeWidth="1.2"
          />
          <rect
            x="8.7"
            y="16.5"
            width="2.6"
            height="7"
            rx="1.3"
            fill="#171315"
          />
        </svg>
      </div>
    </div>
  );
};
