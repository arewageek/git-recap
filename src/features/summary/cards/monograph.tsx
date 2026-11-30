import { AutoFit } from '../../../components/auto-fit';
import { Heatmap } from '../../../components/heatmap';
import { formatCompact } from '../../../lib/derive';
import type { SummaryCardDefinition, SummaryCardProps } from '../../../lib/types';

const THEMES = [
  { name: 'Editorial Cream', swatch: '#F3EFE6', bg: '#F3EFE6', fg: '#111110', accent: '#E83F25', pillBg: '#111110', pillFg: '#F3EFE6' },
  { name: 'Obsidian Press', swatch: '#121211', bg: '#121211', fg: '#F3EFE6', accent: '#D9F94E', pillBg: '#D9F94E', pillFg: '#111110' },
  { name: 'Ultramarine', swatch: '#1A4BFF', bg: '#1A4BFF', fg: '#F3EFE6', accent: '#D9F94E', pillBg: '#F3EFE6', pillFg: '#111110' },
  { name: 'Rose Monograph', swatch: '#F26487', bg: '#F26487', fg: '#111110', accent: '#F3EFE6', pillBg: '#111110', pillFg: '#F3EFE6' },
  { name: 'Ochre Edition', swatch: '#E59A1A', bg: '#E59A1A', fg: '#111110', accent: '#111110', pillBg: '#111110', pillFg: '#F3EFE6' },
];

