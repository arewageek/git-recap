import { AutoFit } from '../../../components/auto-fit';
import { Heatmap } from '../../../components/heatmap';
import { formatCompact } from '../../../lib/derive';
import type { SummaryCardDefinition, SummaryCardProps } from '../../../lib/types';

const THEMES = [
  { name: 'Acid', swatch: '#D6FF38', card: '#0B0C0F', sleeve: '#D6FF38', disc: '#0D0E12', peak: '#FF3B1D', sleeveText: '#0D0E12', fg: '#F7F5F0', muted: 'rgba(247,245,240,0.6)', hairline: 'rgba(247,245,240,0.12)' },
  { name: 'Vermilion', swatch: '#FF3B1D', card: '#0B0C0F', sleeve: '#FF3B1D', disc: '#0D0E12', peak: '#F7F5F0', sleeveText: '#0D0E12', fg: '#F7F5F0', muted: 'rgba(247,245,240,0.6)', hairline: 'rgba(247,245,240,0.12)' },
  { name: 'Cobalt', swatch: '#1419FF', card: '#F7F5F0', sleeve: '#1419FF', disc: '#F7F5F0', peak: '#D6FF38', sleeveText: '#F7F5F0', fg: '#0D0E12', muted: 'rgba(13,14,18,0.58)', hairline: 'rgba(13,14,18,0.12)' },
  { name: 'Violet', swatch: '#6C2BFF', card: '#0B0C0F', sleeve: '#6C2BFF', disc: '#0B0C0F', peak: '#D6FF38', sleeveText: '#F7F5F0', fg: '#F7F5F0', muted: 'rgba(247,245,240,0.6)', hairline: 'rgba(247,245,240,0.12)' },
  { name: 'Forest', swatch: '#073B2B', card: '#073B2B', sleeve: '#FFE169', disc: '#073B2B', peak: '#FF5C1A', sleeveText: '#0D0E12', fg: '#F7F5F0', muted: 'rgba(247,245,240,0.62)', hairline: 'rgba(247,245,240,0.14)' },
];

function VinylCard({ data, themeIndex }: SummaryCardProps) {
  const t = THEMES[themeIndex] ?? THEMES[0];
  const hasActivity = data.totalCommits > 0;
  const totalMonthly = data.monthly.reduce((s, n) => s + n, 0);
  const slices =
    totalMonthly <= 0
      ? data.monthly.map(() => 12)
      : data.monthly.map((n) => Math.max(3, (n / totalMonthly) * 140));

  const tracks: [string, string][] = [
    ['Longest streak', `${data.longestStreak} ${data.longestStreak === 1 ? 'day' : 'days'}`],
    ['Best month', hasActivity ? data.bestMonth.name : '—'],
    ['Best day', hasActivity ? data.bestDay.name : '—'],
    data.stars > 0
      ? ['Stars earned', formatCompact(data.stars)]
      : ['Active days', String(data.activeDays)],
    data.languages.length > 0
      ? [data.languages[0].name, `${data.languages[0].percent}%`]
      : ['Daily average', `${data.commitsPerDay}/day`],
  ];

  return (
    <div
      style={{
        width: 342,
        height: 608,
        padding: '16px 16px 16px',
        borderRadius: 24,
        backgroundColor: t.card,
        color: t.fg,
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'space-between',
        overflow: 'hidden',
      }}
    >
      {/* Sleeve Art */}
      <div
        style={{
          width: 310,
          height: 276,
          borderRadius: 16,
          backgroundColor: t.sleeve,
          color: t.sleeveText,
          position: 'relative',
          overflow: 'hidden',
          flexShrink: 0,
        }}
      >
        <div
          style={{
            position: 'absolute',
            left: 16,
            right: 16,
            top: 14,
            display: 'flex',
            justifyContent: 'space-between',
            fontFamily: 'var(--font-mono)',
            fontSize: 10,
            fontWeight: 700,
            letterSpacing: '0.08em',
          }}
        >
          <span>{data.year}</span>
          <span>{data.rank.toUpperCase()}</span>
        </div>

        {/* Circular 12-Month Stacked Disc */}
        <div
          style={{
            position: 'absolute',
            left: '50%',
            top: 38,
            marginLeft: -86,
            width: 172,
            height: 172,
            borderRadius: 999,
            overflow: 'hidden',
            display: 'flex',
            flexDirection: 'column',
            gap: 3.5,
          }}
        >
          {slices.map((h, idx) => (
            <div
              key={idx}
              style={{
                width: '100%',
                height: h,
                backgroundColor: hasActivity && idx === data.bestMonth.index ? t.peak : t.disc,
                flexShrink: 0,
              }}
            />
          ))}
        </div>

        <div
          style={{
            position: 'absolute',
            left: 16,
            right: 16,
            bottom: 12,
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'flex-end',
          }}
        >
          <AutoFit
            text={data.totalCommits.toLocaleString('en-US')}
            max={44}
            min={20}
            width={196}
            lineHeight={0.9}
            className="chroma-display tabular"
          />
          <span style={{ fontFamily: 'var(--font-mono)', fontSize: 9.5, fontWeight: 700 }}>
            COMMITS
          </span>
        </div>
      </div>

      {/* Handle Row */}
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: 10, padding: '0 4px' }}>
        <div style={{ minWidth: 0, flex: 1 }}>
          <AutoFit
            text={`@${data.username}`}
            max={20}
            min={11}
            width={250}
            lineHeight={1.1}
            className="chroma-display"
          />
        </div>
        <span
          style={{
            width: 30,
            height: 30,
            borderRadius: 99,
            backgroundColor: t.sleeve,
            color: t.sleeveText,
            display: 'inline-flex',
            alignItems: 'center',
            justifyContent: 'center',
            flexShrink: 0,
            fontSize: 10,
            fontWeight: 800,
          }}
        >
          ▶
        </span>
      </div>

      {/* Clean Unboxed Tracklist */}
      <div style={{ display: 'flex', flexDirection: 'column', padding: '0 4px' }}>
        {tracks.map(([title, value], idx) => (
          <div
            key={title}
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: 10,
              height: 27,
              borderBottom: idx < tracks.length - 1 ? `1px solid ${t.hairline}` : 'none',
            }}
          >
            <span style={{ fontFamily: 'var(--font-mono)', fontSize: 9.5, color: t.muted, width: 16 }}>
              0{idx + 1}
            </span>
            <span
              className="chroma-body"
              style={{
                flex: 1,
                fontSize: 13,
                fontWeight: 600,
                whiteSpace: 'nowrap',
                overflow: 'hidden',
                textOverflow: 'ellipsis',
              }}
            >
              {title}
            </span>
            <span className="tabular" style={{ fontFamily: 'var(--font-mono)', fontSize: 11, fontWeight: 600 }}>
              {value}
            </span>
          </div>
        ))}
      </div>

      <div style={{ display: 'flex', flexDirection: 'column', gap: 10, padding: '0 4px' }}>
        <Heatmap
          calendar={data.calendar}
          color={t.card === '#F7F5F0' ? t.sleeve : t.sleeve}
          width={302}
          gap={1.5}
          radius={1.1}
        />
        <div
          style={{
            display: 'flex',
            justifyContent: 'space-between',
            fontFamily: 'var(--font-mono)',
            fontSize: 9.5,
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

export const vinylCard: SummaryCardDefinition = {
  id: 'vinyl',
  label: 'Vinyl',
  edition: 'Vinyl Card',
  themes: THEMES.map(({ name, swatch }) => ({ name, swatch })),
  Card: VinylCard,
};
