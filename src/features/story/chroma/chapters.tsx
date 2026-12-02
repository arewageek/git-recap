import { useRef, useState } from 'react';
import { AutoFit } from '../../../components/auto-fit';
import { Heatmap } from '../../../components/heatmap';
import { formatShortDate, WEEKDAYS } from '../../../lib/derive';
import { gsap, MOTION, useGSAP } from '../../../lib/gsap';
import { useStage } from '../context';

const MONTHS_SHORT = ['J', 'F', 'M', 'A', 'M', 'J', 'J', 'A', 'S', 'O', 'N', 'D'];
const DAY_ORDER = [1, 2, 3, 4, 5, 6, 0];

export function ChromaLoadingSlide() {
  const { data } = useStage();
  const scopeRef = useRef<HTMLDivElement>(null);
  const pctRef = useRef<HTMLDivElement>(null);
  const barRef = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      if (barRef.current) {
        gsap.fromTo(
          barRef.current,
          { scaleX: 0 },
          { scaleX: 1, duration: 1.9, ease: 'power2.out', transformOrigin: 'left center' },
        );
      }
      const counter = { val: 0 };
      gsap.to(counter, {
        val: 100,
        duration: 1.9,
        ease: 'power2.out',
        snap: { val: 1 },
        onUpdate: () => {
          if (pctRef.current) pctRef.current.textContent = `${counter.val}%`;
        },
      });
    },
    { scope: scopeRef },
  );

  return (
    <div
      ref={scopeRef}
      style={{
        position: 'absolute',
        inset: 0,
        padding: '48px 24px 40px',
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'space-between',
        backgroundColor: '#0B0C0F',
        color: '#F7F5F0',
      }}
    >
      <div
        style={{
          display: 'flex',
          justifyContent: 'space-between',
          fontFamily: 'var(--font-mono)',
          fontSize: 11,
          color: 'rgba(247, 245, 240, 0.55)',
        }}
      >
        <span>LOADING {data.year}</span>
        <span>@{data.username}</span>
      </div>

      <div>
        <div
          ref={pctRef}
          className="chroma-display tabular"
          style={{
            fontSize: 108,
            lineHeight: '96px',
            color: '#D6FF38',
          }}
        >
          0%
        </div>
        <div
          className="chroma-body"
          style={{ fontSize: 18, marginTop: 10, color: 'rgba(247, 245, 240, 0.78)' }}
        >
          Loading your {data.year} activity…
        </div>
      </div>

      <div
        style={{
          height: 4,
          borderRadius: 99,
          backgroundColor: 'rgba(247, 245, 240, 0.14)',
          overflow: 'hidden',
        }}
      >
        <div ref={barRef} style={{ width: '100%', height: '100%', backgroundColor: '#D6FF38' }} />
      </div>
    </div>
  );
}