function MonographCard({ data, avatar, themeIndex }: SummaryCardProps) {
  const t = THEMES[themeIndex] ?? THEMES[0];
  const hasActivity = data.totalCommits > 0;
  const langs = data.languages;

  return (
    <div
      style={{
        width: 342,
        height: 608,
        padding: '20px 22px 16px',
        borderRadius: 18,
        backgroundColor: t.bg,
        color: t.fg,
        display: 'flex',
        flexDirection: 'column',
        gap: 13,
        overflow: 'hidden',
        border: `1px solid ${t.fg === '#111110' ? 'rgba(17,17,16,0.16)' : 'rgba(243,239,230,0.16)'}`,
      }}
    >
      {/* Masthead */}
      <div
        style={{
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          borderBottom: `1.5px solid ${t.fg}`,
          paddingBottom: 10,
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center', gap: 9, minWidth: 0 }}>
          <div
            style={{
              width: 28,
              height: 28,
              borderRadius: 6,
              overflow: 'hidden',
              backgroundColor: t.pillBg,
              flexShrink: 0,
            }}
          >
            {avatar ? (
              <img src={avatar} alt="" style={{ width: '100%', height: '100%', objectFit: 'cover', display: 'block' }} />
            ) : (
              <div
                style={{
                  width: '100%',
                  height: '100%',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  fontSize: 10,
                  fontWeight: 700,
                  color: t.pillFg,
                }}
              >
                {data.initials}
              </div>
            )}
          </div>
          <AutoFit
            text={`@${data.username}`}
            max={12}
            min={8.5}
            width={196}
            lineHeight={1.2}
            style={{ fontWeight: 600 }}
          />
        </div>
        <span style={{ fontSize: 10, fontWeight: 700, letterSpacing: '0.12em' }}>
          {data.year}
        </span>
      </div>

      {/* Editorial Statement Headline */}
      <div style={{ display: 'flex', flexDirection: 'column', gap: 2 }}>
        <div
          style={{
            fontFamily: 'var(--font-serif)',
            fontStyle: 'italic',
            fontSize: 28,
            lineHeight: '30px',
          }}
        >
          This year I shipped
        </div>
        <AutoFit
          text={data.totalCommits.toLocaleString('en-US')}
          max={78}
          min={30}
          width={298}
          lineHeight={0.92}
          style={{
            fontFamily: 'var(--font-display)',
            fontWeight: 800,
            letterSpacing: '-0.06em',
            color: t.accent,
          }}
        />
        <div
          style={{
            fontFamily: 'var(--font-serif)',
            fontSize: 26,
            lineHeight: '28px',
          }}
        >
          {data.totalCommits === 1 ? 'commit.' : 'commits.'} {data.rank} of devs.
        </div>
      </div>

      {/* 3 Editorial Stat Rows */}
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 8 }}>
        <div
          style={{
            borderRadius: 10,
            backgroundColor: t.pillBg,
            color: t.pillFg,
            padding: '10px 12px',
          }}
        >
          <div style={{ fontSize: 9, letterSpacing: '0.1em', opacity: 0.72, textTransform: 'uppercase' }}>
            Streak
          </div>
          <div style={{ fontFamily: 'var(--font-display)', fontWeight: 800, fontSize: 20, marginTop: 4 }}>
            {data.longestStreak} {data.longestStreak === 1 ? 'day' : 'days'}
          </div>
        </div>

        <div
          style={{
            borderRadius: 10,
            border: `1.5px solid ${t.fg}`,
            padding: '10px 12px',
          }}
        >
          <div style={{ fontSize: 9, letterSpacing: '0.1em', opacity: 0.72, textTransform: 'uppercase' }}>
            {data.stars > 0 ? 'Stars' : 'Active days'}
          </div>
          <div style={{ fontFamily: 'var(--font-display)', fontWeight: 800, fontSize: 20, marginTop: 4 }}>
            {data.stars > 0 ? formatCompact(data.stars) : data.activeDays}
          </div>
        </div>

        <div
          style={{
            borderRadius: 10,
            border: `1.5px solid ${t.fg}`,
            padding: '10px 12px',
          }}
        >
          <div style={{ fontSize: 9, letterSpacing: '0.1em', opacity: 0.72, textTransform: 'uppercase' }}>
            Peak month
          </div>
          <AutoFit
            text={hasActivity ? data.bestMonth.name : '—'}
            max={18}
            min={11}
            width={118}
            lineHeight={1.2}
            style={{ fontFamily: 'var(--font-display)', fontWeight: 800, marginTop: 4 }}
          />
        </div>

        <div
          style={{
            borderRadius: 10,
            border: `1.5px solid ${t.fg}`,
            padding: '10px 12px',
          }}
        >
          <div style={{ fontSize: 9, letterSpacing: '0.1em', opacity: 0.72, textTransform: 'uppercase' }}>
            Peak day
          </div>
          <AutoFit
            text={hasActivity ? data.bestDay.name : '—'}
            max={18}
            min={11}
            width={118}
            lineHeight={1.2}
            style={{ fontFamily: 'var(--font-display)', fontWeight: 800, marginTop: 4 }}
          />
        </div>

        <div
          style={{
            borderRadius: 10,
            border: `1.5px solid ${t.fg}`,
            padding: '10px 12px',
          }}
        >
          <div style={{ fontSize: 9, letterSpacing: '0.1em', opacity: 0.72, textTransform: 'uppercase' }}>
            {langs.length > 0 ? 'Top language' : 'Daily avg'}
          </div>
          <AutoFit
            text={langs.length > 0 ? langs[0].name : `${data.commitsPerDay}/d`}
            max={17}
            min={10}
            width={118}
            lineHeight={1.2}
            style={{ fontFamily: 'var(--font-display)', fontWeight: 800, marginTop: 4 }}
          />
        </div>

        <div
          style={{
            borderRadius: 10,
            backgroundColor: t.pillBg,
            color: t.pillFg,
            padding: '10px 12px',
          }}
        >
          <div style={{ fontSize: 9, letterSpacing: '0.1em', opacity: 0.72, textTransform: 'uppercase' }}>
            Archetype
          </div>
          <AutoFit
            text={data.power}
            max={17}
            min={10}
            width={118}
            lineHeight={1.2}
            style={{ fontFamily: 'var(--font-display)', fontWeight: 800, marginTop: 4 }}
          />
        </div>
      </div>

      {/* Heatmap */}
      <div style={{ marginTop: 'auto' }}>
        <Heatmap
          calendar={data.calendar}
          color={t.accent === t.bg ? t.fg : t.accent}
          width={298}
          gap={1.5}
          radius={1.1}
        />
      </div>

      <div
        style={{
          display: 'flex',
          justifyContent: 'space-between',
          fontSize: 9.5,
          letterSpacing: '0.1em',
          textTransform: 'uppercase',
          opacity: 0.72,
        }}
      >
        <span>RECAP.DEV</span>
        <span>MONOGRAPH {data.year}</span>
      </div>
    </div>
  );
}

export const monographCard: SummaryCardDefinition = {
  id: 'monograph',
  label: 'Monograph',
  edition: 'ED. 05 · EDITORIAL COVER',
  themes: THEMES.map(({ name, swatch }) => ({ name, swatch })),
  Card: MonographCard,
};
