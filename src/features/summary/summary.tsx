import { useCallback, useEffect, useRef, useState } from 'react';
import {
  ArrowLeftRight,
  ChevronLeft,
  ChevronRight,
  Download,
  RotateCcw,
  Share2,
} from 'lucide-react';
import {
  EXPORT_FORMATS,
  rasterizeNodeToPng,
  triggerBlobDownload,
} from '../../lib/export';
import { gsap, MOTION, useGSAP } from '../../lib/gsap';
import type { ExportFormat } from '../../lib/types';
import { useStage } from '../story/context';
import { SUMMARY_CARDS } from './cards';
import { CompareSheet } from './components/compare-sheet';
import { ExportFrame } from './components/export-frame';
import { SaveSheet } from './components/save-sheet';
import { ShareSheet } from './components/share-sheet';

const CONFETTI = Array.from({ length: 24 }, (_, i) => ({
  id: i,
  left: 14 + ((i * 37) % 362),
  size: 7 + (i % 4) * 3,
  color: ['#E83F25', '#D9F94E', '#1A4BFF', '#F3EFE6', '#E59A1A'][i % 5],
  delay: (i % 7) * 0.07,
  duration: 1.45 + (i % 5) * 0.22,
  spin: (i % 2 === 0 ? 1 : -1) * (180 + (i % 4) * 90),
}));

