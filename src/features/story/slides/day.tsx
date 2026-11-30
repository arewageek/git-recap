import { useRef, useState } from 'react';
import { WEEKDAYS } from '../../../lib/derive';
import { gsap, MOTION, useGSAP } from '../../../lib/gsap';
import { PhraseRoller } from '../components/phrase-roller';
import { useStage } from '../context';

const ORDER = [1, 2, 3, 4, 5, 6, 0];

export function DaySlide() {
  const { data, paused, ink, accent } = useStage();
  const scopeRef = useRef<HTMLDivElement>(null);
  const tlRef = useRef<gsap.core.Timeline | null>(null);
  const [activeRow, setActiveRow] = useState<number>(-1);
  const [locked, setLocked] = useState(false);

  const hasActivity = data.bestDay.commits > 0;
  const winnerRow = hasActivity ? ORDER.indexOf(data.bestDay.index) : -1;

  useGSAP(
    () => {
      const rows = gsap.utils.toArray<HTMLElement>('.day-row');
      const tl = gsap.timeline({ defaults: { ease: MOTION.easeOut } });

      tl.from('.day-head', { y: 18, autoAlpha: 0, duration: 0.45 }, 0.08).from(
        rows,
        { x: -24, autoAlpha: 0, duration: 0.42, stagger: 0.045 },
        0.35,
      );

      // Mechanical index scan across Mon -> Sun, then lock on winner
      const totalSteps = hasActivity ? ORDER.length + winnerRow : ORDER.length;
      for (let step = 0; step <= totalSteps; step += 1) {
        const at = 4.55 + step * 0.095;
        if (step < totalSteps) {
          tl.call(() => setActiveRow(step % ORDER.length), [], at);
        } else if (hasActivity) {
          tl.call(
            () => {
              setActiveRow(winnerRow);
              setLocked(true);
            },
            [],
            at,
          );
          if (rows[winnerRow]) {
            tl.to(
              rows[winnerRow],
              { scale: 1.07, x: 8, duration: 0.45, ease: MOTION.easeSnap },
              at,
            );
          }
        }
      }

      tl.from('.day-foot', { y: 16, autoAlpha: 0, duration: 0.48 }, 4.55 + totalSteps * 0.095 + 0.15);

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
      <div className="day-head" style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
        <div
          style={{
            fontSize: 11,
            fontWeight: 600,
            letterSpacing: '0.14em',
            textTransform: 'uppercase',
            color: accent,
          }}
        >
          04 · PEAK DAY OF WEEK
        </div>

        <PhraseRoller
          phrases={[
            'We mapped your weekly rhythm.',
            'One day stood out clearly.',
            'Your favorite day to ship.',
          ]}
          finalText={
            hasActivity
              ? 'One weekday carried the momentum.'
              : 'No favorite weekday recorded yet.'
          }
          paused={paused}
          color={ink}
          revealAt={4.5}
          height={72}
        />
      </div>

      {/* 7-Day Mechanical Index Dial */}
      <div style={{ display: 'flex', flexDirection: 'column', gap: 4 }}>
        {ORDER.map((weekdayIdx, rowIdx) => {
          const isLit = rowIdx === activeRow;
          const isWinner = locked && rowIdx === winnerRow;
          const isWeekend = weekdayIdx === 0 || weekdayIdx === 6;

          return (
            <div
              key={weekdayIdx}
              className="day-row"
              style={{
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                transformOrigin: 'left center',
                padding: '3px 0',
                borderBottom: isWinner
                  ? `1.5px solid ${accent}`
                  : '1px solid rgba(17, 17, 16, 0.1)',
              }}
            >
              <span
                style={{
                  fontFamily: 'var(--font-display)',
                  fontWeight: 800,
                  fontSize: isWinner ? 42 : 34,
                  lineHeight: isWinner ? '42px' : '36px',
                  letterSpacing: '-0.04em',
                  color: isWinner ? accent : isLit ? ink : 'transparent',
                  WebkitTextStroke:
                    isWinner || isLit
                      ? '0px transparent'
                      : `1.25px ${isWeekend ? 'rgba(17,17,16,0.3)' : 'rgba(17,17,16,0.72)'}`,
                  transition: 'color 120ms ease, font-size 220ms ease',
                }}
              >
                {WEEKDAYS[weekdayIdx]}
              </span>
              {isWinner && (
                <span
                  style={{
                    fontSize: 10,
                    fontWeight: 700,
                    letterSpacing: '0.1em',
                    textTransform: 'uppercase',
                    padding: '4px 8px',
                    borderRadius: 4,
                    backgroundColor: accent,
                    color: '#F3EFE6',
                  }}
                >
                  PEAK
                </span>
              )}
            </div>
          );
        })}
      </div>

      <div
        className="day-foot"
        style={{
          fontSize: 14,
          lineHeight: '21px',
          maxWidth: 290,
          opacity: 0.85,
        }}
      >
        {hasActivity
          ? `${data.bestDay.commits.toLocaleString('en-US')} commits landed on ${data.bestDay.name}s. That's when you're in flow.`
          : `No commits logged in ${data.year} yet. Any day can be the first.`}
      </div>
    </div>
  );
}
