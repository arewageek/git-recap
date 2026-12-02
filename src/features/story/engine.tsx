import {
  useCallback,
  useEffect,
  useLayoutEffect,
  useMemo,
  useRef,
  useState,
} from 'react';
import { ArrowLeft, ArrowRight, Check, Link2, Volume2, VolumeX, X } from 'lucide-react';
import {
  computeMobileLayout,
  STAGE_W,
} from '../../components/mobile-shell';
import type { MobileLayout } from '../../components/mobile-shell';
import { copyTextToClipboard } from '../../lib/export';
import { gsap, MOTION, useGSAP } from '../../lib/gsap';
import { buildShareUrl } from '../../lib/share-url';
import type { AppTheme, StoryId, WrappedStats } from '../../lib/types';
import { SOUND_TRACKS, StoryAudioPlayer } from './audio';
import { StageContext } from './context';
import type { StorySlideConfig } from './context';

interface StoryEngineProps {
  slides: StorySlideConfig[];
  initialSlideId?: StoryId | null;
  appTheme: AppTheme;
  initialCardId?: string | null;
  initialCardTheme?: number;
  isSharedEntry?: boolean;
  darkDesk?: boolean;
  data: WrappedStats;
  previous: WrappedStats | null;
  onStoryChange?: (id: StoryId) => void;
  onCardStyleChange?: (cardId: string, cardTheme: number) => void;
  onExit: () => void;
}

