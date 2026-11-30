import { AutoFit } from '../../../components/auto-fit';
import { Heatmap } from '../../../components/heatmap';
import { formatCompact } from '../../../lib/derive';
import type { SummaryCardDefinition, SummaryCardProps } from '../../../lib/types';

const THEMES = [
  { name: 'Acid Pressing', swatch: '#D9F94E', card: '#141413', sleeve: '#D9F94E', disc: '#111110', peak: '#E83F25', sleeveText: '#111110', fg: '#F3EFE6' },
  { name: 'Vermilion LP', swatch: '#E83F25', card: '#141413', sleeve: '#E83F25', disc: '#111110', peak: '#F3EFE6', sleeveText: '#F3EFE6', fg: '#F3EFE6' },
  { name: 'Cobalt Sleeve', swatch: '#1A4BFF', card: '#F3EFE6', sleeve: '#1A4BFF', disc: '#F3EFE6', peak: '#D9F94E', sleeveText: '#F3EFE6', fg: '#111110' },
  { name: 'Archival Cream', swatch: '#EAE3D2', card: '#EAE3D2', sleeve: '#111110', disc: '#EAE3D2', peak: '#E83F25', sleeveText: '#F3EFE6', fg: '#111110' },
  { name: 'Emerald Dub', swatch: '#15803D', card: '#0D1912', sleeve: '#15803D', disc: '#0D1912', peak: '#D9F94E', sleeveText: '#ECFDF5', fg: '#ECFDF5' },
];

function VinylCard({ data, themeIndex }: SummaryCardProps) {
  const t = THEMES[themeIndex] ?? THEMES[0];
  const hasActivity = data.totalCommits > 0;
  const totalMonthly = data.monthly.reduce((s, n) => s + n, 0);
  const slices =
    totalMonthly <= 0
      ? data.monthly.map(() => 12)
      : data.monthly.map((n) => Math.max(3, (n / totalMonthly) * 144));

  const tracks: [string, string][] = [
    ['Longest streak', `${data.longestStreak} ${data.longestStreak === 1 ? 'day' : 'days'}`],
    ['Peak month', hasActivity ? data.bestMonth.name : '—'],
    ['Peak weekday', hasActivity ? data.bestDay.name : '—'],
    data.stars > 0
      ? ['Stars earned', formatCompact(data.stars)]
      : ['Active days', String(data.activeDays)],
    data.languages.length > 0
      ? [data.languages[0].name, `${data.languages[0].percent}% of code`]
      : ['Daily average', `${data.commitsPerDay}/day`],
  ];

  return (
    <div
      style={{
        width: 342,
        height: 608,
        padding: '15px 16px 12px',
        borderRadius: 18,
        backgroundColor: t.card,
        color: t.fg,
        display: 'flex',
        flexDirection: 'column',
        gap: 11,
        overflow: 'hidden',
        border: `1px solid ${t.fg === '#111110' ? 'rgba(17,17,16,0.16)' : 'rgba(243,239,230,0.16)'}`,
      }}
    >
      {/* Square Album Sleeve Art */}
      <div
        style={{
          width: 310,
          height: 292,
          borderRadius: 12,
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
            left: 14,
            right: 14,
            top: 12,
            display: 'flex',
            justifyContent: 'space-between',
            fontSize: 9.5,
            fontWeight: 700,
            letterSpacing: '0.12em',
            textTransform: 'uppercase',
          }}
        >
          <span>SIDE A // {data.year}</span>
          <span>{data.rank}</span>
        </div>

        {/* Circular 12-Month Stacked Disc */}
        <div
          style={{
            position: 'absolute',
            left: '50%',
            top: 42,
            marginLeft: -92,
            width: 184,
            height: 184,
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
                backgroundColor:
                  hasActivity && idx === data.bestMonth.index ? t.peak : t.disc,
                flexShrink: 0,
              }}
            />
          ))}
        </div>

        <div
          style={{
            position: 'absolute',
            left: 14,
            right: 14,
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
            lineHeight={0.92}
            style={{
              fontFamily: 'var(--font-display)',
              fontWeight: 800,
              letterSpacing: '-0.05em',
            }}
          />
          <div style={{ textAlign: 'right', fontSize: 9, fontWeight: 700, letterSpacing: '0.1em', lineHeight: '12px' }}>
            <div>COMMITS</div>
            <div>BY MONTH</div>
          </div>
        </div>
      </div>

      {/* Album Title Row */}
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: 10 }}>
        <div style={{ minWidth: 0, flex: 1 }}>
          <AutoFit
            text={`@${data.username}`}
            max={20}
            min={10}
            width={254}
            lineHeight={1.1}
            style={{ fontFamily: 'var(--font-display)', fontWeight: 800, letterSpacing: '-0.03em' }}
          />
          <div style={{ fontSize: 9.5, opacity: 0.72, marginTop: 2 }}>
            {data.year} · {data.power}
          </div>
        </div>
        <div
          style={{
            width: 32,
            height: 32,
            borderRadius: 99,
            backgroundColor: t.sleeve,
            color: t.sleeveText,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            flexShrink: 0,
            fontSize: 11,
            fontWeight: 700,
          }}
        >
          ▶
        </div>
      </div>

      {/* Tracklist */}
      <div style={{ display: 'flex', flexDirection: 'column', gap: 2 }}>
        {tracks.map(([title, value], idx) => (
          <div
            key={title}
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: 10,
              height: 24,
              borderBottom:
                idx < tracks.length - 1
                  ? `1px solid ${t.fg === '#111110' ? 'rgba(17,17,16,0.1)' : 'rgba(243,239,230,0.1)'}`
                  : 'none',
            }}
          >
            <span style={{ fontSize: 9.5, opacity: 0.5, width: 16 }}>
              0{idx + 1}
            </span>
            <span
              style={{
                flex: 1,
                fontSize: 12,
                fontWeight: 600,
                whiteSpace: 'nowrap',
                overflow: 'hidden',
                textOverflow: 'ellipsis',
              }}
            >
              {title}
            </span>
            <span style={{ fontSize: 10.5, opacity: 0.8 }}>{value}</span>
          </div>
        ))}
      </div>

      <div style={{ marginTop: 'auto' }}>
        <Heatmap
          calendar={data.calendar}
          color={t.card === '#141413' || t.card === '#0D1912' ? t.sleeve : t.fg}
          width={310}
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
          opacity: 0.68,
        }}
      >
        <span>RECAP.DEV</span>
        <span>LP // {data.year}</span>
      </div>
    </div>
  );
}

export const vinylCard: SummaryCardDefinition = {
  id: 'vinyl',
  label: 'Vinyl',
  edition: 'ED. 02 · 12-MONTH GROOVE',
  themes: THEMES.map(({ name, swatch }) => ({ name, swatch })),
  Card: VinylCard,
};
