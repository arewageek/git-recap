import { useRef } from 'react';
import { AutoFit } from '../../../components/auto-fit';
import { Heatmap } from '../../../components/heatmap';
import { gsap, MOTION, useGSAP } from '../../../lib/gsap';
import { PhraseRoller } from '../components/phrase-roller';
import { useStage } from '../context';

export function CommitsSlide() {
  const { data, paused, ink, accent } = useStage();
  const scopeRef = useRef<HTMLDivElement>(null);
  const countRef = useRef<HTMLSpanElement>(null);
  const tlRef = useRef<gsap.core.Timeline | null>(null);

  const total = data.totalCommits;

  useGSAP(
    () => {
      const counter = { val: 0 };
      const tl = gsap.timeline({ defaults: { ease: MOTION.easeOut } });

      tl.from('.cm-enter', { y: 18, autoAlpha: 0, duration: 0.48, stagger: 0.08 }, 0.08)
        .to(
          counter,
          {
            val: total,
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
      <div className="cm-enter" style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
        <div
          style={{
            fontFamily: 'var(--font-mono)',
            fontSize: 10.5,
            fontWeight: 600,
            letterSpacing: '0.12em',
            color: accent,
          }}
        >
          02 // TOTAL OUTPUT
        </div>

        <PhraseRoller
          phrases={['Every fix, feature, and merge.', 'Here is your total output:']}
          finalText={
            total === 0
              ? 'A clean slate ready for your first push.'
              : `Averaging ${data.commitsPerDay} ${data.commitsPerDay === 1 ? 'commit' : 'commits'} per day.`
          }
          paused={paused}
          color={ink}
          revealAt={1.55}
          height={48}
        />
      </div>

      {/* Tactile Output Panel */}
      <div
        className="cm-enter"
        style={{
          borderRadius: 20,
          backgroundColor: '#FFFFFF',
          border: '1px solid rgba(18, 19, 22, 0.1)',
          padding: '22px 18px 18px',
          display: 'flex',
          flexDirection: 'column',
          gap: 18,
          boxShadow: '0 12px 32px rgba(18, 19, 22, 0.06)',
        }}
      >
        <div>
          <AutoFit
            text={total.toLocaleString('en-US')}
            max={96}
            min={38}
            width={304}
            lineHeight={0.94}
            style={{
              fontFamily: 'var(--font-display)',
              fontWeight: 700,
              letterSpacing: '-0.05em',
              color: ink,
              fontVariantNumeric: 'tabular-nums',
            }}
          >
            <span ref={countRef}>0</span>
          </AutoFit>
          <div style={{ fontSize: 14, color: '#646873', marginTop: 6 }}>
            contributions across {data.year}
          </div>
        </div>

        <Heatmap
          calendar={data.calendar}
          color={accent}
          width={304}
          gap={1.5}
          radius={1.1}
        />
      </div>

      <div
        className="cm-enter"
        style={{
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          borderTop: '1px solid rgba(18, 19, 22, 0.14)',
          paddingTop: 14,
          fontFamily: 'var(--font-mono)',
          fontSize: 11,
        }}
      >
        <span
          style={{
            padding: '4px 10px',
            borderRadius: 99,
            backgroundColor: ink,
            color: '#F4F1EA',
            fontWeight: 600,
          }}
        >
          {data.rank.toUpperCase()}
        </span>
        <span style={{ color: '#646873' }}>PEAK DAY: {data.maxCommitsInADay}</span>
      </div>
    </div>
  );
}
