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

  const isWide = format.id === 'wide';
  const targetCardH = format.dh - 64;
  const scale = targetCardH / 608;
  const targetCardW = 342 * scale;

  return (
    <div
      style={{
        position: 'relative',
        width: format.dw,
        height: format.dh,
        overflow: 'hidden',
        backgroundColor: '#16231D',
        color: '#FAF8F4',
      }}
    >
      <div
        aria-hidden="true"
        style={{
          position: 'absolute',
          inset: 0,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          fontWeight: 800,
          fontSize: isWide ? 240 : 210,
          letterSpacing: '-0.06em',
          color: 'rgba(250, 248, 244, 0.06)',
        }}
      >
        {data.year}
      </div>

      <div
        style={{
          position: 'absolute',
          left: (format.dw - targetCardW) / 2,
          top: 22,
          width: targetCardW,
          height: targetCardH,
          borderRadius: 18 * scale,
          boxShadow: '0 22px 54px rgba(0, 0, 0, 0.35)',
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

      <div
        style={{
          position: 'absolute',
          left: 24,
          right: 24,
          bottom: 14,
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          fontSize: 11,
          fontWeight: 600,
          opacity: 0.78,
        }}
      >
        <span>Recap · {data.year}</span>
        <span>@{data.username}</span>
      </div>
    </div>
  );
}
