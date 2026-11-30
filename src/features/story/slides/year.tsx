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

      tl.from('.yr-kicker', { y: 14, autoAlpha: 0, duration: 0.42 }, 0.05)
        .from('.yr-num', { y: 40, autoAlpha: 0, duration: 0.65 }, 0.14)
        .from('.yr-card', { y: 24, autoAlpha: 0, duration: 0.55 }, 0.34)
        .from('.yr-foot', { y: 16, autoAlpha: 0, duration: 0.45 }, 0.55);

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
        background:
          'radial-gradient(110% 50% at 50% 25%, rgba(255, 77, 0, 0.16) 0%, transparent 65%), #111317',
      }}
    >
      <div className="yr-kicker" style={{ display: 'flex', flexDirection: 'column', gap: 6 }}>
        <span
          style={{
            fontFamily: 'var(--font-mono)',
            fontSize: 10.5,
            letterSpacing: '0.12em',
            color: accent,
          }}
        >
          FIELD RECORDING // SIDE A
        </span>
        <span style={{ fontSize: 14, color: 'rgba(244, 241, 234, 0.68)' }}>
          @{data.username}&apos;s annual commit tape
        </span>
      </div>

      {/* Clean, Centered Year Display — Guaranteed Inside 342px Safe Width */}
      <div style={{ display: 'flex', flexDirection: 'column', gap: 22 }}>
        <div
          className="yr-num tabular"
          style={{
            fontFamily: 'var(--font-display)',
            fontWeight: 700,
            fontSize: 112,
            lineHeight: '100px',
            letterSpacing: '-0.055em',
            color: '#F4F1EA',
          }}
        >
          {data.year}
        </div>

        {/* Framed Mini Heatmap Preview */}
        <div
          className="yr-card"
          style={{
            borderRadius: 16,
            backgroundColor: '#181B22',
            border: '1px solid rgba(255, 255, 255, 0.09)',
            padding: '14px 14px 12px',
            display: 'flex',
            flexDirection: 'column',
            gap: 10,
          }}
        >
          <div
            style={{
              display: 'flex',
              justifyContent: 'space-between',
              fontFamily: 'var(--font-mono)',
              fontSize: 9.5,
              letterSpacing: '0.1em',
              color: 'rgba(244, 241, 234, 0.55)',
            }}
          >
            <span>53-WEEK WAVEFORM</span>
            <span style={{ color: '#C8F135' }}>READY</span>
          </div>
          <Heatmap
            calendar={data.calendar}
            color="#FF4D00"
            width={312}
            gap={1.5}
            radius={1.1}
          />
        </div>
      </div>

      <div
        className="yr-foot"
        style={{
          display: 'flex',
          alignItems: 'flex-end',
          justifyContent: 'space-between',
          borderTop: '1px solid rgba(255, 255, 255, 0.12)',
          paddingTop: 14,
        }}
      >
        <div
          style={{
            fontFamily: 'var(--font-display)',
            fontWeight: 600,
            fontSize: 22,
            lineHeight: '26px',
            maxWidth: 220,
          }}
        >
          Your year in code is ready to play.
        </div>
        <span
          style={{
            fontFamily: 'var(--font-mono)',
            fontSize: 11,
            color: accent,
          }}
        >
          TAP →
        </span>
      </div>
    </div>
  );
}
