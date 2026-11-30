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
      tl.from('.in-el', { y: 18, autoAlpha: 0, duration: 0.5, stagger: 0.09 }, 0.08);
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
      {/* Subject Profile Card */}
      <div
        className="in-el"
        style={{
          display: 'flex',
          alignItems: 'center',
          gap: 14,
          padding: 14,
          borderRadius: 16,
          backgroundColor: '#FAF8F4',
          border: '1px solid rgba(22, 35, 29, 0.1)',
        }}
      >
        <div
          style={{
            width: 62,
            height: 62,
            borderRadius: 14,
            overflow: 'hidden',
            flexShrink: 0,
            backgroundColor: '#16231D',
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
                fontWeight: 800,
                fontSize: 22,
                color: '#FAF8F4',
              }}
            >
              {data.initials}
            </div>
          )}
        </div>

        <div style={{ minWidth: 0, flex: 1 }}>
          <div style={{ fontSize: 11, fontWeight: 700, color: accent }}>
            {data.year} Edition
          </div>
          <AutoFit
            text={`@${data.username}`}
            max={16}
            min={10}
            width={218}
            lineHeight={1.25}
            style={{ fontWeight: 700, marginTop: 2 }}
          />
          <div style={{ fontSize: 12, color: '#43524B', marginTop: 2 }}>
            {data.activeDays} active days logged
          </div>
        </div>
      </div>

      {/* Main Greeting */}
      <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
        <div
          className="in-el"
          style={{
            fontFamily: 'var(--font-serif)',
            fontStyle: 'italic',
            fontSize: 44,
            lineHeight: '46px',
            color: accent,
          }}
        >
          Hey,
        </div>
        <div className="in-el" style={{ marginTop: -4 }}>
          <AutoFit
            text={`${data.firstName}.`}
            max={54}
            min={26}
            width={342}
            lineHeight={1.04}
            style={{
              fontWeight: 800,
              letterSpacing: '-0.04em',
              color: ink,
            }}
          />
        </div>
        <p
          className="in-el"
          style={{
            margin: '8px 0 0',
            fontSize: 17,
            lineHeight: '25px',
            color: '#43524B',
            maxWidth: 310,
          }}
        >
          {data.totalCommits > 0
            ? 'You shipped a lot of thoughtful work this year. Let’s walk through the highlights.'
            : `A quiet ${data.year} on GitHub so far — let’s take a quick look anyway.`}
        </p>
      </div>

      {/* Quiet Footer */}
      <div
        className="in-el"
        style={{
          display: 'flex',
          justifyContent: 'space-between',
          borderTop: '1px solid rgba(22, 35, 29, 0.12)',
          paddingTop: 14,
          fontSize: 12,
          fontWeight: 600,
          color: '#43524B',
        }}
      >
        <span>{data.rank} of devs</span>
        <span>{data.power}</span>
      </div>
    </div>
  );
}