export function ChromaYearSlide() {
  const { data, paused, reduced } = useStage();
  const scopeRef = useRef<HTMLDivElement>(null);
  const tlRef = useRef<gsap.core.Timeline | null>(null);
  const bgTweensRef = useRef<gsap.core.Tween[]>([]);

  useGSAP(
    () => {
      const bgTweens: gsap.core.Tween[] = [];
      if (!reduced) {
        bgTweens.push(
          gsap.to('.cy-bg-a', {
            xPercent: -25,
            duration: 20,
            repeat: -1,
            ease: 'none',
          }),
          gsap.fromTo(
            '.cy-bg-b',
            { xPercent: -25 },
            {
              xPercent: 0,
              duration: 24,
              repeat: -1,
              ease: 'none',
            },
          ),
        );
      }
      bgTweensRef.current = bgTweens;

      const tl = gsap.timeline({ defaults: { ease: MOTION.easeOut } });
      tl.from('.cy-in', { y: 24, autoAlpha: 0, duration: 0.52, stagger: 0.08 })
        .from(
          '.cy-year',
          { scale: 0.92, y: 28, autoAlpha: 0, duration: 0.62, ease: 'expo.out' },
          0.12,
        );
      tlRef.current = tl;
    },
    { scope: scopeRef, dependencies: [reduced] },
  );

  useGSAP(() => {
    if (tlRef.current) {
      if (paused) tlRef.current.pause();
      else tlRef.current.resume();
    }
    bgTweensRef.current.forEach((tw) => {
      if (paused) tw.pause();
      else tw.resume();
    });
  }, { dependencies: [paused] });

  return (
    <div
      ref={scopeRef}
      style={{
        position: 'absolute',
        inset: 0,
        padding: '86px 24px 36px',
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'space-between',
        backgroundColor: '#F44314',
        color: '#0B0C0F',
        overflow: 'hidden',
      }}
    >
      {/* Layer 1: Subtle Kinetic Editorial Outline Backdrop */}
      <div
        aria-hidden="true"
        style={{
          position: 'absolute',
          left: -80,
          right: -80,
          top: 152,
          pointerEvents: 'none',
          transform: 'rotate(-5deg)',
        }}
      >
        <div
          className="cy-bg-a chroma-display"
          style={{
            fontSize: 66,
            lineHeight: '64px',
            whiteSpace: 'nowrap',
            color: 'transparent',
            WebkitTextStroke: '1.2px rgba(11, 12, 15, 0.14)',
          }}
        >
          {`${data.year}  RECAP  `.repeat(10)}
        </div>
      </div>

      <div
        aria-hidden="true"
        style={{
          position: 'absolute',
          left: -80,
          right: -80,
          bottom: 132,
          pointerEvents: 'none',
          transform: 'rotate(-5deg)',
        }}
      >
        <div
          className="cy-bg-b chroma-display"
          style={{
            fontSize: 66,
            lineHeight: '64px',
            whiteSpace: 'nowrap',
            color: 'transparent',
            WebkitTextStroke: '1.2px rgba(11, 12, 15, 0.12)',
          }}
        >
          {`GITHUB  ${data.year}  `.repeat(10)}
        </div>
      </div>

      {/* Top Personal Identity Strip */}
      <div
        className="cy-in"
        style={{
          position: 'relative',
          zIndex: 2,
          display: 'flex',
          alignItems: 'center',
          gap: 11,
        }}
      >
        <div
          style={{
            width: 38,
            height: 38,
            borderRadius: 11,
            overflow: 'hidden',
            backgroundColor: '#0B0C0F',
            border: '1.5px solid rgba(11, 12, 15, 0.28)',
            flexShrink: 0,
          }}
        >
          {data.avatarUrl ? (
            <img
              src={data.avatarUrl}
              alt=""
              crossOrigin="anonymous"
              style={{ width: '100%', height: '100%', objectFit: 'cover', display: 'block' }}
            />
          ) : (
            <div
              className="chroma-display"
              style={{
                width: '100%',
                height: '100%',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                fontSize: 13,
                color: '#D6FF38',
              }}
            >
              {data.initials}
            </div>
          )}
        </div>
        <div style={{ minWidth: 0 }}>
          <div
            className="chroma-body"
            style={{
              fontSize: 15,
              fontWeight: 800,
              lineHeight: '18px',
              whiteSpace: 'nowrap',
              overflow: 'hidden',
              textOverflow: 'ellipsis',
            }}
          >
            @{data.username}
          </div>
          <div
            style={{
              fontFamily: 'var(--font-mono)',
              fontSize: 9.5,
              fontWeight: 700,
              letterSpacing: '0.1em',
              color: 'rgba(11, 12, 15, 0.85)',
              marginTop: 2,
            }}
          >
            YEAR IN CODE
          </div>
        </div>
      </div>

      {/* Layer 2: Dominant Sculptural Year + Luminous Heatmap */}
      <div style={{ position: 'relative', zIndex: 2, display: 'flex', flexDirection: 'column', gap: 18 }}>
        <div className="cy-in" style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
          <span
            className="chroma-body"
            style={{
              padding: '5px 12px',
              borderRadius: 99,
              backgroundColor: '#D6FF38',
              color: '#0B0C0F',
              fontSize: 12,
              fontWeight: 800,
            }}
          >
            {data.activeDays > 0 ? `${data.activeDays} active days` : `Your ${data.year}`}
          </span>
        </div>

        <div className="cy-year">
          <AutoFit
            text={String(data.year)}
            max={156}
            min={84}
            width={342}
            lineHeight={0.84}
            className="chroma-display tabular"
            style={{ color: '#0B0C0F' }}
          />
        </div>

        <div
          className="cy-in"
          style={{
            display: 'flex',
            flexDirection: 'column',
            gap: 8,
            paddingTop: 14,
            borderTop: '1px solid rgba(11, 12, 15, 0.2)',
          }}
        >
          <Heatmap
            calendar={data.calendar}
            color="#0B0C0F"
            emptyColor="rgba(11, 12, 15, 0.14)"
            width={342}
            gap={1.6}
            radius={1.4}
          />
          <div
            style={{
              display: 'flex',
              justifyContent: 'space-between',
              fontFamily: 'var(--font-mono)',
              fontSize: 9.5,
              fontWeight: 700,
              letterSpacing: '0.08em',
              color: 'rgba(11, 12, 15, 0.85)',
            }}
          >
            <span>JAN</span>
            <span>DEC</span>
          </div>
        </div>
      </div>

      {/* Layer 3: High-Contrast Bottom Anchor */}
      <div
        className="cy-in"
        style={{
          position: 'relative',
          zIndex: 2,
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          gap: 12,
        }}
      >
        <div className="chroma-body" style={{ fontSize: 22, lineHeight: '26px', fontWeight: 700, maxWidth: 220 }}>
          Let&apos;s see what you built.
        </div>
        <span
          style={{
            padding: '8px 14px',
            borderRadius: 99,
            backgroundColor: '#D6FF38',
            color: '#0B0C0F',
            fontFamily: 'var(--font-mono)',
            fontSize: 11,
            fontWeight: 800,
            whiteSpace: 'nowrap',
            flexShrink: 0,
          }}
        >
          TAP →
        </span>
      </div>
    </div>
  );
}

