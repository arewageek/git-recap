import { createContext, useContext } from 'react';
import type { AppTheme, StoryId, WrappedStats } from '../../lib/types';

export interface StorySlideConfig {
  id: StoryId;
  issue: string;
  bg: string;
  ink: string;
  accent: string;
  dark: boolean;
  duration: number; // seconds, Infinity for manual
  inBar: boolean;
  barsOnly?: boolean;
  nav: boolean;
  render: () => React.ReactNode;
}

export interface StageContextValue {
  height: number;
  paused: boolean;
  reduced: boolean;
  storyId: StoryId;
  appTheme: AppTheme;
  initialCardId: string | null;
  initialCardTheme: number;
  isSharedEntry: boolean;
  bg: string;
  ink: string;
  accent: string;
  nextBg: string;
  next: () => void;
  back: () => void;
  goTo: (id: StoryId) => void;
  setSlidePaused: (paused: boolean) => void;
  onCardStyleChange?: (cardId: string, cardTheme: number) => void;
  data: WrappedStats;
  previous: WrappedStats | null;
  replay: () => void;
  exitToLanding: () => void;
  soundLabel: string;
  soundOn: boolean;
  toggleSound: () => void;
}

export const StageContext = createContext<StageContextValue | null>(null);

export function useStage(): StageContextValue {
  const ctx = useContext(StageContext);
  if (!ctx) {
    throw new Error('useStage must be used inside <StoryEngine>');
  }
  return ctx;
}
