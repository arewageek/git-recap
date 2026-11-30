import { useRef } from 'react';
import { AutoFit } from '../../../components/auto-fit';
import { formatShortDate } from '../../../lib/derive';
import { gsap, MOTION, useGSAP } from '../../../lib/gsap';
import { PhraseRoller } from '../components/phrase-roller';
import { useStage } from '../context';

export function StreakSlide() {
  const { data, paused, ink, accent } = useStage();
  const scopeRef = useRef<HTMLDivElement>(null);
  const countRef = useRef<HTMLSpanElement>(null);
  const tlRef = useRef<gsap.core.Timeline | null>(null);

  const streak = data.longestStreak;

  useGSAP(
    () => {
      const counter = { val: 0 };
      const tl = gsap.timeline({ defaults: { ease: MOTION.easeOut } });

      tl.from('.st-el', { y: 16, autoAlpha: 0, duration: 0.48, stagger: 0.08 }, 0.06)
        .to(
          counter,
          {
            val: streak,
            duration: 1.45,
            ease: 'expo.out',
            snap: { val: 1 },
            onUpdate: () => {
              if (countRef.current) {
                countRef.current.textContent = String(counter.val);
              }
            },
          },
          0.55,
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
      }}
    >
      <div className="st-el" style={{ display: 'flex', flexDirection: 'column', gap: 6 }}>
        <span
          style={{
            fontFamily: 'var(--font-mono)',
            fontSize: 10.5,
            fontWeight: 600,
            color: accent,
          }}
        >
          01 · LONGEST STREAK
        </span>
        <PhraseRoller
          phrases={['Quiet consistency builds momentum.', 'Your longest daily run:']}
          finalText={
            streak > 0
              ? 'You showed up every single day for'
              : 'Every streak begins with day one.'
          }
          paused={paused}
          color={ink}
          revealAt={1.45}
          height={52}
        />
      </div>

      {/* Floating 2022 Editorial Domino Path Illustration */}
      <div
        className="st-el"
        style={{ display: 'flex', justifyContent: 'center', alignItems: 'center' }}
      >
        <img
          src="/illustrations/streak.png"
          alt="Curved path of emerald domino blocks leading to a small terracotta flag"
          width={594}
          height={590}
          style={{ width: 220, height: 'auto', display: 'block' }}
        />
      </div>

      {/* Crisp Number + Date Footer */}
      <div className="st-el" style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
        <div style={{ display: 'flex', alignItems: 'baseline', gap: 12 }}>
          <AutoFit
            text={String(streak)}
            max={88}
            min={44}
            width={180}
            lineHeight={0.92}
            style={{
              fontWeight: 800,
              letterSpacing: '-0.05em',
              color: accent,
              fontVariantNumeric: 'tabular-nums',
            }}
          >
            <span ref={countRef}>0</span>
          </AutoFit>
          <span
            style={{
              fontFamily: 'var(--font-serif)',
              fontStyle: 'italic',
              fontSize: 30,
              color: ink,
            }}
          >
            {streak === 1 ? 'day straight' : 'days straight'}
          </span>
        </div>

        <div
          style={{
            display: 'flex',
            justifyContent: 'space-between',
            borderTop: '1px solid rgba(22, 35, 29, 0.12)',
            paddingTop: 12,
            fontSize: 12,
            fontWeight: 600,
            color: '#43524B',
          }}
        >
          <span style={{ color: '#D95D39' }}>
            {streak > 0 && data.streakStart
              ? `${formatShortDate(data.streakStart)} – ${formatShortDate(data.streakEnd)}`
              : `Still time in ${data.year}`}
          </span>
          <span>{data.activeDays} active days</span>
        </div>
      </div>
    </div>
  );
}