export function StoryEngine({
  slides,
  initialSlideId,
  appTheme,
  initialCardId = null,
  initialCardTheme = 0,
  isSharedEntry = false,
  darkDesk = false,
  data,
  previous,
  onStoryChange,
  onCardStyleChange,
  onExit,
}: StoryEngineProps) {
  const outerRef = useRef<HTMLDivElement>(null);
  const frameRef = useRef<HTMLDivElement>(null);
  const curtainRef = useRef<HTMLDivElement>(null);
  const activeBarRef = useRef<HTMLDivElement>(null);
  const progressTweenRef = useRef<gsap.core.Tween | null>(null);
  const audioRef = useRef<StoryAudioPlayer | null>(null);

  const [layout, setLayout] = useState<MobileLayout>(() =>
    computeMobileLayout(window.innerWidth, window.innerHeight),
  );
  const [index, setIndex] = useState(() => {
    if (initialSlideId) {
      const found = slides.findIndex((s) => s.id === initialSlideId);
      if (found >= 0) return found;
    }
    return 0;
  });
  const [runKey, setRunKey] = useState(0);
  const [holding, setHolding] = useState(false);
  const [manualPaused, setManualPaused] = useState(false);
  const [slidePaused, setSlidePaused] = useState(false);
  const [soundIdx, setSoundIdx] = useState(1);
  const [linkCopied, setLinkCopied] = useState(false);
  const [reduced, setReduced] = useState(
    () => window.matchMedia('(prefers-reduced-motion: reduce)').matches,
  );

  const transitioningRef = useRef(false);
  const indexRef = useRef(index);
  const slidesRef = useRef(slides);
  const soundIdxRef = useRef(soundIdx);

  useLayoutEffect(() => {
    indexRef.current = index;
    slidesRef.current = slides;
  }, [index, slides]);

  const pointerRef = useRef<{
    x: number;
    y: number;
    holding: boolean;
    timer: number | null;
  } | null>(null);

  const current = slides[Math.min(index, slides.length - 1)];
  const nextSlide = slides[Math.min(index + 1, slides.length - 1)];
  const isPaused = holding || manualPaused || slidePaused;

  useEffect(() => {
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    const onChange = (e: MediaQueryListEvent) => setReduced(e.matches);
    mq.addEventListener('change', onChange);
    return () => mq.removeEventListener('change', onChange);
  }, []);

  useEffect(() => {
    const player = new StoryAudioPlayer();
    audioRef.current = player;
    player.setTrack(SOUND_TRACKS[1].id);

    const unlock = () => player.resumeIfNeeded();
    const onVisibility = () => player.setDocumentHidden(document.hidden);
    window.addEventListener('pointerdown', unlock, { passive: true });
    window.addEventListener('keydown', unlock);
    document.addEventListener('visibilitychange', onVisibility);

    return () => {
      window.removeEventListener('pointerdown', unlock);
      window.removeEventListener('keydown', unlock);
      document.removeEventListener('visibilitychange', onVisibility);
      player.stop();
    };
  }, []);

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

  useEffect(() => {
    if (current) onStoryChange?.(current.id);
  }, [current, onStoryChange]);

  const { contextSafe } = useGSAP({ scope: outerRef });

  const transitionTo = useCallback(
    (targetIndex: number) => {
      const list = slidesRef.current;
      if (
        transitioningRef.current ||
        targetIndex < 0 ||
        targetIndex >= list.length ||
        targetIndex === indexRef.current
      ) {
        return;
      }

      const curtain = curtainRef.current;
      const targetSlide = list[targetIndex];
      const forward = targetIndex > indexRef.current;

      if (!curtain || reduced) {
        setManualPaused(false);
        setSlidePaused(false);
        setIndex(targetIndex);
        setRunKey((k) => k + 1);
        return;
      }

      transitioningRef.current = true;
      progressTweenRef.current?.kill();

      const runCurtain = contextSafe(() => {
        gsap.set(curtain, {
          autoAlpha: 1,
          backgroundColor: targetSlide.bg,
          clipPath: forward
            ? 'inset(100% 0% 0% 0%)'
            : 'inset(0% 0% 100% 0%)',
        });

        const tl = gsap.timeline({
          onComplete: () => {
            gsap.set(curtain, { autoAlpha: 0 });
            transitioningRef.current = false;
          },
        });

        tl.to(curtain, {
          clipPath: 'inset(0% 0% 0% 0%)',
          duration: 0.28,
          ease: MOTION.easeInOut,
        })
          .call(() => {
            setManualPaused(false);
            setSlidePaused(false);
            setIndex(targetIndex);
            setRunKey((k) => k + 1);
          })
          .to(
            curtain,
            {
              clipPath: forward
                ? 'inset(0% 0% 100% 0%)'
                : 'inset(100% 0% 0% 0%)',
              duration: 0.34,
              ease: MOTION.easeOut,
            },
            '+=0.03',
          );
      });

      runCurtain();
    },
    [contextSafe, reduced],
  );

  const next = useCallback(() => {
    transitionTo(indexRef.current + 1);
  }, [transitionTo]);

  const back = useCallback(() => {
    const prevIdx = indexRef.current - 1;
    if (prevIdx >= 0 && slidesRef.current[prevIdx].inBar) {
      transitionTo(prevIdx);
    }
  }, [transitionTo]);

  const goTo = useCallback(
    (id: StoryId) => {
      const target = slidesRef.current.findIndex((s) => s.id === id);
      if (target >= 0) transitionTo(target);
    },
    [transitionTo],
  );

  const replay = useCallback(() => {
    const firstBar = slidesRef.current.findIndex((s) => s.inBar);
    if (firstBar >= 0) {
      setManualPaused(false);
      setSlidePaused(false);
      transitionTo(firstBar);
    }
  }, [transitionTo]);

  useGSAP(
    () => {
      progressTweenRef.current?.kill();
      const bar = activeBarRef.current;

      if (!Number.isFinite(current.duration)) {
        if (bar) gsap.set(bar, { scaleX: 1 });
        return;
      }

      if (bar) {
        progressTweenRef.current = gsap.fromTo(
          bar,
          { scaleX: 0 },
          {
            scaleX: 1,
            duration: current.duration,
            ease: 'none',
            onComplete: () => transitionTo(indexRef.current + 1),
          },
        );
      } else {
        progressTweenRef.current = gsap.to(
          {},
          {
            duration: current.duration,
            onComplete: () => transitionTo(indexRef.current + 1),
          },
        );
      }
    },
    { dependencies: [index, runKey, current.duration], scope: outerRef },
  );

  useEffect(() => {
    const tween = progressTweenRef.current;
    if (!tween) return;
    if (isPaused) tween.pause();
    else tween.resume();
  }, [isPaused]);

  useGSAP(
    () => {
      if (!frameRef.current) return;
      gsap.to(frameRef.current, {
        scale: holding ? 0.985 : 1,
        duration: 0.16,
        ease: 'power2.out',
      });
    },
    { dependencies: [holding], scope: outerRef },
  );

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      const target = e.target as HTMLElement | null;
      if (
        target &&
        (target.tagName === 'INPUT' ||
          target.tagName === 'TEXTAREA' ||
          target.closest('[data-no-nav]'))
      ) {
        return;
      }
      if (e.key === 'Escape') {
        onExit();
        return;
      }
      if (!current.nav) return;
      if (e.key === 'ArrowRight') next();
      else if (e.key === 'ArrowLeft') back();
      else if (e.key === ' ') {
        e.preventDefault();
        setManualPaused((p) => !p);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [current.nav, next, back, onExit]);

  const clearPointer = () => {
    if (pointerRef.current?.timer) {
      window.clearTimeout(pointerRef.current.timer);
    }
    pointerRef.current = null;
    setHolding(false);
  };

  const toggleSound = useCallback(() => {
    const nextIdx = (soundIdxRef.current + 1) % SOUND_TRACKS.length;
    soundIdxRef.current = nextIdx;
    setSoundIdx(nextIdx);
    audioRef.current?.setTrack(SOUND_TRACKS[nextIdx].id);
  }, []);

  const handleCopyRecapLink = async () => {
    const url = buildShareUrl({
      username: data.username,
      vibe: appTheme,
      mode: 'story',
    });
    const ok = await copyTextToClipboard(url);
    if (ok) {
      setLinkCopied(true);
      window.setTimeout(() => setLinkCopied(false), 2000);
    }
  };

  const barSlides = useMemo(() => slides.filter((s) => s.inBar), [slides]);
  const activeBarIdx = barSlides.findIndex((s) => s.id === current.id);
  const canGoBack = index > 0 && slides[index - 1].inBar;
  const canGoNext = index < slides.length - 1;

  const stageValue = useMemo(
    () => ({
      height: layout.stageH,
      paused: isPaused,
      reduced,
      storyId: current.id,
      appTheme,
      initialCardId,
      initialCardTheme,
      isSharedEntry,
      bg: current.bg,
      ink: current.ink,
      accent: current.accent,
      nextBg: nextSlide?.bg ?? '#FAF8F4',
      next,
      back,
      goTo,
      setSlidePaused,
      onCardStyleChange,
      data,
      previous,
      replay,
      exitToLanding: onExit,
      soundLabel: SOUND_TRACKS[soundIdx].label,
      soundOn: soundIdx !== 0,
      toggleSound,
    }),
    [
      layout.stageH,
      isPaused,
      reduced,
      current,
      appTheme,
      initialCardId,
      initialCardTheme,
      isSharedEntry,
      nextSlide,
      next,
      back,
      goTo,
      onCardStyleChange,
      data,
      previous,
      replay,
      onExit,
      soundIdx,
      toggleSound,
    ],
  );

  return (
    <div
      ref={outerRef}
      style={{
        position: 'fixed',
        inset: 0,
        height: '100dvh',
        backgroundColor: layout.desktop
          ? darkDesk
            ? '#0C0C0C'
            : 'var(--desk)'
          : current.bg,
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        overflow: 'hidden',
        zIndex: 20,
      }}
    >
      {layout.desktop && current.nav && (
        <>
          <button
            type="button"
            aria-label="Previous chapter"
            disabled={!canGoBack}
            onClick={back}
            style={{
              position: 'absolute',
              top: '50%',
              left: `calc(50% - ${layout.frameW / 2 + 52}px)`,
              transform: 'translate(-50%, -50%)',
              width: 42,
              height: 42,
              borderRadius: 99,
              border: '1px solid rgba(22, 35, 29, 0.16)',
              background: '#FAF8F4',
              color: '#16231D',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              opacity: canGoBack ? 0.95 : 0.25,
              cursor: canGoBack ? 'pointer' : 'default',
              boxShadow: '0 4px 14px rgba(22, 35, 29, 0.08)',
            }}
          >
            <ArrowLeft size={17} />
          </button>

          <button
            type="button"
            aria-label="Next chapter"
            disabled={!canGoNext}
            onClick={next}
            style={{
              position: 'absolute',
              top: '50%',
              left: `calc(50% + ${layout.frameW / 2 + 52}px)`,
              transform: 'translate(-50%, -50%)',
              width: 42,
              height: 42,
              borderRadius: 99,
              border: '1px solid rgba(22, 35, 29, 0.16)',
              background: '#FAF8F4',
              color: '#16231D',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              opacity: canGoNext ? 0.95 : 0.25,
              cursor: canGoNext ? 'pointer' : 'default',
              boxShadow: '0 4px 14px rgba(22, 35, 29, 0.08)',
            }}
          >
            <ArrowRight size={17} />
          </button>
        </>
      )}

      <div
        ref={frameRef}
        onPointerDown={(e) => {
          const target = e.target as HTMLElement;
          if (
            !current.nav ||
            target.closest('[data-no-nav], button, a, input') ||
            (e.pointerType === 'mouse' && e.button !== 0) ||
            !e.isPrimary
          ) {
            return;
          }
          clearPointer();
          const state = {
            x: e.clientX,
            y: e.clientY,
            holding: false,
            timer: window.setTimeout(() => {
              state.holding = true;
              setHolding(true);
            }, 220),
          };
          pointerRef.current = state;
        }}
        onPointerUp={(e) => {
          const state = pointerRef.current;
          if (!state || !e.isPrimary) return;
          const wasHolding = state.holding;
          const dx = e.clientX - state.x;
          const dy = e.clientY - state.y;
          clearPointer();
          if (wasHolding) return;
          if (Math.abs(dx) > 48 && Math.abs(dx) > Math.abs(dy)) {
            if (dx < 0) next();
            else back();
            return;
          }
          if (Math.abs(dx) > 10 || Math.abs(dy) > 10) return;
          const rect = e.currentTarget.getBoundingClientRect();
          if ((e.clientX - rect.left) / rect.width < 0.3) back();
          else next();
        }}
        onPointerCancel={clearPointer}
        onPointerLeave={clearPointer}
        style={{
          position: 'relative',
          width: layout.frameW,
          height: layout.frameH,
          overflow: 'hidden',
          backgroundColor: current.bg,
          borderRadius: layout.desktop ? 32 * layout.scale : 0,
          boxShadow: layout.desktop
            ? '0 24px 70px rgba(22, 35, 29, 0.14), 0 0 0 1px rgba(22, 35, 29, 0.09)'
            : 'none',
          touchAction: 'pan-y',
          userSelect: 'none',
          WebkitUserSelect: 'none',
          WebkitTapHighlightColor: 'transparent',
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
            color: current.ink,
          }}
        >
          <StageContext.Provider value={stageValue}>
            <div
              key={`${current.id}:${runKey}`}
              style={{ position: 'absolute', inset: 0, zIndex: 1 }}
            >
              {current.render()}
            </div>

            <div
              ref={curtainRef}
              aria-hidden="true"
              style={{
                position: 'absolute',
                inset: 0,
                zIndex: 15,
                opacity: 0,
                visibility: 'hidden',
                pointerEvents: 'none',
              }}
            />

            {current.inBar && (
              <div
                style={{
                  position: 'absolute',
                  left: 0,
                  top: 0,
                  width: '100%',
                  padding: '16px 20px 0',
                  display: 'flex',
                  flexDirection: 'column',
                  gap: 12,
                  zIndex: 20,
                  pointerEvents: 'none',
                }}
              >
                <div style={{ display: 'flex', gap: 4, width: '100%' }}>
                  {barSlides.map((slide, idx) => (
                    <div
                      key={slide.id}
                      style={{
                        flex: 1,
                        height: 2.5,
                        borderRadius: 2,
                        overflow: 'hidden',
                        backgroundColor:
                          idx < activeBarIdx
                            ? current.ink
                            : current.dark
                              ? 'rgba(250, 248, 244, 0.24)'
                              : 'rgba(22, 35, 29, 0.16)',
                      }}
                    >
                      {idx === activeBarIdx && (
                        <div
                          ref={activeBarRef}
                          style={{
                            width: '100%',
                            height: '100%',
                            backgroundColor: current.ink,
                            transformOrigin: 'left center',
                          }}
                        />
                      )}
                    </div>
                  ))}
                </div>

                {!current.barsOnly && (
                  <div
                    style={{
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'space-between',
                      pointerEvents: 'auto',
                    }}
                  >
                    <div
                      style={{
                        display: 'flex',
                        alignItems: 'center',
                        gap: 7,
                        fontSize: 11,
                        fontWeight: 600,
                        letterSpacing: '0.02em',
                      }}
                    >
                      <span
                        style={{
                          width: 7,
                          height: 7,
                          borderRadius: 99,
                          backgroundColor: current.accent,
                          display: 'inline-block',
                        }}
                      />
                      <span>{current.issue}</span>
                    </div>

                    <div style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
                      <button
                        type="button"
                        data-no-nav="true"
                        onClick={handleCopyRecapLink}
                        aria-label="Copy recap link"
                        title="Copy recap link"
                        style={{
                          height: 28,
                          padding: linkCopied ? '0 9px' : '0 8px',
                          borderRadius: 99,
                          border: `1px solid ${current.dark ? 'rgba(250,248,244,0.22)' : 'rgba(22,35,29,0.16)'}`,
                          background: current.dark
                            ? 'rgba(250,248,244,0.06)'
                            : 'rgba(255,255,255,0.65)',
                          display: 'inline-flex',
                          alignItems: 'center',
                          justifyContent: 'center',
                          gap: 4,
                          fontSize: 10.5,
                          fontWeight: 600,
                        }}
                      >
                        {linkCopied ? <Check size={11} /> : <Link2 size={11} />}
                        {linkCopied && <span>Copied</span>}
                      </button>

                      <button
                        type="button"
                        data-no-nav="true"
                        onClick={toggleSound}
                        aria-label={`Audio: ${SOUND_TRACKS[soundIdx].label}`}
                        style={{
                          display: 'inline-flex',
                          alignItems: 'center',
                          gap: 5,
                          padding: '5px 10px',
                          borderRadius: 99,
                          border: `1px solid ${current.dark ? 'rgba(250,248,244,0.22)' : 'rgba(22,35,29,0.16)'}`,
                          background: current.dark
                            ? 'rgba(250,248,244,0.06)'
                            : 'rgba(255,255,255,0.65)',
                          fontSize: 10.5,
                          fontWeight: 600,
                        }}
                      >
                        {soundIdx === 0 ? (
                          <VolumeX size={11} />
                        ) : (
                          <Volume2 size={11} />
                        )}
                        <span>{SOUND_TRACKS[soundIdx].label}</span>
                      </button>

                      <button
                        type="button"
                        data-no-nav="true"
                        onClick={onExit}
                        aria-label="Close recap"
                        style={{
                          width: 28,
                          height: 28,
                          borderRadius: 99,
                          border: `1px solid ${current.dark ? 'rgba(250,248,244,0.22)' : 'rgba(22,35,29,0.16)'}`,
                          background: current.dark
                            ? 'rgba(250,248,244,0.06)'
                            : 'rgba(255,255,255,0.65)',
                          display: 'inline-flex',
                          alignItems: 'center',
                          justifyContent: 'center',
                        }}
                      >
                        <X size={13} />
                      </button>
                    </div>
                  </div>
                )}
              </div>
            )}
          </StageContext.Provider>
        </div>
      </div>

      {layout.desktop && current.nav && (
        <div
          style={{
            position: 'absolute',
            bottom: 14,
            left: '50%',
            transform: 'translateX(-50%)',
            fontFamily: 'var(--font-mono)',
            fontSize: 10.5,
            letterSpacing: '0.06em',
            color: 'rgba(22, 35, 29, 0.48)',
            whiteSpace: 'nowrap',
          }}
        >
          {isPaused ? 'Paused · Release or press Space' : '← / → to step · Hold or Space to pause · Esc to close'}
        </div>
      )}
    </div>
  );
}
