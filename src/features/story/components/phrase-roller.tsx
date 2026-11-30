import { useRef } from 'react';
import { gsap, MOTION, useGSAP } from '../../../lib/gsap';

interface PhraseRollerProps {
  phrases: string[];
  finalText: string;
  paused: boolean;
  color: string;
  revealAt?: number;
  height?: number;
}

export function PhraseRoller({
  phrases,
  finalText,
  paused,
  color,
  revealAt = 1.9,
  height = 54,
}: PhraseRollerProps) {
  const scopeRef = useRef<HTMLDivElement>(null);
  const tlRef = useRef<gsap.core.Timeline | null>(null);

  useGSAP(
    () => {
      const items = gsap.utils.toArray<HTMLElement>('.roller-line');
      if (items.length === 0) return;

      gsap.set(items, { autoAlpha: 0, yPercent: 100 });
      const tl = gsap.timeline({ defaults: { ease: MOTION.easeOut } });

      const stepWindow = revealAt / Math.max(1, phrases.length);
      items.forEach((el, idx) => {
        const isLast = idx === items.length - 1;
        const startAt = isLast ? revealAt : idx * stepWindow;
        tl.to(el, { autoAlpha: 1, yPercent: 0, duration: 0.42 }, startAt);
        if (!isLast) {
          tl.to(
            el,
            {
              autoAlpha: 0,
              yPercent: -100,
              duration: 0.3,
              ease: MOTION.easeInOut,
            },
            startAt + Math.max(0.55, stepWindow - 0.28),
          );
        }
      });

      tlRef.current = tl;
    },
    { scope: scopeRef },
  );

  useGSAP(
    () => {
      const tl = tlRef.current;
      if (!tl) return;
      if (paused) tl.pause();
      else tl.resume();
    },
    { dependencies: [paused] },
  );

  const lines = [...phrases, finalText];

  return (
    <div
      ref={scopeRef}
      style={{
        position: 'relative',
        height,
        overflow: 'hidden',
        color,
      }}
    >
      {lines.map((line, idx) => (
        <div
          key={idx}
          className="roller-line"
          style={{
            position: 'absolute',
            inset: 0,
            fontFamily: 'var(--font-sans)',
            fontWeight: idx === lines.length - 1 ? 600 : 500,
            fontSize: 18,
            lineHeight: '24px',
            letterSpacing: '-0.015em',
            opacity: idx === lines.length - 1 ? 0.92 : 0.78,
          }}
        >
          {line}
        </div>
      ))}
    </div>
  );
}