export function ChromaIntroSlide() {
  const { data, paused } = useStage();
  const scopeRef = useRef<HTMLDivElement>(null);
  const tlRef = useRef<gsap.core.Timeline | null>(null);

  useGSAP(
    () => {
      const tl = gsap.timeline({ defaults: { ease: MOTION.easeOut } });
      tl.from('.ci-in', { y: 24, autoAlpha: 0, duration: 0.52, stagger: 0.08 });
      tlRef.current = tl;
    },
    { scope: scopeRef },
  );

  useGSAP(() => {
    if (!tlRef.current) return;
    if (paused) tlRef.current.pause();
    else tlRef.current.resume();
  }, { dependencies: [paused] });

  return (
    <div
      ref={scopeRef}
      style={{
        position: 'absolute',
        inset: 0,
        padding: '88px 24px 38px',
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'space-between',
        backgroundColor: '#6C2BFF',
        color: '#F7F5F0',
      }}
    >
      <div
        className="ci-in"
        style={{
          width: 96,
          height: 96,
          borderRadius: 24,
          overflow: 'hidden',
          backgroundColor: '#0D0E12',
          boxShadow: '0 16px 40px rgba(13, 14, 18, 0.28)',
        }}
      >
        {data.avatarUrl ? (
          <img
            src={data.avatarUrl}
            alt={data.username}
            crossOrigin="anonymous"
            style={{ width: '100%', height: '100%', objectFit: 'cover', display: 'block' }}
          />
        ) : (
          <div
            className="chroma-display"
            style={{
              width: '100%',
              height: '100%',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              fontSize: 34,
              color: '#D6FF38',
            }}
          >
            {data.initials}
          </div>
        )}
      </div>

      <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
        <div
          className="ci-in chroma-display"
          style={{ fontSize: 52, lineHeight: '48px', color: '#D6FF38' }}
        >
          Hey,
        </div>
        <div className="ci-in">
          <AutoFit
            text={`${data.firstName}.`}
            max={60}
            min={28}
            width={342}
            lineHeight={0.94}
            className="chroma-display"
          />
        </div>
        <div
          className="ci-in chroma-body"
          style={{ fontSize: 22, lineHeight: '28px', color: 'rgba(247,245,240,0.86)', maxWidth: 300, marginTop: 6 }}
        >
          {data.totalCommits > 0
            ? 'Here is what you shipped this year.'
            : `No commits yet in ${data.year}, but let’s take a look.`}
        </div>
      </div>

      <div
        className="ci-in"
        style={{
          display: 'flex',
          justifyContent: 'space-between',
          fontFamily: 'var(--font-mono)',
          fontSize: 11,
          color: 'rgba(247, 245, 240, 0.75)',
        }}
      >
        <span>@{data.username}</span>
        <span>{data.rank.toUpperCase()}</span>
      </div>
    </div>
  );
}

