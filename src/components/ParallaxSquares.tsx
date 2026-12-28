'use client';

import { useEffect, useRef } from 'react';

const positions = [
  { start: -40, end: 0 },
  { start: -20, end: 0 },
  { start: -60, end: 0 },
];

export default function ParallaxSquares() {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const container = containerRef.current;
    const motionQuery = window.matchMedia('(prefers-reduced-motion: reduce)');

    if (!container) return;

    let frame = 0;

    const update = () => {
      frame = 0;
      const section = container.parentElement;
      if (!section) return;

      const squares = Array.from(container.querySelectorAll<HTMLElement>('.mentorship-square'));

      if (motionQuery.matches) {
        squares.forEach((square) => {
          square.style.transform = 'none';
        });
        return;
      }

      const rect = section.getBoundingClientRect();
      const sectionCenter = rect.top + rect.height / 2;
      const progress = Math.max(
        0,
        Math.min(1, (2 * (window.innerHeight - sectionCenter)) / window.innerHeight),
      );

      squares.forEach((square) => {
        const position = positions[Number(square.dataset.squareIndex)];
        const offset = position.start + (position.end - position.start) * progress;
        square.style.transform = `translateY(${offset}px)`;
      });
    };

    const requestUpdate = () => {
      if (!frame) frame = window.requestAnimationFrame(update);
    };

    update();
    window.addEventListener('scroll', requestUpdate, { passive: true });
    window.addEventListener('resize', requestUpdate);
    motionQuery.addEventListener('change', requestUpdate);

    return () => {
      window.removeEventListener('scroll', requestUpdate);
      window.removeEventListener('resize', requestUpdate);
      motionQuery.removeEventListener('change', requestUpdate);
      if (frame) window.cancelAnimationFrame(frame);
    };
  }, []);

  return (
    <div ref={containerRef} className="mentorship-square-layer" aria-hidden="true">
      {positions.map((position, index) => (
        <span
          key={position.start}
          className={`mentorship-square mentorship-square-${index + 1}`}
          data-square-index={index}
          style={{ transform: `translateY(${position.start}px)` }}
        />
      ))}
    </div>
  );
}
