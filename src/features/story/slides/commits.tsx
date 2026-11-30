import { useRef } from 'react';
import { AutoFit } from '../../../components/auto-fit';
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

      gsap.to('.ribbon-a', {
        xPercent: -33.33,
        duration: 16,
        repeat: -1,
        ease: 'none',
      });
      gsap.fromTo(
        '.ribbon-b',
        { xPercent: -33.33 },
        { xPercent: 0, duration: 18, repeat: -1, ease: 'none' },
      );

      tl.from('.cm-head', { y: 18, autoAlpha: 0, duration: 0.45 }, 0.08)
        .from('.cm-reveal', { y: 40, autoAlpha: 0, duration: 0.62, stagger: 0.1 }, 4.55)
        .to(
          counter,
          {
            val: total,
            duration: 1.65,
            ease: 'expo.out',
            snap: { val: 1 },
            onUpdate: () => {
              if (countRef.current) {
                countRef.current.textContent = counter.val.toLocaleString('en-US');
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

  const finalLine =
    total === 0
      ? 'A clean slate. The first commit is always the hardest.'
      : `That averages ${data.commitsPerDay} ${data.commitsPerDay === 1 ? 'commit' : 'commits'} every single day.`;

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
        overflow: 'hidden',
      }}
    >
      {/* Background diagonal press-tape texture */}
      <div
        aria-hidden="true"
        style={{
          position: 'absolute',
          left: -90,
          right: -90,
          top: 190,
          transform: 'rotate(-7deg)',
          opacity: 0.12,
          pointerEvents: 'none',
          display: 'flex',
          flexDirection: 'column',
          gap: 4,
        }}
      >
        <div
          className="ribbon-a"
          style={{
            fontFamily: 'var(--font-display)',
            fontWeight: 800,
            fontSize: 54,
            lineHeight: '52px',
            whiteSpace: 'nowrap',
            color: 'transparent',
            WebkitTextStroke: `1.5px ${ink}`,
          }}
        >
          {'GIT COMMIT · SHIP · '.repeat(8)}
        </div>
        <div
          className="ribbon-b"
          style={{
            fontFamily: 'var(--font-display)',
            fontWeight: 800,
            fontSize: 54,
            lineHeight: '52px',
            whiteSpace: 'nowrap',
            color: 'transparent',
            WebkitTextStroke: `1.5px ${ink}`,
          }}
        >
          {'PUSH · MERGE · BUILD · '.repeat(8)}
        </div>
      </div>

      <div className="cm-head" style={{ position: 'relative', zIndex: 2, display: 'flex', flexDirection: 'column', gap: 12 }}>
        <div
          style={{
            fontSize: 11,
            fontWeight: 600,
            letterSpacing: '0.14em',
            textTransform: 'uppercase',
            color: accent,
          }}
        >
          02 · TOTAL COMMITS
        </div>

        <PhraseRoller
          phrases={[
            'Lines written, bugs chased.',
            'Late nights and clean merges.',
            'Every single push, counted.',
          ]}
          finalText={finalLine}
          paused={paused}
          color={ink}
          revealAt={4.5}
          height={82}
        />
      </div>

      {/* Main Commit Figure */}
      <div className="cm-reveal" style={{ position: 'relative', zIndex: 2 }}>
        <div
          style={{
            fontSize: 10,
            letterSpacing: '0.14em',
            textTransform: 'uppercase',
            opacity: 0.65,
            marginBottom: 6,
          }}
        >
          PRESS OUTPUT // {data.year}
        </div>
        <AutoFit
          text={total.toLocaleString('en-US')}
          max={118}
          min={44}
          width={338}
          lineHeight={0.92}
          style={{
            fontFamily: 'var(--font-display)',
            fontWeight: 800,
            letterSpacing: '-0.06em',
            color: ink,
            fontVariantNumeric: 'tabular-nums',
          }}
        >
          <span ref={countRef}>0</span>
        </AutoFit>
      </div>

      {/* Footer */}
      <div
        className="cm-reveal"
        style={{
          position: 'relative',
          zIndex: 2,
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'flex-end',
          borderTop: `1px solid ${ink}`,
          paddingTop: 14,
          fontSize: 11,
          letterSpacing: '0.08em',
          textTransform: 'uppercase',
        }}
      >
        <div>
          <span
            style={{
              display: 'inline-block',
              padding: '3px 9px',
              backgroundColor: ink,
              color: '#F3EFE6',
              borderRadius: 4,
              fontWeight: 600,
            }}
          >
            {data.rank} OF DEVS
          </span>
        </div>
        <div style={{ textAlign: 'right', opacity: 0.78 }}>
          {data.activeDays} ACTIVE DAYS
        </div>
      </div>
    </div>
  );
}
