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
  const maxDay = Math.max(...data.weekday, 1);

  useGSAP(
    () => {
      const rows = gsap.utils.toArray<HTMLElement>('.day-row');
      const tl = gsap.timeline({ defaults: { ease: MOTION.easeOut } });

      tl.from('.day-enter', { y: 16, autoAlpha: 0, duration: 0.45, stagger: 0.06 }, 0.06)
        .from(rows, { x: -18, autoAlpha: 0, duration: 0.36, stagger: 0.04 }, 0.22);

      const totalSteps = hasActivity ? ORDER.length + winnerRow : ORDER.length;
      for (let step = 0; step <= totalSteps; step += 1) {
        const at = 1.55 + step * 0.09;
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
        }
      }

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
      <div className="day-enter" style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
        <div
          style={{
            fontFamily: 'var(--font-mono)',
            fontSize: 10.5,
            fontWeight: 600,
            letterSpacing: '0.12em',
            color: accent,
          }}
        >
          04 // WEEKLY RHYTHM
        </div>

        <PhraseRoller
          phrases={['Scanning your weekly cadence...', 'Your strongest shipping day:']}
          finalText={
            hasActivity
              ? `${data.bestDay.commits.toLocaleString('en-US')} commits landed on ${data.bestDay.name}s.`
              : `No weekly peak recorded yet.`
          }
          paused={paused}
          color={ink}
          revealAt={1.55}
          height={48}
        />
      </div>

      {/* 7-Day Tactile Selector List */}
      <div style={{ display: 'flex', flexDirection: 'column', gap: 7 }}>
        {ORDER.map((weekdayIdx, rowIdx) => {
          const commits = data.weekday[weekdayIdx] ?? 0;
          const pct = hasActivity ? Math.max(6, (commits / maxDay) * 100) : 6;
          const isLit = rowIdx === activeRow;
          const isWinner = locked && rowIdx === winnerRow;

          return (
            <div
              key={weekdayIdx}
              className="day-row"
              style={{
                padding: '10px 14px',
                borderRadius: 12,
                backgroundColor: isWinner
                  ? '#121316'
                  : isLit
                    ? 'rgba(18, 19, 22, 0.1)'
                    : 'rgba(255, 255, 255, 0.55)',
                color: isWinner ? '#F4F1EA' : ink,
                border: isWinner
                  ? `1.5px solid ${accent}`
                  : '1px solid rgba(18, 19, 22, 0.09)',
                display: 'flex',
                alignItems: 'center',
                gap: 12,
                transition: 'background-color 140ms ease, color 140ms ease',
              }}
            >
              <span
                style={{
                  fontFamily: 'var(--font-display)',
                  fontWeight: 700,
                  fontSize: 17,
                  width: 106,
                  flexShrink: 0,
                }}
              >
                {WEEKDAYS[weekdayIdx]}
              </span>

              <div
                style={{
                  flex: 1,
                  height: 6,
                  borderRadius: 99,
                  backgroundColor: isWinner
                    ? 'rgba(244, 241, 234, 0.16)'
                    : 'rgba(18, 19, 22, 0.1)',
                  overflow: 'hidden',
                }}
              >
                <div
                  style={{
                    height: '100%',
                    width: `${pct}%`,
                    borderRadius: 99,
                    backgroundColor: isWinner ? accent : ink,
                    opacity: isWinner ? 1 : 0.45,
                  }}
                />
              </div>

              <span
                className="tabular"
                style={{
                  fontFamily: 'var(--font-mono)',
                  fontSize: 11,
                  fontWeight: 600,
                  width: 38,
                  textAlign: 'right',
                  color: isWinner ? '#C8F135' : '#646873',
                }}
              >
                {commits}
              </span>
            </div>
          );
        })}
      </div>

      <div
        className="day-enter"
        style={{
          fontFamily: 'var(--font-mono)',
          fontSize: 10.5,
          color: '#646873',
          display: 'flex',
          justifyContent: 'space-between',
        }}
      >
        <span>MON → SUN DISTRIBUTION</span>
        <span>{hasActivity ? data.bestDay.name.toUpperCase() : '—'}</span>
      </div>
    </div>
  );
}
