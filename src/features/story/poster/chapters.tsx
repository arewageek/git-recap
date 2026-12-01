import { useRef, useState } from 'react';
import { AutoFit } from '../../../components/auto-fit';
import { Heatmap } from '../../../components/heatmap';
import { formatShortDate, WEEKDAYS } from '../../../lib/derive';
import { gsap, MOTION, useGSAP } from '../../../lib/gsap';
import { useStage } from '../context';
import { PosterFrame } from './frame';

const MONTHS_SHORT = ['J', 'F', 'M', 'A', 'M', 'J', 'J', 'A', 'S', 'O', 'N', 'D'];
const DAY_ORDER = [1, 2, 3, 4, 5, 6, 0];

export function PosterLoadingSlide() {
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
        padding: '48px 24px 38px',
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'space-between',
        backgroundColor: '#0F0F10',
        color: '#F2EFE9',
      }}
    >
      <div style={{ fontFamily: 'var(--font-mono)', fontSize: 11, opacity: 0.6 }}>
        LOADING @{data.username.toUpperCase()}
      </div>

      <div>
        <div
          ref={pctRef}
          className="tabular"
          style={{
            fontFamily: 'var(--font-poster)',
            fontWeight: 800,
            fontSize: 120,
            lineHeight: '108px',
            color: '#E5391A',
          }}
        >
          0%
        </div>
        <div style={{ fontSize: 15, marginTop: 8, opacity: 0.8 }}>
          Loading your {data.year} activity…
        </div>
      </div>

      <div style={{ height: 4, backgroundColor: 'rgba(242,239,233,0.16)', overflow: 'hidden' }}>
        <div ref={barRef} style={{ width: '100%', height: '100%', backgroundColor: '#E5391A' }} />
      </div>
    </div>
  );
}

