import { AutoFit } from '../../../components/auto-fit';
import { Heatmap } from '../../../components/heatmap';
import { formatCompact } from '../../../lib/derive';
import type { SummaryCardDefinition, SummaryCardProps } from '../../../lib/types';

const THEMES = [
  {
    name: 'Cobalt',
    swatch: '#1419FF',
    bg: '#1419FF',
    fg: '#F7F5F0',
    muted: 'rgba(247,245,240,0.68)',
    hairline: 'rgba(247,245,240,0.18)',
    accent: '#D6FF38',
    accentFg: '#0D0E12',
    barMuted: 'rgba(247,245,240,0.24)',
    bars: ['#D6FF38', '#F7F5F0', '#FF4F79', '#B8C0FF', '#FFE169'],
  },
  {
    name: 'Obsidian',
    swatch: '#0B0C0F',
    bg: '#0B0C0F',
    fg: '#F7F5F0',
    muted: 'rgba(247,245,240,0.62)',
    hairline: 'rgba(247,245,240,0.14)',
    accent: '#FF4F79',
    accentFg: '#0B0C0F',
    barMuted: 'rgba(247,245,240,0.2)',
    bars: ['#FF4F79', '#D6FF38', '#B8C0FF', '#FF5C1A', '#F7F5F0'],
  },
  {
    name: 'Acid',
    swatch: '#D6FF38',
    bg: '#D6FF38',
    fg: '#0D0E12',
    muted: 'rgba(13,14,18,0.62)',
    hairline: 'rgba(13,14,18,0.16)',
    accent: '#0D0E12',
    accentFg: '#D6FF38',
    barMuted: 'rgba(13,14,18,0.2)',
    bars: ['#0D0E12', '#1419FF', '#FF3B1D', '#073B2B', '#6C2BFF'],
  },
  {
    name: 'Vermilion',
    swatch: '#FF3B1D',
    bg: '#FF3B1D',
    fg: '#0D0E12',
    muted: 'rgba(13,14,18,0.68)',
    hairline: 'rgba(13,14,18,0.18)',
    accent: '#0D0E12',
    accentFg: '#F7F5F0',
    barMuted: 'rgba(13,14,18,0.22)',
    bars: ['#0D0E12', '#F7F5F0', '#D6FF38', '#1419FF', '#FFE169'],
  },
  {
    name: 'Paper',
    swatch: '#F7F5F0',
    bg: '#F7F5F0',
    fg: '#0D0E12',
    muted: 'rgba(13,14,18,0.58)',
    hairline: 'rgba(13,14,18,0.12)',
    accent: '#1419FF',
    accentFg: '#F7F5F0',
    barMuted: 'rgba(13,14,18,0.14)',
    bars: ['#1419FF', '#FF3B1D', '#073B2B', '#6C2BFF', '#0D0E12'],
  },
];

