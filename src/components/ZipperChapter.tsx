import React, {useEffect, useRef, useState} from 'react';

interface ZipperChapterProps {
  children: React.ReactNode;
  className?: string;
  seamColorClass?: string;
  showSeam?: boolean;
}

/**
 * Restrained bag-opening / closing scroll transition between major homepage chapters.
 * - Never hijacks scrolling.
 * - Respects prefers-reduced-motion automatically (always revealed).
 * - Content remains accessible in the DOM immediately even if JS animations fail.
 */
export const ZipperChapter: React.FC<ZipperChapterProps> = ({
  children,
  className = '',
  seamColorClass = 'text-[#F3E4C9]',
  showSeam = true,
}) => {
  const ref = useRef<HTMLDivElement | null>(null);
  const [revealed, setRevealed] = useState(true);

  useEffect(() => {
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduced || typeof IntersectionObserver === 'undefined') {
      setRevealed(true);
      return;
    }

    const node = ref.current;
    if (!node) return;

    const rect = node.getBoundingClientRect();
    if (rect.top < window.innerHeight * 0.92) {
      setRevealed(true);
      return;
    }

    setRevealed(false);
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setRevealed(true);
            observer.unobserve(entry.target);
          }
        });
      },
      {threshold: 0.08, rootMargin: '0px 0px -40px 0px'},
    );

    observer.observe(node);
    return () => observer.disconnect();
  }, []);

  return (
    <div
      ref={ref}
      data-revealed={revealed ? 'true' : 'false'}
      className={`zipper-chapter ${className}`}
    >
      {showSeam && (
        <div
          aria-hidden="true"
          className={`zipper-seam ${seamColorClass}`}
        >
          <div className="zipper-seam-teeth" />
        </div>
      )}
      <div className="zipper-chapter-inner">{children}</div>
    </div>
  );
};