export function PosterYearSlide() {
  const { data, paused } = useStage();
  const scopeRef = useRef<HTMLDivElement>(null);
  const tlRef = useRef<gsap.core.Timeline | null>(null);

  useGSAP(
    () => {
      const tl = gsap.timeline({ defaults: { ease: MOTION.easeOut } });
      tl.from('.py-in', { y: 20, autoAlpha: 0, duration: 0.5, stagger: 0.08 });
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
    <div ref={scopeRef} style={{ position: 'absolute', inset: 0 }}>
      <PosterFrame
        indexLabel="00"
        username={data.username}
        year={data.year}
        bg="#0F0F10"
        ink="#F2EFE9"
        pigment="#E5391A"
        ruleColor="rgba(242, 239, 233, 0.16)"
      >
        <div className="py-in" style={{ padding: '22px 20px', borderBottom: '1px solid rgba(242,239,233,0.16)' }}>
          <div style={{ fontFamily: 'var(--font-mono)', fontSize: 10.5, color: '#E5391A', fontWeight: 700 }}>
            ANNUAL SUMMARY
          </div>
          <div
            className="tabular"
            style={{
              fontFamily: 'var(--font-poster)',
              fontWeight: 800,
              fontSize: 148,
              lineHeight: '128px',
              letterSpacing: '-0.03em',
              marginTop: 8,
            }}
          >
            {data.year}
          </div>
        </div>

        <div className="py-in" style={{ padding: '18px 20px', backgroundColor: '#E5391A', color: '#0F0F10' }}>
          <div style={{ fontFamily: 'var(--font-mono)', fontSize: 10, fontWeight: 700, marginBottom: 10 }}>
            53-WEEK ACTIVITY MAP
          </div>
          <Heatmap calendar={data.calendar} color="#0F0F10" width={306} gap={1.5} radius={0} />
        </div>

        <div
          className="py-in"
          style={{
            padding: '18px 20px 24px',
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            fontSize: 14,
            fontWeight: 600,
          }}
        >
          <span>Tap to start</span>
          <span style={{ fontFamily: 'var(--font-mono)', color: '#E5391A' }}>NEXT →</span>
        </div>
      </PosterFrame>
    </div>
  );
}

export function PosterIntroSlide() {
  const { data, paused } = useStage();
  const scopeRef = useRef<HTMLDivElement>(null);
  const tlRef = useRef<gsap.core.Timeline | null>(null);

  useGSAP(
    () => {
      const tl = gsap.timeline({ defaults: { ease: MOTION.easeOut } });
      tl.from('.pi-in', { y: 18, autoAlpha: 0, duration: 0.48, stagger: 0.08 });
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
    <div ref={scopeRef} style={{ position: 'absolute', inset: 0 }}>
      <PosterFrame
        indexLabel="01"
        username={data.username}
        year={data.year}
        bg="#F2EFE9"
        ink="#0F0F10"
        pigment="#002FA7"
        ruleColor="rgba(15, 15, 16, 0.16)"
      >
        <div
          className="pi-in"
          style={{
            padding: '20px 20px',
            borderBottom: '1px solid rgba(15, 15, 16, 0.16)',
            display: 'flex',
            alignItems: 'center',
            gap: 14,
          }}
        >
          <div style={{ width: 64, height: 64, backgroundColor: '#0F0F10', overflow: 'hidden', flexShrink: 0 }}>
            {data.avatarUrl ? (
              <img src={data.avatarUrl} alt={data.username} style={{ width: '100%', height: '100%', objectFit: 'cover', display: 'block' }} />
            ) : (
              <div style={{ width: '100%', height: '100%', display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#F2EFE9', fontWeight: 800, fontSize: 22 }}>
                {data.initials}
              </div>
            )}
          </div>
          <div style={{ minWidth: 0 }}>
            <div style={{ fontFamily: 'var(--font-mono)', fontSize: 10, color: '#002FA7', fontWeight: 700 }}>
              PROFILE
            </div>
            <AutoFit text={`@${data.username}`} max={16} min={10} width={220} lineHeight={1.25} style={{ fontWeight: 700, marginTop: 2 }} />
          </div>
        </div>

        <div className="pi-in" style={{ padding: '24px 20px', flex: 1, display: 'flex', flexDirection: 'column', justifyContent: 'center', gap: 10 }}>
          <div style={{ fontSize: 15, fontWeight: 600, color: '#002FA7' }}>Hey,</div>
          <AutoFit
            text={data.firstName.toUpperCase()}
            max={74}
            min={30}
            width={308}
            lineHeight={0.95}
            style={{ fontFamily: 'var(--font-poster)', fontWeight: 800, letterSpacing: '-0.02em' }}
          />
          <div style={{ fontSize: 15, lineHeight: '22px', opacity: 0.78, marginTop: 8, maxWidth: 280 }}>
            {data.totalCommits > 0
              ? 'Here is a look at what you built this year.'
              : `No commits yet in ${data.year}, but let’s look anyway.`}
          </div>
        </div>

        <div
          className="pi-in"
          style={{
            borderTop: '1px solid rgba(15, 15, 16, 0.16)',
            display: 'grid',
            gridTemplateColumns: '1fr 1fr',
          }}
        >
          <div style={{ padding: '14px 18px', borderRight: '1px solid rgba(15,15,16,0.16)' }}>
            <div style={{ fontFamily: 'var(--font-mono)', fontSize: 9.5, opacity: 0.6 }}>RANK</div>
            <div style={{ fontWeight: 800, fontSize: 16, marginTop: 2 }}>{data.rank}</div>
          </div>
          <div style={{ padding: '14px 18px' }}>
            <div style={{ fontFamily: 'var(--font-mono)', fontSize: 9.5, opacity: 0.6 }}>ACTIVE DAYS</div>
            <div style={{ fontWeight: 800, fontSize: 16, marginTop: 2 }}>{data.activeDays}</div>
          </div>
        </div>
      </PosterFrame>
    </div>
  );
}

export function PosterStreakSlide() {
  const { data, paused } = useStage();
  const scopeRef = useRef<HTMLDivElement>(null);
  const countRef = useRef<HTMLSpanElement>(null);
  const tlRef = useRef<gsap.core.Timeline | null>(null);
  const streak = data.longestStreak;

  useGSAP(
    () => {
      const counter = { val: 0 };
      const tl = gsap.timeline({ defaults: { ease: MOTION.easeOut } });
      tl.from('.pst-in', { y: 18, autoAlpha: 0, duration: 0.48, stagger: 0.08 }, 0.06)
        .to(
          counter,
          {
            val: streak,
            duration: 1.3,
            ease: 'expo.out',
            snap: { val: 1 },
            onUpdate: () => {
              if (countRef.current) countRef.current.textContent = String(counter.val);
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
    <div ref={scopeRef} style={{ position: 'absolute', inset: 0 }}>
      <PosterFrame
        indexLabel="02"
        username={data.username}
        year={data.year}
        bg="#002FA7"
        ink="#F2EFE9"
        pigment="#F7C600"
        ruleColor="rgba(242, 239, 233, 0.22)"
      >
        <div className="pst-in" style={{ padding: '22px 20px', borderBottom: '1px solid rgba(242,239,233,0.22)' }}>
          <div style={{ fontFamily: 'var(--font-mono)', fontSize: 10.5, color: '#F7C600', fontWeight: 700 }}>
            LONGEST STREAK
          </div>
          <div style={{ fontSize: 16, marginTop: 6, opacity: 0.85 }}>
            {streak > 0 ? 'Days in a row you pushed code' : 'No streak recorded yet'}
          </div>
        </div>

        <div className="pst-in" style={{ padding: '24px 20px', flex: 1, display: 'flex', flexDirection: 'column', justifyContent: 'center' }}>
          <AutoFit
            text={String(streak)}
            max={172}
            min={64}
            width={306}
            lineHeight={0.86}
            style={{ fontFamily: 'var(--font-poster)', fontWeight: 800, color: '#F7C600', fontVariantNumeric: 'tabular-nums' }}
          >
            <span ref={countRef}>0</span>
          </AutoFit>
          <div style={{ fontFamily: 'var(--font-poster)', fontWeight: 700, fontSize: 38, letterSpacing: '0.02em', marginTop: 6 }}>
            {streak === 1 ? 'DAY STRAIGHT' : 'DAYS STRAIGHT'}
          </div>
        </div>

        <div
          className="pst-in"
          style={{
            borderTop: '1px solid rgba(242,239,233,0.22)',
            padding: '16px 20px 24px',
            display: 'flex',
            justifyContent: 'space-between',
            fontFamily: 'var(--font-mono)',
            fontSize: 11,
          }}
        >
          <span style={{ color: '#F7C600', fontWeight: 700 }}>
            {streak > 0 && data.streakStart
              ? `${formatShortDate(data.streakStart)} – ${formatShortDate(data.streakEnd)}`
              : `${data.year}`}
          </span>
          <span>{data.activeDays} ACTIVE DAYS</span>
        </div>
      </PosterFrame>
    </div>
  );
}

export function PosterCommitsSlide() {
  const { data, paused } = useStage();
  const scopeRef = useRef<HTMLDivElement>(null);
  const countRef = useRef<HTMLSpanElement>(null);
  const tlRef = useRef<gsap.core.Timeline | null>(null);
  const total = data.totalCommits;

  useGSAP(
    () => {
      const counter = { val: 0 };
      const tl = gsap.timeline({ defaults: { ease: MOTION.easeOut } });
      tl.from('.pcm-in', { y: 18, autoAlpha: 0, duration: 0.48, stagger: 0.08 }, 0.06)
        .to(
          counter,
          {
            val: total,
            duration: 1.35,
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
    <div ref={scopeRef} style={{ position: 'absolute', inset: 0 }}>
      <PosterFrame
        indexLabel="03"
        username={data.username}
        year={data.year}
        bg="#E5391A"
        ink="#0F0F10"
        pigment="#F2EFE9"
        ruleColor="rgba(15, 15, 16, 0.22)"
      >
        <div className="pcm-in" style={{ padding: '22px 20px', borderBottom: '1px solid rgba(15,15,16,0.22)' }}>
          <div style={{ fontFamily: 'var(--font-mono)', fontSize: 10.5, fontWeight: 700 }}>
            TOTAL COMMITS
          </div>
          <div style={{ fontSize: 16, fontWeight: 600, marginTop: 6 }}>
            {total === 0 ? 'No commits yet this year.' : `${data.commitsPerDay} commits per day on average.`}
          </div>
        </div>

        <div className="pcm-in" style={{ padding: '24px 20px', backgroundColor: '#0F0F10', color: '#F2EFE9', flex: 1, display: 'flex', flexDirection: 'column', justifyContent: 'center', gap: 16 }}>
          <AutoFit
            text={total.toLocaleString('en-US')}
            max={120}
            min={44}
            width={306}
            lineHeight={0.9}
            style={{ fontFamily: 'var(--font-poster)', fontWeight: 800, color: '#F2EFE9', fontVariantNumeric: 'tabular-nums' }}
          >
            <span ref={countRef}>0</span>
          </AutoFit>
          <Heatmap calendar={data.calendar} color="#E5391A" width={306} gap={1.5} radius={0} />
        </div>

        <div
          className="pcm-in"
          style={{
            borderTop: '1px solid rgba(15,15,16,0.22)',
            display: 'grid',
            gridTemplateColumns: '1fr 1fr',
          }}
        >
          <div style={{ padding: '14px 18px', borderRight: '1px solid rgba(15,15,16,0.22)' }}>
            <div style={{ fontFamily: 'var(--font-mono)', fontSize: 9.5, fontWeight: 700 }}>RANK</div>
            <div style={{ fontWeight: 800, fontSize: 17, marginTop: 2 }}>{data.rank}</div>
          </div>
          <div style={{ padding: '14px 18px' }}>
            <div style={{ fontFamily: 'var(--font-mono)', fontSize: 9.5, fontWeight: 700 }}>BEST DAY</div>
            <div style={{ fontWeight: 800, fontSize: 17, marginTop: 2 }}>{data.maxCommitsInADay}</div>
          </div>
        </div>
      </PosterFrame>
    </div>
  );
}

export function PosterMonthSlide() {
  const { data, paused } = useStage();
  const scopeRef = useRef<HTMLDivElement>(null);
  const tlRef = useRef<gsap.core.Timeline | null>(null);
  const hasActivity = data.bestMonth.commits > 0;
  const maxVal = Math.max(...data.monthly, 1);

  useGSAP(
    () => {
      const bars = gsap.utils.toArray<HTMLElement>('.pm-bar');
      gsap.set(bars, { scaleY: 0.08, transformOrigin: 'bottom center' });
      const tl = gsap.timeline({ defaults: { ease: MOTION.easeOut } });
      tl.from('.pm-in', { y: 16, autoAlpha: 0, duration: 0.45, stagger: 0.07 }, 0.06)
        .to(bars, { scaleY: 1, duration: 0.65, stagger: 0.035 }, 0.35);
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
    <div ref={scopeRef} style={{ position: 'absolute', inset: 0 }}>
      <PosterFrame
        indexLabel="04"
        username={data.username}
        year={data.year}
        bg="#F2EFE9"
        ink="#0F0F10"
        pigment="#E5391A"
        ruleColor="rgba(15, 15, 16, 0.16)"
      >
        <div className="pm-in" style={{ padding: '22px 20px', borderBottom: '1px solid rgba(15,15,16,0.16)' }}>
          <div style={{ fontFamily: 'var(--font-mono)', fontSize: 10.5, color: '#E5391A', fontWeight: 700 }}>
            BUSIEST MONTH
          </div>
          <AutoFit
            text={hasActivity ? data.bestMonth.name.toUpperCase() : 'NONE YET'}
            max={74}
            min={32}
            width={306}
            lineHeight={0.96}
            style={{ fontFamily: 'var(--font-poster)', fontWeight: 800, marginTop: 6 }}
          />
          <div style={{ fontSize: 14, opacity: 0.75, marginTop: 6 }}>
            {hasActivity
              ? `${data.bestMonth.commits.toLocaleString('en-US')} commits in ${data.bestMonth.daysInMonth} days.`
              : `No commits logged in ${data.year} yet.`}
          </div>
        </div>

        <div className="pm-in" style={{ padding: '22px 20px 26px', flex: 1, display: 'flex', flexDirection: 'column', justifyContent: 'flex-end', gap: 10 }}>
          <div
            style={{
              height: 240,
              display: 'grid',
              gridTemplateColumns: 'repeat(12, 1fr)',
              gap: 5,
              alignItems: 'end',
              borderBottom: '2px solid #0F0F10',
              paddingBottom: 4,
            }}
          >
            {data.monthly.map((val, idx) => {
              const isPeak = hasActivity && idx === data.bestMonth.index;
              const pct = hasActivity ? Math.max(8, (val / maxVal) * 100) : 8;
              return (
                <div
                  key={idx}
                  className="pm-bar"
                  style={{
                    height: `${pct}%`,
                    backgroundColor: isPeak ? '#E5391A' : '#0F0F10',
                    opacity: isPeak ? 1 : val > 0 ? 0.3 : 0.1,
                  }}
                />
              );
            })}
          </div>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(12, 1fr)', gap: 5, textAlign: 'center', fontFamily: 'var(--font-mono)', fontSize: 10, fontWeight: 700 }}>
            {MONTHS_SHORT.map((l, idx) => (
              <span key={idx} style={{ color: hasActivity && idx === data.bestMonth.index ? '#E5391A' : '#0F0F10' }}>
                {l}
              </span>
            ))}
          </div>
        </div>
      </PosterFrame>
    </div>
  );
}

export function PosterDaySlide() {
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
      tl.from('.pd-in', { y: 14, autoAlpha: 0, duration: 0.4, stagger: 0.05 }, 0.06);
      const totalSteps = hasActivity ? DAY_ORDER.length + winnerRow : DAY_ORDER.length;
      for (let step = 0; step <= totalSteps; step += 1) {
        const at = 0.6 + step * 0.08;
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
    <div ref={scopeRef} style={{ position: 'absolute', inset: 0 }}>
      <PosterFrame
        indexLabel="05"
        username={data.username}
        year={data.year}
        bg="#0F0F10"
        ink="#F2EFE9"
        pigment="#F7C600"
        ruleColor="rgba(242, 239, 233, 0.16)"
      >
        <div className="pd-in" style={{ padding: '22px 20px', borderBottom: '1px solid rgba(242,239,233,0.16)' }}>
          <div style={{ fontFamily: 'var(--font-mono)', fontSize: 10.5, color: '#F7C600', fontWeight: 700 }}>
            TOP DAY OF THE WEEK
          </div>
          <div style={{ fontSize: 15, opacity: 0.8, marginTop: 6 }}>
            {hasActivity ? `${data.bestDay.commits} commits on ${data.bestDay.name}s.` : 'No commits yet.'}
          </div>
        </div>

        <div style={{ flex: 1, display: 'flex', flexDirection: 'column' }}>
          {DAY_ORDER.map((weekdayIdx, rowIdx) => {
            const commits = data.weekday[weekdayIdx] ?? 0;
            const isLit = rowIdx === activeRow;
            const isWinner = locked && rowIdx === winnerRow;
            return (
              <div
                key={weekdayIdx}
                className="pd-in"
                style={{
                  flex: 1,
                  padding: '0 20px',
                  borderBottom: '1px solid rgba(242, 239, 233, 0.12)',
                  backgroundColor: isWinner ? '#F7C600' : isLit ? 'rgba(242,239,233,0.08)' : 'transparent',
                  color: isWinner ? '#0F0F10' : '#F2EFE9',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  transition: 'background-color 110ms ease, color 110ms ease',
                }}
              >
                <span style={{ fontFamily: 'var(--font-poster)', fontWeight: 800, fontSize: isWinner ? 32 : 24, letterSpacing: '0.01em' }}>
                  {WEEKDAYS[weekdayIdx].toUpperCase()}
                </span>
                <span className="tabular" style={{ fontFamily: 'var(--font-mono)', fontSize: 12, fontWeight: 700 }}>
                  {commits}
                </span>
              </div>
            );
          })}
        </div>
      </PosterFrame>
    </div>
  );
}

export function PosterStarsSlide() {
  const { data, paused } = useStage();
  const scopeRef = useRef<HTMLDivElement>(null);
  const countRef = useRef<HTMLSpanElement>(null);
  const tlRef = useRef<gsap.core.Timeline | null>(null);
  const stars = data.stars;

  useGSAP(
    () => {
      const counter = { val: 0 };
      const tl = gsap.timeline({ defaults: { ease: MOTION.easeOut } });
      tl.from('.pstar-in', { y: 18, autoAlpha: 0, duration: 0.48, stagger: 0.08 }, 0.06)
        .to(
          counter,
          {
            val: stars,
            duration: 1.35,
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
    <div ref={scopeRef} style={{ position: 'absolute', inset: 0 }}>
      <PosterFrame
        indexLabel="06"
        username={data.username}
        year={data.year}
        bg="#F7C600"
        ink="#0F0F10"
        pigment="#0F0F10"
        ruleColor="rgba(15, 15, 16, 0.22)"
      >
        <div className="pstar-in" style={{ padding: '22px 20px', borderBottom: '1px solid rgba(15,15,16,0.22)' }}>
          <div style={{ fontFamily: 'var(--font-mono)', fontSize: 10.5, fontWeight: 700 }}>
            TOTAL STARS · ALL TIME
          </div>
          <div style={{ fontSize: 16, fontWeight: 600, marginTop: 6 }}>
            Stars earned across your public repos.
          </div>
        </div>

        <div className="pstar-in" style={{ padding: '24px 20px', flex: 1, display: 'flex', flexDirection: 'column', justifyContent: 'center' }}>
          <AutoFit
            text={stars.toLocaleString('en-US')}
            max={136}
            min={44}
            width={306}
            lineHeight={0.9}
            style={{ fontFamily: 'var(--font-poster)', fontWeight: 800, fontVariantNumeric: 'tabular-nums' }}
          >
            <span ref={countRef}>0</span>
          </AutoFit>
          <div style={{ fontFamily: 'var(--font-poster)', fontWeight: 700, fontSize: 36, marginTop: 4 }}>
            STARS
          </div>
        </div>

        <div className="pstar-in" style={{ borderTop: '1px solid rgba(15,15,16,0.22)', padding: '16px 20px 24px', fontFamily: 'var(--font-mono)', fontSize: 11, fontWeight: 700 }}>
          PUBLIC REPOSITORIES
        </div>
      </PosterFrame>
    </div>
  );
}

export function PosterLanguagesSlide() {
  const { data, paused } = useStage();
  const scopeRef = useRef<HTMLDivElement>(null);
  const tlRef = useRef<gsap.core.Timeline | null>(null);
  const langs = data.languages.slice(0, 5);
  const top = langs[0];
  const rest = langs.slice(1);

  useGSAP(
    () => {
      const tl = gsap.timeline({ defaults: { ease: MOTION.easeOut } });
      tl.from('.plg-in', { y: 16, autoAlpha: 0, duration: 0.45, stagger: 0.06 }, 0.06);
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
    <div ref={scopeRef} style={{ position: 'absolute', inset: 0 }}>
      <PosterFrame
        indexLabel="07"
        username={data.username}
        year={data.year}
        bg="#F2EFE9"
        ink="#0F0F10"
        pigment="#002FA7"
        ruleColor="rgba(15, 15, 16, 0.16)"
      >
        <div className="plg-in" style={{ padding: '22px 20px', borderBottom: '1px solid rgba(15,15,16,0.16)' }}>
          <div style={{ fontFamily: 'var(--font-mono)', fontSize: 10.5, color: '#002FA7', fontWeight: 700 }}>
            TOP LANGUAGES
          </div>
          <div style={{ fontSize: 15, opacity: 0.78, marginTop: 6 }}>
            What you wrote the most this year.
          </div>
        </div>

        {/* #1 Pigment Block */}
        <div
          className="plg-in"
          style={{
            padding: '22px 20px',
            backgroundColor: '#002FA7',
            color: '#F2EFE9',
            display: 'flex',
            flexDirection: 'column',
            gap: 10,
          }}
        >
          <div style={{ display: 'flex', justifyContent: 'space-between', fontFamily: 'var(--font-mono)', fontSize: 11, color: '#F7C600', fontWeight: 700 }}>
            <span>01 // TOP LANGUAGE</span>
            <span>{top.percent}%</span>
          </div>
          <AutoFit
            text={top.name.toUpperCase()}
            max={58}
            min={24}
            width={306}
            lineHeight={0.96}
            style={{ fontFamily: 'var(--font-poster)', fontWeight: 800 }}
          />
        </div>

        {/* #2-#5 Ruled Swiss Table */}
        <div style={{ flex: 1, display: 'flex', flexDirection: 'column' }}>
          {rest.map((lang, idx) => (
            <div
              key={lang.name}
              className="plg-in"
              style={{
                flex: 1,
                padding: '0 20px',
                borderBottom: '1px solid rgba(15, 15, 16, 0.14)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                gap: 12,
              }}
            >
              <div style={{ display: 'flex', alignItems: 'baseline', gap: 10, minWidth: 0 }}>
                <span style={{ fontFamily: 'var(--font-mono)', fontSize: 11, opacity: 0.5 }}>
                  0{idx + 2}
                </span>
                <span style={{ fontFamily: 'var(--font-poster)', fontWeight: 700, fontSize: 26, whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>
                  {lang.name.toUpperCase()}
                </span>
              </div>
              <span className="tabular" style={{ fontFamily: 'var(--font-mono)', fontSize: 12, fontWeight: 700, color: '#002FA7' }}>
                {lang.percent}%
              </span>
            </div>
          ))}
        </div>
      </PosterFrame>
    </div>
  );
}
