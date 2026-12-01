import { AutoFit } from '../../../components/auto-fit';
import { Heatmap } from '../../../components/heatmap';
import { formatCompact } from '../../../lib/derive';
import type { SummaryCardDefinition, SummaryCardProps } from '../../../lib/types';

const THEMES = [
  { name: 'Vermilion', swatch: '#FF3B1D', bg: '#FF3B1D', fg: '#0D0E12', muted: 'rgba(13,14,18,0.68)', accent: '#0D0E12', pillBg: '#0D0E12', pillFg: '#F7F5F0', hairline: 'rgba(13,14,18,0.2)' },
  { name: 'Violet', swatch: '#6C2BFF', bg: '#6C2BFF', fg: '#F7F5F0', muted: 'rgba(247,245,240,0.72)', accent: '#D6FF38', pillBg: '#D6FF38', pillFg: '#0D0E12', hairline: 'rgba(247,245,240,0.2)' },
  { name: 'Obsidian', swatch: '#0B0C0F', bg: '#0B0C0F', fg: '#F7F5F0', muted: 'rgba(247,245,240,0.6)', accent: '#D6FF38', pillBg: '#D6FF38', pillFg: '#0B0C0F', hairline: 'rgba(247,245,240,0.14)' },
  { name: 'Acid', swatch: '#D6FF38', bg: '#D6FF38', fg: '#0D0E12', muted: 'rgba(13,14,18,0.62)', accent: '#0D0E12', pillBg: '#0D0E12', pillFg: '#D6FF38', hairline: 'rgba(13,14,18,0.18)' },
  { name: 'Paper', swatch: '#F7F5F0', bg: '#F7F5F0', fg: '#0D0E12', muted: 'rgba(13,14,18,0.58)', accent: '#1419FF', pillBg: '#1419FF', pillFg: '#F7F5F0', hairline: 'rgba(13,14,18,0.14)' },
];

function BlueprintCard({ data, avatar, themeIndex }: SummaryCardProps) {
  const t = THEMES[themeIndex] ?? THEMES[0];
  const hasActivity = data.totalCommits > 0;

  const stats: [string, string][] = [
    ['COMMITS', data.totalCommits.toLocaleString('en-US')],
    ['STREAK', `${data.longestStreak}d`],
    ['BEST MONTH', hasActivity ? data.bestMonth.name.slice(0, 3) : '—'],
    data.languages.length > 0
      ? ['TOP LANG', data.languages[0].name]
      : data.stars > 0
        ? ['STARS', formatCompact(data.stars)]
        : ['ACTIVE', `${data.activeDays}d`],
  ];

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
        overflow: 'hidden',
      }}
    >
      {/* Top Bar */}
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 10 }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 9, minWidth: 0, flex: 1 }}>
          <div
            style={{
              width: 32,
              height: 32,
              borderRadius: 10,
              overflow: 'hidden',
              backgroundColor: t.pillBg,
              flexShrink: 0,
            }}
          >
            {avatar ? (
              <img src={avatar} alt="" crossOrigin="anonymous" style={{ width: '100%', height: '100%', objectFit: 'cover', display: 'block' }} />
            ) : (
              <div
                className="chroma-display"
                style={{
                  width: '100%',
                  height: '100%',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  fontSize: 12,
                  color: t.pillFg,
                }}
              >
                {data.initials}
              </div>
            )}
          </div>
          <AutoFit
            text={`@${data.username}`}
            max={14}
            min={10}
            width={176}
            lineHeight={1.2}
            className="chroma-body"
            style={{ fontWeight: 700 }}
          />
        </div>
        <span
          className="chroma-body"
          style={{
            padding: '4px 10px',
            borderRadius: 99,
            backgroundColor: t.pillBg,
            color: t.pillFg,
            fontSize: 11,
            fontWeight: 800,
            flexShrink: 0,
          }}
        >
          {data.rank}
        </span>
      </div>

      {/* Monumental Year + Heatmap Centerpiece */}
      <div style={{ display: 'flex', flexDirection: 'column', gap: 18 }}>
        <AutoFit
          text={String(data.year)}
          max={118}
          min={64}
          width={294}
          lineHeight={0.86}
          className="chroma-display tabular"
        />
        <Heatmap calendar={data.calendar} color={t.accent} width={294} gap={1.5} radius={1.2} />
      </div>

      {/* Unboxed 2x2 Sculptural Stat Grid */}
      <div
        style={{
          display: 'grid',
          gridTemplateColumns: '1fr 1fr',
          rowGap: 18,
          columnGap: 18,
          paddingTop: 18,
          paddingBottom: 18,
          borderTop: `1px solid ${t.hairline}`,
          borderBottom: `1px solid ${t.hairline}`,
        }}
      >
        {stats.map(([label, value]) => (
          <div key={label} style={{ minWidth: 0 }}>
            <div style={{ fontFamily: 'var(--font-mono)', fontSize: 9.5, fontWeight: 600, color: t.muted }}>
              {label}
            </div>
            <AutoFit
              text={value}
              max={30}
              min={15}
              width={136}
              lineHeight={1.05}
              className="chroma-display tabular"
              style={{ marginTop: 4 }}
            />
          </div>
        ))}
      </div>

      {/* Minimal Footer */}
      <div
        style={{
          display: 'flex',
          justifyContent: 'space-between',
          fontFamily: 'var(--font-mono)',
          fontSize: 10,
          color: t.muted,
        }}
      >
        <span>@{data.username}</span>
        <span>{data.bestDay.commits > 0 ? `${data.bestDay.name.toUpperCase()}S` : data.year}</span>
      </div>
    </div>
  );
}

export const blueprintCard: SummaryCardDefinition = {
  id: 'poster',
  label: 'Poster',
  edition: 'Poster Card',
  themes: THEMES.map(({ name, swatch }) => ({ name, swatch })),
  Card: BlueprintCard,
};
