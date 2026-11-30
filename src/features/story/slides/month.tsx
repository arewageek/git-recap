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
      tl.from('.mo-el', { y: 16, autoAlpha: 0, duration: 0.48, stagger: 0.07 }, 0.06)
        .to(
          bars,
          {
            scaleY: 1,
            duration: 0.72,
            stagger: 0.04,
            ease: MOTION.easeOut,
          },
          1.35,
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
      <div className="mo-el" style={{ display: 'flex', flexDirection: 'column', gap: 6 }}>
        <span
          style={{
            fontFamily: 'var(--font-mono)',
            fontSize: 10.5,
            fontWeight: 600,
            color: accent,
          }}
        >
          03 · PEAK MONTH
        </span>
        <PhraseRoller
          phrases={['Every year has a breakout season.', 'Your busiest month was:']}
          finalText={
            hasActivity
              ? `${data.bestMonth.commits.toLocaleString('en-US')} commits in ${data.bestMonth.daysInMonth} days.`
              : `No peak month in ${data.year} yet.`
          }
          paused={paused}
          color={ink}
          revealAt={1.45}
          height={52}
        />

        <div style={{ marginTop: 4 }}>
          <AutoFit
            text={hasActivity ? data.bestMonth.name : 'Up next'}
            max={56}
            min={30}
            width={342}
            lineHeight={1.04}
            style={{
              fontWeight: 800,
              letterSpacing: '-0.04em',
              color: ink,
            }}
          />
        </div>
      </div>

      {/* Clean Editorial Bar Chart Card */}
      <div
        className="mo-el"
        style={{
          borderRadius: 18,
          backgroundColor: '#FAF8F4',
          border: '1px solid rgba(22, 35, 29, 0.1)',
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
            borderBottom: '1.5px solid rgba(22, 35, 29, 0.16)',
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
                  borderRadius: '5px 5px 1px 1px',
                  backgroundColor: isPeak ? accent : '#1E6B4B',
                  opacity: isPeak ? 1 : val > 0 ? 0.34 : 0.12,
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
                color: hasActivity && idx === peakIdx ? accent : '#6C7A73',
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