export function SummarySlide() {
  const { data, previous, height, replay, exitToLanding, setSlidePaused } =
    useStage();

  const scopeRef = useRef<HTMLDivElement>(null);
  const activeCardRef = useRef<HTMLDivElement>(null);
  const wipeRef = useRef<HTMLDivElement>(null);
  const exportRef = useRef<HTMLDivElement>(null);
  const blobCacheRef = useRef<Map<string, Promise<Blob>>>(new Map());

  const [cardIdx, setCardIdx] = useState(0);
  const [themes, setThemes] = useState<number[]>(() =>
    SUMMARY_CARDS.map(() => 0),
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
  const [notice, setNotice] = useState<string | null>(null);
  const dragStartRef = useRef<number | null>(null);

  const count = SUMMARY_CARDS.length;
  const activeDef = SUMMARY_CARDS[cardIdx];
  const activeTheme = themes[cardIdx] ?? 0;

  useEffect(() => {
    setSlidePaused(sheet !== null);
    return () => setSlidePaused(false);
  }, [sheet, setSlidePaused]);

  useEffect(() => {
    if (!notice) return;
    const t = window.setTimeout(() => setNotice(null), 3200);
    return () => window.clearTimeout(t);
  }, [notice]);

  // Entrance & Confetti GSAP animation
  useGSAP(
    () => {
      gsap.from('.sum-el', {
        y: 20,
        autoAlpha: 0,
        duration: 0.48,
        stagger: 0.06,
        ease: MOTION.easeOut,
      });

      gsap.fromTo(
        '.confetti-bit',
        { y: -24, rotation: 0, autoAlpha: 1 },
        {
          y: height + 24,
          rotation: (i) => CONFETTI[i].spin,
          autoAlpha: 0,
          duration: (i) => CONFETTI[i].duration,
          delay: (i) => 0.25 + CONFETTI[i].delay,
          ease: 'power1.in',
        },
      );
    },
    { scope: scopeRef },
  );

  // Radial GSAP clip-path ink-wash when changing colorways
  useGSAP(
    () => {
      if (!wipeState || !wipeRef.current) return;
      gsap.fromTo(
        wipeRef.current,
        { clipPath: `circle(0px at ${wipeState.x}px ${wipeState.y}px)` },
        {
          clipPath: `circle(780px at ${wipeState.x}px ${wipeState.y}px)`,
          duration: 0.48,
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
    },
    [count],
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
      setNotice(`${format.label} PNG downloaded`);
      setSheet(null);
    } catch {
      setNotice('Could not export image. Try again.');
    } finally {
      setBusy(false);
    }
  };

  const cardScale = Math.min(0.8, (height - 306) / 608);
  const scaledW = 342 * cardScale;
  const scaledH = 608 * cardScale;
  const stepX = scaledW * 0.88 + 18;

  return (
    <div
      ref={scopeRef}
      style={{
        position: 'absolute',
        inset: 0,
        padding: '32px 0 26px',
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'space-between',
        overflow: 'hidden',
      }}
    >
      {/* Celebratory Confetti */}
      <div
        aria-hidden="true"
        style={{ position: 'absolute', inset: 0, pointerEvents: 'none', zIndex: 3 }}
      >
        {CONFETTI.map((bit) => (
          <div
            key={bit.id}
            className="confetti-bit"
            style={{
              position: 'absolute',
              left: bit.left,
              top: 0,
              width: bit.size,
              height: bit.size * 0.65,
              borderRadius: 2,
              backgroundColor: bit.color,
            }}
          />
        ))}
      </div>

      {/* Top Caption Bar */}
      <div
        className="sum-el"
        style={{
          padding: '0 22px',
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          fontSize: 10.5,
          letterSpacing: '0.12em',
          textTransform: 'uppercase',
          zIndex: 5,
        }}
      >
        <span>{activeDef.edition}</span>
        <span style={{ color: '#D9F94E' }}>{notice ?? 'Swipe editions'}</span>
      </div>

      {/* Swipeable 5-Card Carousel */}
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
          zIndex: 4,
          cursor: 'grab',
        }}
      >
        {SUMMARY_CARDS.map((def, idx) => {
          let offset = ((idx - cardIdx) % count + count) % count;
          if (offset > count / 2) offset -= count;
          const isCenter = offset === 0;
          const CardComp = def.Card;
          const cardTheme = themes[idx] ?? 0;

          return (
            <div
              key={def.id}
              ref={isCenter ? activeCardRef : undefined}
              onClick={isCenter ? undefined : () => selectCard(idx)}
              style={{
                position: 'absolute',
                left: '50%',
                top: 0,
                width: 342,
                height: 608,
                marginLeft: -171,
                transformOrigin: 'top center',
                transform: `translate3d(${offset * stepX}px, ${isCenter ? 0 : scaledH * 0.08}px, 0) scale(${isCenter ? cardScale : cardScale * 0.82})`,
                opacity: isCenter ? 1 : Math.abs(offset) === 1 ? 0.36 : 0,
                pointerEvents: Math.abs(offset) > 1 ? 'none' : 'auto',
                transition: 'transform 380ms cubic-bezier(0.16, 1, 0.3, 1), opacity 280ms ease',
                zIndex: isCenter ? 3 : 1,
                cursor: isCenter ? 'grab' : 'pointer',
              }}
            >
              <CardComp
                data={data}
                avatar={data.avatarUrl}
                themeIndex={isCenter && wipeState ? wipeState.fromTheme : cardTheme}
              />

              {isCenter && wipeState && (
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
                    themeIndex={cardTheme}
                  />
                </div>
              )}
            </div>
          );
        })}

        {/* Quick carousel chevron buttons */}
        <button
          type="button"
          aria-label="Previous card style"
          onClick={() => selectCard(cardIdx - 1)}
          style={{
            position: 'absolute',
            left: 10,
            top: '50%',
            transform: 'translateY(-50%)',
            width: 30,
            height: 30,
            borderRadius: 99,
            border: '1px solid rgba(243,239,230,0.28)',
            backgroundColor: 'rgba(17,17,16,0.72)',
            color: '#F3EFE6',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            zIndex: 6,
          }}
        >
          <ChevronLeft size={16} />
        </button>
        <button
          type="button"
          aria-label="Next card style"
          onClick={() => selectCard(cardIdx + 1)}
          style={{
            position: 'absolute',
            right: 10,
            top: '50%',
            transform: 'translateY(-50%)',
            width: 30,
            height: 30,
            borderRadius: 99,
            border: '1px solid rgba(243,239,230,0.28)',
            backgroundColor: 'rgba(17,17,16,0.72)',
            color: '#F3EFE6',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            zIndex: 6,
          }}
        >
          <ChevronRight size={16} />
        </button>
      </div>

      {/* Controls Stack */}
      <div
        className="sum-el"
        data-no-nav="true"
        style={{
          padding: '0 22px',
          display: 'flex',
          flexDirection: 'column',
          gap: 14,
          zIndex: 6,
        }}
      >
        {/* Edition Tabs */}
        <div style={{ display: 'flex', justifyContent: 'center', gap: 6 }}>
          {SUMMARY_CARDS.map((def, idx) => {
            const active = idx === cardIdx;
            return (
              <button
                key={def.id}
                type="button"
                onClick={() => selectCard(idx)}
                style={{
                  padding: '5px 10px',
                  borderRadius: 99,
                  border: active
                    ? '1px solid #F3EFE6'
                    : '1px solid rgba(243,239,230,0.2)',
                  backgroundColor: active ? '#F3EFE6' : 'transparent',
                  color: active ? '#111110' : 'rgba(243,239,230,0.72)',
                  fontSize: 10,
                  fontWeight: 700,
                  letterSpacing: '0.06em',
                  textTransform: 'uppercase',
                }}
              >
                {def.label}
              </button>
            );
          })}
        </div>

        {/* 5 Colorway Swatches */}
        <div style={{ display: 'flex', justifyContent: 'center', gap: 12 }}>
          {activeDef.themes.map((theme, idx) => {
            const active = idx === activeTheme;
            return (
              <button
                key={theme.name}
                type="button"
                aria-label={`${theme.name} palette`}
                aria-pressed={active}
                onClick={(e) => selectTheme(idx, e.currentTarget)}
                style={{
                  position: 'relative',
                  width: 26,
                  height: 26,
                  borderRadius: 99,
                  backgroundColor: theme.swatch,
                  border: '1.5px solid rgba(243,239,230,0.45)',
                  padding: 0,
                }}
              >
                {active && (
                  <span
                    style={{
                      position: 'absolute',
                      inset: -5,
                      borderRadius: 99,
                      border: '2px solid #D9F94E',
                    }}
                  />
                )}
              </button>
            );
          })}
        </div>

        {/* Primary Actions */}
        <div style={{ display: 'flex', gap: 10 }}>
          <button
            type="button"
            onClick={() => setSheet('share')}
            style={{
              flex: 1,
              height: 48,
              borderRadius: 99,
              border: 'none',
              backgroundColor: '#D9F94E',
              color: '#111110',
              fontFamily: 'var(--font-display)',
              fontWeight: 700,
              fontSize: 15,
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              gap: 7,
            }}
          >
            <Share2 size={15} />
            <span>Share</span>
          </button>

          <button
            type="button"
            onClick={() => setSheet('save')}
            style={{
              flex: 1,
              height: 48,
              borderRadius: 99,
              border: '1.5px solid #F3EFE6',
              backgroundColor: 'transparent',
              color: '#F3EFE6',
              fontFamily: 'var(--font-display)',
              fontWeight: 700,
              fontSize: 15,
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              gap: 7,
            }}
          >
            <Download size={15} />
            <span>Save PNG</span>
          </button>
        </div>

        {/* Utility Row */}
        <div
          style={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            fontSize: 10.5,
            letterSpacing: '0.08em',
            textTransform: 'uppercase',
            opacity: 0.8,
          }}
        >
          <button
            type="button"
            onClick={replay}
            style={{
              background: 'transparent',
              border: 'none',
              padding: 0,
              display: 'inline-flex',
              alignItems: 'center',
              gap: 5,
            }}
          >
            <RotateCcw size={12} />
            <span>Replay</span>
          </button>

          {previous && (
            <button
              type="button"
              onClick={() => setSheet('compare')}
              style={{
                background: 'transparent',
                border: 'none',
                padding: 0,
                display: 'inline-flex',
                alignItems: 'center',
                gap: 5,
                color: '#D9F94E',
              }}
            >
              <ArrowLeftRight size={12} />
              <span>You vs {previous.year}</span>
            </button>
          )}

          <button
            type="button"
            onClick={exitToLanding}
            style={{
              background: 'transparent',
              border: 'none',
              padding: 0,
            }}
          >
            New handle →
          </button>
        </div>
      </div>

      {/* Hidden Off-Screen Stage for Real PNG Rasterization */}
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

      {/* Interactive Slide-Up Sheets */}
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
          themeIndex={activeTheme}
          onClose={() => setSheet(null)}
        />
      )}
    </div>
  );
}