export function ChromaStreakSlide() {
  const { data, paused } = useStage();
  const scopeRef = useRef<HTMLDivElement>(null);
  const countRef = useRef<HTMLSpanElement>(null);
  const tlRef = useRef<gsap.core.Timeline | null>(null);
  const [lit, setLit] = useState(0);
  const streak = data.longestStreak;

  useGSAP(
    () => {
      const counter = { val: 0 };
      const tl = gsap.timeline({ defaults: { ease: MOTION.easeOut } });
      tl.from('.cs-in', { y: 24, autoAlpha: 0, duration: 0.5, stagger: 0.08 }, 0.06)
        .to(
          counter,
          {
            val: streak,
            duration: 1.4,
            ease: 'expo.out',
            snap: { val: 1 },
            onUpdate: () => {
              if (countRef.current) countRef.current.textContent = String(counter.val);
              if (streak > 0) setLit(Math.round((counter.val / streak) * 12));
            },
          },
          0.4,
        );
      tlRef.current = tl;
    },
    { scope: scopeRef },
  );

  useGSAP(() => {
    if (!tlRef.current) return;
    if (paused) tlRef.current.pause();
    else tlRef.current.resume();
  }, { dependencies: [paused] });

  return (
    <div
      ref={scopeRef}
      style={{
        position: 'absolute',
        inset: 0,
        padding: '88px 24px 38px',
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'space-between',
        backgroundColor: '#D6FF38',
        color: '#0D0E12',
      }}
    >
      <div className="cs-in" style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
        <span style={{ fontFamily: 'var(--font-mono)', fontSize: 11, fontWeight: 600, letterSpacing: '0.1em' }}>
          LONGEST STREAK
        </span>
        <div className="chroma-body" style={{ fontSize: 22, lineHeight: '27px', maxWidth: 280 }}>
          {streak > 0 ? 'You pushed code every day for' : 'No streak yet this year.'}
        </div>
      </div>

      {/* Monumental Unboxed Sculptural Number */}
      <div className="cs-in" style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
        <AutoFit
          text={String(streak)}
          max={196}
          min={72}
          width={342}
          lineHeight={0.84}
          className="chroma-display tabular"
        >
          <span ref={countRef}>0</span>
        </AutoFit>
        <div className="chroma-display" style={{ fontSize: 38, lineHeight: '38px' }}>
          {streak === 1 ? 'day straight.' : 'days straight.'}
        </div>
      </div>

      {/* Sleek Unboxed 12-Dot Bar + Date Range */}
      <div className="cs-in" style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
        <div style={{ display: 'flex', gap: 6 }}>
          {Array.from({ length: 12 }, (_, i) => (
            <span
              key={i}
              style={{
                flex: 1,
                height: 12,
                borderRadius: 99,
                backgroundColor: i < lit ? '#0D0E12' : 'rgba(13, 14, 18, 0.16)',
                transition: 'background-color 140ms ease',
              }}
            />
          ))}
        </div>

        <div
          style={{
            display: 'flex',
            justifyContent: 'space-between',
            fontFamily: 'var(--font-mono)',
            fontSize: 11,
            fontWeight: 600,
          }}
        >
          <span>
            {streak > 0 && data.streakStart
              ? `${formatShortDate(data.streakStart)} – ${formatShortDate(data.streakEnd)}`
              : `${data.year}`}
          </span>
          <span>{data.activeDays} ACTIVE DAYS</span>
        </div>
      </div>
    </div>
  );
}

