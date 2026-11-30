import { AutoFit } from '../../../components/auto-fit';
import { Heatmap } from '../../../components/heatmap';
import { formatCompact, formatShortDate } from '../../../lib/derive';
import type { SummaryCardDefinition, SummaryCardProps } from '../../../lib/types';

const THEMES = [
  { name: 'Thermal Paper', swatch: '#F7F4EC', bg: '#F7F4EC', fg: '#141413', accent: '#E83F25', rule: 'rgba(20,20,19,0.28)' },
  { name: 'Pink Slip', swatch: '#F8DCE2', bg: '#F8DCE2', fg: '#1D1216', accent: '#BE123C', rule: 'rgba(29,18,22,0.28)' },
  { name: 'Carbon Copy', swatch: '#181817', bg: '#181817', fg: '#ECE8DE', accent: '#D9F94E', rule: 'rgba(236,232,222,0.26)' },
  { name: 'Mint Ledger', swatch: '#DCF5E6', bg: '#DCF5E6', fg: '#0E2418', accent: '#15803D', rule: 'rgba(14,36,24,0.26)' },
  { name: 'Ochre Ticket', swatch: '#F4DFB0', bg: '#F4DFB0', fg: '#1F180A', accent: '#B45309', rule: 'rgba(31,24,10,0.26)' },
];

const BARCODE_WIDTHS = [2, 1, 3, 1, 2, 4, 1, 2, 1, 3, 2, 1, 4, 1, 2, 2, 1, 3, 1, 2, 3, 1, 2, 1, 4, 1, 2, 1];

function ReceiptCard({ data, themeIndex }: SummaryCardProps) {
  const t = THEMES[themeIndex] ?? THEMES[0];
  const hasActivity = data.totalCommits > 0;

  const rows: [string, string][] = [
    ['TOTAL COMMITS', data.totalCommits.toLocaleString('en-US')],
    ['DAILY AVERAGE', `${data.commitsPerDay} / DAY`],
    ['LONGEST STREAK', `${data.longestStreak} DAYS`],
    ['PEAK MONTH', hasActivity ? data.bestMonth.name.toUpperCase() : '—'],
    ['PEAK WEEKDAY', hasActivity ? data.bestDay.name.toUpperCase() : '—'],
    data.stars > 0
      ? ['STARS EARNED', formatCompact(data.stars)]
      : ['ACTIVE DAYS', `${data.activeDays} DAYS`],
    data.languages.length > 0
      ? ['PRIMARY LANG', `${data.languages[0].name.toUpperCase()} (${data.languages[0].percent}%)`]
      : ['MAX IN 1 DAY', String(data.maxCommitsInADay)],
  ];

  return (
    <div
      style={{
        width: 342,
        height: 608,
        padding: '20px 20px 16px',
        borderRadius: 16,
        backgroundColor: t.bg,
        color: t.fg,
        display: 'flex',
        flexDirection: 'column',
        gap: 12,
        overflow: 'hidden',
        border: `1px solid ${t.rule}`,
      }}
    >
      {/* Receipt Header */}
      <div style={{ textAlign: 'center', display: 'flex', flexDirection: 'column', gap: 4 }}>
        <div style={{ fontSize: 10, letterSpacing: '0.2em', fontWeight: 700, color: t.accent }}>
          *** GIT RECAP RECEIPT ***
        </div>
        <div
          style={{
            fontFamily: 'var(--font-display)',
            fontWeight: 800,
            fontSize: 28,
            lineHeight: '28px',
            letterSpacing: '-0.04em',
          }}
        >
          YEAR {data.year}
        </div>
        <AutoFit
          text={`CUSTOMER: @${data.username.toUpperCase()}`}
          max={11}
          min={8}
          width={302}
          lineHeight={1.2}
          style={{ opacity: 0.78 }}
        />
      </div>

      <div style={{ borderTop: `1.5px dashed ${t.rule}` }} />

      {/* Itemized Ledger */}
      <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
        {rows.map(([label, value]) => (
          <div
            key={label}
            style={{
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'baseline',
              gap: 12,
              fontSize: 11.5,
            }}
          >
            <span style={{ opacity: 0.72, flexShrink: 0 }}>{label}</span>
            <span
              style={{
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

      {/* Totals Summary */}
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline' }}>
        <span style={{ fontSize: 11, fontWeight: 700, letterSpacing: '0.08em' }}>
          RANK / CLASS
        </span>
        <span
          style={{
            fontFamily: 'var(--font-display)',
            fontWeight: 800,
            fontSize: 18,
            color: t.accent,
          }}
        >
          {data.rank} · {data.power}
        </span>
      </div>

      {data.streakStart && data.longestStreak > 0 && (
        <div style={{ fontSize: 10, opacity: 0.68, textAlign: 'center' }}>
          BEST RUN: {formatShortDate(data.streakStart).toUpperCase()} → {formatShortDate(data.streakEnd).toUpperCase()}
        </div>
      )}

      {/* Compact Heatmap */}
      <div style={{ padding: '4px 0' }}>
        <Heatmap
          calendar={data.calendar}
          color={t.fg}
          width={302}
          gap={1.4}
          radius={1}
        />
      </div>

      {/* Barcode Footer */}
      <div
        style={{
          marginTop: 'auto',
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          gap: 6,
          paddingTop: 6,
          borderTop: `1.5px dashed ${t.rule}`,
        }}
      >
        <div style={{ display: 'flex', alignItems: 'stretch', gap: 2, height: 34 }}>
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
        <div style={{ fontSize: 9, letterSpacing: '0.18em', opacity: 0.65 }}>
          THANK YOU FOR SHIPPING · RECAP.DEV
        </div>
      </div>
    </div>
  );
}

export const receiptCard: SummaryCardDefinition = {
  id: 'receipt',
  label: 'Receipt',
  edition: 'ED. 03 · THERMAL PRINTOUT',
  themes: THEMES.map(({ name, swatch }) => ({ name, swatch })),
  Card: ReceiptCard,
};
