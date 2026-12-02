import { AutoFit } from '../../../components/auto-fit';
import { Heatmap } from '../../../components/heatmap';
import { formatCompact } from '../../../lib/derive';
import type { SummaryCardDefinition, SummaryCardProps } from '../../../lib/types';

const THEMES = [
  { name: 'Acid Frame', swatch: '#D6FF38', frame: '#D6FF38', frameFg: '#09090B', plate: '#09090B', fg: '#F6F5F0', muted: 'rgba(246,245,240,0.56)', hairline: 'rgba(255,255,255,0.12)', windowBg: '#14151B', a1: '#D6FF38', a2: '#FF449F', a3: '#C4B5FD', a4: '#FF6B1A', a5: '#38BDF8' },
  { name: 'Hyper Pink', swatch: '#FF449F', frame: '#FF449F', frameFg: '#09090B', plate: '#09090B', fg: '#F6F5F0', muted: 'rgba(246,245,240,0.56)', hairline: 'rgba(255,255,255,0.12)', windowBg: '#16121A', a1: '#FF449F', a2: '#D6FF38', a3: '#38BDF8', a4: '#FFE169', a5: '#C4B5FD' },
  { name: 'Tangerine', swatch: '#FF5C1A', frame: '#FF5C1A', frameFg: '#09090B', plate: '#09090B', fg: '#F6F5F0', muted: 'rgba(246,245,240,0.56)', hairline: 'rgba(255,255,255,0.12)', windowBg: '#191311', a1: '#FF5C1A', a2: '#FFE169', a3: '#D6FF38', a4: '#C4B5FD', a5: '#F6F5F0' },
  { name: 'Lilac', swatch: '#C7B8FF', frame: '#C7B8FF', frameFg: '#09090B', plate: '#09090B', fg: '#F6F5F0', muted: 'rgba(246,245,240,0.56)', hairline: 'rgba(255,255,255,0.12)', windowBg: '#15131E', a1: '#C7B8FF', a2: '#D6FF38', a3: '#FF449F', a4: '#38BDF8', a5: '#FFE169' },
  { name: 'Chrome', swatch: '#F4EFE6', frame: '#F4EFE6', frameFg: '#09090B', plate: '#09090B', fg: '#F6F5F0', muted: 'rgba(246,245,240,0.56)', hairline: 'rgba(255,255,255,0.12)', windowBg: '#151518', a1: '#F4EFE6', a2: '#F04422', a3: '#D6FF38', a4: '#38BDF8', a5: '#C4B5FD' },
];

function FourPointStar({ color, size = 12 }: { color: string; size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 16 16" fill="none" aria-hidden="true">
      <path
        d="M8 0.5L9.9 6.1L15.5 8L9.9 9.9L8 15.5L6.1 9.9L0.5 8L6.1 6.1L8 0.5Z"
        fill={color}
      />
    </svg>
  );
}

