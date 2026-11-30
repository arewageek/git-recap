import { useRef } from 'react';
import { AutoFit } from '../../../components/auto-fit';
import { gsap, MOTION, useGSAP } from '../../../lib/gsap';
import { PhraseRoller } from '../components/phrase-roller';
import { useStage } from '../context';

const STAR_PATH =
  'M50 0 C54 34 66 46 100 50 C66 54 54 66 50 100 C46 66 34 54 0 50 C34 46 46 34 50 0 Z';

const SPARKS = Array.from({ length: 14 }, (_, i) => {
  const angle = (i * 137.5 * Math.PI) / 180;
  return {
    id: i,
    tx: Math.cos(angle) * (105 + (i % 3) * 32),
    ty: Math.sin(angle) * (76 + (i % 4) * 24),
    size: 12 + (i % 3) * 6,
    color: i % 3 === 0 ? '#D9F94E' : i % 3 === 1 ? '#E83F25' : '#F3EFE6',
  };
});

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

      gsap.to('.twinkle-star', {
        scale: 0.82,
        rotation: 12,
        duration: 1.9,
        repeat: -1,
        yoyo: true,
        ease: 'sine.inOut',
        stagger: 0.35,
      });

      gsap.set('.spark-star', { scale: 0, autoAlpha: 0, x: 0, y: 0 });

      tl.from('.star-head', { y: 18, autoAlpha: 0, duration: 0.45 }, 0.08)
        .from('.star-reveal', { y: 36, autoAlpha: 0, duration: 0.6, stagger: 0.1 }, 4.55)
        .to(
          counter,
          {
            val: stars,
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
        )
        .to(
          '.spark-star',
          {
            x: (i) => SPARKS[i].tx,
            y: (i) => SPARKS[i].ty,
            scale: 1.15,
            rotation: 90,
            autoAlpha: 1,
            duration: 0.72,
            ease: 'expo.out',
            stagger: 0.03,
          },
          4.75,
        )
        .to(
          '.spark-star',
          {
            scale: 0,
            autoAlpha: 0,
            duration: 0.45,
            ease: 'power2.in',
            stagger: 0.02,
          },
          5.35,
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
        padding: '96px 26px 38px',
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'space-between',
        overflow: 'hidden',
      }}
    >
      {/* Ambient twinkling typographic stars */}
      <svg
        className="twinkle-star"
        width="74"
        height="74"
        viewBox="0 0 100 100"
        aria-hidden="true"
        style={{ position: 'absolute', right: 24, top: 148, opacity: 0.9 }}
      >
        <path d={STAR_PATH} fill={accent} />
      </svg>
      <svg
        className="twinkle-star"
        width="26"
        height="26"
        viewBox="0 0 100 100"
        aria-hidden="true"
        style={{ position: 'absolute', right: 112, top: 214, opacity: 0.65 }}
      >
        <path d={STAR_PATH} fill="#E83F25" />
      </svg>
      <svg
        className="twinkle-star"
        width="34"
        height="34"
        viewBox="0 0 100 100"
        aria-hidden="true"
        style={{ position: 'absolute', left: 32, bottom: 158, opacity: 0.5 }}
      >
        <path d={STAR_PATH} fill={ink} />
      </svg>

      <div className="star-head" style={{ position: 'relative', zIndex: 2, display: 'flex', flexDirection: 'column', gap: 12 }}>
        <div
          style={{
            fontSize: 11,
            fontWeight: 600,
            letterSpacing: '0.14em',
            textTransform: 'uppercase',
            color: accent,
          }}
        >
          05 · TOTAL STARS · ALL TIME
        </div>

        <PhraseRoller
          phrases={[
            'Good work leaves a mark.',
            'People bookmarked what you built.',
            'And kept coming back.',
          ]}
          finalText="Your repositories earned"
          paused={paused}
          color={ink}
          revealAt={4.5}
          height={72}
        />
      </div>

      {/* Star Counter + Golden-Angle Particle Burst */}
      <div
        className="star-reveal"
        style={{ position: 'relative', zIndex: 2, padding: '16px 0' }}
      >
        <div
          aria-hidden="true"
          style={{
            position: 'absolute',
            left: '50%',
            top: '50%',
            pointerEvents: 'none',
          }}
        >
          {SPARKS.map((spark) => (
            <svg
              key={spark.id}
              className="spark-star"
              width={spark.size}
              height={spark.size}
              viewBox="0 0 100 100"
              style={{
                position: 'absolute',
                left: -spark.size / 2,
                top: -spark.size / 2,
              }}
            >
              <path d={STAR_PATH} fill={spark.color} />
            </svg>
          ))}
        </div>

        <AutoFit
          text={stars.toLocaleString('en-US')}
          max={142}
          min={48}
          width={338}
          lineHeight={0.9}
          style={{
            fontFamily: 'var(--font-display)',
            fontWeight: 800,
            letterSpacing: '-0.06em',
            color: accent,
            fontVariantNumeric: 'tabular-nums',
          }}
        >
          <span ref={countRef}>0</span>
        </AutoFit>
      </div>

      <div
        className="star-reveal"
        style={{
          position: 'relative',
          zIndex: 2,
          borderTop: '1px solid rgba(243, 239, 230, 0.2)',
          paddingTop: 14,
          fontFamily: 'var(--font-serif)',
          fontStyle: 'italic',
          fontSize: 30,
          lineHeight: '34px',
        }}
      >
        You didn&apos;t just ship code. People starred it.
      </div>
    </div>
  );
}
