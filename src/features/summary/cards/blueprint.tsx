import { AutoFit } from '../../../components/auto-fit';
import { Heatmap } from '../../../components/heatmap';
import { formatCompact } from '../../../lib/derive';
import type { SummaryCardDefinition, SummaryCardProps } from '../../../lib/types';

const THEMES = [
  { name: 'Drafting Blue', swatch: '#0F2A6B', bg: '#0F2A6B', fg: '#EDF3FF', accent: '#93C5FD', grid: 'rgba(237,243,255,0.09)', line: 'rgba(237,243,255,0.28)' },
  { name: 'Graphite CAD', swatch: '#141518', bg: '#141518', fg: '#F3F4F6', accent: '#4ADE80', grid: 'rgba(243,244,246,0.07)', line: 'rgba(243,244,246,0.24)' },
  { name: 'Vellum White', swatch: '#F5F4F0', bg: '#F5F4F0', fg: '#141518', accent: '#1A4BFF', grid: 'rgba(20,21,24,0.06)', line: 'rgba(20,21,24,0.22)' },
  { name: 'Radar Green', swatch: '#0B1F17', bg: '#0B1F17', fg: '#E6F9EF', accent: '#34D399', grid: 'rgba(52,211,153,0.09)', line: 'rgba(52,211,153,0.28)' },
  { name: 'Copper Plate', swatch: '#231612', bg: '#231612', fg: '#FAF0E6', accent: '#F59E0B', grid: 'rgba(245,158,11,0.09)', line: 'rgba(245,158,11,0.28)' },
];

function BlueprintCard({ data, avatar, themeIndex }: SummaryCardProps) {
  const t = THEMES[themeIndex] ?? THEMES[0];
  const hasActivity = data.totalCommits > 0;

  const specs: [string, string][] = [
    ['COMMITS', data.totalCommits.toLocaleString('en-US')],
    ['STREAK', `${data.longestStreak}D`],
    ['RANK', data.rank],
    ['CLASS', data.power],
    ['PEAK MO', hasActivity ? data.bestMonth.name.slice(0, 3).toUpperCase() : '—'],
    ['PEAK DAY', hasActivity ? data.bestDay.name.slice(0, 3).toUpperCase() : '—'],
    data.stars > 0
      ? ['STARS', formatCompact(data.stars)]
      : ['ACTIVE', `${data.activeDays}D`],
    data.languages.length > 0
      ? ['LANG #1', data.languages[0].name]
      : ['CADENCE', `${data.commitsPerDay}/D`],
  ];

  return (
    <div
      style={{
        width: 342,
        height: 608,
        padding: 18,
        borderRadius: 18,
        backgroundColor: t.bg,
        backgroundImage: `linear-gradient(${t.grid} 1px, transparent 1px), linear-gradient(90deg, ${t.grid} 1px, transparent 1px)`,
        backgroundSize: '20px 20px',
        color: t.fg,
        display: 'flex',
        flexDirection: 'column',
        gap: 12,
        overflow: 'hidden',
        border: `1.5px solid ${t.line}`,
      }}
    >
      {/* Blueprint Title Block */}
      <div
        style={{
          display: 'flex',
          alignItems: 'center',
          gap: 12,
          paddingBottom: 12,
          borderBottom: `1px solid ${t.line}`,
        }}
      >
        <div
          style={{
            width: 48,
            height: 48,
            borderRadius: 99,
            overflow: 'hidden',
            border: `1.5px solid ${t.accent}`,
            padding: 2,
            flexShrink: 0,
          }}
        >
          {avatar ? (
            <img
              src={avatar}
              alt=""
              style={{ width: '100%', height: '100%', borderRadius: 99, objectFit: 'cover', display: 'block' }}
            />
          ) : (
            <div
              style={{
                width: '100%',
                height: '100%',
                borderRadius: 99,
                backgroundColor: t.accent,
                color: t.bg,
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                fontWeight: 700,
                fontSize: 15,
              }}
            >
              {data.initials}
            </div>
          )}
        </div>

        <div style={{ flex: 1, minWidth: 0 }}>
          <div style={{ fontSize: 9, letterSpacing: '0.14em', color: t.accent }}>
            DWG NO. {data.year}-GH // REV 01
          </div>
          <AutoFit
            text={`@${data.username}`}
            max={18}
            min={10}
            width={236}
            lineHeight={1.2}
            style={{ fontFamily: 'var(--font-display)', fontWeight: 700 }}
          />
        </div>
      </div>

      {/* Framed Contribution Elevation */}
      <div
        style={{
          border: `1px solid ${t.line}`,
          borderRadius: 10,
          padding: '12px 12px 10px',
          backgroundColor: 'rgba(0,0,0,0.08)',
        }}
      >
        <div
          style={{
            display: 'flex',
            justifyContent: 'space-between',
            fontSize: 9,
            letterSpacing: '0.12em',
            opacity: 0.72,
            marginBottom: 8,
          }}
        >
          <span>FIG. A — 53-WEEK ACTIVITY</span>
          <span>{formatCompact(data.totalCommits)} TOTAL</span>
        </div>
        <Heatmap
          calendar={data.calendar}
          color={t.accent}
          width={278}
          gap={1.5}
          radius={1}
        />
      </div>

      {/* 2x4 Architectural Spec Grid */}
      <div
        style={{
          flex: 1,
          display: 'grid',
          gridTemplateColumns: '1fr 1fr',
          gap: 8,
        }}
      >
        {specs.map(([label, value]) => (
          <div
            key={label}
            style={{
              border: `1px solid ${t.line}`,
              borderRadius: 8,
              padding: '8px 11px',
              display: 'flex',
              flexDirection: 'column',
              justifyContent: 'center',
              gap: 4,
            }}
          >
            <div style={{ display: 'flex', alignItems: 'center', gap: 5 }}>
              <span
                style={{
                  width: 5,
                  height: 5,
                  borderRadius: 1,
                  backgroundColor: t.accent,
                  display: 'inline-block',
                }}
              />
              <span style={{ fontSize: 9, letterSpacing: '0.1em', opacity: 0.7 }}>
                {label}
              </span>
            </div>
            <AutoFit
              text={value}
              max={18}
              min={10}
              width={124}
              lineHeight={1.1}
              style={{ fontFamily: 'var(--font-display)', fontWeight: 700 }}
            />
          </div>
        ))}
      </div>

      {/* Drafting Stamp Footer */}
      <div
        style={{
          display: 'flex',
          justifyContent: 'space-between',
          fontSize: 9,
          letterSpacing: '0.12em',
          opacity: 0.68,
          borderTop: `1px solid ${t.line}`,
          paddingTop: 8,
        }}
      >
        <span>SCALE 1:365</span>
        <span>RECAP.DEV // {data.year}</span>
      </div>
    </div>
  );
}

export const blueprintCard: SummaryCardDefinition = {
  id: 'blueprint',
  label: 'Blueprint',
  edition: 'ED. 04 · ARCHITECTURAL CAD',
  themes: THEMES.map(({ name, swatch }) => ({ name, swatch })),
  Card: BlueprintCard,
};
