import type {
  ExportFormat,
  SummaryCardDefinition,
  WrappedStats,
} from '../../../lib/types';

interface ExportFrameProps {
  format: ExportFormat;
  cardDef: SummaryCardDefinition;
  themeIndex: number;
  data: WrappedStats;
  avatar: string | null;
}

export function ExportFrame({
  format,
  cardDef,
  themeIndex,
  data,
  avatar,
}: ExportFrameProps) {
  const Card = cardDef.Card;

  if (format.id === 'story') {
    return (
      <div
        className="square-export"
        style={{ width: format.dw, height: format.dh, overflow: 'hidden' }}
      >
        <Card data={data} avatar={avatar} themeIndex={themeIndex} />
      </div>
    );
  }

  const swatch = cardDef.themes[themeIndex]?.swatch ?? '#D9F94E';
  const accent = swatch.toLowerCase() === '#141413' ? '#D9F94E' : swatch;
  const isWide = format.id === 'wide';
  const targetCardH = format.dh - 64;
  const scale = targetCardH / 608;
  const targetCardW = 342 * scale;
  const yearStr = String(data.year);
  const yearLines = isWide ? [yearStr] : [yearStr.slice(0, 2), yearStr.slice(2)];
  const strokeFontSize = isWide ? 228 : 276;

  return (
    <div
      style={{
        position: 'relative',
        width: format.dw,
        height: format.dh,
        overflow: 'hidden',
        backgroundColor: '#111110',
        color: '#F3EFE6',
      }}
    >
      {/* Outlined backdrop year typography */}
      <div
        aria-hidden="true"
        style={{
          position: 'absolute',
          inset: 0,
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          justifyContent: 'center',
          opacity: 0.45,
        }}
      >
        {yearLines.map((line) => (
          <div
            key={line}
            style={{
              fontFamily: 'var(--font-display)',
              fontWeight: 800,
              fontSize: strokeFontSize,
              lineHeight: `${Math.round(strokeFontSize * 0.8)}px`,
              letterSpacing: '-0.06em',
              color: 'transparent',
              WebkitTextStroke: `2px ${accent}`,
            }}
          >
            {line}
          </div>
        ))}
      </div>

      {/* Tilted Specimen Card */}
      <div
        style={{
          position: 'absolute',
          left: (format.dw - targetCardW) / 2,
          top: 22,
          width: targetCardW,
          height: targetCardH,
          borderRadius: 18 * scale,
          transform: 'rotate(-3.5deg)',
          boxShadow: `10px 10px 0px ${accent}`,
        }}
      >
        <div
          style={{
            width: 342,
            height: 608,
            transform: `scale(${scale})`,
            transformOrigin: 'top left',
          }}
        >
          <Card data={data} avatar={avatar} themeIndex={themeIndex} />
        </div>
      </div>

      {/* Footer Watermark */}
      <div
        style={{
          position: 'absolute',
          left: 22,
          right: 22,
          bottom: 14,
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          fontSize: 11,
          letterSpacing: '0.1em',
          textTransform: 'uppercase',
          opacity: 0.85,
        }}
      >
        <span>RECAP.DEV // {data.year}</span>
        <span>@{data.username}</span>
      </div>
    </div>
  );
}