function MonographCard({ data, avatar, themeIndex }: SummaryCardProps) {
  const t = THEMES[themeIndex] ?? THEMES[0];
  const hasActivity = data.totalCommits > 0;
  const langs = data.languages;
  const barPalette = [t.a1, t.a2, t.a3, t.a4, t.a5];
  const streakCapsules = data.longestStreak > 0 ? Math.min(7, Math.max(2, Math.round(data.longestStreak / 15))) : 0;

  return (
    <div
      style={{
        width: 342,
        height: 608,
        padding: 7,
        borderRadius: 24,
        backgroundColor: t.frame,
        display: 'flex',
        flexDirection: 'column',
        overflow: 'hidden',
      }}
    >
      {/* Inner Pitch-Black Collector Plate */}
      <div
        style={{
          flex: 1,
          borderRadius: 18,
          backgroundColor: t.plate,
          color: t.fg,
          padding: '15px 16px 16px',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'space-between',
          overflow: 'hidden',
        }}
      >
        {/* Collector Top Bar */}
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: 8 }}>
          <AutoFit
            text={`@${data.username}`}
            max={16}
            min={10}
            width={186}
            lineHeight={1.15}
            className="chroma-body"
            style={{ fontWeight: 800 }}
          />
          <span
            className="chroma-body"
            style={{
              padding: '3px 9px',
              borderRadius: 99,
              backgroundColor: t.frame,
              color: t.frameFg,
              fontSize: 10.5,
              fontWeight: 800,
              flexShrink: 0,
            }}
          >
            {data.rank}
          </span>
        </div>

        {/* Framed Portrait + Year + Heatmap Showcase Window */}
        <div
          style={{
            borderRadius: 14,
            backgroundColor: t.windowBg,
            border: `1.5px solid ${t.hairline}`,
            padding: 13,
            display: 'flex',
            flexDirection: 'column',
            gap: 12,
          }}
        >
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 12 }}>
            <div
              style={{
                width: 68,
                height: 68,
                borderRadius: 14,
                overflow: 'hidden',
                border: `2px solid ${t.frame}`,
                backgroundColor: t.frame,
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
                    fontSize: 22,
                    color: t.frameFg,
                  }}
                >
                  {data.initials}
                </div>
              )}
            </div>

            <div style={{ flex: 1, minWidth: 0, display: 'flex', flexDirection: 'column', alignItems: 'flex-end' }}>
              <div className="chroma-display tabular" style={{ fontSize: 50, lineHeight: '46px', color: t.fg }}>
                {data.year}
              </div>
              <span style={{ fontFamily: 'var(--font-mono)', fontSize: 9.5, color: t.muted, marginTop: 4 }}>
                {data.activeDays} ACTIVE DAYS
              </span>
            </div>
          </div>

          <Heatmap calendar={data.calendar} color={t.frame} width={268} gap={1.4} radius={1.1} />
        </div>

        {/* Power Level Collector Strip */}
        <div
          style={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            padding: '8px 12px',
            borderRadius: 11,
            border: `1.5px solid ${t.frame}`,
          }}
        >
          <span style={{ fontFamily: 'var(--font-mono)', fontSize: 9.5, fontWeight: 700, letterSpacing: '0.1em', color: t.muted }}>
            POWER LEVEL
          </span>
          <span className="chroma-display" style={{ fontSize: 17, color: t.frame }}>
            {data.power}
          </span>
        </div>

        {/* Spec Stat Rows */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: 9 }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline', paddingBottom: 8, borderBottom: `1px solid ${t.hairline}` }}>
            <span style={{ fontFamily: 'var(--font-mono)', fontSize: 10, fontWeight: 700, color: t.muted }}>COMMITS</span>
            <div style={{ display: 'flex', alignItems: 'baseline', gap: 8 }}>
              <span style={{ fontFamily: 'var(--font-mono)', fontSize: 10, color: t.muted }}>{data.commitsPerDay}/day</span>
              <span className="chroma-display tabular" style={{ fontSize: 28, lineHeight: '26px', color: t.a1 }}>
                {data.totalCommits.toLocaleString('en-US')}
              </span>
            </div>
          </div>

          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', paddingBottom: 8, borderBottom: `1px solid ${t.hairline}` }}>
            <span style={{ fontFamily: 'var(--font-mono)', fontSize: 10, fontWeight: 700, color: t.muted }}>STREAK</span>
            <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
              <div style={{ display: 'flex', gap: 3, width: 58 }}>
                {Array.from({ length: 7 }, (_, i) => (
                  <span
                    key={i}
                    style={{
                      flex: 1,
                      height: 6,
                      borderRadius: 2,
                      backgroundColor: i < streakCapsules ? t.a2 : t.hairline,
                    }}
                  />
                ))}
              </div>
              <span className="chroma-display tabular" style={{ fontSize: 22, lineHeight: '22px', color: t.a2 }}>
                {data.longestStreak}d
              </span>
            </div>
          </div>

          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', paddingBottom: 8, borderBottom: `1px solid ${t.hairline}` }}>
            <span style={{ fontFamily: 'var(--font-mono)', fontSize: 10, fontWeight: 700, color: t.muted }}>PEAK</span>
            <span className="chroma-display" style={{ fontSize: 18, lineHeight: '20px', color: t.a3 }}>
              {hasActivity ? `${data.bestMonth.name} · ${data.bestDay.name.slice(0, 3)}s` : '—'}
            </span>
          </div>

          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <span style={{ fontFamily: 'var(--font-mono)', fontSize: 10, fontWeight: 700, color: t.muted }}>
              {data.stars > 0 ? 'STARS' : 'MAX IN 1 DAY'}
            </span>
            <div style={{ display: 'inline-flex', alignItems: 'center', gap: 6 }}>
              <FourPointStar color={t.a4} size={13} />
              <span className="chroma-display tabular" style={{ fontSize: 22, lineHeight: '22px', color: t.a4 }}>
                {data.stars > 0 ? formatCompact(data.stars) : data.maxCommitsInADay}
              </span>
            </div>
          </div>
        </div>

        {/* Choreographed Language Ribbon + Brand Imprint */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: 6 }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline' }}>
            <span style={{ fontFamily: 'var(--font-mono)', fontSize: 9.5, color: t.muted }}>LANGUAGES</span>
            <span className="chroma-body" style={{ fontSize: 12, fontWeight: 800 }}>
              {langs.length > 0 ? `${langs[0].name} ${langs[0].percent}%` : `${data.commitsPerDay}/day`}
            </span>
          </div>
          <div style={{ display: 'flex', height: 8, borderRadius: 99, overflow: 'hidden', backgroundColor: t.hairline }}>
            {langs.map((lang, idx) => (
              <div
                key={lang.name}
                style={{
                  width: `${lang.percent}%`,
                  height: '100%',
                  backgroundColor: barPalette[idx % barPalette.length],
                }}
              />
            ))}
          </div>
          <div
            style={{
              display: 'flex',
              justifyContent: 'space-between',
              fontFamily: 'var(--font-mono)',
              fontSize: 8.5,
              color: t.muted,
              marginTop: 2,
            }}
          >
            <span>git-recap.pxxl.app</span>
            <span>{data.year}</span>
          </div>
        </div>
      </div>
    </div>
  );
}

export const monographCard: SummaryCardDefinition = {
  id: 'card',
  label: 'Card',
  edition: 'Collector Card',
  themes: THEMES.map(({ name, swatch }) => ({ name, swatch })),
  Card: MonographCard,
};