export function ChromaCommitsSlide() {
  const { data, paused } = useStage();
  const scopeRef = useRef<HTMLDivElement>(null);
  const countRef = useRef<HTMLSpanElement>(null);
  const tlRef = useRef<gsap.core.Timeline | null>(null);
  const total = data.totalCommits;

  useGSAP(
    () => {
      const counter = { val: 0 };
      const tl = gsap.timeline({ defaults: { ease: MOTION.easeOut } });

      gsap.to('.cc-bg', {
        xPercent: -33.33,
        duration: 18,
        repeat: -1,
        ease: 'none',
      });

      tl.from('.cc-in', { y: 24, autoAlpha: 0, duration: 0.5, stagger: 0.08 }, 0.06)
        .to(
          counter,
          {
            val: total,
            duration: 1.45,
            ease: 'expo.out',
            snap: { val: 1 },
            onUpdate: () => {
              if (countRef.current) countRef.current.textContent = counter.val.toLocaleString('en-US');
            },
          },
          0.4,
        );
      tlRef.current = tl;
    },
    { scope: scopeRef },
  );

  useGSAP(() => {
    if (!tlRef.current) return;
    if (paused) tlRef.current.pause();
    else tlRef.current.resume();
  }, { dependencies: [paused] });

  return (
    <div
      ref={scopeRef}
      style={{
        position: 'absolute',
        inset: 0,
        padding: '88px 24px 38px',
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'space-between',
        backgroundColor: '#0B0C0F',
        color: '#F7F5F0',
        overflow: 'hidden',
      }}
    >
      {/* Subtle Layer-1 Background Kinetic Stroke Texture */}
      <div
        aria-hidden="true"
        style={{
          position: 'absolute',
          left: -60,
          right: -60,
          top: 165,
          opacity: 0.16,
          pointerEvents: 'none',
          transform: 'rotate(-6deg)',
        }}
      >
        <div
          className="cc-bg chroma-display"
          style={{
            fontSize: 64,
            lineHeight: '62px',
            whiteSpace: 'nowrap',
            color: 'transparent',
            WebkitTextStroke: '1.25px #F7F5F0',
          }}
        >
          {'git commit  '.repeat(12)}
        </div>
      </div>

      <div className="cc-in" style={{ position: 'relative', zIndex: 2, display: 'flex', flexDirection: 'column', gap: 10 }}>
        <span style={{ fontFamily: 'var(--font-mono)', fontSize: 11, fontWeight: 600, letterSpacing: '0.1em', color: '#FF4F79' }}>
          TOTAL COMMITS
        </span>
        <div className="chroma-body" style={{ fontSize: 22, lineHeight: '27px', color: 'rgba(247,245,240,0.82)', maxWidth: 290 }}>
          {total === 0
            ? 'No commits yet this year.'
            : `About ${data.commitsPerDay} ${data.commitsPerDay === 1 ? 'commit' : 'commits'} every day.`}
        </div>
      </div>

      <div className="cc-in" style={{ position: 'relative', zIndex: 2, display: 'flex', flexDirection: 'column', gap: 20 }}>
        <AutoFit
          text={total.toLocaleString('en-US')}
          max={118}
          min={42}
          width={342}
          lineHeight={0.9}
          className="chroma-display tabular"
          style={{ color: '#F7F5F0' }}
        >
          <span ref={countRef}>0</span>
        </AutoFit>

        <Heatmap calendar={data.calendar} color="#FF4F79" width={342} gap={1.6} radius={1.4} />
      </div>

      <div
        className="cc-in"
        style={{
          position: 'relative',
          zIndex: 2,
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
        }}
      >
        <span
          className="chroma-body"
          style={{
            padding: '6px 14px',
            borderRadius: 99,
            backgroundColor: '#FF4F79',
            color: '#0B0C0F',
            fontSize: 13,
            fontWeight: 800,
          }}
        >
          {data.rank} of devs
        </span>
        <span style={{ fontFamily: 'var(--font-mono)', fontSize: 11, color: 'rgba(247,245,240,0.65)' }}>
          BEST DAY: {data.maxCommitsInADay}
        </span>
      </div>
    </div>
  );
}

