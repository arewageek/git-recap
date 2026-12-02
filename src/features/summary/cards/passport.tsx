import { AutoFit } from '../../../components/auto-fit';
import { Heatmap } from '../../../components/heatmap';
import { formatCompact } from '../../../lib/derive';
import type { SummaryCardDefinition, SummaryCardProps } from '../../../lib/types';

const MONTHS_SHORT = ['J', 'F', 'M', 'A', 'M', 'J', 'J', 'A', 'S', 'O', 'N', 'D'];

const THEMES = [
  {
    name: 'Noir',
    swatch: '#09090B',
    bg: '#09090B',
    border: 'rgba(255,255,255,0.14)',
    fg: '#F6F5F0',
    muted: 'rgba(246,245,240,0.54)',
    hairline: 'rgba(255,255,255,0.12)',
    barMuted: 'rgba(255,255,255,0.18)',
    accent: '#D6FF38',
    accentFg: '#09090B',
    secondary: '#FF449F',
    photoBg: '#16171C',
    bars: ['#D6FF38', '#FF449F', '#C4B5FD', '#FF6B1A', '#38BDF8'],
  },
  {
    name: 'Diplomat',
    swatch: '#0B162C',
    bg: '#0B162C',
    border: 'rgba(245,196,81,0.24)',
    fg: '#F6F2E9',
    muted: 'rgba(246,242,233,0.58)',
    hairline: 'rgba(245,196,81,0.18)',
    barMuted: 'rgba(246,242,233,0.2)',
    accent: '#F5C451',
    accentFg: '#0B162C',
    secondary: '#7DD3FC',
    photoBg: '#132240',
    bars: ['#F5C451', '#F6F2E9', '#7DD3FC', '#FF6B57', '#86EFAC'],
  },
  {
    name: 'Burgundy',
    swatch: '#3D0C19',
    bg: '#3D0C19',
    border: 'rgba(247,239,230,0.2)',
    fg: '#F7EFE6',
    muted: 'rgba(247,239,230,0.6)',
    hairline: 'rgba(247,239,230,0.18)',
    barMuted: 'rgba(247,239,230,0.2)',
    accent: '#F5C451',
    accentFg: '#3D0C19',
    secondary: '#FF8FA3',
    photoBg: '#521324',
    bars: ['#F5C451', '#F7EFE6', '#FF8FA3', '#D6FF38', '#93C5FD'],
  },
  {
    name: 'Forest',
    swatch: '#0A2E22',
    bg: '#0A2E22',
    border: 'rgba(214,255,56,0.2)',
    fg: '#F4EFE6',
    muted: 'rgba(244,239,230,0.6)',
    hairline: 'rgba(244,239,230,0.16)',
    barMuted: 'rgba(244,239,230,0.2)',
    accent: '#D6FF38',
    accentFg: '#0A2E22',
    secondary: '#6EE7B7',
    photoBg: '#123F30',
    bars: ['#D6FF38', '#F4EFE6', '#6EE7B7', '#FFE169', '#FF6B4A'],
  },
  {
    name: 'Chalk',
    swatch: '#F4EFE6',
    bg: '#F4EFE6',
    border: 'rgba(11,11,13,0.16)',
    fg: '#0B0B0D',
    muted: 'rgba(11,11,13,0.54)',
    hairline: 'rgba(11,11,13,0.14)',
    barMuted: 'rgba(11,11,13,0.16)',
    accent: '#F04422',
    accentFg: '#F4EFE6',
    secondary: '#0B0B0D',
    photoBg: '#E6E0D4',
    bars: ['#F04422', '#0B0B0D', '#0D7A5F', '#2B4BFF', '#D98A16'],
  },
];

