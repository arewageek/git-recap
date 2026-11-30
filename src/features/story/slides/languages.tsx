import { useRef } from 'react';
import { AutoFit } from '../../../components/auto-fit';
import { gsap, MOTION, useGSAP } from '../../../lib/gsap';
import { PhraseRoller } from '../components/phrase-roller';
import { useStage } from '../context';

const WORDS = ['', 'one', 'two', 'three', 'four', 'five'];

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

      gsap.set('.lang-hero', {
        rotationX: 72,
        transformPerspective: 900,
        transformOrigin: '50% 100%',
        autoAlpha: 0,
      });

      tl.from('.lang-head', { y: 18, autoAlpha: 0, duration: 0.45 }, 0.08)
        .to(
          '.lang-hero',
          {
            rotationX: 0,
            autoAlpha: 1,
            duration: 0.72,
            ease: MOTION.easeSnap,
          },
          4.55,
        )
        .from(
          '.lang-row',
          {
            x: 48,
            autoAlpha: 0,
            duration: 0.48,
            stagger: 0.08,
          },
          4.95,
        )
        .from(
          '.lang-bar',
          {
            scaleX: 0,
            transformOrigin: 'left center',
            duration: 0.56,
            stagger: 0.08,
          },
          5.1,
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
        padding: '96px 26px 38px',
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'space-between',
      }}
    >
      <div className="lang-head" style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
        <div
          style={{
            fontSize: 11,
            fontWeight: 600,
            letterSpacing: '0.14em',
            textTransform: 'uppercase',
            color: accent,
          }}
        >
          06 · TOP LANGUAGES
        </div>

        <PhraseRoller
          phrases={[
            'You speak many syntaxes.',
            'A few did the heavy lifting.',
            'Your primary instruments.',
          ]}
          finalText={
            langs.length === 1
              ? 'This one carried the whole year.'
              : `These ${WORDS[langs.length]} defined your ${data.year}.`
          }
          paused={paused}
          color={ink}
          revealAt={4.5}
          height={68}
        />
      </div>

      {/* #1 Folded Specimen Card + #2-#5 Ruled Index */}
      <div style={{ display: 'flex', flexDirection: 'column', gap: 18 }}>
        <div
          className="lang-hero"
          style={{
            padding: '20px 22px',
            borderRadius: 12,
            backgroundColor: ink,
            color: '#F3EFE6',
            display: 'flex',
            flexDirection: 'column',
            gap: 18,
            boxShadow: '0 14px 36px rgba(17, 17, 16, 0.18)',
          }}
        >
          <div
            style={{
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'baseline',
            }}
          >
            <span
              style={{
                fontFamily: 'var(--font-display)',
                fontWeight: 800,
                fontSize: 56,
                lineHeight: '48px',
                color: '#D9F94E',
              }}
            >
              01
            </span>
            <span
              style={{
                fontSize: 12,
                fontWeight: 600,
                letterSpacing: '0.1em',
                color: '#D9F94E',
              }}
            >
              {top.percent}% OF CODE
            </span>
          </div>

          <AutoFit
            text={top.name}
            max={38}
            min={18}
            width={294}
            lineHeight={1.04}
            style={{
              fontFamily: 'var(--font-display)',
              fontWeight: 800,
              letterSpacing: '-0.03em',
              color: '#F3EFE6',
            }}
          />
        </div>

        {rest.length === 0 ? (
          <div
            className="lang-row"
            style={{
              fontFamily: 'var(--font-serif)',
              fontStyle: 'italic',
              fontSize: 24,
              lineHeight: '28px',
              opacity: 0.78,
            }}
          >
            One language did all the talking. No runner-up.
          </div>
        ) : (
          <div style={{ display: 'flex', flexDirection: 'column' }}>
            {rest.map((lang, idx) => (
              <div
                key={lang.name}
                className="lang-row"
                style={{
                  padding: '10px 0',
                  borderBottom:
                    idx < rest.length - 1
                      ? '1px solid rgba(17, 17, 16, 0.16)'
                      : 'none',
                  display: 'flex',
                  flexDirection: 'column',
                  gap: 6,
                }}
              >
                <div
                  style={{
                    display: 'flex',
                    alignItems: 'baseline',
                    justifyContent: 'space-between',
                    gap: 10,
                  }}
                >
                  <div style={{ display: 'flex', alignItems: 'baseline', gap: 10, minWidth: 0 }}>
                    <span
                      style={{
                        fontSize: 11,
                        fontWeight: 700,
                        opacity: 0.45,
                      }}
                    >
                      0{idx + 2}
                    </span>
                    <span
                      style={{
                        fontFamily: 'var(--font-display)',
                        fontWeight: 700,
                        fontSize: 19,
                        whiteSpace: 'nowrap',
                        overflow: 'hidden',
                        textOverflow: 'ellipsis',
                      }}
                    >
                      {lang.name}
                    </span>
                  </div>
                  <span style={{ fontSize: 12, fontWeight: 600, flexShrink: 0 }}>
                    {lang.percent}%
                  </span>
                </div>

                <div
                  style={{
                    height: 3,
                    width: '100%',
                    backgroundColor: 'rgba(17, 17, 16, 0.1)',
                    borderRadius: 99,
                    overflow: 'hidden',
                  }}
                >
                  <div
                    className="lang-bar"
                    style={{
                      height: '100%',
                      width: `${Math.max(6, lang.percent)}%`,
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
          fontSize: 10,
          letterSpacing: '0.12em',
          textTransform: 'uppercase',
          opacity: 0.55,
          display: 'flex',
          justifyContent: 'space-between',
        }}
      >
        <span>SPECIMEN SHEET</span>
        <span>SUM = 100%</span>
      </div>
    </div>
  );
}
