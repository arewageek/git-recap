import { AutoFit } from '../../../components/auto-fit';
import { Heatmap } from '../../../components/heatmap';
import { formatCompact } from '../../../lib/derive';
import type { SummaryCardDefinition, SummaryCardProps } from '../../../lib/types';

const THEMES = [
  {
    name: 'Acid',
    swatch: '#D6FF38',
    shell: '#09090B',
    shellBorder: 'rgba(255,255,255,0.14)',
    fg: '#F6F5F0',
    muted: 'rgba(246,245,240,0.56)',
    hairline: 'rgba(255,255,255,0.11)',
    heroBg: '#D6FF38',
    heroFg: '#09090B',
    heroMuted: 'rgba(9,9,11,0.58)',
    heroBarMuted: 'rgba(9,9,11,0.22)',
    punch: '#1C1D22',
    a1: '#D6FF38',
    a2: '#FF449F',
    a3: '#C4B5FD',
    a4: '#FF6B1A',
    a5: '#38BDF8',
    powerBg: '#FF449F',
    powerFg: '#09090B',
    heatmap: '#D6FF38',
  },
  {
    name: 'Hyper Pink',
    swatch: '#FF449F',
    shell: '#09090B',
    shellBorder: 'rgba(255,255,255,0.14)',
    fg: '#F6F5F0',
    muted: 'rgba(246,245,240,0.56)',
    hairline: 'rgba(255,255,255,0.11)',
    heroBg: '#FF449F',
    heroFg: '#09090B',
    heroMuted: 'rgba(9,9,11,0.62)',
    heroBarMuted: 'rgba(9,9,11,0.22)',
    punch: '#1C1D22',
    a1: '#FF449F',
    a2: '#D6FF38',
    a3: '#38BDF8',
    a4: '#FFE169',
    a5: '#C4B5FD',
    powerBg: '#D6FF38',
    powerFg: '#09090B',
    heatmap: '#FF449F',
  },
  {
    name: 'Tangerine',
    swatch: '#FF5C1A',
    shell: '#09090B',
    shellBorder: 'rgba(255,255,255,0.14)',
    fg: '#F6F5F0',
    muted: 'rgba(246,245,240,0.56)',
    hairline: 'rgba(255,255,255,0.11)',
    heroBg: '#FF5C1A',
    heroFg: '#09090B',
    heroMuted: 'rgba(9,9,11,0.62)',
    heroBarMuted: 'rgba(9,9,11,0.22)',
    punch: '#1C1D22',
    a1: '#FF5C1A',
    a2: '#FFE169',
    a3: '#D6FF38',
    a4: '#C4B5FD',
    a5: '#F6F5F0',
    powerBg: '#FFE169',
    powerFg: '#09090B',
    heatmap: '#FF5C1A',
  },
  {
    name: 'Mint',
    swatch: '#34F58F',
    shell: '#09090B',
    shellBorder: 'rgba(255,255,255,0.14)',
    fg: '#F6F5F0',
    muted: 'rgba(246,245,240,0.56)',
    hairline: 'rgba(255,255,255,0.11)',
    heroBg: '#34F58F',
    heroFg: '#09090B',
    heroMuted: 'rgba(9,9,11,0.6)',
    heroBarMuted: 'rgba(9,9,11,0.22)',
    punch: '#1C1D22',
    a1: '#34F58F',
    a2: '#FFE169',
    a3: '#FF5C8A',
    a4: '#38BDF8',
    a5: '#C4B5FD',
    powerBg: '#FFE169',
    powerFg: '#09090B',
    heatmap: '#34F58F',
  },
  {
    name: 'Chalk',
    swatch: '#F4EFE6',
    shell: '#F4EFE6',
    shellBorder: 'rgba(11,11,11,0.16)',
    fg: '#0B0B0D',
    muted: 'rgba(11,11,13,0.56)',
    hairline: 'rgba(11,11,13,0.14)',
    heroBg: '#0B0B0D',
    heroFg: '#F4EFE6',
    heroMuted: 'rgba(244,239,230,0.56)',
    heroBarMuted: 'rgba(244,239,230,0.22)',
    punch: 'rgba(11,11,13,0.14)',
    a1: '#F04422',
    a2: '#0B0B0D',
    a3: '#0D7A5F',
    a4: '#2B4BFF',
    a5: '#D98A16',
    powerBg: '#F04422',
    powerFg: '#F4EFE6',
    heatmap: '#F04422',
  },
];

function FourPointStar({ color, size = 14 }: { color: string; size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 16 16" fill="none" aria-hidden="true">
      <path
        d="M8 0.5L9.9 6.1L15.5 8L9.9 9.9L8 15.5L6.1 9.9L0.5 8L6.1 6.1L8 0.5Z"
        fill={color}
      />
    </svg>
  );
}

