import { useRef } from 'react';
import { Heatmap } from '../../../components/heatmap';
import { gsap, MOTION, useGSAP } from '../../../lib/gsap';
import { useStage } from '../context';

export function YearSlide() {
  const { data, paused, accent } = useStage();
  const scopeRef = useRef<HTMLDivElement>(null);
  const tlRef = useRef<gsap.core.Timeline | null>(null);

  useGSAP(
    () => {
      const tl = gsap.timeline({ defaults: { ease: MOTION.easeOut } });

      tl.from('.yr-in', { y: 18, autoAlpha: 0, duration: 0.52, stagger: 0.08 }, 0.06);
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
        padding: '84px 24px 36px',
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'space-between',
      }}
    >
      <div className="yr-in" style={{ display: 'flex', flexDirection: 'column', gap: 4 }}>
        <span
          style={{
            fontFamily: 'var(--font-mono)',
            fontSize: 11,
            fontWeight: 600,
            color: accent,
          }}
        >
          ANNUAL EDITION
        </span>
        <div
          className="tabular"
          style={{
            fontWeight: 800,
            fontSize: 84,
            lineHeight: '80px',
            letterSpacing: '-0.05em',
            color: '#16231D',
          }}
        >
          {data.year}
        </div>
      </div>

      {/* Floating 2022 Editorial Illustration */}
      <div
        className="yr-in"
        style={{
          display: 'flex',
          justifyContent: 'center',
          alignItems: 'center',
        }}
      >
        <img
          src="/illustrations/press.png"
          alt="Stacked books and printing press roller"
          width={828}
          height={740}
          style={{ width: 256, height: 'auto', display: 'block' }}
        />
      </div>

      {/* Grounded Heatmap + Editorial Caption */}
      <div className="yr-in" style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
        <div
          style={{
            padding: '12px 14px',
            borderRadius: 14,
            backgroundColor: '#FFFFFF',
            border: '1px solid rgba(22, 35, 29, 0.1)',
          }}
        >
          <Heatmap
            calendar={data.calendar}
            color="#1E6B4B"
            width={312}
            gap={1.5}
            radius={1.1}
          />
        </div>

        <div
          style={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'flex-end',
          }}
        >
          <div
            style={{
              fontFamily: 'var(--font-serif)',
              fontSize: 25,
              lineHeight: '29px',
              maxWidth: 230,
            }}
          >
            Your year in code is ready to read.
          </div>
          <span
            style={{
              fontSize: 12,
              fontWeight: 700,
              color: accent,
            }}
          >
            Tap →
          </span>
        </div>
      </div>
    </div>
  );
}