function PassportCard({ data, avatar, themeIndex }: SummaryCardProps) {
  const t = THEMES[themeIndex] ?? THEMES[0];
  const hasActivity = data.totalCommits > 0;
  const maxMonth = Math.max(...data.monthly, 1);
  const langs = data.languages;

  return (
    <div
      style={{
        width: 342,
        height: 608,
        padding: '17px 18px 14px',
        borderRadius: 24,
        backgroundColor: t.bg,
        border: `1px solid ${t.border}`,
        color: t.fg,
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'space-between',
        position: 'relative',
        overflow: 'hidden',
      }}
    >
      {/* Top Passport Header */}
      <div
        style={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          paddingBottom: 9,
          borderBottom: `1.5px solid ${t.hairline}`,
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
          <span
            style={{
              width: 18,
              height: 18,
              borderRadius: 5,
              border: `1.5px solid ${t.accent}`,
              display: 'inline-grid',
              gridTemplateColumns: '1fr 1fr',
              gap: 2,
              padding: 3,
            }}
          >
            <span style={{ backgroundColor: t.accent, borderRadius: 1 }} />
            <span style={{ backgroundColor: t.accent, opacity: 0.4, borderRadius: 1 }} />
            <span style={{ backgroundColor: t.accent, opacity: 0.4, borderRadius: 1 }} />
            <span style={{ backgroundColor: t.accent, borderRadius: 1 }} />
          </span>
          <span
            style={{
              fontFamily: 'var(--font-mono)',
              fontSize: 10,
              fontWeight: 700,
              letterSpacing: '0.14em',
            }}
          >
            GITHUB PASSPORT
          </span>
        </div>

        <span
          className="chroma-body"
          style={{
            padding: '3px 9px',
            borderRadius: 99,
            backgroundColor: t.accent,
            color: t.accentFg,
            fontSize: 10,
            fontWeight: 800,
          }}
        >
          {data.rank}
        </span>
      </div>

      {/* Portrait + Structured Holder Fields */}
      <div style={{ display: 'flex', gap: 14, alignItems: 'stretch' }}>
        <div
          style={{
            width: 92,
            height: 114,
            borderRadius: 13,
            overflow: 'hidden',
            backgroundColor: t.photoBg,
            border: `1.5px solid ${t.hairline}`,
            flexShrink: 0,
            position: 'relative',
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
                fontSize: 26,
                color: t.accent,
              }}
            >
              {data.initials}
            </div>
          )}
          <span
            style={{
              position: 'absolute',
              left: 6,
              bottom: 6,
              padding: '2px 6px',
              borderRadius: 4,
              backgroundColor: t.accent,
              color: t.accentFg,
              fontFamily: 'var(--font-mono)',
              fontSize: 9,
              fontWeight: 800,
            }}
          >
            {data.year}
          </span>
        </div>

        <div
          style={{
            flex: 1,
            minWidth: 0,
            display: 'flex',
            flexDirection: 'column',
            justifyContent: 'space-between',
          }}
        >
          <div>
            <div style={{ fontFamily: 'var(--font-mono)', fontSize: 8.5, letterSpacing: '0.1em', color: t.muted }}>
              HOLDER
            </div>
            <AutoFit
              text={`@${data.username}`}
              max={17}
              min={10}
              width={198}
              lineHeight={1.15}
              className="chroma-body"
              style={{ fontWeight: 800, marginTop: 1 }}
            />
          </div>

          <div>
            <div style={{ fontFamily: 'var(--font-mono)', fontSize: 8.5, letterSpacing: '0.1em', color: t.muted }}>
              POWER LEVEL
            </div>
            <div className="chroma-display" style={{ fontSize: 18, lineHeight: '20px', color: t.accent, marginTop: 1 }}>
              {data.power}
            </div>
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 8 }}>
            <div>
              <div style={{ fontFamily: 'var(--font-mono)', fontSize: 8.5, letterSpacing: '0.08em', color: t.muted }}>
                ACTIVE
              </div>
              <div className="tabular" style={{ fontFamily: 'var(--font-mono)', fontSize: 11.5, fontWeight: 700, marginTop: 1 }}>
                {data.activeDays} days
              </div>
            </div>
            <div>
              <div style={{ fontFamily: 'var(--font-mono)', fontSize: 8.5, letterSpacing: '0.08em', color: t.muted }}>
                PEAK
              </div>
              <div style={{ fontFamily: 'var(--font-mono)', fontSize: 11.5, fontWeight: 700, marginTop: 1 }}>
                {hasActivity ? `${data.bestMonth.name.slice(0, 3)} · ${data.bestDay.name.slice(0, 3)}` : '—'}
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Sculptural Commits + Streak/Stars Block */}
      <div
        style={{
          display: 'grid',
          gridTemplateColumns: '1.35fr 1fr',
          gap: 12,
          paddingTop: 10,
          paddingBottom: 10,
          borderTop: `1px solid ${t.hairline}`,
          borderBottom: `1px solid ${t.hairline}`,
          alignItems: 'center',
        }}
      >
        <div style={{ minWidth: 0 }}>
          <div style={{ fontFamily: 'var(--font-mono)', fontSize: 9, letterSpacing: '0.1em', color: t.muted }}>
            TOTAL COMMITS
          </div>
          <AutoFit
            text={data.totalCommits.toLocaleString('en-US')}
            max={46}
            min={24}
            width={168}
            lineHeight={0.92}
            className="chroma-display tabular"
            style={{ marginTop: 3 }}
          />
          <div style={{ fontFamily: 'var(--font-mono)', fontSize: 9.5, color: t.muted, marginTop: 3 }}>
            {data.commitsPerDay} PER DAY
          </div>
        </div>

        <div
          style={{
            borderLeft: `1px solid ${t.hairline}`,
            paddingLeft: 12,
            display: 'flex',
            flexDirection: 'column',
            gap: 8,
          }}
        >
          <div>
            <div style={{ fontFamily: 'var(--font-mono)', fontSize: 8.5, letterSpacing: '0.08em', color: t.muted }}>
              STREAK
            </div>
            <div className="chroma-display tabular" style={{ fontSize: 21, lineHeight: '21px', color: t.secondary, marginTop: 2 }}>
              {data.longestStreak}d
            </div>
          </div>
          <div>
            <div style={{ fontFamily: 'var(--font-mono)', fontSize: 8.5, letterSpacing: '0.08em', color: t.muted }}>
              {data.stars > 0 ? 'STARS' : 'BEST DAY'}
            </div>
            <div className="chroma-display tabular" style={{ fontSize: 21, lineHeight: '21px', color: t.accent, marginTop: 2 }}>
              {data.stars > 0 ? formatCompact(data.stars) : data.maxCommitsInADay}
            </div>
          </div>
        </div>
      </div>

      {/* Top Languages Bar + Full Breakdown */}
      <div style={{ display: 'flex', flexDirection: 'column', gap: 6 }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline' }}>
          <span style={{ fontFamily: 'var(--font-mono)', fontSize: 9, letterSpacing: '0.08em', color: t.muted }}>
            TOP LANGUAGES
          </span>
          {langs.length === 0 && (
            <span className="chroma-body" style={{ fontSize: 12, fontWeight: 700 }}>
              {data.commitsPerDay}/day
            </span>
          )}
        </div>

        <div style={{ display: 'flex', height: 7, borderRadius: 99, overflow: 'hidden', backgroundColor: t.hairline }}>
          {langs.map((lang, idx) => (
            <div
              key={lang.name}
              style={{
                width: `${lang.percent}%`,
                height: '100%',
                backgroundColor: t.bars[idx % t.bars.length],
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
                  color: idx === 0 ? t.fg : t.muted,
                  fontWeight: idx === 0 ? 700 : 500,
                }}
              >
                <span
                  style={{
                    width: 6,
                    height: 6,
                    borderRadius: 2,
                    backgroundColor: t.bars[idx % t.bars.length],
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

      {/* 12-Month Commit History Chart */}
      <div style={{ display: 'flex', flexDirection: 'column', gap: 4 }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', fontFamily: 'var(--font-mono)', fontSize: 8.5, letterSpacing: '0.08em', color: t.muted }}>
          <span>MONTHLY COMMITS</span>
          <span>{hasActivity ? `${data.bestMonth.name.slice(0, 3).toUpperCase()} PEAK` : data.year}</span>
        </div>
        <div
          style={{
            height: 44,
            display: 'grid',
            gridTemplateColumns: 'repeat(12, 1fr)',
            gap: 4,
            alignItems: 'end',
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
                  backgroundColor: isPeak ? t.accent : t.barMuted,
                }}
              />
            );
          })}
        </div>
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(12, 1fr)',
            gap: 4,
            textAlign: 'center',
            fontFamily: 'var(--font-mono)',
            fontSize: 8.5,
            fontWeight: 700,
          }}
        >
          {MONTHS_SHORT.map((m, idx) => (
            <span key={idx} style={{ color: hasActivity && idx === data.bestMonth.index ? t.accent : t.muted }}>
              {m}
            </span>
          ))}
        </div>
      </div>

      {/* Full-Width Heatmap + Brand Imprint */}
      <div style={{ display: 'flex', flexDirection: 'column', gap: 7 }}>
        <Heatmap calendar={data.calendar} color={t.accent} width={306} gap={1.5} radius={1.1} />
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

export const passportCard: SummaryCardDefinition = {
  id: 'passport',
  label: 'Passport',
  edition: 'GitHub Passport',
  themes: THEMES.map(({ name, swatch }) => ({ name, swatch })),
  Card: PassportCard,
};
