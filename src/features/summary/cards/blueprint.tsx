import { AutoFit } from '../../../components/auto-fit';
import { Heatmap } from '../../../components/heatmap';
import { formatCompact } from '../../../lib/derive';
import type { SummaryCardDefinition, SummaryCardProps } from '../../../lib/types';

const MONTHS_SHORT = ['J', 'F', 'M', 'A', 'M', 'J', 'J', 'A', 'S', 'O', 'N', 'D'];

const THEMES = [
  { name: 'Noir', swatch: '#09090B', bg: '#09090B', fg: '#F6F5F0', muted: 'rgba(246,245,240,0.58)', accent: '#D6FF38', barMuted: 'rgba(246,245,240,0.2)', pillBg: '#D6FF38', pillFg: '#09090B', hairline: 'rgba(255,255,255,0.14)' },
  { name: 'Chalk', swatch: '#F4EFE6', bg: '#F4EFE6', fg: '#09090B', muted: 'rgba(9,9,11,0.58)', accent: '#FF3B1D', barMuted: 'rgba(9,9,11,0.16)', pillBg: '#09090B', pillFg: '#F4EFE6', hairline: 'rgba(9,9,11,0.14)' },
  { name: 'Acid', swatch: '#D6FF38', bg: '#D6FF38', fg: '#09090B', muted: 'rgba(9,9,11,0.62)', accent: '#09090B', barMuted: 'rgba(9,9,11,0.2)', pillBg: '#09090B', pillFg: '#D6FF38', hairline: 'rgba(9,9,11,0.18)' },
  { name: 'Lilac', swatch: '#C7B8FF', bg: '#C7B8FF', fg: '#09090B', muted: 'rgba(9,9,11,0.62)', accent: '#09090B', barMuted: 'rgba(9,9,11,0.2)', pillBg: '#09090B', pillFg: '#C7B8FF', hairline: 'rgba(9,9,11,0.18)' },
  { name: 'Vermilion', swatch: '#FF3B1D', bg: '#FF3B1D', fg: '#09090B', muted: 'rgba(9,9,11,0.64)', accent: '#09090B', barMuted: 'rgba(9,9,11,0.22)', pillBg: '#09090B', pillFg: '#F6F5F0', hairline: 'rgba(9,9,11,0.2)' },
];

function BlueprintCard({ data, avatar, themeIndex }: SummaryCardProps) {
  const t = THEMES[themeIndex] ?? THEMES[0];
  const hasActivity = data.totalCommits > 0;
  const maxMonth = Math.max(...data.monthly, 1);
  const langs = data.languages;

  return (
    <div
      style={{
        width: 342,
        height: 608,
        padding: '20px 22px 18px',
        borderRadius: 24,
        backgroundColor: t.bg,
        color: t.fg,
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'space-between',
        overflow: 'hidden',
      }}
    >
      {/* Top Identity Masthead */}
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 10 }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 9, minWidth: 0, flex: 1 }}>
          <div
            style={{
              width: 34,
              height: 34,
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
            width={162}
            lineHeight={1.2}
            className="chroma-body"
            style={{ fontWeight: 800 }}
          />
        </div>
        <span style={{ fontFamily: 'var(--font-mono)', fontSize: 11, fontWeight: 700 }}>
          {data.year}
        </span>
      </div>

      {/* Giant Sculptural Commits Hero + Power Pill */}
      <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
        <AutoFit
          text={data.totalCommits.toLocaleString('en-US')}
          max={92}
          min={36}
          width={298}
          lineHeight={0.84}
          className="chroma-display tabular"
        />
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 8 }}>
          <span style={{ fontFamily: 'var(--font-mono)', fontSize: 10, fontWeight: 700, color: t.muted }}>
            COMMITS · {data.rank.toUpperCase()}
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
              whiteSpace: 'nowrap',
            }}
          >
            {data.power}
          </span>
        </div>
      </div>

      {/* Tall 12-Month Gallery Pillar Chart */}
      <div style={{ display: 'flex', flexDirection: 'column', gap: 6 }}>
        <div
          style={{
            height: 100,
            display: 'grid',
            gridTemplateColumns: 'repeat(12, 1fr)',
            gap: 5,
            alignItems: 'end',
          }}
        >
          {data.monthly.map((val, idx) => {
            const isPeak = hasActivity && idx === data.bestMonth.index;
            const px = hasActivity ? Math.max(9, Math.round((val / maxMonth) * 100)) : 9;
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
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(12, 1fr)',
            gap: 5,
            textAlign: 'center',
            fontFamily: 'var(--font-mono)',
            fontSize: 9,
            fontWeight: 700,
          }}
        >
          {MONTHS_SHORT.map((m, idx) => (
            <span key={idx} style={{ opacity: hasActivity && idx === data.bestMonth.index ? 1 : 0.48 }}>
              {m}
            </span>
          ))}
        </div>
      </div>

      {/* Architectural 3-Column Metric Strip */}
      <div
        style={{
          display: 'grid',
          gridTemplateColumns: '1fr 1fr 1fr',
          gap: 10,
          paddingTop: 12,
          paddingBottom: 12,
          borderTop: `1px solid ${t.hairline}`,
          borderBottom: `1px solid ${t.hairline}`,
        }}
      >
        <div>
          <div style={{ fontFamily: 'var(--font-mono)', fontSize: 9, fontWeight: 600, color: t.muted }}>STREAK</div>
          <AutoFit
            text={`${data.longestStreak}d`}
            max={25}
            min={15}
            width={88}
            lineHeight={1.05}
            className="chroma-display tabular"
            style={{ marginTop: 3 }}
          />
        </div>
        <div>
          <div style={{ fontFamily: 'var(--font-mono)', fontSize: 9, fontWeight: 600, color: t.muted }}>BEST DAY</div>
          <AutoFit
            text={hasActivity ? data.bestDay.name.slice(0, 3) : '—'}
            max={25}
            min={15}
            width={88}
            lineHeight={1.05}
            className="chroma-display"
            style={{ marginTop: 3 }}
          />
        </div>
        <div>
          <div style={{ fontFamily: 'var(--font-mono)', fontSize: 9, fontWeight: 600, color: t.muted }}>
            {data.stars > 0 ? 'STARS' : 'ACTIVE'}
          </div>
          <AutoFit
            text={data.stars > 0 ? formatCompact(data.stars) : `${data.activeDays}d`}
            max={25}
            min={15}
            width={88}
            lineHeight={1.05}
            className="chroma-display tabular"
            style={{ marginTop: 3 }}
          />
        </div>
      </div>

      {/* Top Language Pills (All 5) */}
      {langs.length > 0 && (
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: 5 }}>
          {langs.slice(0, 5).map((lang, idx) => (
            <span
              key={lang.name}
              style={{
                padding: '3px 7px',
                borderRadius: 99,
                backgroundColor: idx === 0 ? t.pillBg : t.barMuted,
                color: idx === 0 ? t.pillFg : t.fg,
                fontFamily: 'var(--font-mono)',
                fontSize: 8.5,
                fontWeight: 700,
              }}
            >
              {lang.name} {lang.percent}%
            </span>
          ))}
        </div>
      )}

      {/* Heatmap + Neat Brand Imprint */}
      <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
        <Heatmap calendar={data.calendar} color={t.accent} width={298} gap={1.5} radius={1.2} />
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

export const blueprintCard: SummaryCardDefinition = {
  id: 'poster',
  label: 'Poster',
  edition: 'Gallery Poster',
  themes: THEMES.map(({ name, swatch }) => ({ name, swatch })),
  Card: BlueprintCard,
};
