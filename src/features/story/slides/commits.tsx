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

      tl.from('.cm-el', { y: 18, autoAlpha: 0, duration: 0.48, stagger: 0.08 }, 0.06)
        .to(
          counter,
          {
            val: total,
            duration: 1.5,
            ease: 'expo.out',
            snap: { val: 1 },
            onUpdate: () => {
              if (countRef.current) {
                countRef.current.textContent = counter.val.toLocaleString('en-US');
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
      <div className="cm-el" style={{ display: 'flex', flexDirection: 'column', gap: 6 }}>
        <span
          style={{
            fontFamily: 'var(--font-mono)',
            fontSize: 10.5,
            fontWeight: 600,
            color: '#F5EBD6',
          }}
        >
          02 · TOTAL COMMITS
        </span>
        <PhraseRoller
          phrases={['Small pushes turn into big years.', 'All of them, counted:']}
          finalText={
            total === 0
              ? 'A clean canvas waiting for your first commit.'
              : `About ${data.commitsPerDay} ${data.commitsPerDay === 1 ? 'commit' : 'commits'} every day.`
          }
          paused={paused}
          color={ink}
          revealAt={1.45}
          height={52}
        />
      </div>

      {/* Main Dark-Ink Readout + Warm Heatmap */}
      <div
        className="cm-el"
        style={{
          padding: '22px 18px 18px',
          borderRadius: 18,
          backgroundColor: 'rgba(250, 248, 244, 0.06)',
          border: '1px solid rgba(250, 248, 244, 0.14)',
          display: 'flex',
          flexDirection: 'column',
          gap: 18,
        }}
      >
        <div>
          <AutoFit
            text={total.toLocaleString('en-US')}
            max={88}
            min={36}
            width={304}
            lineHeight={0.95}
            style={{
              fontWeight: 800,
              letterSpacing: '-0.05em',
              color: '#FAF8F4',
              fontVariantNumeric: 'tabular-nums',
            }}
          >
            <span ref={countRef}>0</span>
          </AutoFit>
          <div style={{ fontSize: 14, color: 'rgba(250, 248, 244, 0.68)', marginTop: 6 }}>
            contributions across {data.year}
          </div>
        </div>

        <Heatmap
          calendar={data.calendar}
          color="#E8F0EB"
          width={304}
          gap={1.5}
          radius={1.1}
        />
      </div>

      <div
        className="cm-el"
        style={{
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          borderTop: '1px solid rgba(250, 248, 244, 0.14)',
          paddingTop: 14,
          fontSize: 12,
          fontWeight: 600,
        }}
      >
        <span
          style={{
            padding: '4px 10px',
            borderRadius: 99,
            backgroundColor: accent,
            color: '#FAF8F4',
          }}
        >
          {data.rank} of devs
        </span>
        <span style={{ color: 'rgba(250, 248, 244, 0.7)' }}>
          Peak day: {data.maxCommitsInADay}
        </span>
      </div>
    </div>
  );
}
