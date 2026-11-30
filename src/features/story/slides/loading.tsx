import { useRef, useState } from 'react';
import { gsap, MOTION, useGSAP } from '../../../lib/gsap';
import { useStage } from '../context';

const LINES = [
  'Gathering your commits...',
  'Tracing your best streak...',
  'Finding your busiest month...',
  'Pressing your 2026 story...',
];

export function LoadingSlide() {
  const { data } = useStage();
  const scopeRef = useRef<HTMLDivElement>(null);
  const pctRef = useRef<HTMLSpanElement>(null);
  const barRef = useRef<HTMLDivElement>(null);
  const [idx, setIdx] = useState(0);

  useGSAP(
    () => {
      gsap.from('.ld-art', {
        y: 14,
        autoAlpha: 0,
        duration: 0.55,
        ease: MOTION.easeOut,
      });

      if (barRef.current) {
        gsap.fromTo(
          barRef.current,
          { scaleX: 0 },
          { scaleX: 1, duration: 2.0, ease: 'power2.out', transformOrigin: 'left center' },
        );
      }

      const counter = { val: 0 };
      gsap.to(counter, {
        val: 100,
        duration: 2.0,
        ease: 'power2.out',
        snap: { val: 1 },
        onUpdate: () => {
          if (pctRef.current) {
            pctRef.current.textContent = `${counter.val}%`;
          }
        },
      });

      const timer = window.setInterval(() => {
        setIdx((p) => (p + 1) % LINES.length);
      }, 520);

      return () => window.clearInterval(timer);
    },
    { scope: scopeRef },
  );

  return (
    <div
      ref={scopeRef}
      style={{
        position: 'absolute',
        inset: 0,
        padding: '48px 28px 40px',
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'space-between',
        backgroundColor: '#FAF8F4',
        color: '#16231D',
      }}
    >
      <div
        style={{
          display: 'flex',
          justifyContent: 'space-between',
          fontSize: 12,
          fontWeight: 600,
          color: '#6C7A73',
        }}
      >
        <span>Recap {data.year}</span>
        <span>@{data.username}</span>
      </div>

      <div
        className="ld-art"
        style={{
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          gap: 18,
        }}
      >
        <img
          src="/illustrations/press.png"
          alt="Stacked archival books and a printing roller with geometric stamps"
          width={828}
          height={740}
          style={{ width: 236, height: 'auto', display: 'block' }}
        />
      </div>

      <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
        <div
          style={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'baseline',
          }}
        >
          <span
            style={{
              fontFamily: 'var(--font-serif)',
              fontStyle: 'italic',
              fontSize: 22,
              color: '#16231D',
            }}
          >
            {LINES[idx]}
          </span>
          <span
            ref={pctRef}
            className="tabular"
            style={{
              fontFamily: 'var(--font-mono)',
              fontSize: 12,
              fontWeight: 600,
              color: '#1E6B4B',
            }}
          >
            0%
          </span>
        </div>

        <div
          style={{
            height: 4,
            borderRadius: 99,
            backgroundColor: 'rgba(22, 35, 29, 0.1)',
            overflow: 'hidden',
          }}
        >
          <div
            ref={barRef}
            style={{
              width: '100%',
              height: '100%',
              backgroundColor: '#1E6B4B',
            }}
          />
        </div>
      </div>
    </div>
  );
}
