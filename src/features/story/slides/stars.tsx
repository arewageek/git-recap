import { useRef } from 'react';
import { AutoFit } from '../../../components/auto-fit';
import { gsap, MOTION, useGSAP } from '../../../lib/gsap';
import { PhraseRoller } from '../components/phrase-roller';
import { useStage } from '../context';

export function StarsSlide() {
  const { data, paused, ink, accent } = useStage();
  const scopeRef = useRef<HTMLDivElement>(null);
  const countRef = useRef<HTMLSpanElement>(null);
  const tlRef = useRef<gsap.core.Timeline | null>(null);

  const stars = data.stars;

  useGSAP(
    () => {
      const counter = { val: 0 };
      const tl = gsap.timeline({ defaults: { ease: MOTION.easeOut } });

      tl.from('.star-el', { y: 16, autoAlpha: 0, duration: 0.48, stagger: 0.08 }, 0.06)
        .to(
          counter,
          {
            val: stars,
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
      <div className="star-el" style={{ display: 'flex', flexDirection: 'column', gap: 6 }}>
        <span
          style={{
            fontFamily: 'var(--font-mono)',
            fontSize: 10.5,
            fontWeight: 600,
            color: accent,
          }}
        >
          05 · TOTAL STARS · ALL TIME
        </span>
        <PhraseRoller
          phrases={['Good work leaves a mark.', 'Across your repositories:']}
          finalText="People bookmarked what you built."
          paused={paused}
          color={ink}
          revealAt={1.45}
          height={52}
        />
      </div>

      {/* Floating 2022 Editorial Stars Jar Illustration */}
      <div
        className="star-el"
        style={{ display: 'flex', justifyContent: 'center', alignItems: 'center' }}
      >
        <img
          src="/illustrations/stars.png"
          alt="Hand-inked glass jar filled with warm terracotta and butter paper stars"
          width={612}
          height={923}
          style={{ width: 176, height: 'auto', display: 'block' }}
        />
      </div>

      <div className="star-el" style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
        <div style={{ display: 'flex', alignItems: 'baseline', gap: 12 }}>
          <AutoFit
            text={stars.toLocaleString('en-US')}
            max={80}
            min={34}
            width={240}
            lineHeight={0.94}
            style={{
              fontWeight: 800,
              letterSpacing: '-0.05em',
              color: accent,
              fontVariantNumeric: 'tabular-nums',
            }}
          >
            <span ref={countRef}>0</span>
          </AutoFit>
          <span
            style={{
              fontFamily: 'var(--font-serif)',
              fontStyle: 'italic',
              fontSize: 28,
              color: ink,
            }}
          >
            stars
          </span>
        </div>

        <div
          style={{
            borderTop: '1px solid rgba(22, 35, 29, 0.12)',
            paddingTop: 12,
            fontSize: 14,
            color: '#43524B',
          }}
        >
          Collected across your public repositories.
        </div>
      </div>
    </div>
  );
}
