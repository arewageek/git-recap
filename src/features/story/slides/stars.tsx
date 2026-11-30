import { useRef } from 'react';
import { AutoFit } from '../../../components/auto-fit';
import { gsap, MOTION, useGSAP } from '../../../lib/gsap';
import { PhraseRoller } from '../components/phrase-roller';
import { useStage } from '../context';

const STAR_PATH =
  'M50 0 C54 34 66 46 100 50 C66 54 54 66 50 100 C46 66 34 54 0 50 C34 46 46 34 50 0 Z';

const SPARKS = Array.from({ length: 12 }, (_, i) => {
  const angle = (i * 137.5 * Math.PI) / 180;
  return {
    id: i,
    tx: Math.cos(angle) * (92 + (i % 3) * 28),
    ty: Math.sin(angle) * (66 + (i % 3) * 22),
    size: 11 + (i % 3) * 5,
    color: i % 3 === 0 ? '#F59E0B' : i % 3 === 1 ? '#FF4D00' : '#F4F1EA',
  };
});

export function StarsSlide() {
  const { data, paused, ink, accent } = useStage();
  const scopeRef = useRef<HTMLDivElement>(null);
  const countRef = useRef<HTMLSpanElement>(null);
  const tlRef = useRef<gsap.core.Timeline | null>(null);

  const stars = data.stars;

  useGSAP(
    () => {
      const counter = { val: 0 };
      const tl = gsap.timeline({ defaults: { ease: MOTION.easeOut } });

      gsap.to('.st-amb', {
        scale: 0.84,
        rotation: 12,
        duration: 2,
        repeat: -1,
        yoyo: true,
        ease: 'sine.inOut',
        stagger: 0.3,
      });

      gsap.set('.st-spark', { scale: 0, autoAlpha: 0, x: 0, y: 0 });

      tl.from('.st-enter', { y: 18, autoAlpha: 0, duration: 0.48, stagger: 0.08 }, 0.08)
        .to(
          counter,
          {
            val: stars,
            duration: 1.55,
            ease: 'expo.out',
            snap: { val: 1 },
            onUpdate: () => {
              if (countRef.current) {
                countRef.current.textContent = counter.val.toLocaleString('en-US');
              }
            },
          },
          1.55,
        )
        .to(
          '.st-spark',
          {
            x: (i: number) => SPARKS[i].tx,
            y: (i: number) => SPARKS[i].ty,
            scale: 1.1,
            rotation: 90,
            autoAlpha: 1,
            duration: 0.65,
            stagger: 0.028,
          },
          1.68,
        )
        .to(
          '.st-spark',
          { scale: 0, autoAlpha: 0, duration: 0.42, ease: 'power2.in', stagger: 0.02 },
          2.25,
        );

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
          'radial-gradient(110% 55% at 50% 48%, rgba(245, 158, 11, 0.16) 0%, transparent 65%), #111317',
        overflow: 'hidden',
      }}
    >
      <div className="st-enter" style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
        <div
          style={{
            fontFamily: 'var(--font-mono)',
            fontSize: 10.5,
            fontWeight: 600,
            letterSpacing: '0.12em',
            color: accent,
          }}
        >
          05 // TOTAL STARS · ALL TIME
        </div>

        <PhraseRoller
          phrases={['People noticed what you shipped.', 'Across all your repositories:']}
          finalText="Bookmarked by builders around the world."
          paused={paused}
          color={ink}
          revealAt={1.55}
          height={48}
        />
      </div>

      {/* Centered Star Readout Card */}
      <div
        className="st-enter"
        style={{
          position: 'relative',
          borderRadius: 20,
          backgroundColor: 'rgba(255, 255, 255, 0.04)',
          border: '1px solid rgba(245, 158, 11, 0.28)',
          padding: '28px 20px',
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          textAlign: 'center',
          gap: 10,
        }}
      >
        <svg className="st-amb" width="28" height="28" viewBox="0 0 100 100" aria-hidden="true">
          <path d={STAR_PATH} fill={accent} />
        </svg>

        <div
          aria-hidden="true"
          style={{ position: 'absolute', left: '50%', top: '50%', pointerEvents: 'none' }}
        >
          {SPARKS.map((s) => (
            <svg
              key={s.id}
              className="st-spark"
              width={s.size}
              height={s.size}
              viewBox="0 0 100 100"
              style={{ position: 'absolute', left: -s.size / 2, top: -s.size / 2 }}
            >
              <path d={STAR_PATH} fill={s.color} />
            </svg>
          ))}
        </div>

        <AutoFit
          text={stars.toLocaleString('en-US')}
          max={104}
          min={40}
          width={300}
          lineHeight={0.94}
          style={{
            fontFamily: 'var(--font-display)',
            fontWeight: 700,
            letterSpacing: '-0.05em',
            color: accent,
            fontVariantNumeric: 'tabular-nums',
          }}
        >
          <span ref={countRef}>0</span>
        </AutoFit>

        <div style={{ fontSize: 13.5, color: 'rgba(244, 241, 234, 0.68)' }}>
          GitHub stars collected
        </div>
      </div>

      <div
        className="st-enter"
        style={{
          borderTop: '1px solid rgba(255, 255, 255, 0.12)',
          paddingTop: 14,
          fontFamily: 'var(--font-display)',
          fontWeight: 600,
          fontSize: 20,
          lineHeight: '26px',
        }}
      >
        You didn&apos;t just ship code. People starred it.
      </div>
    </div>
  );
}