function CatalogCard({ data, avatar, themeIndex }: SummaryCardProps) {
  const t = THEMES[themeIndex] ?? THEMES[0];
  const maxMonth = Math.max(...data.monthly, 1);
  const hasActivity = data.totalCommits > 0;
  const langs = data.languages;
  const barPalette = [t.a1, t.a2, t.a3, t.a4, t.a5];
  const streakCapsules = data.longestStreak > 0 ? Math.min(7, Math.max(2, Math.round(data.longestStreak / 15))) : 0;

  return (
    <div
      style={{
        width: 342,
        height: 608,
        padding: '16px 15px 16px',
        borderRadius: 24,
        backgroundColor: t.shell,
        border: `1px solid ${t.shellBorder}`,
        color: t.fg,
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'space-between',
        position: 'relative',
        overflow: 'hidden',
      }}
    >
      {/* Vibrant Flat Pigment Hero Block */}
      <div
        style={{
          borderRadius: 16,
          backgroundColor: t.heroBg,
          color: t.heroFg,
          padding: '15px 16px 15px',
          display: 'flex',
          flexDirection: 'column',
          gap: 10,
        }}
      >
        <div
          style={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
          }}
        >
          <span
            style={{
              fontFamily: 'var(--font-mono)',
              fontSize: 10.5,
              fontWeight: 700,
              letterSpacing: '0.1em',
              color: t.heroMuted,
            }}
          >
            MY {data.year}
          </span>
          <span
            className="chroma-body"
            style={{
              padding: '3px 9px',
              borderRadius: 99,
              backgroundColor: t.heroFg,
              color: t.heroBg,
              fontSize: 10.5,
              fontWeight: 800,
            }}
          >
            {data.rank}
          </span>
        </div>

        <div style={{ display: 'flex', flexDirection: 'column', gap: 2 }}>
          <AutoFit
            text={data.totalCommits.toLocaleString('en-US')}
            max={68}
            min={30}
            width={280}
            lineHeight={0.86}
            className="chroma-display tabular"
          />
          <div
            style={{
              display: 'flex',
              justifyContent: 'space-between',
              fontFamily: 'var(--font-mono)',
              fontSize: 10,
              fontWeight: 700,
              color: t.heroMuted,
              marginTop: 4,
            }}
          >
            <span>COMMITS</span>
            <span>{data.commitsPerDay}/DAY</span>
          </div>
        </div>

        {/* Chunky 12-Month Bars Inside Hero Block */}
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(12, 1fr)',
            gap: 4,
            alignItems: 'end',
            height: 44,
          }}
        >
          {data.monthly.map((val, idx) => {
            const isPeak = hasActivity && idx === data.bestMonth.index;
            const px = hasActivity ? Math.max(5, Math.round((val / maxMonth) * 44)) : 5;
            return (
              <div
                key={idx}
                style={{
                  height: px,
                  borderRadius: 3,
                  backgroundColor: isPeak ? t.heroFg : t.heroBarMuted,
                }}
              />
            );
          })}
        </div>
      </div>

      {/* Identity + Playful Power Level Row */}
      <div
        style={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          gap: 10,
          padding: '2px 2px',
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center', gap: 10, minWidth: 0, flex: 1 }}>
          <div
            style={{
              width: 48,
              height: 48,
              borderRadius: 13,
              overflow: 'hidden',
              flexShrink: 0,
              backgroundColor: t.a1,
            }}
          >
            {avatar ? (
              <img
                src={avatar}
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
                  fontSize: 16,
                  color: '#09090B',
                }}
              >
                {data.initials}
              </div>
            )}
          </div>

          <div style={{ minWidth: 0, flex: 1 }}>
            <AutoFit
              text={`@${data.username}`}
              max={16}
              min={10}
              width={142}
              lineHeight={1.15}
              className="chroma-body"
              style={{ fontWeight: 800 }}
            />
            <div style={{ fontFamily: 'var(--font-mono)', fontSize: 9.5, color: t.muted, marginTop: 2 }}>
              {data.activeDays} ACTIVE DAYS
            </div>
          </div>
        </div>

        <div
          style={{
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'flex-end',
            gap: 3,
            flexShrink: 0,
          }}
        >
          <span
            style={{
              fontFamily: 'var(--font-mono)',
              fontSize: 8.5,
              letterSpacing: '0.1em',
              color: t.muted,
            }}
          >
            POWER LEVEL
          </span>
          <span
            className="chroma-body"
            style={{
              padding: '4px 10px',
              borderRadius: 99,
              backgroundColor: t.powerBg,
              color: t.powerFg,
              fontSize: 11.5,
              fontWeight: 800,
              whiteSpace: 'nowrap',
            }}
          >
            {data.power}
          </span>
        </div>
      </div>

      {/* Color-Tagged Micro-Graphic 3-Stat Readout */}
      <div
        style={{
          display: 'grid',
          gridTemplateColumns: '1.1fr 1fr 0.9fr',
          gap: 10,
          paddingTop: 12,
          paddingBottom: 12,
          borderTop: `1px solid ${t.hairline}`,
          borderBottom: `1px solid ${t.hairline}`,
        }}
      >
        {/* Streak + 7-capsule gauge */}
        <div style={{ display: 'flex', flexDirection: 'column', justifyContent: 'space-between', gap: 6 }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 5 }}>
            <span style={{ width: 6, height: 6, borderRadius: 99, backgroundColor: t.a2 }} />
            <span style={{ fontFamily: 'var(--font-mono)', fontSize: 9, fontWeight: 600, color: t.muted }}>
              STREAK
            </span>
          </div>
          <AutoFit
            text={`${data.longestStreak}d`}
            max={28}
            min={16}
            width={92}
            lineHeight={1.0}
            className="chroma-display tabular"
          />
          <div style={{ display: 'flex', gap: 3 }}>
            {Array.from({ length: 7 }, (_, i) => (
              <span
                key={i}
                style={{
                  flex: 1,
                  height: 5,
                  borderRadius: 2,
                  backgroundColor: i < streakCapsules ? t.a2 : t.hairline,
                }}
              />
            ))}
          </div>
        </div>

        {/* Peak Month + Weekday */}
        <div style={{ display: 'flex', flexDirection: 'column', justifyContent: 'space-between', gap: 6 }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 5 }}>
            <span style={{ width: 6, height: 6, borderRadius: 99, backgroundColor: t.a3 }} />
            <span style={{ fontFamily: 'var(--font-mono)', fontSize: 9, fontWeight: 600, color: t.muted }}>
              PEAK
            </span>
          </div>
          <AutoFit
            text={hasActivity ? data.bestMonth.name.slice(0, 3) : '—'}
            max={28}
            min={16}
            width={88}
            lineHeight={1.0}
            className="chroma-display"
          />
          <div style={{ fontFamily: 'var(--font-mono)', fontSize: 9.5, fontWeight: 700, color: t.a3 }}>
            {hasActivity ? `${data.bestDay.name.slice(0, 3).toUpperCase()}S` : '—'}
          </div>
        </div>

        {/* Stars + 4-point star mark */}
        <div style={{ display: 'flex', flexDirection: 'column', justifyContent: 'space-between', gap: 6 }}>
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
            <span style={{ fontFamily: 'var(--font-mono)', fontSize: 9, fontWeight: 600, color: t.muted }}>
              {data.stars > 0 ? 'STARS' : 'BEST DAY'}
            </span>
            <FourPointStar color={t.a4} size={11} />
          </div>
          <AutoFit
            text={data.stars > 0 ? formatCompact(data.stars) : String(data.maxCommitsInADay)}
            max={28}
            min={15}
            width={78}
            lineHeight={1.0}
            className="chroma-display tabular"
          />
          <div style={{ fontFamily: 'var(--font-mono)', fontSize: 9.5, fontWeight: 700, color: t.a4 }}>
            {data.stars > 0 ? 'ALL TIME' : 'MAX/DAY'}
          </div>
        </div>
      </div>

      {/* Choreographed Language Ribbon */}
      <div style={{ display: 'flex', flexDirection: 'column', gap: 7 }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline' }}>
          <span style={{ fontFamily: 'var(--font-mono)', fontSize: 9.5, fontWeight: 600, color: t.muted }}>
            {langs.length > 0 ? 'LANGUAGES' : 'DAILY PACE'}
          </span>
          <span className="chroma-body" style={{ fontSize: 13, fontWeight: 800 }}>
            {langs.length > 0 ? langs[0].name : `${data.commitsPerDay}/day`}
          </span>
        </div>

        <div
          style={{
            display: 'flex',
            height: 9,
            borderRadius: 99,
            overflow: 'hidden',
            backgroundColor: t.hairline,
          }}
        >
          {langs.map((lang, idx) => (
            <div
              key={lang.name}
              style={{
                width: `${lang.percent}%`,
                height: '100%',
                backgroundColor: barPalette[idx % barPalette.length],
              }}
            />
          ))}
        </div>

        {langs.length > 0 && (
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '4px 10px' }}>
            {langs.slice(0, 5).map((lang, idx) => (
              <div
                key={lang.name}
                style={{
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: 4,
                  fontFamily: 'var(--font-mono)',
                  fontSize: 9.5,
                  color: t.muted,
                }}
              >
                <span
                  style={{
                    width: 6,
                    height: 6,
                    borderRadius: 2,
                    backgroundColor: barPalette[idx % barPalette.length],
                  }}
                />
                <span>
                  {lang.name.length > 11 ? `${lang.name.slice(0, 10)}…` : lang.name} {lang.percent}%
                </span>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* High-Contrast Contribution Grid + Neat Brand Imprint */}
      <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
        <Heatmap
          calendar={data.calendar}
          color={t.heatmap}
          width={310}
          gap={1.5}
          radius={1.2}
        />
        <div
          style={{
            display: 'flex',
            justifyContent: 'space-between',
            fontFamily: 'var(--font-mono)',
            fontSize: 9,
            color: t.muted,
          }}
        >
          <span>git-recap.pxxl.app</span>
          <span>{data.year}</span>
        </div>
      </div>
    </div>
  );
}

export const catalogCard: SummaryCardDefinition = {
  id: 'bold',
  label: 'Bold',
  edition: 'Bold Card',
  themes: THEMES.map(({ name, swatch }) => ({ name, swatch })),
  Card: CatalogCard,
};