export function ChromaMonthSlide() {
  const { data, paused } = useStage();
  const scopeRef = useRef<HTMLDivElement>(null);
  const tlRef = useRef<gsap.core.Timeline | null>(null);
  const hasActivity = data.bestMonth.commits > 0;
  const maxVal = Math.max(...data.monthly, 1);

  useGSAP(
    () => {
      const bars = gsap.utils.toArray<HTMLElement>('.cm-bar');
      gsap.set(bars, { scaleY: 0.08, transformOrigin: 'bottom center' });
      const tl = gsap.timeline({ defaults: { ease: MOTION.easeOut } });
      tl.from('.cm-in', { y: 22, autoAlpha: 0, duration: 0.48, stagger: 0.07 }, 0.06)
        .to(bars, { scaleY: 1, duration: 0.7, stagger: 0.035 }, 0.35);
      tlRef.current = tl;
    },
    { scope: scopeRef },
  );

  useGSAP(() => {
    if (!tlRef.current) return;
    if (paused) tlRef.current.pause();
    else tlRef.current.resume();
  }, { dependencies: [paused] });

  return (
    <div
      ref={scopeRef}
      style={{
        position: 'absolute',
        inset: 0,
        padding: '88px 24px 38px',
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'space-between',
        backgroundColor: '#FF5C1A',
        color: '#0D0E12',
      }}
    >
      <div className="cm-in" style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
        <span style={{ fontFamily: 'var(--font-mono)', fontSize: 11, fontWeight: 600, letterSpacing: '0.1em' }}>
          BUSIEST MONTH
        </span>
        <AutoFit
          text={hasActivity ? data.bestMonth.name : 'Up next'}
          max={76}
          min={34}
          width={342}
          lineHeight={0.94}
          className="chroma-display"
        />
        <div className="chroma-body" style={{ fontSize: 18, lineHeight: '24px', marginTop: 4 }}>
          {hasActivity
            ? `${data.bestMonth.commits.toLocaleString('en-US')} commits in ${data.bestMonth.daysInMonth} days.`
            : `No commits in ${data.year} yet.`}
        </div>
      </div>

      {/* Unboxed Fluid Rounded Pill Columns */}
      <div className="cm-in" style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
        <div
          style={{
            height: 240,
            display: 'grid',
            gridTemplateColumns: 'repeat(12, 1fr)',
            gridTemplateRows: '1fr',
            gap: 7,
            alignItems: 'end',
          }}
        >
          {data.monthly.map((val, idx) => {
            const isPeak = hasActivity && idx === data.bestMonth.index;
            const px = hasActivity ? Math.max(24, Math.round((val / maxVal) * 240)) : 24;
            return (
              <div
                key={idx}
                className="cm-bar"
                style={{
                  height: px,
                  borderRadius: 99,
                  backgroundColor: isPeak ? '#0D0E12' : 'rgba(13, 14, 18, 0.24)',
                }}
              />
            );
          })}
        </div>
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(12, 1fr)',
            gap: 7,
            textAlign: 'center',
            fontFamily: 'var(--font-mono)',
            fontSize: 11,
            fontWeight: 700,
          }}
        >
          {MONTHS_SHORT.map((l, idx) => (
            <span key={idx} style={{ opacity: hasActivity && idx === data.bestMonth.index ? 1 : 0.55 }}>
              {l}
            </span>
          ))}
        </div>
      </div>
    </div>
  );
}

