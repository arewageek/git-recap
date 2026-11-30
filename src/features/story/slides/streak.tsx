import { useRef, useState } from 'react';
import { AutoFit } from '../../../components/auto-fit';
import { formatShortDate } from '../../../lib/derive';
import { gsap, MOTION, useGSAP } from '../../../lib/gsap';
import { PhraseRoller } from '../components/phrase-roller';
import { useStage } from '../context';

const SLOTS = 12;

export function StreakSlide() {
  const { data, paused, ink, accent } = useStage();
  const scopeRef = useRef<HTMLDivElement>(null);
  const countRef = useRef<HTMLSpanElement>(null);
  const tlRef = useRef<gsap.core.Timeline | null>(null);
  const [litCount, setLitCount] = useState(0);

  const streak = data.longestStreak;

  useGSAP(
    () => {
      const counter = { val: 0 };
      const tl = gsap.timeline({ defaults: { ease: MOTION.easeOut } });

      tl.from('.st-enter', { y: 18, autoAlpha: 0, duration: 0.48, stagger: 0.07 }, 0.08)
        .to(
          counter,
          {
            val: streak,
            duration: 1.5,
            ease: 'expo.out',
            snap: { val: 1 },
            onUpdate: () => {
              if (countRef.current) {
                countRef.current.textContent = String(counter.val);
              }
              if (streak > 0) {
                setLitCount(Math.round((counter.val / streak) * SLOTS));
              }
            },
          },
          1.6,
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
          'radial-gradient(120% 50% at 50% 80%, rgba(200, 241, 53, 0.1) 0%, transparent 65%), #14171F',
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
          01 // LONGEST STREAK
        </div>

        <PhraseRoller
          phrases={['Showing up every day adds up.', 'Your longest unbroken run:']}
          finalText={
            streak > 0
              ? 'Unbroken daily momentum.'
              : 'Every streak begins with day one.'
          }
          paused={paused}
          color={ink}
          revealAt={1.6}
          height={48}
        />
      </div>

      {/* Main Instrument Readout — Visible Immediately */}
      <div
        className="st-enter"
        style={{
          borderRadius: 20,
          backgroundColor: 'rgba(255, 255, 255, 0.04)',
          border: '1px solid rgba(255, 255, 255, 0.1)',
          padding: '24px 20px 20px',
          display: 'flex',
          flexDirection: 'column',
          gap: 18,
        }}
      >
        <div>
          <AutoFit
            text={String(streak)}
            max={124}
            min={56}
            width={300}
            lineHeight={0.88}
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
          <div
            style={{
              fontFamily: 'var(--font-display)',
              fontWeight: 600,
              fontSize: 26,
              lineHeight: '30px',
              marginTop: 6,
            }}
          >
            {streak === 1 ? 'day in a row' : 'days in a row'}
          </div>
        </div>

        {/* 12-Slot Synced Telemetry Meter */}
        <div style={{ display: 'grid', gridTemplateColumns: `repeat(${SLOTS}, 1fr)`, gap: 5 }}>
          {Array.from({ length: SLOTS }, (_, i) => {
            const active = i < litCount;
            return (
              <div
                key={i}
                style={{
                  height: 22,
                  borderRadius: 4,
                  backgroundColor: active ? accent : 'rgba(244, 241, 234, 0.1)',
                  transition: 'background-color 140ms ease',
                }}
              />
            );
          })}
        </div>
      </div>

      <div
        className="st-enter"
        style={{
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          borderTop: '1px solid rgba(255, 255, 255, 0.12)',
          paddingTop: 14,
          fontFamily: 'var(--font-mono)',
          fontSize: 11,
        }}
      >
        <span style={{ color: accent }}>
          {streak > 0 && data.streakStart
            ? `${formatShortDate(data.streakStart)} → ${formatShortDate(data.streakEnd)}`
            : `STILL TIME IN ${data.year}`}
        </span>
        <span style={{ opacity: 0.5 }}>{data.activeDays} ACTIVE DAYS</span>
      </div>
    </div>
  );
}
