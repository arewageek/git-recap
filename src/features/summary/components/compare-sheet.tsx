import { useRef } from 'react';
import { X } from 'lucide-react';
import { gsap, MOTION, useGSAP } from '../../../lib/gsap';
import type { WrappedStats } from '../../../lib/types';

interface CompareSheetProps {
  current: WrappedStats;
  previous: WrappedStats;
  onClose: () => void;
}

interface CompareRow {
  label: string;
  before: string;
  after: string;
  delta: number | null;
}

function makeNumericRow(
  label: string,
  prev: number,
  curr: number,
  suffix = '',
): CompareRow {
  const delta = prev > 0 ? Math.round(((curr - prev) / prev) * 100) : null;
  return {
    label,
    before: `${prev.toLocaleString('en-US')}${suffix}`,
    after: `${curr.toLocaleString('en-US')}${suffix}`,
    delta,
  };
}

export function CompareSheet({ current, previous, onClose }: CompareSheetProps) {
  const scopeRef = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      gsap.from('.sheet-backdrop', { autoAlpha: 0, duration: 0.22 });
      gsap.from('.sheet-panel', {
        yPercent: 100,
        duration: 0.42,
        ease: MOTION.easeOut,
      });
    },
    { scope: scopeRef },
  );

  const rows: CompareRow[] = [
    makeNumericRow('Commits', previous.totalCommits, current.totalCommits),
    makeNumericRow('Longest streak', previous.longestStreak, current.longestStreak, 'd'),
    makeNumericRow('Active days', previous.activeDays, current.activeDays),
    {
      label: 'Peak month',
      before: previous.totalCommits > 0 ? previous.bestMonth.name : '—',
      after: current.totalCommits > 0 ? current.bestMonth.name : '—',
      delta: null,
    },
    {
      label: 'Peak day',
      before: previous.totalCommits > 0 ? previous.bestDay.name : '—',
      after: current.totalCommits > 0 ? current.bestDay.name : '—',
      delta: null,
    },
  ];

  return (
    <div
      ref={scopeRef}
      data-no-nav="true"
      className="sheet-backdrop"
      onClick={onClose}
      style={{
        position: 'absolute',
        inset: 0,
        zIndex: 35,
        backgroundColor: 'rgba(17, 17, 16, 0.68)',
        display: 'flex',
        alignItems: 'flex-end',
      }}
    >
      <div
        role="dialog"
        aria-label={`You compared with ${previous.year}`}
        className="sheet-panel"
        onClick={(e) => e.stopPropagation()}
        style={{
          width: '100%',
          backgroundColor: '#F3EFE6',
          color: '#111110',
          borderRadius: '20px 20px 0 0',
          padding: '22px 22px 28px',
          display: 'flex',
          flexDirection: 'column',
          gap: 14,
        }}
      >
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
          <div>
            <div
              style={{
                fontFamily: 'var(--font-serif)',
                fontStyle: 'italic',
                fontSize: 34,
                lineHeight: '34px',
              }}
            >
              You vs {previous.year}
            </div>
            <div
              style={{
                fontSize: 10,
                letterSpacing: '0.1em',
                textTransform: 'uppercase',
                opacity: 0.65,
                marginTop: 5,
              }}
            >
              {previous.year} → {current.year} · YEAR-OVER-YEAR LEDGER
            </div>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Close comparison"
            style={{
              width: 34,
              height: 34,
              borderRadius: 99,
              border: '1.5px solid #111110',
              background: 'transparent',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
            }}
          >
            <X size={16} />
          </button>
        </div>

        <div style={{ borderTop: '1.5px solid #111110' }}>
          {rows.map((row) => (
            <div
              key={row.label}
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: 8,
                padding: '11px 0',
                borderBottom: '1px solid rgba(17, 17, 16, 0.14)',
              }}
            >
              <span
                style={{
                  fontSize: 10,
                  letterSpacing: '0.08em',
                  textTransform: 'uppercase',
                  width: 96,
                  flexShrink: 0,
                  opacity: 0.72,
                }}
              >
                {row.label}
              </span>
              <span
                style={{
                  fontSize: 12,
                  opacity: 0.55,
                  width: 64,
                  textAlign: 'right',
                  flexShrink: 0,
                }}
              >
                {row.before}
              </span>
              <span style={{ fontSize: 11, opacity: 0.45 }}>→</span>
              <span
                style={{
                  fontFamily: 'var(--font-display)',
                  fontWeight: 700,
                  fontSize: 15,
                  flex: 1,
                  minWidth: 0,
                  whiteSpace: 'nowrap',
                  overflow: 'hidden',
                  textOverflow: 'ellipsis',
                }}
              >
                {row.after}
              </span>
              {row.delta !== null && (
                <span
                  style={{
                    fontSize: 10,
                    fontWeight: 700,
                    padding: '3px 7px',
                    borderRadius: 99,
                    backgroundColor:
                      row.delta > 0
                        ? '#D9F94E'
                        : row.delta < 0
                          ? '#F8DCE2'
                          : 'rgba(17,17,16,0.1)',
                    color: '#111110',
                    flexShrink: 0,
                  }}
                >
                  {row.delta === 0
                    ? 'same'
                    : `${row.delta > 0 ? '+' : '−'}${Math.min(999, Math.abs(row.delta))}%`}
                </span>
              )}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
