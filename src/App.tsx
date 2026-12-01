import { useCallback, useMemo, useState } from 'react';
import { Landing } from './features/landing/landing';
import { PosterLanding } from './features/landing/poster-landing';
import { StoryEngine } from './features/story/engine';
import { buildPosterSlides } from './features/story/poster-slides';
import { buildStorySlides } from './features/story/slides';
import { deriveWrappedStats } from './lib/derive';
import { generateMockPayload } from './lib/mock';
import type { AppTheme, MockPreset, StoryId } from './lib/types';

const VALID_PRESETS = new Set<MockPreset>([
  'normal',
  'nostars',
  'nolangs',
  'onelang',
  'big',
  'empty',
  'longname',
]);

function readInitialQuery(): {
  user: string | null;
  slide: StoryId | null;
  preset: MockPreset;
  theme: AppTheme;
} {
  const params = new URLSearchParams(window.location.search);
  const rawUser = params.get('u')?.trim() || null;
  const rawSlide = (params.get('s')?.trim() as StoryId | null) || null;
  const rawMock = params.get('mock')?.trim() as MockPreset | null;
  const rawVibe = params.get('vibe')?.trim();
  return {
    user: rawUser,
    slide: rawSlide,
    preset: rawMock && VALID_PRESETS.has(rawMock) ? rawMock : 'normal',
    theme: rawVibe === 'poster' ? 'poster' : 'editorial',
  };
}

function writeQuery(
  user: string | null,
  slide: StoryId | null,
  preset: MockPreset,
  theme: AppTheme,
): void {
  const params = new URLSearchParams();
  if (user) params.set('u', user);
  if (user && slide && slide !== 'loading') params.set('s', slide);
  if (preset !== 'normal') params.set('mock', preset);
  if (theme !== 'editorial') params.set('vibe', theme);
  const qs = params.toString();
  const nextUrl = qs ? `${window.location.pathname}?${qs}` : window.location.pathname;
  window.history.replaceState(null, '', nextUrl);
}

export default function App() {
  const initial = useMemo(() => readInitialQuery(), []);
  const [activeUser, setActiveUser] = useState<string | null>(initial.user);
  const [startSlide, setStartSlide] = useState<StoryId | null>(initial.slide);
  const [preset, setPreset] = useState<MockPreset>(initial.preset);
  const [theme, setTheme] = useState<AppTheme>(initial.theme);

  const session = useMemo(() => {
    if (!activeUser) return null;
    const current = deriveWrappedStats(generateMockPayload(activeUser, 2026, preset));
    const previous = deriveWrappedStats(generateMockPayload(activeUser, 2025, preset));
    const slides =
      theme === 'poster' ? buildPosterSlides(current) : buildStorySlides(current);
    return { current, previous, slides };
  }, [activeUser, preset, theme]);

  const handleLaunch = useCallback(
    (username: string, jumpTo?: StoryId) => {
      setStartSlide(jumpTo ?? null);
      setActiveUser(username);
      writeQuery(username, jumpTo ?? null, preset, theme);
    },
    [preset, theme],
  );

  const handleExit = useCallback(() => {
    setActiveUser(null);
    setStartSlide(null);
    writeQuery(null, null, preset, theme);
  }, [preset, theme]);

  const handleStoryChange = useCallback(
    (id: StoryId) => {
      if (activeUser) writeQuery(activeUser, id, preset, theme);
    },
    [activeUser, preset, theme],
  );

  const handlePresetChange = useCallback(
    (nextPreset: MockPreset) => {
      setPreset(nextPreset);
      writeQuery(activeUser, null, nextPreset, theme);
    },
    [activeUser, theme],
  );

  const handleThemeChange = useCallback(
    (nextTheme: AppTheme) => {
      setTheme(nextTheme);
      writeQuery(activeUser, null, preset, nextTheme);
    },
    [activeUser, preset],
  );

  if (session) {
    return (
      <StoryEngine
        key={`${activeUser}:${preset}:${theme}`}
        slides={session.slides}
        initialSlideId={startSlide}
        darkDesk={theme === 'poster'}
        data={session.current}
        previous={session.previous}
        onStoryChange={handleStoryChange}
        onExit={handleExit}
      />
    );
  }

  if (theme === 'poster') {
    return (
      <PosterLanding
        theme={theme}
        onThemeChange={handleThemeChange}
        preset={preset}
        onPresetChange={handlePresetChange}
        onLaunch={handleLaunch}
      />
    );
  }

  return (
    <Landing
      theme={theme}
      onThemeChange={handleThemeChange}
      preset={preset}
      onPresetChange={handlePresetChange}
      onLaunch={handleLaunch}
    />
  );
}
