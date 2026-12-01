export interface CalendarDay {
  date: string;
  count: number;
  weekday: number;
}

export interface LanguageEntry {
  name: string;
  size: number;
}

export interface RawWrappedPayload {
  username: string;
  name: string | null;
  avatarUrl: string | null;
  year: number;
  calendar: CalendarDay[];
  stars: number;
  languages: LanguageEntry[];
}

export interface RankedLanguage {
  name: string;
  percent: number;
}

export interface WrappedStats {
  username: string;
  firstName: string;
  avatarUrl: string | null;
  initials: string;
  year: number;
  totalCommits: number;
  commitsPerDay: number;
  activeDays: number;
  maxCommitsInADay: number;
  longestStreak: number;
  streakStart: string | null;
  streakEnd: string | null;
  calendar: CalendarDay[];
  monthly: number[];
  weekday: number[];
  bestMonth: {
    index: number;
    name: string;
    commits: number;
    daysInMonth: number;
  };
  bestDay: {
    index: number;
    name: string;
    commits: number;
  };
  stars: number;
  languages: RankedLanguage[];
  rank: string;
  rankPercent: number;
  power: string;
}

export type AppTheme = 'editorial' | 'poster';

export type MockPreset =
  | 'normal'
  | 'nostars'
  | 'nolangs'
  | 'onelang'
  | 'big'
  | 'empty'
  | 'longname';

export type StoryId =
  | 'loading'
  | 'year'
  | 'intro'
  | 'streak'
  | 'commits'
  | 'month'
  | 'day'
  | 'stars'
  | 'languages'
  | 'summary';

export interface ExportFormat {
  id: 'story' | 'square' | 'wide';
  label: string;
  ratio: string;
  w: number;
  h: number;
  dw: number;
  dh: number;
  hint: string;
}

export interface SummaryCardTheme {
  name: string;
  swatch: string;
}

export interface SummaryCardProps {
  data: WrappedStats;
  avatar: string | null;
  themeIndex: number;
}

export interface SummaryCardDefinition {
  id: string;
  label: string;
  edition: string;
  themes: SummaryCardTheme[];
  Card: React.FC<SummaryCardProps>;
}
