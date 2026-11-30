import { AutoFit } from '../../../components/auto-fit';
import { Heatmap } from '../../../components/heatmap';
import { formatCompact } from '../../../lib/derive';
import type { SummaryCardDefinition, SummaryCardProps } from '../../../lib/types';

const THEMES = [
  {
    name: 'Newsprint',
    swatch: '#F3EFE6',
    bg: '#F3EFE6',
    fg: '#111110',
    accent: '#E83F25',
    tileA: '#111110',
    tileAFg: '#F3EFE6',
    tileB: '#EAE3D2',
    tileBFg: '#111110',
    bars: ['#E83F25', '#1A4BFF', '#15803D', '#E59A1A', '#111110'],
  },
  {
    name: 'Carbon Ink',
    swatch: '#141413',
    bg: '#141413',
    fg: '#F3EFE6',
    accent: '#D9F94E',
    tileA: '#D9F94E',
    tileAFg: '#111110',
    tileB: '#222220',
    tileBFg: '#F3EFE6',
    bars: ['#D9F94E', '#E83F25', '#60A5FA', '#F26487', '#A3A3A3'],
  },
  {
    name: 'Cobalt Press',
    swatch: '#1A4BFF',
    bg: '#1A4BFF',
    fg: '#F3EFE6',
    accent: '#D9F94E',
    tileA: '#111110',
    tileAFg: '#F3EFE6',
    tileB: 'rgba(243,239,230,0.14)',
    tileBFg: '#F3EFE6',
    bars: ['#D9F94E', '#F3EFE6', '#F26487', '#E59A1A', '#111110'],
  },
  {
    name: 'Forest Proof',
    swatch: '#15803D',
    bg: '#0E2418',
    fg: '#ECFDF5',
    accent: '#4ADE80',
    tileA: '#4ADE80',
    tileAFg: '#0E2418',
    tileB: 'rgba(236,253,245,0.1)',
    tileBFg: '#ECFDF5',
    bars: ['#4ADE80', '#D9F94E', '#34D399', '#A7F3D0', '#6EE7B7'],
  },
  {
    name: 'Vermilion',
    swatch: '#E83F25',
    bg: '#E83F25',
    fg: '#111110',
    accent: '#F3EFE6',
    tileA: '#111110',
    tileAFg: '#F3EFE6',
    tileB: '#F3EFE6',
    tileBFg: '#111110',
    bars: ['#111110', '#F3EFE6', '#D9F94E', '#1A4BFF', '#E59A1A'],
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
        padding: 16,
        borderRadius: 18,
        backgroundColor: t.bg,
        color: t.fg,
        display: 'flex',
        flexDirection: 'column',
        gap: 10,
        position: 'relative',
        overflow: 'hidden',
        border: `1px solid ${t.fg === '#111110' ? 'rgba(17,17,16,0.18)' : 'rgba(243,239,230,0.16)'}`,
      }}
    >
      {/* Top Header */}
      <div style={{ display: 'flex', gap: 12, alignItems: 'center' }}>
        <div
          style={{
            width: 68,
            height: 68,
            borderRadius: 10,
            overflow: 'hidden',
            flexShrink: 0,
            backgroundColor: t.tileA,
          }}
        >
          {avatar ? (
            <img
              src={avatar}
              alt=""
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
                fontSize: 24,
                color: t.tileAFg,
              }}
            >
              {data.initials}
            </div>
          )}
        </div>

        <div style={{ flex: 1, minWidth: 0, display: 'flex', flexDirection: 'column', gap: 4 }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <span
              style={{
                fontFamily: 'var(--font-display)',
                fontWeight: 800,
                fontSize: 26,
                lineHeight: '26px',
                letterSpacing: '-0.04em',
              }}
            >
              {data.year}
            </span>
            <span
              style={{
                fontSize: 9.5,
                fontWeight: 700,
                letterSpacing: '0.08em',
                padding: '3px 8px',
                borderRadius: 99,
                backgroundColor: t.tileA,
                color: t.tileAFg,
                textTransform: 'uppercase',
              }}
            >
              {data.rank}
            </span>
          </div>
          <AutoFit
            text={`@${data.username}`}
            max={12}
            min={8.5}
            width={220}
            lineHeight={1.2}
            style={{ fontWeight: 600, opacity: 0.85 }}
          />
          <div style={{ fontSize: 9.5, letterSpacing: '0.1em', opacity: 0.6, textTransform: 'uppercase' }}>
            SPECIMEN // {data.power}
          </div>
        </div>
      </div>

      {/* Row 1: Commits + Streak */}
      <div style={{ display: 'grid', gridTemplateColumns: '1.45fr 1fr', gap: 8, height: 138 }}>
        <div
          style={{
            borderRadius: 12,
            backgroundColor: t.tileA,
            color: t.tileAFg,
            padding: 12,
            display: 'flex',
            flexDirection: 'column',
            justifyContent: 'space-between',
          }}
        >
          <span style={{ fontSize: 9.5, letterSpacing: '0.1em', textTransform: 'uppercase', opacity: 0.72 }}>
            Commits
          </span>
          <AutoFit
            text={data.totalCommits.toLocaleString('en-US')}
            max={40}
            min={18}
            width={154}
            lineHeight={0.94}
            style={{
              fontFamily: 'var(--font-display)',
              fontWeight: 800,
              letterSpacing: '-0.05em',
            }}
          />
          <div style={{ display: 'flex', gap: 2.5, alignItems: 'flex-end', height: 28 }}>
            {data.monthly.map((val, idx) => (
              <div
                key={idx}
                style={{
                  flex: 1,
                  height: hasActivity ? Math.max(3, (val / maxMonth) * 28) : 3,
                  borderRadius: 1.5,
                  backgroundColor:
                    hasActivity && idx === data.bestMonth.index
                      ? t.accent === t.tileA
                        ? t.tileAFg
                        : t.accent
                      : t.tileAFg,
                  opacity: hasActivity && idx === data.bestMonth.index ? 1 : 0.35,
                }}
              />
            ))}
          </div>
        </div>

        <div
          style={{
            borderRadius: 12,
            backgroundColor: t.tileB,
            color: t.tileBFg,
            padding: 12,
            display: 'flex',
            flexDirection: 'column',
            justifyContent: 'space-between',
          }}
        >
          <span style={{ fontSize: 9.5, letterSpacing: '0.1em', textTransform: 'uppercase', opacity: 0.72 }}>
            Streak
          </span>
          <div>
            <AutoFit
              text={String(data.longestStreak)}
              max={42}
              min={22}
              width={96}
              lineHeight={0.92}
              style={{ fontFamily: 'var(--font-display)', fontWeight: 800, letterSpacing: '-0.05em' }}
            />
            <div style={{ fontSize: 10.5, fontWeight: 600, marginTop: 2 }}>
              {data.longestStreak === 1 ? 'day straight' : 'days straight'}
            </div>
          </div>
          <div style={{ display: 'flex', gap: 2.5 }}>
            {Array.from({ length: 7 }, (_, i) => (
              <div
                key={i}
                style={{
                  flex: 1,
                  height: 8,
                  borderRadius: 2,
                  backgroundColor: t.tileBFg,
                  opacity: i < 5 ? 0.9 : 0.3,
                }}
              />
            ))}
          </div>
        </div>
      </div>

      {/* Row 2: Peak Month / Peak Day / Stars (or Active Days) */}
      <div style={{ display: 'grid', gridTemplateColumns: '1.2fr 1fr 1fr', gap: 8, height: 84 }}>
        <div
          style={{
            borderRadius: 12,
            backgroundColor: t.tileB,
            color: t.tileBFg,
            padding: '10px 11px',
            display: 'flex',
            flexDirection: 'column',
            justifyContent: 'space-between',
          }}
        >
          <span style={{ fontSize: 9, letterSpacing: '0.09em', textTransform: 'uppercase', opacity: 0.68 }}>
            Best month
          </span>
          <AutoFit
            text={hasActivity ? data.bestMonth.name : '—'}
            max={18}
            min={11}
            width={92}
            lineHeight={1.1}
            style={{ fontFamily: 'var(--font-display)', fontWeight: 800 }}
          />
        </div>

        <div
          style={{
            borderRadius: 12,
            backgroundColor: t.tileB,
            color: t.tileBFg,
            padding: '10px 11px',
            display: 'flex',
            flexDirection: 'column',
            justifyContent: 'space-between',
          }}
        >
          <span style={{ fontSize: 9, letterSpacing: '0.09em', textTransform: 'uppercase', opacity: 0.68 }}>
            Best day
          </span>
          <AutoFit
            text={hasActivity ? data.bestDay.name.slice(0, 3) : '—'}
            max={24}
            min={14}
            width={74}
            lineHeight={1.05}
            style={{ fontFamily: 'var(--font-display)', fontWeight: 800 }}
          />
        </div>

        <div
          style={{
            borderRadius: 12,
            backgroundColor: t.tileB,
            color: t.tileBFg,
            padding: '10px 11px',
            display: 'flex',
            flexDirection: 'column',
            justifyContent: 'space-between',
          }}
        >
          <span style={{ fontSize: 9, letterSpacing: '0.09em', textTransform: 'uppercase', opacity: 0.68 }}>
            {data.stars > 0 ? 'Stars' : 'Active'}
          </span>
          <AutoFit
            text={data.stars > 0 ? formatCompact(data.stars) : `${data.activeDays}d`}
            max={24}
            min={13}
            width={74}
            lineHeight={1.05}
            style={{ fontFamily: 'var(--font-display)', fontWeight: 800 }}
          />
        </div>
      </div>

      {/* Row 3: Segmented Languages Bar (or Daily Cadence fallback) */}
      <div style={{ display: 'flex', flexDirection: 'column', gap: 6, padding: '4px 2px' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline' }}>
          <span style={{ fontSize: 9.5, letterSpacing: '0.1em', textTransform: 'uppercase', opacity: 0.72 }}>
            {langs.length > 0 ? (langs.length === 1 ? 'Language' : 'Top languages') : 'Daily cadence'}
          </span>
          <span style={{ fontFamily: 'var(--font-display)', fontWeight: 700, fontSize: 13 }}>
            {langs.length > 0 ? langs[0].name : `${data.commitsPerDay}/day`}
          </span>
        </div>

        <div
          style={{
            display: 'flex',
            height: 11,
            borderRadius: 4,
            overflow: 'hidden',
            backgroundColor: t.fg === '#111110' ? 'rgba(17,17,16,0.12)' : 'rgba(243,239,230,0.14)',
          }}
        >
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

        <div style={{ display: 'flex', flexWrap: 'wrap', gap: '4px 10px' }}>
          {langs.length > 0 ? (
            langs.map((lang, idx) => (
              <div key={lang.name} style={{ display: 'flex', alignItems: 'center', gap: 4, fontSize: 9.5 }}>
                <span
                  style={{
                    width: 7,
                    height: 7,
                    borderRadius: 2,
                    backgroundColor: t.bars[idx % t.bars.length],
                    display: 'inline-block',
                  }}
                />
                <span>
                  {lang.name.length > 16 ? `${lang.name.slice(0, 15)}…` : lang.name} {lang.percent}%
                </span>
              </div>
            ))
          ) : (
            <span style={{ fontSize: 9.5, opacity: 0.68 }}>
              {hasActivity ? `${data.activeDays} active days logged` : `No commits in ${data.year} yet`}
            </span>
          )}
        </div>
      </div>

      {/* Heatmap */}
      <div style={{ marginTop: 'auto', paddingTop: 6 }}>
        <Heatmap
          calendar={data.calendar}
          color={t.accent === t.bg ? t.fg : t.accent}
          width={310}
          gap={1.5}
          radius={1.1}
        />
      </div>

      {/* Footer */}
      <div
        style={{
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          borderTop: `1px solid ${t.fg === '#111110' ? 'rgba(17,17,16,0.16)' : 'rgba(243,239,230,0.16)'}`,
          paddingTop: 8,
          fontSize: 9.5,
          letterSpacing: '0.1em',
          textTransform: 'uppercase',
          opacity: 0.78,
        }}
      >
        <span>RECAP.DEV</span>
        <span>VOL. {data.year}</span>
      </div>
    </div>
  );
}

export const catalogCard: SummaryCardDefinition = {
  id: 'catalog',
  label: 'Catalog',
  edition: 'ED. 01 · SWISS SPECIMEN',
  themes: THEMES.map(({ name, swatch }) => ({ name, swatch })),
  Card: CatalogCard,
};
