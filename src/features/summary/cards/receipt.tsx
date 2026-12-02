import { AutoFit } from '../../../components/auto-fit';
import { Heatmap } from '../../../components/heatmap';
import { formatCompact, formatShortDate } from '../../../lib/derive';
import type { SummaryCardDefinition, SummaryCardProps } from '../../../lib/types';

const THEMES = [
  { name: 'Paper', swatch: '#F7F4EC', bg: '#F7F4EC', fg: '#0D0E12', muted: 'rgba(13,14,18,0.56)', accent: '#F04422', stampBg: '#0D0E12', stampFg: '#F7F4EC', rule: 'rgba(13,14,18,0.24)', notch: '#09090B' },
  { name: 'Carbon', swatch: '#111216', bg: '#0E0F12', fg: '#F6F5F0', muted: 'rgba(246,245,240,0.56)', accent: '#D6FF38', stampBg: '#D6FF38', stampFg: '#0E0F12', rule: 'rgba(246,245,240,0.2)', notch: '#09090B' },
  { name: 'Pink Slip', swatch: '#FCDCE6', bg: '#FCDCE6', fg: '#1D0F14', muted: 'rgba(29,15,20,0.58)', accent: '#E11D48', stampBg: '#1D0F14', stampFg: '#FCDCE6', rule: 'rgba(29,15,20,0.24)', notch: '#09090B' },
  { name: 'Mint Slip', swatch: '#D6F7E5', bg: '#D6F7E5', fg: '#072B1F', muted: 'rgba(7,43,31,0.58)', accent: '#047857', stampBg: '#072B1F', stampFg: '#D6F7E5', rule: 'rgba(7,43,31,0.24)', notch: '#09090B' },
  { name: 'Acid Slip', swatch: '#E9FF70', bg: '#E9FF70', fg: '#0D0E12', muted: 'rgba(13,14,18,0.6)', accent: '#0D0E12', stampBg: '#0D0E12', stampFg: '#E9FF70', rule: 'rgba(13,14,18,0.24)', notch: '#09090B' },
];

const BARCODE_WIDTHS = [2, 1, 3, 1, 2, 4, 1, 2, 1, 3, 2, 1, 4, 1, 2, 2, 1, 3, 1, 2, 3, 1, 2, 1, 4, 1, 2, 1, 2, 1];

function ReceiptCard({ data, themeIndex }: SummaryCardProps) {
  const t = THEMES[themeIndex] ?? THEMES[0];
  const hasActivity = data.totalCommits > 0;

  const rows: [string, string][] = [
    ['COMMITS', data.totalCommits.toLocaleString('en-US')],
    ['DAILY AVG', `${data.commitsPerDay}/DAY`],
    ['STREAK', `${data.longestStreak} DAYS`],
    ['PEAK MONTH', hasActivity ? data.bestMonth.name.toUpperCase() : '—'],
    ['BEST DAY', hasActivity ? `${data.bestDay.name.toUpperCase()}S` : '—'],
    data.stars > 0
      ? ['STARS', formatCompact(data.stars)]
      : ['ACTIVE DAYS', `${data.activeDays} DAYS`],
    data.languages.length > 0
      ? ['TOP LANG', `${data.languages[0].name.toUpperCase()} ${data.languages[0].percent}%`]
      : ['MAX IN 1 DAY', String(data.maxCommitsInADay)],
  ];

  return (
    <div
      style={{
        width: 342,
        height: 608,
        padding: '20px 22px 16px',
        borderRadius: 20,
        backgroundColor: t.bg,
        color: t.fg,
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'space-between',
        position: 'relative',
        overflow: 'hidden',
      }}
    >
      {/* Receipt Masthead */}
      <div style={{ textAlign: 'center', display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 3 }}>
        <div style={{ fontFamily: 'var(--font-mono)', fontSize: 10, fontWeight: 700, letterSpacing: '0.16em', color: t.accent }}>
          GITHUB RECAP
        </div>
        <div className="chroma-display tabular" style={{ fontSize: 42, lineHeight: '38px' }}>
          {data.year}
        </div>
        <AutoFit
          text={`@${data.username.toUpperCase()} · ${data.rank.toUpperCase()}`}
          max={11.5}
          min={8.5}
          width={292}
          lineHeight={1.25}
          style={{ fontFamily: 'var(--font-mono)', fontWeight: 600, color: t.muted }}
        />
      </div>

      <div style={{ borderTop: `1.5px dashed ${t.rule}` }} />

      {/* Itemized Dotted-Leader Ledger */}
      <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
        {rows.map(([label, value]) => (
          <div
            key={label}
            style={{
              display: 'flex',
              alignItems: 'baseline',
              gap: 6,
              fontFamily: 'var(--font-mono)',
            }}
          >
            <span style={{ fontSize: 10.5, fontWeight: 600, color: t.muted, flexShrink: 0 }}>
              {label}
            </span>
            <span
              aria-hidden="true"
              style={{
                flex: 1,
                borderBottom: `1px dotted ${t.rule}`,
                transform: 'translateY(-3px)',
                minWidth: 12,
              }}
            />
            <span
              className="tabular"
              style={{
                fontSize: 11.5,
                fontWeight: 700,
                textAlign: 'right',
                whiteSpace: 'nowrap',
                overflow: 'hidden',
                textOverflow: 'ellipsis',
                maxWidth: 165,
              }}
            >
              {value}
            </span>
          </div>
        ))}
      </div>

      <div style={{ borderTop: `1.5px dashed ${t.rule}` }} />

      {/* Boxed Power Level Stamp */}
      <div
        style={{
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          padding: '8px 12px',
          borderRadius: 10,
          backgroundColor: t.stampBg,
          color: t.stampFg,
        }}
      >
        <span style={{ fontFamily: 'var(--font-mono)', fontSize: 9.5, fontWeight: 700, letterSpacing: '0.1em', opacity: 0.72 }}>
          POWER LEVEL
        </span>
        <span className="chroma-display" style={{ fontSize: 17 }}>
          {data.power}
        </span>
      </div>

      {data.streakStart && data.longestStreak > 0 && (
        <div style={{ fontFamily: 'var(--font-mono)', fontSize: 9.5, color: t.muted, textAlign: 'center' }}>
          STREAK: {formatShortDate(data.streakStart).toUpperCase()} – {formatShortDate(data.streakEnd).toUpperCase()}
        </div>
      )}

      {/* Compact Heatmap */}
      <Heatmap calendar={data.calendar} color={t.fg} width={298} gap={1.4} radius={1} />

      {/* Tear Line + Barcode Footer */}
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
        <div style={{ display: 'flex', alignItems: 'stretch', gap: 2, height: 28 }}>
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
        <div style={{ fontFamily: 'var(--font-mono)', fontSize: 9.5, letterSpacing: '0.16em', color: t.muted }}>
          GITHUB · {data.year}
        </div>
      </div>
    </div>
  );
}

export const receiptCard: SummaryCardDefinition = {
  id: 'receipt',
  label: 'Receipt',
  edition: 'Code Receipt',
  themes: THEMES.map(({ name, swatch }) => ({ name, swatch })),
  Card: ReceiptCard,
};
