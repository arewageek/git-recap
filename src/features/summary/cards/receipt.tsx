import { AutoFit } from '../../../components/auto-fit';
import { Heatmap } from '../../../components/heatmap';
import { formatCompact, formatShortDate } from '../../../lib/derive';
import type { SummaryCardDefinition, SummaryCardProps } from '../../../lib/types';

const THEMES = [
  { name: 'Paper', swatch: '#F7F5F0', bg: '#F7F5F0', fg: '#0D0E12', muted: 'rgba(13,14,18,0.58)', accent: '#FF3B1D', rule: 'rgba(13,14,18,0.22)' },
  { name: 'Carbon', swatch: '#0B0C0F', bg: '#0B0C0F', fg: '#F7F5F0', muted: 'rgba(247,245,240,0.58)', accent: '#D6FF38', rule: 'rgba(247,245,240,0.2)' },
  { name: 'Blush', swatch: '#FCE0E8', bg: '#FCE0E8', fg: '#1D0F14', muted: 'rgba(29,15,20,0.58)', accent: '#E11D48', rule: 'rgba(29,15,20,0.22)' },
  { name: 'Mint', swatch: '#DDF6E8', bg: '#DDF6E8', fg: '#072B1F', muted: 'rgba(7,43,31,0.58)', accent: '#059669', rule: 'rgba(7,43,31,0.22)' },
  { name: 'Sand', swatch: '#F5E6C4', bg: '#F5E6C4', fg: '#1F180A', muted: 'rgba(31,24,10,0.58)', accent: '#C2410C', rule: 'rgba(31,24,10,0.22)' },
];

const BARCODE_WIDTHS = [2, 1, 3, 1, 2, 4, 1, 2, 1, 3, 2, 1, 4, 1, 2, 2, 1, 3, 1, 2, 3, 1, 2, 1, 4, 1, 2, 1];

function ReceiptCard({ data, themeIndex }: SummaryCardProps) {
  const t = THEMES[themeIndex] ?? THEMES[0];
  const hasActivity = data.totalCommits > 0;

  const rows: [string, string][] = [
    ['Commits', data.totalCommits.toLocaleString('en-US')],
    ['Daily average', `${data.commitsPerDay}/day`],
    ['Longest streak', `${data.longestStreak} days`],
    ['Best month', hasActivity ? data.bestMonth.name : '—'],
    ['Best day', hasActivity ? data.bestDay.name : '—'],
    data.stars > 0
      ? ['Stars earned', formatCompact(data.stars)]
      : ['Active days', `${data.activeDays} days`],
    data.languages.length > 0
      ? ['Top language', `${data.languages[0].name} (${data.languages[0].percent}%)`]
      : ['Best single day', String(data.maxCommitsInADay)],
  ];

  return (
    <div
      style={{
        width: 342,
        height: 608,
        padding: '22px 22px 18px',
        borderRadius: 22,
        backgroundColor: t.bg,
        color: t.fg,
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'space-between',
        overflow: 'hidden',
      }}
    >
      {/* Header */}
      <div style={{ textAlign: 'center', display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 4 }}>
        <div style={{ fontFamily: 'var(--font-mono)', fontSize: 10, fontWeight: 700, letterSpacing: '0.16em', color: t.accent }}>
          RECAP RECEIPT
        </div>
        <div className="chroma-display tabular" style={{ fontSize: 40, lineHeight: '38px' }}>
          {data.year}
        </div>
        <AutoFit
          text={`@${data.username}`}
          max={13}
          min={9}
          width={280}
          lineHeight={1.2}
          style={{ fontFamily: 'var(--font-mono)', color: t.muted }}
        />
      </div>

      <div style={{ borderTop: `1.5px dashed ${t.rule}` }} />

      {/* Ledger */}
      <div style={{ display: 'flex', flexDirection: 'column', gap: 9 }}>
        {rows.map(([label, value]) => (
          <div
            key={label}
            style={{
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'baseline',
              gap: 12,
            }}
          >
            <span className="chroma-body" style={{ fontSize: 13, fontWeight: 500, color: t.muted, flexShrink: 0 }}>
              {label}
            </span>
            <span
              className="tabular"
              style={{
                fontFamily: 'var(--font-mono)',
                fontSize: 12.5,
                fontWeight: 700,
                textAlign: 'right',
                whiteSpace: 'nowrap',
                overflow: 'hidden',
                textOverflow: 'ellipsis',
              }}
            >
              {value}
            </span>
          </div>
        ))}
      </div>

      <div style={{ borderTop: `1.5px dashed ${t.rule}` }} />

      {/* Rank Row */}
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline' }}>
        <span style={{ fontFamily: 'var(--font-mono)', fontSize: 10.5, fontWeight: 700, color: t.muted }}>
          RANK
        </span>
        <span className="chroma-display" style={{ fontSize: 22, color: t.accent }}>
          {data.rank} of devs
        </span>
      </div>

      {data.streakStart && data.longestStreak > 0 && (
        <div style={{ fontFamily: 'var(--font-mono)', fontSize: 10, color: t.muted, textAlign: 'center' }}>
          BEST STREAK: {formatShortDate(data.streakStart).toUpperCase()} – {formatShortDate(data.streakEnd).toUpperCase()}
        </div>
      )}

      {/* Heatmap */}
      <Heatmap calendar={data.calendar} color={t.fg} width={298} gap={1.4} radius={1} />

      {/* Barcode Footer */}
      <div
        style={{
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          gap: 6,
          paddingTop: 8,
          borderTop: `1.5px dashed ${t.rule}`,
        }}
      >
        <div style={{ display: 'flex', alignItems: 'stretch', gap: 2, height: 30 }}>
          {BARCODE_WIDTHS.map((w, i) => (
            <div
              key={i}
              style={{
                width: w * 2,
                backgroundColor: t.fg,
                opacity: i % 5 === 0 ? 0.95 : 0.78,
              }}
            />
          ))}
        </div>
        <div style={{ fontFamily: 'var(--font-mono)', fontSize: 9.5, letterSpacing: '0.14em', color: t.muted }}>
          RECAP.DEV · {data.year}
        </div>
      </div>
    </div>
  );
}

export const receiptCard: SummaryCardDefinition = {
  id: 'receipt',
  label: 'Receipt',
  edition: 'Receipt Card',
  themes: THEMES.map(({ name, swatch }) => ({ name, swatch })),
  Card: ReceiptCard,
};
