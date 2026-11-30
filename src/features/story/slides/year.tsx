import { useRef } from 'react';
import { gsap, MOTION, useGSAP } from '../../../lib/gsap';
import { useStage } from '../context';

const SPECIMEN = [
  0.12, 0.35, 0.18, 0.85, 0.45,
  0.42, 0.15, 0.92, 0.38, 0.22,
  0.76, 0.32, 0.14, 0.68, 0.95,
  0.2, 0.6, 0.44, 0.16, 0.72,
];

export function YearSlide() {
  const { data, paused, ink, accent } = useStage();
  const scopeRef = useRef<HTMLDivElement>(null);
  const tlRef = useRef<gsap.core.Timeline | null>(null);

  const yearStr = String(data.year);
  const topHalf = yearStr.slice(0, 2);
  const bottomHalf = yearStr.slice(2);

  useGSAP(
    () => {
      const tl = gsap.timeline({ defaults: { ease: MOTION.easeOut } });

      tl.from('.yr-meta', { y: 16, autoAlpha: 0, duration: 0.42 }, 0.08)
        .from('.yr-top', { x: -110, autoAlpha: 0, duration: 0.72 }, 0.16)
        .from('.yr-bot', { x: 110, autoAlpha: 0, duration: 0.72 }, 0.24)
        .from(
          '.yr-dot',
          {
            scale: 0,
            autoAlpha: 0,
            duration: 0.36,
            ease: MOTION.easeSnap,
            stagger: { each: 0.03, from: 'start' },
          },
          0.55,
        )
        .from('.yr-foot', { y: 20, autoAlpha: 0, duration: 0.48 }, 0.9);

      tlRef.current = tl;
    },
    { scope: scopeRef },
  );

  useGSAP(
    () => {
      if (!tlRef.current) return;
      if (paused) tlRef.current.pause();
      else tlRef.current.resume();
    },
    { dependencies: [paused] },
  );

  return (
    <div
      ref={scopeRef}
      style={{
        position: 'absolute',
        inset: 0,
        padding: '92px 26px 38px',
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'space-between',
      }}
    >
      <div
        className="yr-meta"
        style={{
          display: 'flex',
          justifyContent: 'space-between',
          borderBottom: `1px solid ${ink}`,
          paddingBottom: 10,
          fontSize: 11,
          letterSpacing: '0.12em',
          textTransform: 'uppercase',
        }}
      >
        <span>ANNUAL MONOGRAPH</span>
        <span>EDITION // {data.year}</span>
      </div>

      {/* Oversized Architectural Split Year */}
      <div
        style={{
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'flex-start',
          marginTop: -8,
        }}
      >
        <div
          className="yr-top"
          style={{
            fontFamily: 'var(--font-display)',
            fontWeight: 800,
            fontSize: 172,
            lineHeight: '142px',
            letterSpacing: '-0.06em',
            color: ink,
          }}
        >
          {topHalf}
        </div>
        <div
          className="yr-bot"
          style={{
            fontFamily: 'var(--font-display)',
            fontWeight: 800,
            fontSize: 172,
            lineHeight: '142px',
            letterSpacing: '-0.06em',
            color: accent,
            alignSelf: 'flex-end',
          }}
        >
          {bottomHalf}
        </div>
      </div>

      {/* Mini specimen matrix + editorial CTA */}
      <div style={{ display: 'flex', flexDirection: 'column', gap: 24 }}>
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(5, 22px)',
            gap: 6,
          }}
        >
          {SPECIMEN.map((op, idx) => (
            <div
              key={idx}
              className="yr-dot"
              style={{
                width: 22,
                height: 22,
                borderRadius: 4,
                backgroundColor: idx === 14 ? accent : ink,
                opacity: idx === 14 ? 1 : op,
              }}
            />
          ))}
        </div>

        <div
          className="yr-foot"
          style={{
            display: 'flex',
            alignItems: 'flex-end',
            justifyContent: 'space-between',
            borderTop: `1px solid ${ink}`,
            paddingTop: 14,
          }}
        >
          <div
            style={{
              fontFamily: 'var(--font-serif)',
              fontSize: 32,
              lineHeight: '34px',
              maxWidth: 230,
            }}
          >
            Your year in code is pressed and ready.
          </div>
          <div
            style={{
              fontSize: 11,
              fontWeight: 600,
              letterSpacing: '0.1em',
              textTransform: 'uppercase',
            }}
          >
            Tap →
          </div>
        </div>
      </div>
    </div>
  );
}