export function ChromaDaySlide() {
  const { data, paused } = useStage();
  const scopeRef = useRef<HTMLDivElement>(null);
  const tlRef = useRef<gsap.core.Timeline | null>(null);
  const [activeRow, setActiveRow] = useState(-1);
  const [locked, setLocked] = useState(false);

  const hasActivity = data.bestDay.commits > 0;
  const winnerRow = hasActivity ? DAY_ORDER.indexOf(data.bestDay.index) : -1;

  useGSAP(
    () => {
      const tl = gsap.timeline({ defaults: { ease: MOTION.easeOut } });
      tl.from('.cd-in', { y: 18, autoAlpha: 0, duration: 0.42, stagger: 0.04 }, 0.06);
      const totalSteps = hasActivity ? DAY_ORDER.length + winnerRow : DAY_ORDER.length;
      for (let step = 0; step <= totalSteps; step += 1) {
        const at = 0.55 + step * 0.08;
        if (step < totalSteps) {
          tl.call(() => setActiveRow(step % DAY_ORDER.length), [], at);
        } else if (hasActivity) {
          tl.call(() => {
            setActiveRow(winnerRow);
            setLocked(true);
          }, [], at);
        }
      }
      tlRef.current = tl;
    },
    { scope: scopeRef },
  );

  useGSAP(() => {
    if (!tlRef.current) return;
    if (paused) tlRef.current.pause();
    else tlRef.current.resume();
  }, { dependencies: [paused] });

  return (
    <div
      ref={scopeRef}
      style={{
        position: 'absolute',
        inset: 0,
        padding: '88px 24px 38px',
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'space-between',
        backgroundColor: '#B8C0FF',
        color: '#0D0E12',
      }}
    >
      <div className="cd-in" style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
        <span style={{ fontFamily: 'var(--font-mono)', fontSize: 11, fontWeight: 600, letterSpacing: '0.1em' }}>
          TOP DAY OF THE WEEK
        </span>
      </div>

      {/* Unboxed Fluid Kinetic Weekday Stack */}
      <div style={{ display: 'flex', flexDirection: 'column', gap: 4 }}>
        {DAY_ORDER.map((weekdayIdx, rowIdx) => {
          const isLit = rowIdx === activeRow;
          const isWinner = locked && rowIdx === winnerRow;
          return (
            <div
              key={weekdayIdx}
              className="cd-in chroma-display"
              style={{
                fontSize: isWinner ? 44 : 34,
                lineHeight: isWinner ? '44px' : '36px',
                color: isWinner || isLit ? '#0D0E12' : 'transparent',
                WebkitTextStroke: isWinner || isLit ? '0px transparent' : '1.4px rgba(13, 14, 18, 0.55)',
                transition: 'font-size 220ms ease, color 120ms ease',
              }}
            >
              {WEEKDAYS[weekdayIdx]}
            </div>
          );
        })}
      </div>

      <div className="cd-in chroma-body" style={{ fontSize: 18, lineHeight: '24px', maxWidth: 290 }}>
        {hasActivity
          ? `${data.bestDay.commits.toLocaleString('en-US')} commits landed on ${data.bestDay.name}s.`
          : `No commits in ${data.year} yet.`}
      </div>
    </div>
  );
}

export function ChromaStarsSlide() {
  const { data, paused } = useStage();
  const scopeRef = useRef<HTMLDivElement>(null);
  const countRef = useRef<HTMLSpanElement>(null);
  const tlRef = useRef<gsap.core.Timeline | null>(null);
  const stars = data.stars;

  useGSAP(
    () => {
      const counter = { val: 0 };
      const tl = gsap.timeline({ defaults: { ease: MOTION.easeOut } });
      tl.from('.cst-in', { y: 24, autoAlpha: 0, duration: 0.5, stagger: 0.08 }, 0.06)
        .to(
          counter,
          {
            val: stars,
            duration: 1.4,
            ease: 'expo.out',
            snap: { val: 1 },
            onUpdate: () => {
              if (countRef.current) countRef.current.textContent = counter.val.toLocaleString('en-US');
            },
          },
          0.4,
        );
      tlRef.current = tl;
    },
    { scope: scopeRef },
  );

  useGSAP(() => {
    if (!tlRef.current) return;
    if (paused) tlRef.current.pause();
    else tlRef.current.resume();
  }, { dependencies: [paused] });

  return (
    <div
      ref={scopeRef}
      style={{
        position: 'absolute',
        inset: 0,
        padding: '88px 24px 38px',
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'space-between',
        backgroundColor: '#073B2B',
        color: '#F7F5F0',
      }}
    >
      <div className="cst-in" style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
        <span style={{ fontFamily: 'var(--font-mono)', fontSize: 11, fontWeight: 600, letterSpacing: '0.1em', color: '#FFE169' }}>
          TOTAL STARS · ALL TIME
        </span>
        <div className="chroma-body" style={{ fontSize: 22, lineHeight: '27px', color: 'rgba(247,245,240,0.84)' }}>
          Stars earned on your public repos.
        </div>
      </div>

      <div className="cst-in">
        <AutoFit
          text={stars.toLocaleString('en-US')}
          max={142}
          min={46}
          width={342}
          lineHeight={0.88}
          className="chroma-display tabular"
          style={{ color: '#FFE169' }}
        >
          <span ref={countRef}>0</span>
        </AutoFit>
      </div>

      <div className="cst-in chroma-display" style={{ fontSize: 34, lineHeight: '36px' }}>
        People starred your work.
      </div>
    </div>
  );
}

