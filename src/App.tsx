import { useCallback, useMemo, useState } from 'react';
import { Landing } from './features/landing/landing';
import { StoryEngine } from './features/story/engine';
import { buildStorySlides } from './features/story/slides';
import { deriveWrappedStats } from './lib/derive';
import { generateMockPayload } from './lib/mock';
import type { MockPreset, StoryId } from './lib/types';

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
} {
  const params = new URLSearchParams(window.location.search);
  const rawUser = params.get('u')?.trim() || null;
  const rawSlide = (params.get('s')?.trim() as StoryId | null) || null;
  const rawMock = params.get('mock')?.trim() as MockPreset | null;
  return {
    user: rawUser,
    slide: rawSlide,
    preset: rawMock && VALID_PRESETS.has(rawMock) ? rawMock : 'normal',
  };
}

function writeQuery(
  user: string | null,
  slide: StoryId | null,
  preset: MockPreset,
): void {
  const params = new URLSearchParams();
  if (user) params.set('u', user);
  if (user && slide && slide !== 'loading') params.set('s', slide);
  if (preset !== 'normal') params.set('mock', preset);
  const qs = params.toString();
  const nextUrl = qs ? `${window.location.pathname}?${qs}` : window.location.pathname;
  window.history.replaceState(null, '', nextUrl);
}

export default function App() {
  const initial = useMemo(() => readInitialQuery(), []);
  const [activeUser, setActiveUser] = useState<string | null>(initial.user);
  const [startSlide, setStartSlide] = useState<StoryId | null>(initial.slide);
  const [preset, setPreset] = useState<MockPreset>(initial.preset);

  const session = useMemo(() => {
    if (!activeUser) return null;
    const current = deriveWrappedStats(generateMockPayload(activeUser, 2026, preset));
    const previous = deriveWrappedStats(generateMockPayload(activeUser, 2025, preset));
    const slides = buildStorySlides(current);
    return { current, previous, slides };
  }, [activeUser, preset]);

  const handleLaunch = useCallback(
    (username: string, jumpTo?: StoryId) => {
      setStartSlide(jumpTo ?? null);
      setActiveUser(username);
      writeQuery(username, jumpTo ?? null, preset);
    },
    [preset],
  );

  const handleExit = useCallback(() => {
    setActiveUser(null);
    setStartSlide(null);
    writeQuery(null, null, preset);
  }, [preset]);

  const handleStoryChange = useCallback(
    (id: StoryId) => {
      if (activeUser) writeQuery(activeUser, id, preset);
    },
    [activeUser, preset],
  );

  const handlePresetChange = useCallback(
    (nextPreset: MockPreset) => {
      setPreset(nextPreset);
      writeQuery(activeUser, null, nextPreset);
    },
    [activeUser],
  );

  if (session) {
    return (
      <StoryEngine
        key={`${activeUser}:${preset}`}
        slides={session.slides}
        initialSlideId={startSlide}
        data={session.current}
        previous={session.previous}
        onStoryChange={handleStoryChange}
        onExit={handleExit}
      />
    );
  }

  return (
    <Landing
      preset={preset}
      onPresetChange={handlePresetChange}
      onLaunch={handleLaunch}
    />
  );
}
