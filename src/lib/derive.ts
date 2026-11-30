import type {
  CalendarDay,
  LanguageEntry,
  RankedLanguage,
  RawWrappedPayload,
  WrappedStats,
} from './types';

export const MONTHS = [
  'January',
  'February',
  'March',
  'April',
  'May',
  'June',
  'July',
  'August',
  'September',
  'October',
  'November',
  'December',
] as const;

export const WEEKDAYS = [
  'Sunday',
  'Monday',
  'Tuesday',
  'Wednesday',
  'Thursday',
  'Friday',
  'Saturday',
] as const;

export function normalizeLanguages(
  entries: LanguageEntry[],
  limit = 5,
): RankedLanguage[] {
  const sorted = [...entries]
    .filter((entry) => entry.size > 0)
    .sort((a, b) => b.size - a.size)
    .slice(0, limit);

  const initialTotal = sorted.reduce((sum, entry) => sum + entry.size, 0);
  if (initialTotal <= 0) return [];

  const kept = sorted.filter(
    (entry, index) => index === 0 || entry.size / initialTotal >= 0.01,
  );
  const keptTotal = kept.reduce((sum, entry) => sum + entry.size, 0);

  const exact = kept.map((entry) => (entry.size / keptTotal) * 100);
  const floored = exact.map(Math.floor);
  let remainder = 100 - floored.reduce((sum, val) => sum + val, 0);

  const order = exact
    .map((val, index) => ({ index, frac: val - Math.floor(val) }))
    .sort((a, b) => b.frac - a.frac);

  for (const item of order) {
    if (remainder <= 0) break;
    floored[item.index] += 1;
    remainder -= 1;
  }

  return kept.map((entry, index) => ({
    name: entry.name,
    percent: floored[index],
  }));
}

function argmax(values: number[]): number {
  let best = 0;
  for (let i = 1; i < values.length; i += 1) {
    if (values[i] > values[best]) best = i;
  }
  return best;
}

function getRankPercent(totalCommits: number): number {
  if (totalCommits >= 5000) return 0.5;
  if (totalCommits >= 2000) return 1;
  if (totalCommits >= 1000) return 2;
  if (totalCommits >= 500) return 5;
  if (totalCommits >= 200) return 20;
  if (totalCommits >= 50) return 50;
  return 80;
}

function getPowerLevel(totalCommits: number): string {
  if (totalCommits >= 9000) return 'God Mode';
  if (totalCommits >= 4000) return 'Super Saiyan';
  if (totalCommits >= 2000) return 'Sage Mode';
  if (totalCommits >= 1000) return 'Elite Class';
  if (totalCommits >= 500) return 'Ninja';
  if (totalCommits >= 100) return 'Adventurer';
  return 'Rookie';
}

function getInitials(name: string | null, username: string): string {
  const parts = (name ?? '').trim().split(/\s+/).filter(Boolean);
  if (parts.length >= 2) {
    return `${parts[0][0]}${parts[parts.length - 1][0]}`.toUpperCase();
  }
  const clean = (parts[0] ?? username).replace(/[^a-zA-Z0-9]/g, '');
  return clean.slice(0, 2).toUpperCase() || '?';
}

export function formatShortDate(iso: string | null): string {
  if (!iso) return '';
  const monthIdx = parseInt(iso.slice(5, 7), 10) - 1;
  const month = MONTHS[monthIdx]?.slice(0, 3) ?? '';
  const day = parseInt(iso.slice(8, 10), 10);
  return `${month} ${day}`;
}

export function formatCompact(num: number): string {
  if (num < 10_000) return Math.round(num).toLocaleString('en-US');
  if (num < 1_000_000) {
    const k = num / 1000;
    return `${k < 100 ? Math.floor(k * 10) / 10 : Math.floor(k)}K`;
  }
  const m = num / 1_000_000;
  return `${m < 100 ? Math.floor(m * 10) / 10 : Math.floor(m)}M`;
}

export function quantizeCalendar(calendar: CalendarDay[]): number[] {
  const cells = Array<number>(371).fill(0);
  if (calendar.length === 0) return cells;

  const nonZero = calendar
    .map((d) => d.count)
    .filter((c) => c > 0)
    .sort((a, b) => a - b);

  if (nonZero.length === 0) return cells;

  const at = (p: number) =>
    nonZero[Math.min(nonZero.length - 1, Math.floor(nonZero.length * p))] ?? 0;

  const q25 = at(0.25);
  const q50 = at(0.5);
  const q75 = at(0.75);
  const offset = calendar[0].weekday;

  for (let i = 0; i < calendar.length; i += 1) {
    const idx = offset + i;
    const count = calendar[i].count;
    if (idx >= 371 || count <= 0) continue;
    cells[idx] =
      count <= q25 ? 1 : count <= q50 ? 2 : count <= q75 ? 3 : 4;
  }

  return cells;
}

export function deriveWrappedStats(raw: RawWrappedPayload): WrappedStats {
  const monthly = Array<number>(12).fill(0);
  const weekday = Array<number>(7).fill(0);
  let totalCommits = 0;
  let activeDays = 0;
  let maxCommitsInADay = 0;

  let currentRun = 0;
  let currentStart: string | null = null;
  let longestStreak = 0;
  let streakStart: string | null = null;
  let streakEnd: string | null = null;

  for (const day of raw.calendar) {
    const monthIndex = parseInt(day.date.slice(5, 7), 10) - 1;
    if (monthIndex >= 0 && monthIndex < 12) {
      monthly[monthIndex] += day.count;
    }
    if (day.weekday >= 0 && day.weekday < 7) {
      weekday[day.weekday] += day.count;
    }
    totalCommits += day.count;
    if (day.count > 0) {
      activeDays += 1;
      if (day.count > maxCommitsInADay) maxCommitsInADay = day.count;
      if (currentRun === 0) currentStart = day.date;
      currentRun += 1;
      if (currentRun > longestStreak) {
        longestStreak = currentRun;
        streakStart = currentStart;
        streakEnd = day.date;
      }
    } else {
      currentRun = 0;
    }
  }

  const bestMonthIdx = argmax(monthly);
  const bestDayIdx = argmax(weekday);
  const monthCode = String(bestMonthIdx + 1).padStart(2, '0');
  const daysInMonth = raw.calendar.filter(
    (d) => d.date.slice(5, 7) === monthCode,
  ).length;

  const rankPercent = getRankPercent(totalCommits);
  const elapsedDays = Math.max(1, raw.calendar.length);
  const firstName =
    (raw.name ?? '').trim().split(/\s+/)[0] || raw.username;

  return {
    username: raw.username,
    firstName,
    avatarUrl: raw.avatarUrl,
    initials: getInitials(raw.name, raw.username),
    year: raw.year,
    totalCommits,
    commitsPerDay: Math.round((totalCommits / elapsedDays) * 10) / 10,
    activeDays,
    maxCommitsInADay,
    longestStreak,
    streakStart,
    streakEnd,
    calendar: raw.calendar,
    monthly,
    weekday,
    bestMonth: {
      index: bestMonthIdx,
      name: MONTHS[bestMonthIdx],
      commits: monthly[bestMonthIdx],
      daysInMonth,
    },
    bestDay: {
      index: bestDayIdx,
      name: WEEKDAYS[bestDayIdx],
      commits: weekday[bestDayIdx],
    },
    stars: raw.stars,
    languages: normalizeLanguages(raw.languages, 5),
    rank: `Top ${rankPercent}%`,
    rankPercent,
    power: getPowerLevel(totalCommits),
  };
}
