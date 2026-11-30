import { useRef } from 'react';
import { AutoFit } from '../../../components/auto-fit';
import { gsap, MOTION, useGSAP } from '../../../lib/gsap';
import { PhraseRoller } from '../components/phrase-roller';
import { useStage } from '../context';

export function LanguagesSlide() {
  const { data, paused, ink, accent } = useStage();
  const scopeRef = useRef<HTMLDivElement>(null);
  const tlRef = useRef<gsap.core.Timeline | null>(null);

  const langs = data.languages.slice(0, 5);
  const top = langs[0];
  const rest = langs.slice(1);

  useGSAP(
    () => {
      const tl = gsap.timeline({ defaults: { ease: MOTION.easeOut } });

      tl.from('.lg-enter', { y: 18, autoAlpha: 0, duration: 0.45, stagger: 0.07 }, 0.06)
        .from('.lg-row', { x: 24, autoAlpha: 0, duration: 0.42, stagger: 0.07 }, 1.45)
        .from(
          '.lg-bar',
          { scaleX: 0, transformOrigin: 'left center', duration: 0.55, stagger: 0.07 },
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

  if (!top) return null;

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
      <div className="lg-enter" style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
        <div
          style={{
            fontFamily: 'var(--font-mono)',
            fontSize: 10.5,
            fontWeight: 600,
            letterSpacing: '0.12em',
            color: accent,
          }}
        >
          06 // TOP LANGUAGES
        </div>

        <PhraseRoller
          phrases={['Your tools of choice this year.', 'Leading your repositories:']}
          finalText={
            langs.length === 1
              ? 'One language carried the whole year.'
              : `${top.name} led your ${data.year} stack.`
          }
          paused={paused}
          color={ink}
          revealAt={1.45}
          height={48}
        />
      </div>

      {/* #1 Hero Card + #2-#5 Ranked Spectrum */}
      <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
        <div
          className="lg-enter"
          style={{
            padding: '20px 20px',
            borderRadius: 18,
            backgroundColor: '#121316',
            color: '#F4F1EA',
            display: 'flex',
            flexDirection: 'column',
            gap: 14,
            boxShadow: '0 14px 34px rgba(18, 19, 22, 0.14)',
          }}
        >
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <span
              style={{
                fontFamily: 'var(--font-mono)',
                fontSize: 11,
                fontWeight: 700,
                padding: '3px 8px',
                borderRadius: 6,
                backgroundColor: '#C8F135',
                color: '#121316',
              }}
            >
              #1 MOST USED
            </span>
            <span
              className="tabular"
              style={{
                fontFamily: 'var(--font-mono)',
                fontSize: 13,
                fontWeight: 700,
                color: '#C8F135',
              }}
            >
              {top.percent}%
            </span>
          </div>

          <AutoFit
            text={top.name}
            max={40}
            min={20}
            width={302}
            lineHeight={1.05}
            style={{
              fontFamily: 'var(--font-display)',
              fontWeight: 700,
              letterSpacing: '-0.03em',
            }}
          />
        </div>

        {rest.length === 0 ? (
          <div className="lg-row" style={{ fontSize: 15, color: '#646873' }}>
            Single-language focus all year. No runner-up.
          </div>
        ) : (
          <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
            {rest.map((lang, idx) => (
              <div key={lang.name} className="lg-row" style={{ display: 'flex', flexDirection: 'column', gap: 5 }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline', gap: 10 }}>
                  <div style={{ display: 'flex', alignItems: 'baseline', gap: 8, minWidth: 0 }}>
                    <span style={{ fontFamily: 'var(--font-mono)', fontSize: 11, color: '#646873' }}>
                      0{idx + 2}
                    </span>
                    <span
                      style={{
                        fontFamily: 'var(--font-display)',
                        fontWeight: 600,
                        fontSize: 16,
                        whiteSpace: 'nowrap',
                        overflow: 'hidden',
                        textOverflow: 'ellipsis',
                      }}
                    >
                      {lang.name}
                    </span>
                  </div>
                  <span className="tabular" style={{ fontFamily: 'var(--font-mono)', fontSize: 12, fontWeight: 600 }}>
                    {lang.percent}%
                  </span>
                </div>

                <div
                  style={{
                    height: 5,
                    borderRadius: 99,
                    backgroundColor: 'rgba(18, 19, 22, 0.1)',
                    overflow: 'hidden',
                  }}
                >
                  <div
                    className="lg-bar"
                    style={{
                      height: '100%',
                      width: `${Math.max(8, lang.percent)}%`,
                      borderRadius: 99,
                      backgroundColor: idx === 0 ? accent : ink,
                    }}
                  />
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      <div
        style={{
          fontFamily: 'var(--font-mono)',
          fontSize: 10,
          color: '#646873',
          display: 'flex',
          justifyContent: 'space-between',
        }}
      >
        <span>NORMALIZED STACK</span>
        <span>100% TOTAL</span>
      </div>
    </div>
  );
}
