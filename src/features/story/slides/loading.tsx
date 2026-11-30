import { useRef, useState } from 'react';
import { gsap, MOTION, useGSAP } from '../../../lib/gsap';
import { useStage } from '../context';

const STATUS_LINES = [
  'Spooling commit history...',
  'Scanning daily streaks...',
  'Measuring peak months...',
  'Weighing language ratios...',
  'Pressing your 2026 tape...',
];

export function LoadingSlide() {
  const { data } = useStage();
  const scopeRef = useRef<HTMLDivElement>(null);
  const pctRef = useRef<HTMLSpanElement>(null);
  const [idx, setIdx] = useState(0);

  useGSAP(
    () => {
      gsap.to('.ld-spool', {
        rotation: 360,
        duration: 1.6,
        repeat: -1,
        ease: 'none',
        transformOrigin: '50% 50%',
      });

      gsap.to('.ld-bar', {
        scaleY: 0.25,
        duration: 0.42,
        repeat: -1,
        yoyo: true,
        ease: 'sine.inOut',
        stagger: { each: 0.04, from: 'center' },
        transformOrigin: 'bottom center',
      });

      const counter = { val: 0 };
      gsap.to(counter, {
        val: 99,
        duration: 2.1,
        ease: MOTION.easeOut,
        snap: { val: 1 },
        onUpdate: () => {
          if (pctRef.current) {
            pctRef.current.textContent = `${String(counter.val).padStart(2, '0')}%`;
          }
        },
      });

      const timer = window.setInterval(() => {
        setIdx((p) => (p + 1) % STATUS_LINES.length);
      }, 450);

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
        padding: '54px 24px 36px',
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'space-between',
      }}
    >
      <div
        style={{
          display: 'flex',
          justifyContent: 'space-between',
          fontFamily: 'var(--font-mono)',
          fontSize: 10.5,
          letterSpacing: '0.1em',
          color: 'rgba(244, 241, 234, 0.55)',
        }}
      >
        <span>LOADING TAPE</span>
        <span>@{data.username}</span>
      </div>

      {/* Spinning Dual-Reel Telemetry */}
      <div
        style={{
          borderRadius: 20,
          backgroundColor: '#181B22',
          border: '1px solid rgba(255,255,255,0.09)',
          padding: 22,
          display: 'flex',
          flexDirection: 'column',
          gap: 20,
        }}
      >
        <div style={{ display: 'flex', justifyContent: 'space-around', alignItems: 'center' }}>
          {[0, 1].map((n) => (
            <svg key={n} width="72" height="72" viewBox="0 0 72 72" aria-hidden="true">
              <g className="ld-spool">
                <circle cx="36" cy="36" r="32" fill="none" stroke="rgba(244,241,234,0.16)" strokeWidth="2" />
                <circle cx="36" cy="36" r="20" fill="none" stroke="#F4F1EA" strokeWidth="2" strokeDasharray="8 6" />
                <circle cx="36" cy="36" r="7" fill={n === 0 ? '#FF4D00' : '#C8F135'} />
              </g>
            </svg>
          ))}
        </div>

        <div
          style={{
            height: 44,
            display: 'flex',
            alignItems: 'flex-end',
            justifyContent: 'center',
            gap: 4,
          }}
        >
          {Array.from({ length: 24 }, (_, i) => (
            <span
              key={i}
              className="ld-bar"
              style={{
                width: 4,
                height: 12 + ((i * 11) % 30),
                borderRadius: 2,
                backgroundColor: i % 6 === 0 ? '#FF4D00' : 'rgba(244,241,234,0.35)',
              }}
            />
          ))}
        </div>
      </div>

      <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
        <div
          style={{
            display: 'flex',
            justifyContent: 'space-between',
            fontFamily: 'var(--font-mono)',
            fontSize: 11,
            color: '#FF4D00',
            borderTop: '1px solid rgba(255,255,255,0.12)',
            paddingTop: 14,
          }}
        >
          <span>READING {data.year}</span>
          <span ref={pctRef} className="tabular">
            00%
          </span>
        </div>
        <div
          style={{
            fontFamily: 'var(--font-display)',
            fontWeight: 600,
            fontSize: 22,
            lineHeight: '28px',
            minHeight: 56,
          }}
        >
          {STATUS_LINES[idx]}
        </div>
      </div>
    </div>
  );
}
