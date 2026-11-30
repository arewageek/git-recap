import { useRef } from 'react';
import { AutoFit } from '../../../components/auto-fit';
import { gsap, MOTION, useGSAP } from '../../../lib/gsap';
import { PhraseRoller } from '../components/phrase-roller';
import { useStage } from '../context';

const MONTH_LETTERS = ['J', 'F', 'M', 'A', 'M', 'J', 'J', 'A', 'S', 'O', 'N', 'D'];

export function MonthSlide() {
  const { data, paused, ink, accent } = useStage();
  const scopeRef = useRef<HTMLDivElement>(null);
  const tlRef = useRef<gsap.core.Timeline | null>(null);

  const hasActivity = data.bestMonth.commits > 0;
  const peakIdx = data.bestMonth.index;
  const maxVal = Math.max(...data.monthly, 1);

  useGSAP(
    () => {
      const bars = gsap.utils.toArray<HTMLElement>('.mo-bar');
      const tl = gsap.timeline({ defaults: { ease: MOTION.easeOut } });

      gsap.set(bars, { scaleY: 0, transformOrigin: 'bottom center' });

      tl.from('.mo-head', { y: 18, autoAlpha: 0, duration: 0.45 }, 0.08)
        .to(
          bars,
          {
            scaleY: 1,
            duration: 0.65,
            stagger: 0.045,
            ease: MOTION.easeOut,
          },
          4.45,
        )
        .from('.mo-name', { yPercent: 105, duration: 0.68 }, 4.95)
        .from('.mo-sub', { y: 16, autoAlpha: 0, duration: 0.48 }, 5.2);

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
      <div className="mo-head" style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
        <div
          style={{
            fontSize: 11,
            fontWeight: 600,
            letterSpacing: '0.14em',
            textTransform: 'uppercase',
            color: accent,
          }}
        >
          03 · PEAK MONTH
        </div>

        <PhraseRoller
          phrases={[
            'Every builder has a season.',
            'A stretch when everything clicked.',
            "Here's when you peaked.",
          ]}
          finalText={
            hasActivity
              ? 'Your highest output landed in'
              : `No peak month recorded in ${data.year} yet.`
          }
          paused={paused}
          color={ink}
          revealAt={4.5}
          height={72}
        />

        <div style={{ overflow: 'hidden', marginTop: 6 }}>
          <div className="mo-name">
            <AutoFit
              text={hasActivity ? data.bestMonth.name : 'Up next.'}
              max={76}
              min={34}
              width={338}
              lineHeight={0.96}
              style={{
                fontFamily: 'var(--font-display)',
                fontWeight: 800,
                letterSpacing: '-0.05em',
                color: ink,
              }}
            />
          </div>
        </div>

        <div
          className="mo-sub"
          style={{
            fontSize: 13,
            lineHeight: '20px',
            opacity: 0.78,
          }}
        >
          {hasActivity
            ? `${data.bestMonth.commits.toLocaleString('en-US')} commits across ${data.bestMonth.daysInMonth} days.`
            : 'Any month can be the breakout one.'}
        </div>
      </div>

      {/* 12-Column Architectural Elevation Chart */}
      <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
        <div
          style={{
            height: 224,
            display: 'grid',
            gridTemplateColumns: 'repeat(12, 1fr)',
            gap: 6,
            alignItems: 'end',
            borderBottom: `1.5px solid ${ink}`,
            paddingBottom: 6,
          }}
        >
          {data.monthly.map((val, idx) => {
            const isPeak = hasActivity && idx === peakIdx;
            const heightPct = hasActivity ? Math.max(8, (val / maxVal) * 100) : 10;
            return (
              <div
                key={idx}
                className="mo-bar"
                style={{
                  height: `${heightPct}%`,
                  borderRadius: '4px 4px 1px 1px',
                  backgroundColor: isPeak ? accent : ink,
                  opacity: isPeak ? 1 : val > 0 ? 0.28 : 0.1,
                  position: 'relative',
                }}
              >
                {isPeak && (
                  <span
                    style={{
                      position: 'absolute',
                      top: -22,
                      left: '50%',
                      transform: 'translateX(-50%)',
                      fontSize: 9,
                      fontWeight: 700,
                      color: accent,
                      whiteSpace: 'nowrap',
                    }}
                  >
                    MAX
                  </span>
                )}
              </div>
            );
          })}
        </div>

        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(12, 1fr)',
            gap: 6,
            textAlign: 'center',
            fontSize: 10,
            fontWeight: 600,
            opacity: 0.72,
          }}
        >
          {MONTH_LETTERS.map((letter, idx) => (
            <span
              key={idx}
              style={{
                color: hasActivity && idx === peakIdx ? accent : ink,
                fontWeight: hasActivity && idx === peakIdx ? 700 : 500,
              }}
            >
              {letter}
            </span>
          ))}
        </div>
      </div>
    </div>
  );
}
