import { useRef, useState } from 'react';
import { gsap, MOTION, useGSAP } from '../../../lib/gsap';
import { useStage } from '../context';

const LINES = [
  'Reading your commit history...',
  'Tracing your longest streak...',
  'Mapping your peak months...',
  'Weighing your top languages...',
  'Binding your 2026 monograph...',
];

const MATRIX_WEIGHTS = [
  0, 1, 0, 2, 1, 0,
  1, 3, 2, 1, 3, 1,
  0, 2, 3, 2, 0, 2,
  2, 1, 0, 3, 2, 1,
  0, 2, 1, 2, 3, 0,
];

export function LoadingSlide() {
  const { data } = useStage();
  const scopeRef = useRef<HTMLDivElement>(null);
  const pctRef = useRef<HTMLSpanElement>(null);
  const [lineIdx, setLineIdx] = useState(0);

  useGSAP(
    () => {
      const cells = gsap.utils.toArray<HTMLElement>('.matrix-cell');
      gsap.fromTo(
        cells,
        { scale: 0.35, autoAlpha: 0 },
        {
          scale: 1,
          autoAlpha: 1,
          duration: 0.42,
          ease: MOTION.easeOut,
          stagger: { each: 0.03, grid: [5, 6], from: 'start' },
        },
      );

      gsap.to(cells, {
        opacity: 0.25,
        duration: 0.65,
        repeat: -1,
        yoyo: true,
        ease: 'sine.inOut',
        stagger: { each: 0.06, grid: [5, 6], from: 'edges' },
        delay: 0.5,
      });

      const counter = { val: 0 };
      gsap.to(counter, {
        val: 99,
        duration: 2.35,
        ease: 'power2.out',
        snap: { val: 1 },
        onUpdate: () => {
          if (pctRef.current) {
            pctRef.current.textContent = `${String(counter.val).padStart(2, '0')}%`;
          }
        },
      });

      const stepTimer = window.setInterval(() => {
        setLineIdx((prev) => (prev + 1) % LINES.length);
      }, 540);

      return () => window.clearInterval(stepTimer);
    },
    { scope: scopeRef },
  );

  return (
    <div
      ref={scopeRef}
      style={{
        position: 'absolute',
        inset: 0,
        padding: '64px 28px 40px',
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'space-between',
      }}
    >
      <div
        style={{
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          fontSize: 11,
          letterSpacing: '0.12em',
          textTransform: 'uppercase',
          opacity: 0.72,
        }}
      >
        <span>PRESS CALIBRATION</span>
        <span>@{data.username}</span>
      </div>

      {/* 6x5 Archival Punch-Card Matrix */}
      <div
        style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(6, 1fr)',
          gap: 10,
          width: '100%',
          maxWidth: 296,
          margin: '0 auto',
        }}
      >
        {MATRIX_WEIGHTS.map((weight, idx) => (
          <div
            key={idx}
            className="matrix-cell"
            style={{
              aspectRatio: '1 / 1',
              borderRadius: 6,
              border: '1px solid rgba(243, 239, 230, 0.16)',
              backgroundColor:
                weight === 3
                  ? '#E83F25'
                  : weight === 2
                    ? '#D9F94E'
                    : weight === 1
                      ? 'rgba(243, 239, 230, 0.22)'
                      : 'rgba(243, 239, 230, 0.04)',
            }}
          />
        ))}
      </div>

      <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            borderTop: '1px solid rgba(243, 239, 230, 0.22)',
            paddingTop: 14,
            fontSize: 11,
            letterSpacing: '0.12em',
            textTransform: 'uppercase',
            color: '#D9F94E',
          }}
        >
          <span>COMPILING {data.year}</span>
          <span ref={pctRef} style={{ fontVariantNumeric: 'tabular-nums' }}>
            00%
          </span>
        </div>

        <div
          style={{
            fontFamily: 'var(--font-serif)',
            fontStyle: 'italic',
            fontSize: 34,
            lineHeight: '36px',
            minHeight: 74,
            color: '#F3EFE6',
          }}
        >
          {LINES[lineIdx]}
        </div>
      </div>
    </div>
  );
}
