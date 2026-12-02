import { useCallback, useEffect, useRef, useState } from 'react';
import {
  ArrowLeftRight,
  ChevronLeft,
  ChevronRight,
  Download,
  RotateCcw,
  Share2,
  Star,
  Volume2,
  VolumeX,
} from 'lucide-react';
import {
  EXPORT_FORMATS,
  rasterizeNodeToPng,
  triggerBlobDownload,
} from '../../lib/export';
import { gsap, MOTION, useGSAP } from '../../lib/gsap';
import { GITHUB_REPO_URL } from '../../lib/repo';
import type { ExportFormat } from '../../lib/types';
import { useStage } from '../story/context';
import { SUMMARY_CARDS } from './cards';
import { CompareSheet } from './components/compare-sheet';
import { ExportFrame } from './components/export-frame';
import { SaveSheet } from './components/save-sheet';
import { ShareSheet } from './components/share-sheet';

export function SummarySlide() {
  const {
    data,
    previous,
    height,
    appTheme,
    initialCardId,
    initialCardTheme,
    isSharedEntry,
    onCardStyleChange,
    replay,
    exitToLanding,
    setSlidePaused,
    soundLabel,
    soundOn,
    toggleSound,
  } = useStage();

  const scopeRef = useRef<HTMLDivElement>(null);
  const activeCardRef = useRef<HTMLDivElement>(null);
  const wipeRef = useRef<HTMLDivElement>(null);
  const exportRef = useRef<HTMLDivElement>(null);
  const blobCacheRef = useRef<Map<string, Promise<Blob>>>(new Map());

  const resolvedInitialCardIdx = Math.max(
    0,
    initialCardId ? SUMMARY_CARDS.findIndex((c) => c.id === initialCardId) : 0,
  );

  const [cardIdx, setCardIdx] = useState(resolvedInitialCardIdx);
  const [themes, setThemes] = useState<number[]>(() =>
    SUMMARY_CARDS.map((card, idx) =>
      idx === resolvedInitialCardIdx
        ? Math.min(Math.max(0, initialCardTheme), card.themes.length - 1)
        : 0,
    ),
  );
  const [wipeState, setWipeState] = useState<{
    fromTheme: number;
    x: number;
    y: number;
    key: number;
  } | null>(null);

  const [sheet, setSheet] = useState<'save' | 'share' | 'compare' | null>(null);
  const [format, setFormat] = useState<ExportFormat>(EXPORT_FORMATS[0]);
  const [busy, setBusy] = useState(false);
  const [notice, setNotice] = useState<{ text: string; showStar?: boolean } | null>(null);
  const dragStartRef = useRef<number | null>(null);

  const count = SUMMARY_CARDS.length;
  const activeDef = SUMMARY_CARDS[cardIdx];
  const activeTheme = themes[cardIdx] ?? 0;
  const activeThemeName = activeDef.themes[activeTheme]?.name ?? '';

  useEffect(() => {
    setSlidePaused(sheet !== null);
    return () => setSlidePaused(false);
  }, [sheet, setSlidePaused]);

  useEffect(() => {
    if (!notice) return;
    const ms = notice.showStar ? 6500 : 3000;
    const t = window.setTimeout(() => setNotice(null), ms);
    return () => window.clearTimeout(t);
  }, [notice]);

  useGSAP(
    () => {
      gsap.from('.sum-el', {
        y: 14,
        autoAlpha: 0,
        duration: 0.42,
        stagger: 0.05,
        ease: MOTION.easeOut,
      });
    },
    { scope: scopeRef },
  );

  useGSAP(
    () => {
      if (!wipeState || !wipeRef.current) return;
      gsap.fromTo(
        wipeRef.current,
        { clipPath: `circle(0px at ${wipeState.x}px ${wipeState.y}px)` },
        {
          clipPath: `circle(780px at ${wipeState.x}px ${wipeState.y}px)`,
          duration: 0.44,
          ease: MOTION.easeOut,
          onComplete: () => setWipeState(null),
        },
      );
    },
    { dependencies: [wipeState?.key], scope: scopeRef },
  );

  const selectCard = useCallback(
    (nextIndex: number) => {
      const wrapped = ((nextIndex % count) + count) % count;
      setWipeState(null);
      setCardIdx(wrapped);
      onCardStyleChange?.(SUMMARY_CARDS[wrapped].id, themes[wrapped] ?? 0);
    },
    [count, onCardStyleChange, themes],
  );

  const selectTheme = (nextTheme: number, buttonEl: HTMLButtonElement) => {
    if (nextTheme === activeTheme) return;
    const cardBox = activeCardRef.current?.getBoundingClientRect();
    const btnBox = buttonEl.getBoundingClientRect();

    if (cardBox) {
      const rx = ((btnBox.left + btnBox.width / 2 - cardBox.left) / cardBox.width) * 342;
      const ry = ((btnBox.top + btnBox.height / 2 - cardBox.top) / cardBox.height) * 608;
      setWipeState({
        fromTheme: activeTheme,
        x: rx,
        y: ry,
        key: Date.now(),
      });
    }

    setThemes((prev) => prev.map((t, i) => (i === cardIdx ? nextTheme : t)));
    onCardStyleChange?.(activeDef.id, nextTheme);
  };

  const cacheKey = `${format.id}:${activeDef.id}:${activeTheme}:${data.username}`;

  const getPngBlob = useCallback(() => {
    const cached = blobCacheRef.current.get(cacheKey);
    if (cached) return cached;
    const node = exportRef.current;
    if (!node) return Promise.reject(new Error('Export stage not ready.'));

    const promise = rasterizeNodeToPng(node, format);
    blobCacheRef.current.set(cacheKey, promise);
    promise.catch(() => blobCacheRef.current.delete(cacheKey));
    return promise;
  }, [cacheKey, format]);

  const handleDownload = async () => {
    if (busy) return;
    setBusy(true);
    try {
      const blob = await getPngBlob();
      const filename = `recap-${data.username}-${data.year}-${activeDef.id}-${format.id}.png`;
      triggerBlobDownload(blob, filename);
      setNotice({ text: 'Saved', showStar: true });
      setSheet(null);
    } catch {
      setNotice({ text: 'Could not save image' });
    } finally {
      setBusy(false);
    }
  };

  // Reserve clean room for top bar + 6 tabs + color swatches + Save/Share + vs 2025/Star row
  const cardScale = Math.min(0.76, Math.max(0.58, (height - 328) / 608));
  const scaledH = Math.round(608 * cardScale);
  const CardComp = activeDef.Card;

  return (
    <div
      ref={scopeRef}
      style={{
        position: 'absolute',
        inset: 0,
        padding: '26px 18px 18px',
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'space-between',
        gap: 8,
        overflow: 'hidden',
      }}
    >
      {/* Clean Minimal Top Bar */}
      <div
        className="sum-el"
        data-no-nav="true"
        style={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          fontSize: 12,
          fontWeight: 600,
          color: 'rgba(250, 248, 244, 0.85)',
        }}
      >
        <button
          type="button"
          onClick={replay}
          style={{
            background: 'transparent',
            border: 'none',
            padding: '4px 0',
            display: 'inline-flex',
            alignItems: 'center',
            gap: 5,
          }}
        >
          <RotateCcw size={13} />
          <span>Replay</span>
        </button>

        {notice ? (
          <span
            style={{
              fontFamily: 'var(--font-mono)',
              fontSize: 11,
              fontWeight: 700,
              color: '#D6FF38',
            }}
          >
            {notice.text}
          </span>
        ) : (
          <button
            type="button"
            onClick={toggleSound}
            aria-label={`Sound: ${soundLabel}`}
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: 5,
              padding: '4px 10px',
              borderRadius: 99,
              border: '1px solid rgba(255,255,255,0.14)',
              backgroundColor: 'rgba(255,255,255,0.06)',
              fontSize: 11,
              fontWeight: 600,
            }}
          >
            {soundOn ? <Volume2 size={12} /> : <VolumeX size={12} />}
            <span>{soundLabel}</span>
          </button>
        )}

        <button
          type="button"
          onClick={exitToLanding}
          style={{
            background: 'transparent',
            border: 'none',
            padding: '4px 0',
          }}
        >
          {isSharedEntry ? 'Make yours →' : 'New user'}
        </button>
      </div>

      {/* Prominent Swipeable Card Stage */}
      <div
        className="sum-el"
        data-no-nav="true"
        onPointerDown={(e) => {
          dragStartRef.current = e.clientX;
        }}
        onPointerUp={(e) => {
          if (dragStartRef.current === null) return;
          const dx = e.clientX - dragStartRef.current;
          dragStartRef.current = null;
          if (dx < -38) selectCard(cardIdx + 1);
          else if (dx > 38) selectCard(cardIdx - 1);
        }}
        style={{
          position: 'relative',
          height: scaledH,
          width: '100%',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          cursor: 'grab',
        }}
      >
        <div
          ref={activeCardRef}
          style={{
            width: 342,
            height: 608,
            transform: `scale(${cardScale})`,
            transformOrigin: 'center center',
            position: 'relative',
            flexShrink: 0,
            boxShadow: '0 20px 48px rgba(0, 0, 0, 0.45)',
            borderRadius: 24,
          }}
        >
          <CardComp
            data={data}
            avatar={data.avatarUrl}
            themeIndex={wipeState ? wipeState.fromTheme : activeTheme}
          />

          {wipeState && (
            <div
              ref={wipeRef}
              style={{
                position: 'absolute',
                inset: 0,
                pointerEvents: 'none',
              }}
            >
              <CardComp
                data={data}
                avatar={data.avatarUrl}
                themeIndex={activeTheme}
              />
            </div>
          )}
        </div>

        <button
          type="button"
          aria-label="Previous card design"
          onClick={() => selectCard(cardIdx - 1)}
          style={{
            position: 'absolute',
            left: 0,
            top: '50%',
            transform: 'translateY(-50%)',
            width: 32,
            height: 32,
            borderRadius: 99,
            border: '1px solid rgba(250, 248, 244, 0.24)',
            backgroundColor: 'rgba(18, 20, 26, 0.85)',
            color: '#FAF8F4',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
          }}
        >
          <ChevronLeft size={16} />
        </button>

        <button
          type="button"
          aria-label="Next card design"
          onClick={() => selectCard(cardIdx + 1)}
          style={{
            position: 'absolute',
            right: 0,
            top: '50%',
            transform: 'translateY(-50%)',
            width: 32,
            height: 32,
            borderRadius: 99,
            border: '1px solid rgba(250, 248, 244, 0.24)',
            backgroundColor: 'rgba(18, 20, 26, 0.85)',
            color: '#FAF8F4',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
          }}
        >
          <ChevronRight size={16} />
        </button>
      </div>

      {/* Directly Visible Card Design + Color Controls */}
      <div
        className="sum-el"
        data-no-nav="true"
        style={{
          display: 'flex',
          flexDirection: 'column',
          gap: 10,
        }}
      >
        {/* Card Design Tabs */}
        <div
          role="tablist"
          aria-label="Card designs"
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: 3,
            padding: 3,
            borderRadius: 12,
            backgroundColor: 'rgba(250, 248, 244, 0.08)',
            border: '1px solid rgba(250, 248, 244, 0.12)',
          }}
        >
          {SUMMARY_CARDS.map((def, idx) => {
            const active = idx === cardIdx;
            return (
              <button
                key={def.id}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => selectCard(idx)}
                style={{
                  flex: 1,
                  minWidth: 0,
                  height: 30,
                  padding: '0 4px',
                  borderRadius: 8,
                  border: 'none',
                  backgroundColor: active ? '#F7F5F0' : 'transparent',
                  color: active ? '#0B0C0F' : 'rgba(247, 245, 240, 0.72)',
                  fontSize: 11,
                  fontWeight: 700,
                  whiteSpace: 'nowrap',
                  transition: 'background-color 140ms ease, color 140ms ease',
                }}
              >
                {def.label}
              </button>
            );
          })}
        </div>

        {/* Color Swatches Row */}
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            padding: '2px 4px',
          }}
        >
          <div style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
            <span
              style={{
                fontFamily: 'var(--font-mono)',
                fontSize: 10,
                letterSpacing: '0.08em',
                color: 'rgba(247, 245, 240, 0.5)',
              }}
            >
              COLOR
            </span>
            <span
              style={{
                fontSize: 12,
                fontWeight: 700,
                color: '#F7F5F0',
              }}
            >
              {activeThemeName}
            </span>
          </div>

          <div
            role="radiogroup"
            aria-label="Card colors"
            style={{ display: 'flex', alignItems: 'center', gap: 10 }}
          >
            {activeDef.themes.map((t, idx) => {
              const active = idx === activeTheme;
              return (
                <button
                  key={t.name}
                  type="button"
                  role="radio"
                  aria-checked={active}
                  aria-label={`${t.name} theme`}
                  onClick={(e) => selectTheme(idx, e.currentTarget)}
                  style={{
                    position: 'relative',
                    width: 24,
                    height: 24,
                    borderRadius: 99,
                    backgroundColor: t.swatch,
                    border: '1.5px solid rgba(247, 245, 240, 0.35)',
                    padding: 0,
                  }}
                >
                  {active && (
                    <span
                      style={{
                        position: 'absolute',
                        inset: -4,
                        borderRadius: 99,
                        border: '2px solid #D6FF38',
                      }}
                    />
                  )}
                </button>
              );
            })}
          </div>
        </div>

        {/* Clean 2-Button Primary Action Dock */}
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: '1fr 1fr',
            gap: 8,
          }}
        >
          <button
            type="button"
            onClick={() => setSheet('save')}
            style={{
              height: 44,
              borderRadius: 13,
              border: '1px solid rgba(247, 245, 240, 0.2)',
              backgroundColor: 'rgba(247, 245, 240, 0.1)',
              color: '#F7F5F0',
              fontWeight: 700,
              fontSize: 14,
              display: 'inline-flex',
              alignItems: 'center',
              justifyContent: 'center',
              gap: 7,
            }}
          >
            <Download size={15} />
            <span>Save</span>
          </button>

          <button
            type="button"
            onClick={() => setSheet('share')}
            style={{
              height: 44,
              borderRadius: 13,
              border: 'none',
              backgroundColor: '#F7F5F0',
              color: '#0B0C0F',
              fontWeight: 800,
              fontSize: 14,
              display: 'inline-flex',
              alignItems: 'center',
              justifyContent: 'center',
              gap: 7,
            }}
          >
            <Share2 size={15} />
            <span>Share</span>
          </button>
        </div>

        {/* High-Visibility Compare vs 2025 + Star on GitHub Row */}
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: previous ? '1fr 1fr' : '1fr',
            gap: 8,
          }}
        >
          {previous && (
            <button
              type="button"
              onClick={() => setSheet('compare')}
              style={{
                height: 38,
                borderRadius: 11,
                border: '1px solid rgba(247, 245, 240, 0.22)',
                backgroundColor: 'rgba(247, 245, 240, 0.06)',
                color: '#F7F5F0',
                fontWeight: 700,
                fontSize: 12.5,
                display: 'inline-flex',
                alignItems: 'center',
                justifyContent: 'center',
                gap: 6,
              }}
            >
              <ArrowLeftRight size={13} />
              <span>Compare vs {previous.year}</span>
            </button>
          )}

          <a
            href={GITHUB_REPO_URL}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Star Git Recap on GitHub"
            style={{
              height: 38,
              borderRadius: 11,
              backgroundColor: '#D6FF38',
              color: '#09090B',
              textDecoration: 'none',
              fontWeight: 800,
              fontSize: 12.5,
              display: 'inline-flex',
              alignItems: 'center',
              justifyContent: 'center',
              gap: 6,
            }}
          >
            <Star size={13} fill="#09090B" color="#09090B" />
            <span>Star on GitHub</span>
          </a>
        </div>
      </div>

      {/* Off-Screen Stage for PNG Export */}
      <div
        aria-hidden="true"
        style={{
          position: 'absolute',
          left: -9999,
          top: 0,
          width: format.dw,
          height: format.dh,
          pointerEvents: 'none',
        }}
      >
        <div ref={exportRef} style={{ width: format.dw, height: format.dh }}>
          <ExportFrame
            format={format}
            cardDef={activeDef}
            themeIndex={activeTheme}
            data={data}
            avatar={data.avatarUrl}
          />
        </div>
      </div>

      {sheet === 'compare' && previous && (
        <CompareSheet
          current={data}
          previous={previous}
          onClose={() => setSheet(null)}
        />
      )}

      {sheet === 'save' && (
        <SaveSheet
          format={format}
          onFormatChange={setFormat}
          cardDef={activeDef}
          themeIndex={activeTheme}
          data={data}
          avatar={data.avatarUrl}
          busy={busy}
          onDownload={handleDownload}
          onClose={() => setSheet(null)}
        />
      )}

      {sheet === 'share' && (
        <ShareSheet
          data={data}
          appTheme={appTheme}
          cardId={activeDef.id}
          themeIndex={activeTheme}
          onClose={() => setSheet(null)}
        />
      )}
    </div>
  );
}
