import { useCallback, useEffect, useMemo, useState } from 'react';
import { MobileShell } from './components/mobile-shell';
import { ChromaLanding } from './features/landing/chroma-landing';
import { Landing } from './features/landing/landing';
import { buildChromaSlides } from './features/story/chroma-slides';
import { StoryEngine } from './features/story/engine';
import { buildStorySlides } from './features/story/slides';
import { fetchLiveRecap } from './lib/api';
import { deriveWrappedStats } from './lib/derive';
import type { AppTheme, StoryId, WrappedStats } from './lib/types';

function readInitialQuery(): {
  user: string | null;
  slide: StoryId | null;
  theme: AppTheme;
} {
  const params = new URLSearchParams(window.location.search);
  const rawUser = params.get('u')?.trim() || null;
  const rawSlide = (params.get('s')?.trim() as StoryId | null) || null;
  const rawVibe = params.get('vibe')?.trim();
  return {
    user: rawUser,
    slide: rawSlide,
    theme: rawVibe === 'zen' ? 'zen' : 'chroma',
  };
}

function writeQuery(
  user: string | null,
  slide: StoryId | null,
  theme: AppTheme,
): void {
  const params = new URLSearchParams();
  if (user) params.set('u', user);
  if (user && slide && slide !== 'loading') params.set('s', slide);
  if (theme !== 'chroma') params.set('vibe', theme);
  const qs = params.toString();
  const nextUrl = qs ? `${window.location.pathname}?${qs}` : window.location.pathname;
  window.history.replaceState(null, '', nextUrl);
}

interface LoadedData {
  key: string;
  current: WrappedStats;
  previous: WrappedStats;
}

export default function App() {
  const initial = useMemo(() => readInitialQuery(), []);
  const [activeUser, setActiveUser] = useState<string | null>(initial.user);
  const [startSlide, setStartSlide] = useState<StoryId | null>(initial.slide);
  const [theme, setTheme] = useState<AppTheme>(initial.theme);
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
        const message =
          err instanceof Error ? err.message : `Couldn't load @${activeUser}.`;
        setFetchError(message);
        setActiveUser(null);
        setStartSlide(null);
        writeQuery(null, null, theme);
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
      setFetchError(null);
      setStartSlide(jumpTo ?? null);
      setActiveUser(username);
      writeQuery(username, jumpTo ?? null, theme);
    },
    [theme],
  );

  const handleExit = useCallback(() => {
    setFetchError(null);
    setActiveUser(null);
    setStartSlide(null);
    writeQuery(null, null, theme);
  }, [theme]);

  const handleStoryChange = useCallback(
    (id: StoryId) => {
      if (activeUser) writeQuery(activeUser, id, theme);
    },
    [activeUser, theme],
  );

  const handleThemeChange = useCallback(
    (nextTheme: AppTheme) => {
      setTheme(nextTheme);
      writeQuery(activeUser, null, nextTheme);
    },
    [activeUser],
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
        darkDesk={theme === 'chroma'}
        data={currentStats}
        previous={previousStats}
        onStoryChange={handleStoryChange}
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
