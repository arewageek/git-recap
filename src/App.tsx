import { useCallback, useEffect, useMemo, useState } from 'react';
import { MobileShell } from './components/mobile-shell';
import { ChromaLanding } from './features/landing/chroma-landing';
import { Landing } from './features/landing/landing';
import { primeAudio, stopAudio } from './features/story/audio';
import { buildChromaSlides } from './features/story/chroma-slides';
import { StoryEngine } from './features/story/engine';
import { buildStorySlides } from './features/story/slides';
import { fetchLiveRecap } from './lib/api';
import { deriveWrappedStats } from './lib/derive';
import { readRouteState, writeRouteState } from './lib/share-url';
import type { AppTheme, StoryId, WrappedStats } from './lib/types';

interface LoadedData {
  key: string;
  current: WrappedStats;
  previous: WrappedStats;
}

export default function App() {
  const initial = useMemo(() => readRouteState(), []);
  const [activeUser, setActiveUser] = useState<string | null>(initial.user);
  const [startSlide, setStartSlide] = useState<StoryId | null>(
    initial.user ? (initial.slide ?? 'year') : initial.slide,
  );
  const [theme, setTheme] = useState<AppTheme>(initial.theme);
  const [cardId, setCardId] = useState<string | null>(initial.card);
  const [cardTheme, setCardTheme] = useState<number>(initial.cardTheme);
  const [isSharedEntry, setIsSharedEntry] = useState<boolean>(Boolean(initial.user));
  const [liveData, setLiveData] = useState<LoadedData | null>(null);
  const [fetchError, setFetchError] = useState<string | null>(null);

  const requestKey = activeUser ? `${activeUser.toLowerCase()}:2026` : null;

  useEffect(() => {
    document.title = activeUser
      ? `@${activeUser} — Git Recap 2026`
      : 'Git Recap 2026 — Your Year on GitHub';
  }, [activeUser]);

  useEffect(() => {
    if (!activeUser || !requestKey) return;

    const controller = new AbortController();

    fetchLiveRecap(activeUser, 2026, controller.signal)
      .then((res) => {
        if (controller.signal.aborted) return;
        setLiveData({
          key: requestKey,
          current: deriveWrappedStats(res.current),
          previous: deriveWrappedStats(res.previous),
        });
        setFetchError(null);
      })
      .catch((err: unknown) => {
        if (controller.signal.aborted) return;
        stopAudio();
        const message =
          err instanceof Error ? err.message : `Couldn't load @${activeUser}.`;
        setFetchError(message);
        setActiveUser(null);
        setStartSlide(null);
        setIsSharedEntry(false);
        writeRouteState({
          user: null,
          slide: null,
          theme,
          card: null,
          cardTheme: 0,
        });
      });

    return () => {
      controller.abort();
    };
  }, [activeUser, requestKey, theme]);

  const currentStats = liveData && liveData.key === requestKey ? liveData.current : null;
  const previousStats = liveData && liveData.key === requestKey ? liveData.previous : null;

  const slides = useMemo(() => {
    if (!currentStats) return null;
    return theme === 'chroma'
      ? buildChromaSlides(currentStats)
      : buildStorySlides(currentStats);
  }, [currentStats, theme]);

  const handleLaunch = useCallback(
    (username: string, jumpTo?: StoryId) => {
      primeAudio();
      setLiveData(null);
      setFetchError(null);
      setIsSharedEntry(false);
      setCardId(null);
      setCardTheme(0);
      setStartSlide(jumpTo ?? 'year');
      setActiveUser(username);
      writeRouteState({
        user: username,
        slide: jumpTo ?? null,
        theme,
        card: null,
        cardTheme: 0,
      });
    },
    [theme],
  );

  const handleExit = useCallback(() => {
    setLiveData(null);
    setFetchError(null);
    setIsSharedEntry(false);
    setActiveUser(null);
    setStartSlide(null);
    setCardId(null);
    setCardTheme(0);
    writeRouteState({
      user: null,
      slide: null,
      theme,
      card: null,
      cardTheme: 0,
    });
  }, [theme]);

  const handleStoryChange = useCallback(
    (id: StoryId) => {
      if (!activeUser) return;
      writeRouteState({
        user: activeUser,
        slide: id,
        theme,
        card: cardId,
        cardTheme,
      });
    },
    [activeUser, theme, cardId, cardTheme],
  );

  const handleCardStyleChange = useCallback(
    (nextCardId: string, nextCardTheme: number) => {
      setCardId(nextCardId);
      setCardTheme(nextCardTheme);
      if (!activeUser) return;
      writeRouteState({
        user: activeUser,
        slide: 'summary',
        theme,
        card: nextCardId,
        cardTheme: nextCardTheme,
      });
    },
    [activeUser, theme],
  );

  const handleThemeChange = useCallback(
    (nextTheme: AppTheme) => {
      setTheme(nextTheme);
      writeRouteState({
        user: activeUser,
        slide: null,
        theme: nextTheme,
        card: cardId,
        cardTheme,
      });
    },
    [activeUser, cardId, cardTheme],
  );

  if (activeUser && (!currentStats || !slides)) {
    const isChroma = theme === 'chroma';
    return (
      <MobileShell
        bg={isChroma ? '#0B0C0F' : '#FAF8F4'}
        deskBg={isChroma ? '#0A0B0E' : undefined}
        darkDesk={isChroma}
        footerHint={`Loading @${activeUser}…`}
      >
        {() => (
          <div
            style={{
              position: 'absolute',
              inset: 0,
              padding: '48px 24px 40px',
              display: 'flex',
              flexDirection: 'column',
              justifyContent: 'space-between',
              backgroundColor: isChroma ? '#0B0C0F' : '#FAF8F4',
              color: isChroma ? '#F7F5F0' : '#16231D',
            }}
          >
            <div
              style={{
                display: 'flex',
                justifyContent: 'space-between',
                fontFamily: 'var(--font-mono)',
                fontSize: 11,
                opacity: 0.6,
              }}
            >
              <span>GITHUB RECAP · 2026</span>
              <span>@{activeUser}</span>
            </div>

            <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
              <div
                className={isChroma ? 'chroma-display' : undefined}
                style={{
                  fontSize: isChroma ? 44 : 34,
                  lineHeight: isChroma ? '42px' : '38px',
                  fontWeight: 800,
                  color: isChroma ? '#D6FF38' : '#1E6B4B',
                }}
              >
                Loading @{activeUser}
              </div>
              <div
                className={isChroma ? 'chroma-body' : undefined}
                style={{ fontSize: 16, opacity: 0.72 }}
              >
                Fetching 2026 commits, streaks, and languages from GitHub…
              </div>
            </div>

            <button
              type="button"
              onClick={handleExit}
              style={{
                alignSelf: 'flex-start',
                padding: '8px 14px',
                borderRadius: 99,
                border: `1px solid ${isChroma ? 'rgba(247,245,240,0.2)' : 'rgba(22,35,29,0.16)'}`,
                backgroundColor: 'transparent',
                color: 'inherit',
                fontSize: 12.5,
                fontWeight: 600,
              }}
            >
              Cancel
            </button>
          </div>
        )}
      </MobileShell>
    );
  }

  if (activeUser && currentStats && slides) {
    return (
      <StoryEngine
        key={`${activeUser}:${theme}`}
        slides={slides}
        initialSlideId={startSlide}
        appTheme={theme}
        initialCardId={cardId}
        initialCardTheme={cardTheme}
        isSharedEntry={isSharedEntry}
        darkDesk={theme === 'chroma'}
        data={currentStats}
        previous={previousStats}
        onStoryChange={handleStoryChange}
        onCardStyleChange={handleCardStyleChange}
        onExit={handleExit}
      />
    );
  }

  if (theme === 'chroma') {
    return (
      <ChromaLanding
        theme={theme}
        onThemeChange={handleThemeChange}
        externalError={fetchError}
        onLaunch={handleLaunch}
      />
    );
  }

  return (
    <Landing
      theme={theme}
      onThemeChange={handleThemeChange}
      externalError={fetchError}
      onLaunch={handleLaunch}
    />
  );
}
