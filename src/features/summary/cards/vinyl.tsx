import { AutoFit } from '../../../components/auto-fit';
import { Heatmap } from '../../../components/heatmap';
import { formatCompact } from '../../../lib/derive';
import type { SummaryCardDefinition, SummaryCardProps } from '../../../lib/types';

const THEMES = [
  { name: 'Acid', swatch: '#D6FF38', card: '#09090B', border: 'rgba(255,255,255,0.14)', sleeve: '#D6FF38', disc: '#09090B', spindle: '#FF449F', spindleFg: '#09090B', peak: '#FF3B1D', sleeveText: '#09090B', fg: '#F6F5F0', muted: 'rgba(246,245,240,0.58)', hairline: 'rgba(255,255,255,0.12)' },
  { name: 'Coral', swatch: '#FF4757', card: '#09090B', border: 'rgba(255,255,255,0.14)', sleeve: '#FF4757', disc: '#09090B', spindle: '#FFE169', spindleFg: '#09090B', peak: '#F6F5F0', sleeveText: '#09090B', fg: '#F6F5F0', muted: 'rgba(246,245,240,0.58)', hairline: 'rgba(255,255,255,0.12)' },
  { name: 'Lilac', swatch: '#C7B8FF', card: '#09090B', border: 'rgba(255,255,255,0.14)', sleeve: '#C7B8FF', disc: '#09090B', spindle: '#D6FF38', spindleFg: '#09090B', peak: '#FF449F', sleeveText: '#09090B', fg: '#F6F5F0', muted: 'rgba(246,245,240,0.58)', hairline: 'rgba(255,255,255,0.12)' },
  { name: 'Mint', swatch: '#34F58F', card: '#09090B', border: 'rgba(255,255,255,0.14)', sleeve: '#34F58F', disc: '#09090B', spindle: '#FFE169', spindleFg: '#09090B', peak: '#FF5C1A', sleeveText: '#09090B', fg: '#F6F5F0', muted: 'rgba(246,245,240,0.58)', hairline: 'rgba(255,255,255,0.12)' },
  { name: 'Chalk', swatch: '#F4EFE6', card: '#F4EFE6', border: 'rgba(11,11,13,0.16)', sleeve: '#0B0B0D', disc: '#F4EFE6', spindle: '#F04422', spindleFg: '#F4EFE6', peak: '#F04422', sleeveText: '#F4EFE6', fg: '#0B0B0D', muted: 'rgba(11,11,13,0.58)', hairline: 'rgba(11,11,13,0.12)' },
];

function VinylCard({ data, avatar, themeIndex }: SummaryCardProps) {
  const t = THEMES[themeIndex] ?? THEMES[0];
  const hasActivity = data.totalCommits > 0;
  const totalMonthly = data.monthly.reduce((s, n) => s + n, 0);
  const slices =
    totalMonthly <= 0
      ? data.monthly.map(() => 12)
      : data.monthly.map((n) => Math.max(3, (n / totalMonthly) * 140));

  const tracks: [string, string][] = [
    ['Longest streak', `${data.longestStreak} ${data.longestStreak === 1 ? 'day' : 'days'}`],
    ['Peak month', hasActivity ? data.bestMonth.name : '—'],
    ['Best day', hasActivity ? `${data.bestDay.name}s` : '—'],
    data.stars > 0
      ? ['Stars earned', formatCompact(data.stars)]
      : ['Active days', `${data.activeDays} days`],
    data.languages.length > 0
      ? [data.languages[0].name, `${data.languages[0].percent}%`]
      : ['Daily average', `${data.commitsPerDay}/day`],
  ];

  return (
    <div
      style={{
        width: 342,
        height: 608,
        padding: '15px 15px 16px',
        borderRadius: 24,
        backgroundColor: t.card,
        border: `1px solid ${t.border}`,
        color: t.fg,
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'space-between',
        overflow: 'hidden',
      }}
    >
      {/* Square Record Sleeve Art */}
      <div
        style={{
          width: 310,
          height: 274,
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
            left: 15,
            right: 15,
            top: 13,
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            fontFamily: 'var(--font-mono)',
            fontSize: 10,
            fontWeight: 700,
            letterSpacing: '0.1em',
          }}
        >
          <span>{data.year}</span>
          <span
            style={{
              padding: '2px 8px',
              borderRadius: 99,
              backgroundColor: t.sleeveText,
              color: t.sleeve,
              fontSize: 9.5,
            }}
          >
            {data.rank}
          </span>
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
            left: 15,
            right: 15,
            bottom: 11,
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
            lineHeight={0.88}
            className="chroma-display tabular"
          />
          <span style={{ fontFamily: 'var(--font-mono)', fontSize: 9.5, fontWeight: 700 }}>
            COMMITS
          </span>
        </div>
      </div>

      {/* Artist / Handle + Power Level Row */}
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: 10, padding: '0 2px' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 9, minWidth: 0, flex: 1 }}>
          <div
            style={{
              width: 38,
              height: 38,
              borderRadius: 10,
              overflow: 'hidden',
              backgroundColor: t.sleeve,
              flexShrink: 0,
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
                  fontSize: 13,
                  color: t.sleeveText,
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
              width={162}
              lineHeight={1.15}
              className="chroma-body"
              style={{ fontWeight: 800 }}
            />
            <div style={{ fontFamily: 'var(--font-mono)', fontSize: 9.5, color: t.spindle, fontWeight: 700, marginTop: 2 }}>
              {data.power.toUpperCase()}
            </div>
          </div>
        </div>

        <span
          style={{
            width: 32,
            height: 32,
            borderRadius: 99,
            backgroundColor: t.sleeve,
            color: t.sleeveText,
            display: 'inline-flex',
            alignItems: 'center',
            justifyContent: 'center',
            flexShrink: 0,
            fontSize: 11,
            fontWeight: 800,
          }}
        >
          ▶
        </span>
      </div>

      {/* Tracklist */}
      <div style={{ display: 'flex', flexDirection: 'column', padding: '0 3px' }}>
        {tracks.map(([title, value], idx) => (
          <div
            key={title}
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: 10,
              height: 28,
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
            <span className="tabular" style={{ fontFamily: 'var(--font-mono)', fontSize: 11, fontWeight: 700 }}>
              {value}
            </span>
          </div>
        ))}
      </div>

      {/* Heatmap + Neat Brand Imprint */}
      <div style={{ display: 'flex', flexDirection: 'column', gap: 8, padding: '0 2px' }}>
        <Heatmap
          calendar={data.calendar}
          color={t.sleeve}
          width={306}
          gap={1.5}
          radius={1.1}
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

export const vinylCard: SummaryCardDefinition = {
  id: 'vinyl',
  label: 'Vinyl',
  edition: 'Vinyl LP',
  themes: THEMES.map(({ name, swatch }) => ({ name, swatch })),
  Card: VinylCard,
};
