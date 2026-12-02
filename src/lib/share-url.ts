import type { AppTheme, StoryId } from './types';

const HANDLE_RE = /^[a-zA-Z0-9](?:[a-zA-Z0-9]|-(?=[a-zA-Z0-9])){0,38}$/;
const VALID_SLIDES = new Set<StoryId>([
  'loading',
  'year',
  'intro',
  'streak',
  'commits',
  'month',
  'day',
  'stars',
  'languages',
  'summary',
]);

export interface RecapRouteState {
  user: string | null;
  slide: StoryId | null;
  theme: AppTheme;
  card: string | null;
  cardTheme: number;
}

export function readRouteState(): RecapRouteState {
  const params = new URLSearchParams(window.location.search);

  // Support both ?u=handle and clean paths like /@handle or /handle
  let rawUser = params.get('u')?.trim().replace(/^@/, '') || null;
  if (!rawUser) {
    const seg = window.location.pathname
      .replace(/^\/+|\/+$/g, '')
      .split('/')[0]
      ?.replace(/^@/, '');
    if (seg && !seg.includes('.') && HANDLE_RE.test(seg)) {
      rawUser = seg;
    }
  }
  const user = rawUser && HANDLE_RE.test(rawUser) ? rawUser : null;

  const rawSlide = params.get('s')?.trim() as StoryId | null;
  const slide = rawSlide && VALID_SLIDES.has(rawSlide) ? rawSlide : null;

  const rawVibe = params.get('vibe')?.trim();
  const theme: AppTheme = rawVibe === 'zen' ? 'zen' : 'chroma';

  const card = params.get('card')?.trim() || null;

  const rawTheme = params.get('theme');
  const parsedTheme = rawTheme !== null ? Number.parseInt(rawTheme, 10) : 0;
  const cardTheme =
    Number.isInteger(parsedTheme) && parsedTheme >= 0 && parsedTheme <= 10
      ? parsedTheme
      : 0;

  return { user, slide, theme, card, cardTheme };
}

export interface ShareUrlOptions {
  origin?: string;
  username: string;
  vibe?: AppTheme;
  mode?: 'story' | 'card';
  slide?: StoryId | null;
  card?: string | null;
  cardTheme?: number;
}

export function buildShareUrl({
  origin = window.location.origin,
  username,
  vibe = 'chroma',
  mode = 'story',
  slide,
  card,
  cardTheme = 0,
}: ShareUrlOptions): string {
  const params = new URLSearchParams();
  params.set('u', username);
  if (mode === 'card') {
    params.set('s', 'summary');
  } else if (slide && slide !== 'loading' && slide !== 'year') {
    params.set('s', slide);
  }
  if (vibe !== 'chroma') params.set('vibe', vibe);
  if (card && card !== 'chroma') params.set('card', card);
  if (cardTheme > 0) params.set('theme', String(cardTheme));

  return `${origin}/?${params.toString()}`;
}

export function writeRouteState(state: RecapRouteState): void {
  const params = new URLSearchParams();
  if (state.user) params.set('u', state.user);
  if (state.user && state.slide && state.slide !== 'loading' && state.slide !== 'year') {
    params.set('s', state.slide);
  }
  if (state.theme !== 'chroma') params.set('vibe', state.theme);
  if (state.user && state.card && state.card !== 'chroma') {
    params.set('card', state.card);
  }
  if (state.user && state.cardTheme > 0) {
    params.set('theme', String(state.cardTheme));
  }
  const qs = params.toString();
  const nextUrl = qs ? `/?${qs}` : '/';
  window.history.replaceState(null, '', nextUrl);
}
