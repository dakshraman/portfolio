'use client';

import { useEffect, useRef } from 'react';
import { MotionConfig } from 'framer-motion';

export default function Template({ children }) {
  const root = useRef(null);
  useEffect(() => {
    const reduce = matchMedia('(prefers-reduced-motion: reduce)');
    if (reduce.matches || !window.IntersectionObserver) return;
    const observer = new IntersectionObserver((entries) => {
      for (const entry of entries) {
        if (!entry.isIntersecting) continue;
        observer.unobserve(entry.target);
        if (reduce.matches) continue;
        entry.target.animate(
          [
            { opacity: 0.35, translate: '0 28px' },
            { opacity: 1, translate: '0 0' },
          ],
          { duration: 720, easing: 'cubic-bezier(.2,.7,.2,1)' },
        );
      }
    });
    root.current
      .querySelectorAll('h2, .bento-card, .card, article')
      .forEach((element) => {
        if (element.getBoundingClientRect().top > innerHeight)
          observer.observe(element);
      });
    return () => observer.disconnect();
  }, []);

  return (
    <MotionConfig reducedMotion="user">
      <div ref={root} className="portfolio">
        {children}
      </div>
    </MotionConfig>
  );
}