export function ChromaLanguagesSlide() {
  const { data, paused } = useStage();
  const scopeRef = useRef<HTMLDivElement>(null);
  const tlRef = useRef<gsap.core.Timeline | null>(null);
  const langs = data.languages.slice(0, 5);
  const top = langs[0];
  const rest = langs.slice(1);

  useGSAP(
    () => {
      const tl = gsap.timeline({ defaults: { ease: MOTION.easeOut } });
      tl.from('.clg-in', { y: 20, autoAlpha: 0, duration: 0.46, stagger: 0.06 }, 0.06);
      tlRef.current = tl;
    },
    { scope: scopeRef },
  );

  useGSAP(() => {
    if (!tlRef.current) return;
    if (paused) tlRef.current.pause();
    else tlRef.current.resume();
  }, { dependencies: [paused] });

  if (!top) return null;

  return (
    <div
      ref={scopeRef}
      style={{
        position: 'absolute',
        inset: 0,
        padding: '88px 24px 38px',
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'space-between',
        backgroundColor: '#F7F5F0',
        color: '#0D0E12',
      }}
    >
      <div className="clg-in" style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
        <span style={{ fontFamily: 'var(--font-mono)', fontSize: 11, fontWeight: 600, letterSpacing: '0.1em', color: '#1419FF' }}>
          TOP LANGUAGES
        </span>
        <div className="chroma-body" style={{ fontSize: 22, lineHeight: '27px' }}>
          What you wrote most in {data.year}.
        </div>
      </div>

      <div style={{ display: 'flex', flexDirection: 'column', gap: 20 }}>
        {/* #1 Tactile Sculptural Block */}
        <div
          className="clg-in"
          style={{
            padding: '22px 22px',
            borderRadius: 22,
            backgroundColor: '#1419FF',
            color: '#F7F5F0',
            display: 'flex',
            flexDirection: 'column',
            gap: 14,
          }}
        >
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', fontFamily: 'var(--font-mono)', fontSize: 11.5, color: '#D6FF38', fontWeight: 600 }}>
            <span>#1 LANGUAGE</span>
            <span>{top.percent}%</span>
          </div>
          <AutoFit
            text={top.name}
            max={44}
            min={20}
            width={298}
            lineHeight={1.0}
            className="chroma-display"
          />
        </div>

        {/* #2-#5 Clean Unboxed Rows */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
          {rest.map((lang, idx) => (
            <div key={lang.name} className="clg-in" style={{ display: 'flex', flexDirection: 'column', gap: 6 }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline', gap: 10 }}>
                <div style={{ display: 'flex', alignItems: 'baseline', gap: 10, minWidth: 0 }}>
                  <span className="chroma-display" style={{ fontSize: 22, opacity: 0.32 }}>
                    {idx + 2}
                  </span>
                  <span
                    className="chroma-body"
                    style={{
                      fontSize: 18,
                      fontWeight: 700,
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
              <div style={{ height: 4, borderRadius: 99, backgroundColor: 'rgba(13, 14, 18, 0.08)', overflow: 'hidden' }}>
                <div
                  style={{
                    height: '100%',
                    width: `${Math.max(8, lang.percent)}%`,
                    borderRadius: 99,
                    backgroundColor: idx === 0 ? '#1419FF' : '#0D0E12',
                  }}
                />
              </div>
            </div>
          ))}
        </div>
      </div>

      <div style={{ fontFamily: 'var(--font-mono)', fontSize: 10.5, opacity: 0.55 }}>
        TOP {langs.length} LANGUAGES · 100%
      </div>
    </div>
  );
}
