import { useLayoutEffect, useRef, useState } from 'react';
import type { CSSProperties, ReactNode } from 'react';

interface AutoFitProps {
  text: string;
  max: number;
  min?: number;
  width: number;
  lineHeight?: number;
  className?: string;
  style?: CSSProperties;
  children?: ReactNode;
}

export function AutoFit({
  text,
  max,
  min = 16,
  width,
  lineHeight = 0.92,
  className,
  style,
  children,
}: AutoFitProps) {
  const probeRef = useRef<HTMLSpanElement>(null);
  const [fontSize, setFontSize] = useState(max);

  useLayoutEffect(() => {
    let active = true;
    const safeWidth = Math.max(1, width * 0.94);

    const measure = () => {
      const el = probeRef.current;
      if (!el || !active) return;
      const measured = Math.max(el.offsetWidth, el.scrollWidth);
      if (measured <= 0) return;
      const nextSize = Math.max(min, Math.floor(max * Math.min(1, safeWidth / measured)));
      setFontSize(nextSize);
    };

    measure();
    const rafId = window.requestAnimationFrame(measure);
    document.fonts?.ready.then(measure).catch(() => undefined);
    document.fonts?.addEventListener?.('loadingdone', measure);

    let observer: ResizeObserver | null = null;
    if (typeof ResizeObserver !== 'undefined' && probeRef.current) {
      observer = new ResizeObserver(measure);
      observer.observe(probeRef.current);
    }

    return () => {
      active = false;
      window.cancelAnimationFrame(rafId);
      document.fonts?.removeEventListener?.('loadingdone', measure);
      observer?.disconnect();
    };
  }, [text, max, min, width, className]);

  return (
    <div
      className={className}
      style={{
        position: 'relative',
        maxWidth: '100%',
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
