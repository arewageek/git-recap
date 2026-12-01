import { useRef } from 'react';
import { X } from 'lucide-react';
import { gsap, MOTION, useGSAP } from '../../../lib/gsap';
import type { SummaryCardDefinition } from '../../../lib/types';

interface CustomizeSheetProps {
  cards: SummaryCardDefinition[];
  activeCardIdx: number;
  activeThemeIdx: number;
  onSelectCard: (index: number) => void;
  onSelectTheme: (index: number, button: HTMLButtonElement) => void;
  onClose: () => void;
}

export function CustomizeSheet({
  cards,
  activeCardIdx,
  activeThemeIdx,
  onSelectCard,
  onSelectTheme,
  onClose,
}: CustomizeSheetProps) {
  const scopeRef = useRef<HTMLDivElement>(null);
  const current = cards[activeCardIdx];

  useGSAP(
    () => {
      gsap.from('.sheet-backdrop', { autoAlpha: 0, duration: 0.2 });
      gsap.from('.sheet-panel', {
        yPercent: 100,
        duration: 0.36,
        ease: MOTION.easeOut,
      });
    },
    { scope: scopeRef },
  );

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
        backgroundColor: 'rgba(15, 15, 16, 0.48)',
        display: 'flex',
        alignItems: 'flex-end',
      }}
    >
      <div
        role="dialog"
        aria-label="Customize card"
        className="sheet-panel"
        onClick={(e) => e.stopPropagation()}
        style={{
          width: '100%',
          backgroundColor: '#FAF8F4',
          color: '#16231D',
          borderRadius: '20px 20px 0 0',
          padding: '20px 22px 26px',
          display: 'flex',
          flexDirection: 'column',
          gap: 18,
        }}
      >
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <div style={{ fontWeight: 800, fontSize: 18, letterSpacing: '-0.02em' }}>
            Card style
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close style menu"
            style={{
              width: 32,
              height: 32,
              borderRadius: 99,
              border: '1px solid rgba(22, 35, 29, 0.2)',
              background: 'transparent',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
            }}
          >
            <X size={15} />
          </button>
        </div>

        {/* Layout Choice */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
          <div style={{ fontSize: 11, fontWeight: 700, color: '#6C7A73', textTransform: 'uppercase', letterSpacing: '0.06em' }}>
            Layout
          </div>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(5, 1fr)', gap: 6 }}>
            {cards.map((def, idx) => {
              const active = idx === activeCardIdx;
              return (
                <button
                  key={def.id}
                  type="button"
                  onClick={() => onSelectCard(idx)}
                  style={{
                    padding: '9px 4px',
                    borderRadius: 10,
                    border: active
                      ? '1.5px solid #16231D'
                      : '1px solid rgba(22, 35, 29, 0.14)',
                    backgroundColor: active ? '#16231D' : '#FFFFFF',
                    color: active ? '#FAF8F4' : '#16231D',
                    fontSize: 11,
                    fontWeight: 700,
                  }}
                >
                  {def.label}
                </button>
              );
            })}
          </div>
        </div>

        {/* Color Palette Choice */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 11, fontWeight: 700, color: '#6C7A73', textTransform: 'uppercase', letterSpacing: '0.06em' }}>
            <span>Color</span>
            <span style={{ color: '#16231D' }}>{current.themes[activeThemeIdx]?.name}</span>
          </div>
          <div style={{ display: 'flex', gap: 12 }}>
            {current.themes.map((theme, idx) => {
              const active = idx === activeThemeIdx;
              return (
                <button
                  key={theme.name}
                  type="button"
                  aria-label={`${theme.name} color`}
                  aria-pressed={active}
                  onClick={(e) => onSelectTheme(idx, e.currentTarget)}
                  style={{
                    position: 'relative',
                    width: 34,
                    height: 34,
                    borderRadius: 99,
                    backgroundColor: theme.swatch,
                    border: '1.5px solid rgba(22, 35, 29, 0.25)',
                    padding: 0,
                  }}
                >
                  {active && (
                    <span
                      style={{
                        position: 'absolute',
                        inset: -5,
                        borderRadius: 99,
                        border: '2px solid #16231D',
                      }}
                    />
                  )}
                </button>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
}
