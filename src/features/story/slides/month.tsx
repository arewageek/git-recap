import { useRef } from 'react';
import { AutoFit } from '../../../components/auto-fit';
import { gsap, MOTION, useGSAP } from '../../../lib/gsap';
import { PhraseRoller } from '../components/phrase-roller';
import { useStage } from '../context';

const MONTHS_SHORT = ['J', 'F', 'M', 'A', 'M', 'J', 'J', 'A', 'S', 'O', 'N', 'D'];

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
      gsap.set(bars, { scaleY: 0.12, transformOrigin: 'bottom center' });

      const tl = gsap.timeline({ defaults: { ease: MOTION.easeOut } });
      tl.from('.mo-enter', { y: 18, autoAlpha: 0, duration: 0.45, stagger: 0.07 }, 0.06)
        .to(
          bars,
          {
            scaleY: 1,
            duration: 0.72,
            stagger: 0.04,
            ease: MOTION.easeOut,
          },
          1.45,
        )
        .from('.mo-winner', { y: 18, autoAlpha: 0, duration: 0.5 }, 1.7);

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
          'radial-gradient(120% 50% at 50% 85%, rgba(16, 185, 129, 0.14) 0%, transparent 65%), #131614',
      }}
    >
      <div className="mo-enter" style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
        <div
          style={{
            fontFamily: 'var(--font-mono)',
            fontSize: 10.5,
            fontWeight: 600,
            letterSpacing: '0.12em',
            color: accent,
          }}
        >
          03 // PEAK SEASON
        </div>

        <PhraseRoller
          phrases={['Every year has a high-water mark.', 'Your biggest month was:']}
          finalText={
            hasActivity
              ? `${data.bestMonth.commits.toLocaleString('en-US')} commits across ${data.bestMonth.daysInMonth} days.`
              : `No peak month in ${data.year} yet.`
          }
          paused={paused}
          color={ink}
          revealAt={1.55}
          height={48}
        />

        <div className="mo-winner" style={{ marginTop: 4 }}>
          <AutoFit
            text={hasActivity ? data.bestMonth.name : 'Up next'}
            max={60}
            min={30}
            width={342}
            lineHeight={1.0}
            style={{
              fontFamily: 'var(--font-display)',
              fontWeight: 700,
              letterSpacing: '-0.04em',
              color: accent,
            }}
          />
        </div>
      </div>

      {/* 12-Month Equalizer Skyline */}
      <div
        className="mo-enter"
        style={{
          borderRadius: 18,
          backgroundColor: 'rgba(255, 255, 255, 0.04)',
          border: '1px solid rgba(255, 255, 255, 0.09)',
          padding: '22px 16px 14px',
          display: 'flex',
          flexDirection: 'column',
          gap: 10,
        }}
      >
        <div
          style={{
            height: 210,
            display: 'grid',
            gridTemplateColumns: 'repeat(12, 1fr)',
            gap: 6,
            alignItems: 'end',
            borderBottom: '1px solid rgba(244, 241, 234, 0.16)',
            paddingBottom: 6,
          }}
        >
          {data.monthly.map((val, idx) => {
            const isPeak = hasActivity && idx === peakIdx;
            const pct = hasActivity ? Math.max(8, (val / maxVal) * 100) : 10;
            return (
              <div
                key={idx}
                className="mo-bar"
                style={{
                  height: `${pct}%`,
                  borderRadius: '4px 4px 1px 1px',
                  backgroundColor: isPeak ? accent : 'rgba(244, 241, 234, 0.25)',
                }}
              />
            );
          })}
        </div>

        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(12, 1fr)',
            gap: 6,
            textAlign: 'center',
            fontFamily: 'var(--font-mono)',
            fontSize: 10,
          }}
        >
          {MONTHS_SHORT.map((letter, idx) => (
            <span
              key={idx}
              style={{
                color: hasActivity && idx === peakIdx ? accent : 'rgba(244, 241, 234, 0.5)',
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
