import { useRef } from 'react';
import { Download, X } from 'lucide-react';
import { StarBanner } from '../../../components/star-banner';
import { EXPORT_FORMATS } from '../../../lib/export';
import { gsap, MOTION, useGSAP } from '../../../lib/gsap';
import type {
  ExportFormat,
  SummaryCardDefinition,
  WrappedStats,
} from '../../../lib/types';
import { ExportFrame } from './export-frame';

interface SaveSheetProps {
  format: ExportFormat;
  onFormatChange: (next: ExportFormat) => void;
  cardDef: SummaryCardDefinition;
  themeIndex: number;
  data: WrappedStats;
  avatar: string | null;
  busy: boolean;
  onDownload: () => void;
  onClose: () => void;
}

export function SaveSheet({
  format,
  onFormatChange,
  cardDef,
  themeIndex,
  data,
  avatar,
  busy,
  onDownload,
  onClose,
}: SaveSheetProps) {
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

  const previewScale = Math.min(326 / format.dw, 186 / format.dh);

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
        aria-label="Save image"
        className="sheet-panel"
        onClick={(e) => e.stopPropagation()}
        style={{
          width: '100%',
          backgroundColor: '#F3EFE6',
          color: '#111110',
          borderRadius: '20px 20px 0 0',
          padding: '20px 22px 26px',
          display: 'flex',
          flexDirection: 'column',
          gap: 14,
        }}
      >
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <div style={{ fontFamily: 'var(--font-serif)', fontStyle: 'italic', fontSize: 32, lineHeight: '32px' }}>
            Save image
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close save dialog"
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

        {/* Live scaled preview */}
        <div
          style={{
            height: 196,
            borderRadius: 14,
            backgroundColor: 'rgba(17, 17, 16, 0.08)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
          }}
        >
          <div
            style={{
              width: format.dw * previewScale,
              height: format.dh * previewScale,
              overflow: 'hidden',
              borderRadius: 6,
              boxShadow: '0 8px 24px rgba(17,17,16,0.18)',
            }}
          >
            <div
              style={{
                width: format.dw,
                height: format.dh,
                transform: `scale(${previewScale})`,
                transformOrigin: 'top left',
              }}
            >
              <ExportFrame
                format={format}
                cardDef={cardDef}
                themeIndex={themeIndex}
                data={data}
                avatar={avatar}
              />
            </div>
          </div>
        </div>

        {/* Aspect ratio selector */}
        <div role="radiogroup" aria-label="Image size" style={{ display: 'flex', gap: 8 }}>
          {EXPORT_FORMATS.map((item) => {
            const active = item.id === format.id;
            return (
              <button
                key={item.id}
                type="button"
                role="radio"
                aria-checked={active}
                onClick={() => onFormatChange(item)}
                style={{
                  flex: 1,
                  padding: '10px 6px',
                  borderRadius: 12,
                  border: '1.5px solid #111110',
                  backgroundColor: active ? '#111110' : 'transparent',
                  color: active ? '#F3EFE6' : '#111110',
                  display: 'flex',
                  flexDirection: 'column',
                  alignItems: 'center',
                  gap: 4,
                }}
              >
                <span style={{ fontFamily: 'var(--font-sans)', fontWeight: 700, fontSize: 13 }}>
                  {item.label}
                </span>
                <span style={{ fontSize: 9.5, opacity: 0.72 }}>
                  {item.ratio} · {item.w}×{item.h}
                </span>
              </button>
            );
          })}
        </div>

        <div style={{ fontSize: 11.5, textAlign: 'center', opacity: 0.72 }}>
          Best for {format.hint}.
        </div>

        <button
          type="button"
          disabled={busy}
          onClick={onDownload}
          style={{
            height: 48,
            borderRadius: 99,
            border: 'none',
            backgroundColor: '#111110',
            color: '#D9F94E',
            fontFamily: 'var(--font-sans)',
            fontWeight: 700,
            fontSize: 15,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            gap: 8,
            opacity: busy ? 0.65 : 1,
          }}
        >
          <Download size={16} />
          <span>{busy ? 'Rendering PNG...' : `Download ${format.label} PNG`}</span>
        </button>

        <StarBanner />
      </div>
    </div>
  );
}
