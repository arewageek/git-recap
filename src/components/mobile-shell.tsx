import { useLayoutEffect, useRef, useState } from 'react';
import type { ReactNode } from 'react';

export const STAGE_W = 390;
export const STAGE_H_MAX = 844;
export const STAGE_H_MIN = 700;

export interface MobileLayout {
  desktop: boolean;
  scale: number;
  stageH: number;
  frameW: number;
  frameH: number;
}

export function computeMobileLayout(w: number, h: number): MobileLayout {
  if (w >= 640) {
    const scale = Math.min(1, (h - 56) / STAGE_H_MAX);
    return {
      desktop: true,
      scale,
      stageH: STAGE_H_MAX,
      frameW: STAGE_W * scale,
      frameH: STAGE_H_MAX * scale,
    };
  }
  const scale = Math.min(w / STAGE_W, h / STAGE_H_MIN);
  const stageH = Math.max(STAGE_H_MIN, Math.min(STAGE_H_MAX, h / scale));
  return {
    desktop: false,
    scale,
    stageH,
    frameW: w,
    frameH: h,
  };
}

interface MobileShellProps {
  bg: string;
  deskBg?: string;
  darkDesk?: boolean;
  children: (layout: MobileLayout) => ReactNode;
  footerHint?: string;
}

export function MobileShell({
  bg,
  deskBg,
  darkDesk = false,
  children,
  footerHint,
}: MobileShellProps) {
  const outerRef = useRef<HTMLDivElement>(null);
  const [layout, setLayout] = useState<MobileLayout>(() =>
    computeMobileLayout(window.innerWidth, window.innerHeight),
  );

  useLayoutEffect(() => {
    const el = outerRef.current;
    if (!el) return;
    const update = () =>
      setLayout(computeMobileLayout(el.clientWidth, el.clientHeight));
    update();
    const ro = new ResizeObserver(update);
    ro.observe(el);
    return () => ro.disconnect();
  }, []);

  return (
    <div
      ref={outerRef}
      style={{
        position: 'fixed',
        inset: 0,
        height: '100dvh',
        backgroundColor: layout.desktop ? (deskBg ?? 'var(--desk)') : bg,
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        overflow: 'hidden',
      }}
    >
      <div
        style={{
          position: 'relative',
          width: layout.frameW,
          height: layout.frameH,
          borderRadius: layout.desktop ? (darkDesk ? 18 : 32) * layout.scale : 0,
          overflow: 'hidden',
          backgroundColor: bg,
          boxShadow: layout.desktop
            ? darkDesk
              ? '0 28px 90px rgba(0, 0, 0, 0.85), 0 0 0 2px rgba(217, 255, 0, 0.35)'
              : '0 24px 70px rgba(22, 35, 29, 0.14), 0 0 0 1px rgba(22, 35, 29, 0.09)'
            : 'none',
        }}
      >
        <div
          style={{
            position: 'absolute',
            left: '50%',
            top: '50%',
            width: STAGE_W,
            height: layout.stageH,
            marginLeft: -STAGE_W / 2,
            marginTop: -layout.stageH / 2,
            transform: `scale(${layout.scale})`,
            transformOrigin: 'center',
          }}
        >
          {children(layout)}
        </div>
      </div>

      {layout.desktop && footerHint && (
        <div
          style={{
            position: 'absolute',
            bottom: 14,
            left: '50%',
            transform: 'translateX(-50%)',
            fontFamily: 'var(--font-mono)',
            fontSize: 10.5,
            letterSpacing: '0.06em',
            color: darkDesk
              ? 'rgba(239, 236, 230, 0.45)'
              : 'rgba(22, 35, 29, 0.48)',
            whiteSpace: 'nowrap',
          }}
        >
          {footerHint}
        </div>
      )}
    </div>
  );
}
