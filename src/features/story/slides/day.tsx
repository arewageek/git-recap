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

      tl.from('.day-el', { y: 16, autoAlpha: 0, duration: 0.45, stagger: 0.06 }, 0.06)
        .from(rows, { y: 12, autoAlpha: 0, duration: 0.36, stagger: 0.04 }, 0.2);

      const totalSteps = hasActivity ? ORDER.length + winnerRow : ORDER.length;
      for (let step = 0; step <= totalSteps; step += 1) {
        const at = 1.45 + step * 0.085;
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
      <div className="day-el" style={{ display: 'flex', flexDirection: 'column', gap: 6 }}>
        <span
          style={{
            fontFamily: 'var(--font-mono)',
            fontSize: 10.5,
            fontWeight: 600,
            color: accent,
          }}
        >
          04 · WEEKLY RHYTHM
        </span>
        <PhraseRoller
          phrases={['Every developer has a favorite day.', 'Your strongest day to ship:']}
          finalText={
            hasActivity
              ? `${data.bestDay.commits.toLocaleString('en-US')} commits landed on ${data.bestDay.name}s.`
              : `No favorite weekday recorded yet.`
          }
          paused={paused}
          color={ink}
          revealAt={1.45}
          height={52}
        />
      </div>

      <div style={{ display: 'flex', flexDirection: 'column', gap: 7 }}>
        {ORDER.map((weekdayIdx, rowIdx) => {
          const commits = data.weekday[weekdayIdx] ?? 0;
          const pct = hasActivity ? Math.max(8, (commits / maxDay) * 100) : 8;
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
                  ? '#1E6B4B'
                  : isLit
                    ? '#FAF8F4'
                    : 'rgba(250, 248, 244, 0.72)',
                color: isWinner ? '#FAF8F4' : ink,
                border: isWinner
                  ? '1.5px solid #1E6B4B'
                  : '1px solid rgba(22, 35, 29, 0.09)',
                display: 'flex',
                alignItems: 'center',
                gap: 12,
                transition: 'background-color 140ms ease, color 140ms ease',
              }}
            >
              <span style={{ fontWeight: 700, fontSize: 15, width: 102, flexShrink: 0 }}>
                {WEEKDAYS[weekdayIdx]}
              </span>

              <div
                style={{
                  flex: 1,
                  height: 6,
                  borderRadius: 99,
                  backgroundColor: isWinner
                    ? 'rgba(250, 248, 244, 0.22)'
                    : 'rgba(22, 35, 29, 0.1)',
                  overflow: 'hidden',
                }}
              >
                <div
                  style={{
                    height: '100%',
                    width: `${pct}%`,
                    borderRadius: 99,
                    backgroundColor: isWinner ? '#F5EBD6' : accent,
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
                  color: isWinner ? '#F5EBD6' : '#6C7A73',
                }}
              >
                {commits}
              </span>
            </div>
          );
        })}
      </div>

      <div
        className="day-el"
        style={{
          display: 'flex',
          justifyContent: 'space-between',
          fontSize: 12,
          fontWeight: 600,
          color: '#43524B',
        }}
      >
        <span>Monday to Sunday</span>
        <span style={{ color: accent }}>{hasActivity ? data.bestDay.name : '—'}</span>
      </div>
    </div>
  );
}
