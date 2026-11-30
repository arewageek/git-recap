import { useLayoutEffect, useRef, useState } from 'react';
import type { CSSProperties, ReactNode } from 'react';

interface AutoFitProps {
  text: string;
  max: number;
  min?: number;
  width: number;
  lineHeight?: number;
  style?: CSSProperties;
  children?: ReactNode;
}

export function AutoFit({
  text,
  max,
  min = 16,
  width,
  lineHeight = 0.92,
  style,
  children,
}: AutoFitProps) {
  const probeRef = useRef<HTMLSpanElement>(null);
  const [fontSize, setFontSize] = useState(max);

  useLayoutEffect(() => {
    let active = true;
    const measure = () => {
      const el = probeRef.current;
      if (!el || !active) return;
      const measured = el.offsetWidth;
      if (measured <= 0) return;
      const nextSize = Math.max(min, Math.floor(max * Math.min(1, width / measured)));
      setFontSize(nextSize);
    };

    measure();
    document.fonts?.ready.then(measure).catch(() => undefined);
    return () => {
      active = false;
    };
  }, [text, max, min, width]);

  return (
    <div
      style={{
        position: 'relative',
        whiteSpace: 'nowrap',
        ...style,
        fontSize,
        lineHeight: `${Math.round(fontSize * lineHeight)}px`,
      }}
    >
      <span
        ref={probeRef}
        aria-hidden="true"
        style={{
          position: 'absolute',
          left: 0,
          top: 0,
          visibility: 'hidden',
          pointerEvents: 'none',
          fontSize: max,
          whiteSpace: 'nowrap',
        }}
      >
        {text}
      </span>
      {children ?? text}
    </div>
  );
}