function CatalogCard({ data, avatar, themeIndex }: SummaryCardProps) {
  const t = THEMES[themeIndex] ?? THEMES[0];
  const maxMonth = Math.max(...data.monthly, 1);
  const hasActivity = data.totalCommits > 0;
  const langs = data.languages;

  return (
    <div
      style={{
        width: 342,
        height: 608,
        padding: '22px 24px 18px',
        borderRadius: 24,
        backgroundColor: t.bg,
        color: t.fg,
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'space-between',
        position: 'relative',
        overflow: 'hidden',
      }}
    >
      {/* Top Identity Row */}
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 12 }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 11, minWidth: 0, flex: 1 }}>
          <div
            style={{
              width: 44,
              height: 44,
              borderRadius: 14,
              overflow: 'hidden',
              flexShrink: 0,
              backgroundColor: t.accent,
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
                  color: t.accentFg,
                }}
              >
                {data.initials}
              </div>
            )}
          </div>
          <div style={{ minWidth: 0, flex: 1 }}>
            <AutoFit
              text={`@${data.username}`}
              max={15}
              min={10}
              width={176}
              lineHeight={1.15}
              className="chroma-body"
              style={{ fontWeight: 700 }}
            />
            <div style={{ fontFamily: 'var(--font-mono)', fontSize: 10, color: t.muted, marginTop: 2 }}>
              {data.year} RECAP
            </div>
          </div>
        </div>

        <span
          className="chroma-body"
          style={{
            padding: '5px 11px',
            borderRadius: 99,
            backgroundColor: t.accent,
            color: t.accentFg,
            fontSize: 11,
            fontWeight: 800,
            flexShrink: 0,
          }}
        >
          {data.rank}
        </span>
      </div>

      {/* Sculptural Hero Metric + 12-Month Pill Strip */}
      <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
        <div style={{ fontFamily: 'var(--font-mono)', fontSize: 10, fontWeight: 600, letterSpacing: '0.1em', color: t.muted }}>
          TOTAL COMMITS
        </div>
        <AutoFit
          text={data.totalCommits.toLocaleString('en-US')}
          max={82}
          min={34}
          width={294}
          lineHeight={0.88}
          className="chroma-display tabular"
        />
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(12, 1fr)', gap: 5, alignItems: 'end', height: 54, marginTop: 4 }}>
          {data.monthly.map((val, idx) => {
            const isPeak = hasActivity && idx === data.bestMonth.index;
            const px = hasActivity ? Math.max(8, Math.round((val / maxMonth) * 54)) : 8;
            return (
              <div
                key={idx}
                style={{
                  height: px,
                  borderRadius: 99,
                  backgroundColor: isPeak ? t.accent : t.barMuted,
                }}
              />
            );
          })}
        </div>
      </div>

      {/* Unboxed 3-Column Stat Strip */}
      <div
        style={{
          display: 'grid',
          gridTemplateColumns: '1fr 1.15fr 0.9fr',
          gap: 10,
          paddingTop: 14,
          paddingBottom: 14,
          borderTop: `1px solid ${t.hairline}`,
          borderBottom: `1px solid ${t.hairline}`,
        }}
      >
        <div>
          <div style={{ fontFamily: 'var(--font-mono)', fontSize: 9.5, color: t.muted }}>STREAK</div>
          <AutoFit
            text={`${data.longestStreak}d`}
            max={26}
            min={16}
            width={84}
            lineHeight={1.05}
            className="chroma-display tabular"
            style={{ marginTop: 4 }}
          />
        </div>
        <div>
          <div style={{ fontFamily: 'var(--font-mono)', fontSize: 9.5, color: t.muted }}>BEST MONTH</div>
          <AutoFit
            text={hasActivity ? data.bestMonth.name.slice(0, 3) : '—'}
            max={26}
            min={16}
            width={96}
            lineHeight={1.05}
            className="chroma-display"
            style={{ marginTop: 4 }}
          />
        </div>
        <div>
          <div style={{ fontFamily: 'var(--font-mono)', fontSize: 9.5, color: t.muted }}>
            {data.stars > 0 ? 'STARS' : 'ACTIVE'}
          </div>
          <AutoFit
            text={data.stars > 0 ? formatCompact(data.stars) : `${data.activeDays}d`}
            max={26}
            min={15}
            width={78}
            lineHeight={1.05}
            className="chroma-display tabular"
            style={{ marginTop: 4 }}
          />
        </div>
      </div>

      {/* Languages Bar (or Daily Average) */}
      <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline' }}>
          <span style={{ fontFamily: 'var(--font-mono)', fontSize: 9.5, color: t.muted }}>
            {langs.length > 0 ? 'TOP LANGUAGES' : 'DAILY AVERAGE'}
          </span>
          <span className="chroma-body" style={{ fontSize: 13, fontWeight: 700 }}>
            {langs.length > 0 ? `${langs[0].name} · ${langs[0].percent}%` : `${data.commitsPerDay}/day`}
          </span>
        </div>

        <div
          style={{
            display: 'flex',
            height: 8,
            borderRadius: 99,
            overflow: 'hidden',
            backgroundColor: t.barMuted,
            gap: 2,
          }}
        >
          {langs.map((lang, idx) => (
            <div
              key={lang.name}
              style={{
                width: `${lang.percent}%`,
                height: '100%',
                borderRadius: 99,
                backgroundColor: t.bars[idx % t.bars.length],
              }}
            />
          ))}
        </div>
      </div>

      {/* Heatmap + Minimal Footer */}
      <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
        <Heatmap
          calendar={data.calendar}
          color={t.accent}
          width={294}
          gap={1.5}
          radius={1.2}
        />
        <div
          style={{
            display: 'flex',
            justifyContent: 'space-between',
            fontFamily: 'var(--font-mono)',
            fontSize: 10,
            color: t.muted,
          }}
        >
          <span>recap.dev</span>
          <span>{data.year}</span>
        </div>
      </div>
    </div>
  );
}

export const catalogCard: SummaryCardDefinition = {
  id: 'chroma',
  label: 'Chroma',
  edition: 'Chroma Card',
  themes: THEMES.map(({ name, swatch }) => ({ name, swatch })),
  Card: CatalogCard,
};
