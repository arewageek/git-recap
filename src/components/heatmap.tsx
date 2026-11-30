import { useMemo } from 'react';
import { quantizeCalendar } from '../lib/derive';
import type { CalendarDay } from '../lib/types';

interface HeatmapProps {
  calendar: CalendarDay[];
  color: string;
  emptyColor?: string;
  width?: number;
  gap?: number;
  radius?: number;
}

const LEVELS = [0.09, 0.28, 0.52, 0.76, 1];

export function Heatmap({
  calendar,
  color,
  emptyColor,
  width = 300,
  gap = 1.6,
  radius = 1.2,
}: HeatmapProps) {
  const cells = useMemo(() => quantizeCalendar(calendar), [calendar]);
  const size = (width - 52 * gap) / 53;
  const height = 7 * size + 6 * gap;

  return (
    <svg
      width={width}
      height={height}
      viewBox={`0 0 ${width} ${height}`}
      style={{ display: 'block', flexShrink: 0 }}
      role="img"
      aria-label="Annual contribution graph"
    >
      {cells.map((level, index) => (
        <rect
          key={index}
          x={Math.floor(index / 7) * (size + gap)}
          y={(index % 7) * (size + gap)}
          width={size}
          height={size}
          rx={radius}
          fill={level === 0 && emptyColor ? emptyColor : color}
          fillOpacity={level === 0 && emptyColor ? 1 : LEVELS[level]}
        />
      ))}
    </svg>
  );
}
