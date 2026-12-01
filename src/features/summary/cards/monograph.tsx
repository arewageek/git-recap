import { AutoFit } from '../../../components/auto-fit';
import { Heatmap } from '../../../components/heatmap';
import { formatCompact } from '../../../lib/derive';
import type { SummaryCardDefinition, SummaryCardProps } from '../../../lib/types';

const THEMES = [
  { name: 'Paper', swatch: '#F7F5F0', bg: '#F7F5F0', fg: '#0D0E12', muted: 'rgba(13,14,18,0.58)', accent: '#1419FF', pillBg: '#0D0E12', pillFg: '#F7F5F0', hairline: 'rgba(13,14,18,0.14)' },
  { name: 'Obsidian', swatch: '#0B0C0F', bg: '#0B0C0F', fg: '#F7F5F0', muted: 'rgba(247,245,240,0.6)', accent: '#D6FF38', pillBg: '#D6FF38', pillFg: '#0B0C0F', hairline: 'rgba(247,245,240,0.14)' },
  { name: 'Forest', swatch: '#073B2B', bg: '#073B2B', fg: '#F7F5F0', muted: 'rgba(247,245,240,0.66)', accent: '#FFE169', pillBg: '#FFE169', pillFg: '#0D0E12', hairline: 'rgba(247,245,240,0.16)' },
  { name: 'Periwinkle', swatch: '#B8C0FF', bg: '#B8C0FF', fg: '#0D0E12', muted: 'rgba(13,14,18,0.62)', accent: '#1419FF', pillBg: '#0D0E12', pillFg: '#F7F5F0', hairline: 'rgba(13,14,18,0.16)' },
  { name: 'Tangerine', swatch: '#FF5C1A', bg: '#FF5C1A', fg: '#0D0E12', muted: 'rgba(13,14,18,0.68)', accent: '#0D0E12', pillBg: '#0D0E12', pillFg: '#F7F5F0', hairline: 'rgba(13,14,18,0.2)' },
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
      {/* Masthead */}
      <div
        style={{
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          paddingBottom: 12,
          borderBottom: `1px solid ${t.hairline}`,
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center', gap: 9, minWidth: 0 }}>
          <div
            style={{
              width: 30,
              height: 30,
              borderRadius: 9,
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
                  fontSize: 11,
                  color: t.pillFg,
                }}
              >
                {data.initials}
              </div>
            )}
          </div>
          <AutoFit
            text={`@${data.username}`}
            max={13}
            min={9}
            width={196}
            lineHeight={1.2}
            className="chroma-body"
            style={{ fontWeight: 700 }}
          />
        </div>
        <span style={{ fontFamily: 'var(--font-mono)', fontSize: 10.5, fontWeight: 700, color: t.muted }}>
          {data.year}
        </span>
      </div>

      {/* Editorial Cover Statement */}
      <div style={{ display: 'flex', flexDirection: 'column', gap: 6 }}>
        <div className="chroma-body" style={{ fontSize: 20, color: t.muted }}>
          In {data.year} I shipped
        </div>
        <AutoFit
          text={data.totalCommits.toLocaleString('en-US')}
          max={86}
          min={34}
          width={294}
          lineHeight={0.88}
          className="chroma-display tabular"
          style={{ color: t.accent }}
        />
        <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginTop: 2 }}>
          <span className="chroma-display" style={{ fontSize: 24, lineHeight: '26px' }}>
            {data.totalCommits === 1 ? 'commit.' : 'commits.'}
          </span>
          <span
            className="chroma-body"
            style={{
              padding: '4px 10px',
              borderRadius: 99,
              backgroundColor: t.pillBg,
              color: t.pillFg,
              fontSize: 11,
              fontWeight: 800,
            }}
          >
            {data.rank}
          </span>
        </div>
      </div>

      {/* Unboxed Stat Strip */}
      <div
        style={{
          display: 'grid',
          gridTemplateColumns: '1fr 1fr 1fr',
          gap: 12,
          paddingTop: 16,
          paddingBottom: 16,
          borderTop: `1px solid ${t.hairline}`,
          borderBottom: `1px solid ${t.hairline}`,
        }}
      >
        <div>
          <div style={{ fontFamily: 'var(--font-mono)', fontSize: 9.5, color: t.muted }}>STREAK</div>
          <AutoFit
            text={`${data.longestStreak}d`}
            max={24}
            min={14}
            width={88}
            lineHeight={1.08}
            className="chroma-display tabular"
            style={{ marginTop: 4 }}
          />
        </div>
        <div>
          <div style={{ fontFamily: 'var(--font-mono)', fontSize: 9.5, color: t.muted }}>MONTH</div>
          <AutoFit
            text={hasActivity ? data.bestMonth.name.slice(0, 3) : '—'}
            max={24}
            min={14}
            width={88}
            lineHeight={1.08}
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
            max={24}
            min={14}
            width={88}
            lineHeight={1.08}
            className="chroma-display tabular"
            style={{ marginTop: 4 }}
          />
        </div>
      </div>

      {/* Top Language / Best Day Row */}
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline' }}>
        <span style={{ fontFamily: 'var(--font-mono)', fontSize: 10, color: t.muted }}>
          {langs.length > 0 ? 'TOP LANGUAGE' : 'BEST DAY'}
        </span>
        <span className="chroma-display" style={{ fontSize: 18 }}>
          {langs.length > 0 ? `${langs[0].name} · ${langs[0].percent}%` : hasActivity ? data.bestDay.name : '—'}
        </span>
      </div>

      {/* Heatmap + Footer */}
      <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
        <Heatmap calendar={data.calendar} color={t.accent} width={294} gap={1.5} radius={1.2} />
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

export const monographCard: SummaryCardDefinition = {
  id: 'cover',
  label: 'Cover',
  edition: 'Cover Card',
  themes: THEMES.map(({ name, swatch }) => ({ name, swatch })),
  Card: MonographCard,
};
