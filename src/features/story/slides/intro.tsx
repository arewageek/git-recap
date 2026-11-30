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
        '.in-avatar',
        { y: -36, scale: 0.9, autoAlpha: 0, duration: 0.6, ease: MOTION.easeSnap },
        0.08,
      )
        .from('.in-text', { y: 22, autoAlpha: 0, duration: 0.5, stagger: 0.1 }, 0.28)
        .from('.in-meta', { y: 14, autoAlpha: 0, duration: 0.45 }, 0.65);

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
      {/* Subject Badge Card */}
      <div
        className="in-avatar"
        style={{
          display: 'flex',
          alignItems: 'center',
          gap: 14,
          padding: 14,
          borderRadius: 18,
          backgroundColor: '#FFFFFF',
          border: '1px solid rgba(18, 19, 22, 0.1)',
          boxShadow: '0 10px 30px rgba(18, 19, 22, 0.06)',
        }}
      >
        <div
          style={{
            width: 68,
            height: 68,
            borderRadius: 14,
            overflow: 'hidden',
            flexShrink: 0,
            backgroundColor: '#121316',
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
                fontWeight: 700,
                fontSize: 24,
                color: '#F4F1EA',
              }}
            >
              {data.initials}
            </div>
          )}
        </div>
        <div style={{ minWidth: 0, flex: 1 }}>
          <div
            style={{
              fontFamily: 'var(--font-mono)',
              fontSize: 10,
              letterSpacing: '0.1em',
              color: accent,
              fontWeight: 600,
            }}
          >
            SUBJECT // {data.year}
          </div>
          <AutoFit
            text={`@${data.username}`}
            max={16}
            min={10}
            width={212}
            lineHeight={1.25}
            style={{ fontFamily: 'var(--font-display)', fontWeight: 700, marginTop: 2 }}
          />
          <div style={{ fontSize: 12, color: '#646873', marginTop: 2 }}>
            {data.activeDays} active days logged
          </div>
        </div>
      </div>

      {/* Main Greeting */}
      <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
        <div
          className="in-text"
          style={{
            fontFamily: 'var(--font-display)',
            fontWeight: 700,
            fontSize: 44,
            lineHeight: '46px',
            letterSpacing: '-0.04em',
            color: '#646873',
          }}
        >
          Hey,
        </div>
        <div className="in-text" style={{ marginTop: -8 }}>
          <AutoFit
            text={`${data.firstName}.`}
            max={56}
            min={26}
            width={342}
            lineHeight={1.0}
            style={{
              fontFamily: 'var(--font-display)',
              fontWeight: 700,
              letterSpacing: '-0.04em',
              color: ink,
            }}
          />
        </div>
        <div
          className="in-text"
          style={{
            fontSize: 18,
            lineHeight: '26px',
            color: '#3A3D45',
            maxWidth: 310,
            marginTop: 6,
          }}
        >
          {data.totalCommits > 0
            ? 'You pushed a serious amount of code this year. Let’s walk through your highlights.'
            : `A quiet ${data.year} on GitHub so far — let’s take a quick look anyway.`}
        </div>
      </div>

      {/* Footer Strip */}
      <div
        className="in-meta"
        style={{
          display: 'flex',
          justifyContent: 'space-between',
          borderTop: '1px solid rgba(18, 19, 22, 0.14)',
          paddingTop: 12,
          fontFamily: 'var(--font-mono)',
          fontSize: 10.5,
          color: '#646873',
        }}
      >
        <span>{data.rank.toUpperCase()}</span>
        <span>{data.power.toUpperCase()}</span>
      </div>
    </div>
  );
}
