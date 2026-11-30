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

      tl.from('.lg-el', { y: 16, autoAlpha: 0, duration: 0.45, stagger: 0.07 }, 0.06)
        .from('.lg-row', { x: 18, autoAlpha: 0, duration: 0.4, stagger: 0.07 }, 1.35)
        .from(
          '.lg-bar',
          { scaleX: 0, transformOrigin: 'left center', duration: 0.52, stagger: 0.07 },
          1.45,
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
      <div className="lg-el" style={{ display: 'flex', flexDirection: 'column', gap: 6 }}>
        <span
          style={{
            fontFamily: 'var(--font-mono)',
            fontSize: 10.5,
            fontWeight: 600,
            color: accent,
          }}
        >
          06 · TOP LANGUAGES
        </span>
        <PhraseRoller
          phrases={['The languages you reached for most.', 'Leading your year:']}
          finalText={
            langs.length === 1
              ? 'One language carried the whole year.'
              : `${top.name} led your ${data.year} stack.`
          }
          paused={paused}
          color={ink}
          revealAt={1.45}
          height={52}
        />
      </div>

      {/* #1 Primary Language Card + #2-#5 Clean Spectrum */}
      <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
        <div
          className="lg-el"
          style={{
            padding: 20,
            borderRadius: 16,
            backgroundColor: '#16231D',
            color: '#FAF8F4',
            display: 'flex',
            flexDirection: 'column',
            gap: 14,
          }}
        >
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <span
              style={{
                fontSize: 11,
                fontWeight: 700,
                padding: '3px 9px',
                borderRadius: 99,
                backgroundColor: '#E8F0EB',
                color: '#16231D',
              }}
            >
              #1 Language
            </span>
            <span
              className="tabular"
              style={{
                fontFamily: 'var(--font-mono)',
                fontSize: 13,
                fontWeight: 600,
                color: '#F5EBD6',
              }}
            >
              {top.percent}%
            </span>
          </div>

          <AutoFit
            text={top.name}
            max={38}
            min={20}
            width={302}
            lineHeight={1.08}
            style={{ fontWeight: 800, letterSpacing: '-0.03em' }}
          />
        </div>

        {rest.length === 0 ? (
          <div className="lg-row" style={{ fontSize: 15, color: '#43524B' }}>
            Single-language focus all year. No runner-up.
          </div>
        ) : (
          <div style={{ display: 'flex', flexDirection: 'column', gap: 11 }}>
            {rest.map((lang, idx) => (
              <div key={lang.name} className="lg-row" style={{ display: 'flex', flexDirection: 'column', gap: 5 }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline', gap: 10 }}>
                  <div style={{ display: 'flex', alignItems: 'baseline', gap: 8, minWidth: 0 }}>
                    <span style={{ fontFamily: 'var(--font-mono)', fontSize: 11, color: '#6C7A73' }}>
                      0{idx + 2}
                    </span>
                    <span
                      style={{
                        fontWeight: 700,
                        fontSize: 15.5,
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
                    backgroundColor: 'rgba(22, 35, 29, 0.1)',
                    overflow: 'hidden',
                  }}
                >
                  <div
                    className="lg-bar"
                    style={{
                      height: '100%',
                      width: `${Math.max(8, lang.percent)}%`,
                      borderRadius: 99,
                      backgroundColor: idx === 0 ? '#D95D39' : accent,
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
          fontSize: 11.5,
          fontWeight: 600,
          color: '#6C7A73',
          display: 'flex',
          justifyContent: 'space-between',
        }}
      >
        <span>Top {langs.length} languages</span>
        <span>100% normalized</span>
      </div>
    </div>
  );
}
