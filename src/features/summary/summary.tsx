import { useCallback, useEffect, useRef, useState } from 'react';
import {
  ArrowLeftRight,
  ChevronLeft,
  ChevronRight,
  Download,
  Palette,
  RotateCcw,
  Share2,
  Star,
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
import { CustomizeSheet } from './components/customize-sheet';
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

  const [sheet, setSheet] = useState<
    'customize' | 'save' | 'share' | 'compare' | null
  >(null);
  const [format, setFormat] = useState<ExportFormat>(EXPORT_FORMATS[0]);
  const [busy, setBusy] = useState(false);
  const [notice, setNotice] = useState<{ text: string; showStar?: boolean } | null>(null);
  const dragStartRef = useRef<number | null>(null);

  const count = SUMMARY_CARDS.length;
  const activeDef = SUMMARY_CARDS[cardIdx];
  const activeTheme = themes[cardIdx] ?? 0;
  const activeSwatch = activeDef.themes[activeTheme]?.swatch ?? '#FAF8F4';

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
        y: 16,
        autoAlpha: 0,
        duration: 0.45,
        stagger: 0.06,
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

  // Generous card scale (~0.94) so the card is the true hero, not squashed
  const cardScale = Math.min(0.95, (height - 178) / 608);
  const scaledH = 608 * cardScale;
  const CardComp = activeDef.Card;

  return (
    <div
      ref={scopeRef}
      style={{
        position: 'absolute',
        inset: 0,
        padding: '28px 20px 22px',
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'space-between',
        overflow: 'hidden',
      }}
    >
      {/* Clean Top Utility Header */}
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
          notice.showStar ? (
            <a
              href={GITHUB_REPO_URL}
              target="_blank"
              rel="noopener noreferrer"
              style={{
                padding: '4px 10px',
                borderRadius: 99,
                backgroundColor: '#D6FF38',
                color: '#0D0E12',
                textDecoration: 'none',
                display: 'inline-flex',
                alignItems: 'center',
                gap: 5,
                fontSize: 11.5,
                fontWeight: 800,
              }}
            >
              <span>{notice.text} ·</span>
              <Star size={11} fill="#0D0E12" color="#0D0E12" />
              <span>Star on GitHub</span>
            </a>
          ) : (
            <span style={{ color: '#F5EBD6' }}>{notice.text}</span>
          )
        ) : (
          <div style={{ display: 'inline-flex', alignItems: 'center', gap: 6 }}>
            {previous && (
              <button
                type="button"
                onClick={() => setSheet('compare')}
                style={{
                  padding: '4px 10px',
                  borderRadius: 99,
                  border: '1px solid rgba(250, 248, 244, 0.22)',
                  backgroundColor: 'rgba(250, 248, 244, 0.08)',
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: 5,
                  fontSize: 11.5,
                  fontWeight: 600,
                }}
              >
                <ArrowLeftRight size={11} />
                <span>vs {previous.year}</span>
              </button>
            )}

            <a
              href={GITHUB_REPO_URL}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Star Git Recap on GitHub"
              style={{
                padding: '4px 10px',
                borderRadius: 99,
                backgroundColor: '#D6FF38',
                color: '#0D0E12',
                textDecoration: 'none',
                display: 'inline-flex',
                alignItems: 'center',
                gap: 4,
                fontSize: 11.5,
                fontWeight: 800,
              }}
            >
              <Star size={11} fill="#0D0E12" color="#0D0E12" />
              <span>Star</span>
            </a>
          </div>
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

      {/* Full-Prominence Focal Card Stage */}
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
            boxShadow: '0 22px 54px rgba(0, 0, 0, 0.38)',
            borderRadius: 18,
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
          aria-label="Previous card style"
          onClick={() => selectCard(cardIdx - 1)}
          style={{
            position: 'absolute',
            left: -4,
            top: '50%',
            transform: 'translateY(-50%)',
            width: 30,
            height: 30,
            borderRadius: 99,
            border: '1px solid rgba(250, 248, 244, 0.22)',
            backgroundColor: 'rgba(15, 15, 16, 0.72)',
            color: '#FAF8F4',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
          }}
        >
          <ChevronLeft size={15} />
        </button>

        <button
          type="button"
          aria-label="Next card style"
          onClick={() => selectCard(cardIdx + 1)}
          style={{
            position: 'absolute',
            right: -4,
            top: '50%',
            transform: 'translateY(-50%)',
            width: 30,
            height: 30,
            borderRadius: 99,
            border: '1px solid rgba(250, 248, 244, 0.22)',
            backgroundColor: 'rgba(15, 15, 16, 0.72)',
            color: '#FAF8F4',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
          }}
        >
          <ChevronRight size={15} />
        </button>
      </div>

      {/* Single Uncluttered 3-Action Floating Dock */}
      <div
        className="sum-el"
        data-no-nav="true"
        style={{
          display: 'grid',
          gridTemplateColumns: '1fr 1fr 1fr',
          gap: 8,
          padding: 6,
          borderRadius: 16,
          backgroundColor: 'rgba(250, 248, 244, 0.08)',
          border: '1px solid rgba(250, 248, 244, 0.14)',
        }}
      >
        <button
          type="button"
          onClick={() => setSheet('customize')}
          style={{
            height: 44,
            borderRadius: 11,
            border: 'none',
            backgroundColor: 'transparent',
            color: '#FAF8F4',
            fontWeight: 600,
            fontSize: 13.5,
            display: 'inline-flex',
            alignItems: 'center',
            justifyContent: 'center',
            gap: 7,
          }}
        >
          <span
            style={{
              width: 12,
              height: 12,
              borderRadius: 99,
              backgroundColor: activeSwatch,
              border: '1.5px solid rgba(250,248,244,0.7)',
            }}
          />
          <Palette size={14} style={{ display: 'none' }} />
          <span>Style</span>
        </button>

        <button
          type="button"
          onClick={() => setSheet('save')}
          style={{
            height: 44,
            borderRadius: 11,
            border: 'none',
            backgroundColor: 'rgba(250, 248, 244, 0.12)',
            color: '#FAF8F4',
            fontWeight: 600,
            fontSize: 13.5,
            display: 'inline-flex',
            alignItems: 'center',
            justifyContent: 'center',
            gap: 6,
          }}
        >
          <Download size={14} />
          <span>Save</span>
        </button>

        <button
          type="button"
          onClick={() => setSheet('share')}
          style={{
            height: 44,
            borderRadius: 11,
            border: 'none',
            backgroundColor: '#FAF8F4',
            color: '#16231D',
            fontWeight: 700,
            fontSize: 13.5,
            display: 'inline-flex',
            alignItems: 'center',
            justifyContent: 'center',
            gap: 6,
          }}
        >
          <Share2 size={14} />
          <span>Share</span>
        </button>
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

      {sheet === 'customize' && (
        <CustomizeSheet
          cards={SUMMARY_CARDS}
          activeCardIdx={cardIdx}
          activeThemeIdx={activeTheme}
          onSelectCard={selectCard}
          onSelectTheme={selectTheme}
          onClose={() => setSheet(null)}
        />
      )}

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
