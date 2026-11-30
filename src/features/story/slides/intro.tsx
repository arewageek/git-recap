import { useRef } from 'react';
import { AutoFit } from '../../../components/auto-fit';
import { gsap, MOTION, useGSAP } from '../../../lib/gsap';
import { useStage } from '../context';

export function IntroSlide() {
  const { data, paused, ink, accent } = useStage();
  const scopeRef = useRef<HTMLDivElement>(null);
  const tlRef = useRef<gsap.core.Timeline | null>(null);

  useGSAP(
    () => {
      const tl = gsap.timeline({ defaults: { ease: MOTION.easeOut } });

      tl.from(
        '.intro-photo',
        {
          y: -120,
          rotation: -12,
          scale: 0.88,
          autoAlpha: 0,
          duration: 0.72,
          ease: MOTION.easeSnap,
        },
        0.1,
      )
        .from('.intro-hey', { yPercent: 105, duration: 0.58 }, 0.42)
        .from('.intro-name', { yPercent: 105, duration: 0.62 }, 0.58)
        .from('.intro-copy', { y: 20, autoAlpha: 0, duration: 0.52, stagger: 0.14 }, 0.95)
        .from('.intro-foot', { y: 14, autoAlpha: 0, duration: 0.45 }, 1.35);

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
      }}
    >
      {/* Contact-sheet avatar frame */}
      <div
        style={{
          display: 'flex',
          alignItems: 'flex-start',
          justifyContent: 'space-between',
        }}
      >
        <div
          className="intro-photo"
          style={{
            width: 148,
            height: 168,
            padding: '10px 10px 26px',
            backgroundColor: '#F3EFE6',
            color: '#111110',
            borderRadius: 6,
            boxShadow: '0 18px 40px rgba(0, 0, 0, 0.35)',
            transform: 'rotate(-4deg)',
            display: 'flex',
            flexDirection: 'column',
            gap: 8,
          }}
        >
          <div
            style={{
              width: '100%',
              flex: 1,
              borderRadius: 3,
              overflow: 'hidden',
              backgroundColor: '#111110',
            }}
          >
            {data.avatarUrl ? (
              <img
                src={data.avatarUrl}
                alt={data.username}
                style={{ width: '100%', height: '100%', objectFit: 'cover', display: 'block' }}
              />
            ) : (
              <div
                style={{
                  width: '100%',
                  height: '100%',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  fontFamily: 'var(--font-display)',
                  fontWeight: 800,
                  fontSize: 44,
                  color: '#F3EFE6',
                }}
              >
                {data.initials}
              </div>
            )}
          </div>
          <div
            style={{
              fontSize: 9,
              letterSpacing: '0.1em',
              textTransform: 'uppercase',
              opacity: 0.72,
            }}
          >
            FIG 01 · SUBJECT
          </div>
        </div>

        <div
          style={{
            fontSize: 10,
            letterSpacing: '0.14em',
            textTransform: 'uppercase',
            writingMode: 'vertical-rl',
            opacity: 0.65,
          }}
        >
          CATALOG // {data.year}
        </div>
      </div>

      {/* Greeting */}
      <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
        <div>
          <div style={{ overflow: 'hidden' }}>
            <div
              className="intro-hey"
              style={{
                fontFamily: 'var(--font-serif)',
                fontStyle: 'italic',
                fontSize: 56,
                lineHeight: '56px',
                color: accent,
              }}
            >
              Hey,
            </div>
          </div>
          <div style={{ overflow: 'hidden' }}>
            <div className="intro-name">
              <AutoFit
                text={`${data.firstName}.`}
                max={60}
                min={26}
                width={338}
                lineHeight={0.96}
                style={{
                  fontFamily: 'var(--font-display)',
                  fontWeight: 800,
                  letterSpacing: '-0.045em',
                  color: ink,
                }}
              />
            </div>
          </div>
        </div>

        <div
          className="intro-copy"
          style={{
            fontFamily: 'var(--font-serif)',
            fontSize: 28,
            lineHeight: '33px',
            maxWidth: 310,
          }}
        >
          {data.totalCommits > 0
            ? 'You shipped a lot of code this year.'
            : `A quiet ${data.year} on GitHub so far.`}
        </div>

        <div
          className="intro-copy"
          style={{
            fontSize: 13,
            lineHeight: '20px',
            opacity: 0.75,
          }}
        >
          {data.totalCommits > 0
            ? "Let's rewind the tape and inspect the numbers."
            : "Let's take a quick look anyway."}
        </div>
      </div>

      {/* Footer spec */}
      <div
        className="intro-foot"
        style={{
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          borderTop: `1px solid ${ink}`,
          paddingTop: 12,
          fontSize: 11,
          letterSpacing: '0.08em',
        }}
      >
        <AutoFit
          text={`@${data.username}`}
          max={12}
          min={8}
          width={210}
          lineHeight={1.2}
          style={{ fontWeight: 600 }}
        />
        <span style={{ opacity: 0.65 }}>{data.year} EDITION</span>
      </div>
    </div>
  );
}
