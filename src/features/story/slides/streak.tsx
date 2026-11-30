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

      tl.from('.st-head', { y: 18, autoAlpha: 0, duration: 0.45 }, 0.08)
        .from('.st-reveal', { y: 36, autoAlpha: 0, duration: 0.6, stagger: 0.08 }, 4.55)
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
          4.6,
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
        padding: '96px 26px 38px',
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'space-between',
      }}
    >
      <div className="st-head" style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
        <div
          style={{
            fontSize: 11,
            fontWeight: 600,
            letterSpacing: '0.14em',
            textTransform: 'uppercase',
            color: accent,
          }}
        >
          01 · LONGEST STREAK
        </div>

        <PhraseRoller
          phrases={[
            'Consistency is quiet work.',
            'Showing up day after day.',
            'Here is your longest run.',
          ]}
          finalText={
            streak > 0
              ? "You didn't miss a single day for"
              : 'Every streak starts with one commit.'
          }
          paused={paused}
          color={ink}
          revealAt={4.5}
          height={76}
        />
      </div>

      {/* Giant Counter + Punch-Card Strip */}
      <div style={{ display: 'flex', flexDirection: 'column', gap: 22 }}>
        <div className="st-reveal">
          <AutoFit
            text={String(streak)}
            max={178}
            min={72}
            width={338}
            lineHeight={0.86}
            style={{
              fontFamily: 'var(--font-display)',
              fontWeight: 800,
              letterSpacing: '-0.06em',
              color: accent,
              fontVariantNumeric: 'tabular-nums',
            }}
          >
            <span ref={countRef}>0</span>
          </AutoFit>
          <div
            style={{
              fontFamily: 'var(--font-serif)',
              fontStyle: 'italic',
              fontSize: 42,
              lineHeight: '44px',
              marginTop: 6,
            }}
          >
            {streak === 1 ? 'day straight.' : 'days straight.'}
          </div>
        </div>

        {/* Punch-Card 12-Slot Telemetry Strip */}
        <div
          className="st-reveal"
          style={{
            display: 'grid',
            gridTemplateColumns: `repeat(${SLOTS}, 1fr)`,
            gap: 5,
            padding: '10px 0',
            borderTop: '1px solid rgba(243, 239, 230, 0.2)',
            borderBottom: '1px solid rgba(243, 239, 230, 0.2)',
          }}
        >
          {Array.from({ length: SLOTS }, (_, i) => {
            const active = i < litCount;
            return (
              <div
                key={i}
                style={{
                  height: 24,
                  borderRadius: 3,
                  backgroundColor: active
                    ? accent
                    : 'rgba(243, 239, 230, 0.12)',
                  transition: 'background-color 140ms ease-out',
                }}
              />
            );
          })}
        </div>
      </div>

      {/* Date Range Footer */}
      <div
        className="st-reveal"
        style={{
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'flex-end',
          fontSize: 11,
          letterSpacing: '0.08em',
          textTransform: 'uppercase',
          opacity: 0.82,
        }}
      >
        <div>
          {streak > 0 && data.streakStart ? (
            <>
              <div style={{ color: accent, fontWeight: 600 }}>
                {formatShortDate(data.streakStart)} → {formatShortDate(data.streakEnd)}
              </div>
              <div style={{ marginTop: 4, opacity: 0.7 }}>
                BEST RUN OF {data.year}
              </div>
            </>
          ) : (
            <div>STILL TIME IN {data.year}</div>
          )}
        </div>
        <div style={{ opacity: 0.55 }}>PUNCH // 01</div>
      </div>
    </div>
  );
}
