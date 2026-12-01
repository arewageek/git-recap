import type { ReactNode } from 'react';

interface PosterFrameProps {
  indexLabel: string;
  username: string;
  year: number;
  bg: string;
  ink: string;
  pigment: string;
  ruleColor: string;
  children: ReactNode;
}

export function PosterFrame({
  indexLabel,
  username,
  year,
  bg,
  ink,
  pigment,
  ruleColor,
  children,
}: PosterFrameProps) {
  return (
    <div
      style={{
        position: 'absolute',
        inset: 0,
        paddingTop: 64,
        display: 'grid',
        gridTemplateColumns: '42px 1fr',
        backgroundColor: bg,
        color: ink,
        overflow: 'hidden',
      }}
    >
      {/* Left Vertical Exhibition Spine */}
      <aside
        style={{
          borderTop: `1px solid ${ruleColor}`,
          borderRight: `1px solid ${ruleColor}`,
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          justifyContent: 'space-between',
          padding: '18px 0 24px',
          fontFamily: 'var(--font-mono)',
          fontSize: 9.5,
          letterSpacing: '0.14em',
          opacity: 0.72,
        }}
      >
        <span style={{ color: pigment, fontWeight: 700, opacity: 1 }}>
          {indexLabel}
        </span>
        <span
          style={{
            writingMode: 'vertical-rl',
            transform: 'rotate(180deg)',
            whiteSpace: 'nowrap',
            maxHeight: 360,
            overflow: 'hidden',
          }}
        >
          {year} · @{username.toUpperCase()}
        </span>
        <span>GH</span>
      </aside>

      {/* Right Asymmetric Canvas */}
      <div
        style={{
          borderTop: `1px solid ${ruleColor}`,
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'space-between',
          minWidth: 0,
          position: 'relative',
        }}
      >
        {children}
      </div>
    </div>
  );
}
