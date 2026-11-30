import type {
  CalendarDay,
  LanguageEntry,
  MockPreset,
  RawWrappedPayload,
} from './types';

function hashString(input: string): number {
  let h = 2166136261;
  for (let i = 0; i < input.length; i += 1) {
    h ^= input.charCodeAt(i);
    h = Math.imul(h, 16777619);
  }
  return h >>> 0;
}

function mulberry32(seed: number): () => number {
  let a = seed | 0;
  return () => {
    a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

export function buildAvatarDataUri(
  initials: string,
  seedKey: string,
): string {
  const palettes = [
    ['#111110', '#E83F25', '#F3EFE6'],
    ['#1A4BFF', '#D9F94E', '#F3EFE6'],
    ['#15803D', '#F3EFE6', '#111110'],
    ['#141413', '#E59A1A', '#F3EFE6'],
    ['#262421', '#F26487', '#F3EFE6'],
  ];
  const idx = hashString(seedKey) % palettes.length;
  const [bg, accent, fg] = palettes[idx];

  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="240" height="240" viewBox="0 0 240 240">
    <rect width="240" height="240" fill="${bg}"/>
    <circle cx="192" cy="48" r="56" fill="${accent}" opacity="0.9"/>
    <path d="M0 190 Q120 150 240 205 L240 240 L0 240 Z" fill="${accent}" opacity="0.22"/>
    <text x="120" y="142" text-anchor="middle" font-family="system-ui, -apple-system, sans-serif" font-weight="800" font-size="88" letter-spacing="-4" fill="${fg}">${initials}</text>
  </svg>`;

  return `data:image/svg+xml;utf8,${encodeURIComponent(svg)}`;
}

interface PersonaSeed {
  name: string;
  stars: number;
  intensity: number;
  peakMonth: number;
  peakWeekday: number;
  languages: LanguageEntry[];
}

const PERSONAS: Record<string, PersonaSeed> = {
  arewageek: {
    name: 'Augustine Ameh',
    stars: 48,
    intensity: 2.3,
    peakMonth: 10, // November
    peakWeekday: 4, // Thursday
    languages: [
      { name: 'TypeScript', size: 492 },
      { name: 'JavaScript', size: 181 },
      { name: 'Solidity', size: 142 },
      { name: 'Python', size: 30 },
      { name: 'PHP', size: 29 },
      { name: 'CSS', size: 27 },
    ],
  },
  torvalds: {
    name: 'Linus Torvalds',
    stars: 184200,
    intensity: 3.1,
    peakMonth: 2, // March
    peakWeekday: 2, // Tuesday
    languages: [
      { name: 'C', size: 840 },
      { name: 'Assembly', size: 75 },
      { name: 'Shell', size: 45 },
      { name: 'Makefile', size: 28 },
      { name: 'Python', size: 12 },
    ],
  },
  shadcn: {
    name: 'Shad CN',
    stars: 82400,
    intensity: 2.6,
    peakMonth: 8, // September
    peakWeekday: 3, // Wednesday
    languages: [
      { name: 'TypeScript', size: 680 },
      { name: 'CSS', size: 150 },
      { name: 'MDX', size: 95 },
      { name: 'JavaScript', size: 52 },
      { name: 'Shell', size: 23 },
    ],
  },
  antfu: {
    name: 'Anthony Fu',
    stars: 64100,
    intensity: 3.4,
    peakMonth: 5, // June
    peakWeekday: 1, // Monday
    languages: [
      { name: 'TypeScript', size: 610 },
      { name: 'Vue', size: 220 },
      { name: 'CSS', size: 80 },
      { name: 'Rust', size: 55 },
      { name: 'HTML', size: 35 },
    ],
  },
};

export const FEATURED_HANDLES = [
  { username: 'arewageek', note: 'Full-stack & Web3 builder', style: 'Catalog' },
  { username: 'torvalds', note: 'Creator of Linux and Git', style: 'Blueprint' },
  { username: 'shadcn', note: 'Design systems & UI craft', style: 'Monograph' },
  { username: 'antfu', note: 'Vite, Vue & open-source', style: 'Vinyl' },
] as const;

export const MOCK_PRESETS: { id: MockPreset; label: string; hint: string }[] = [
  { id: 'normal', label: 'Standard', hint: 'Balanced active year' },
  { id: 'big', label: 'Power User', hint: '10k+ commits & 128K stars' },
  { id: 'nostars', label: '0 Stars', hint: 'Skips stars slide, swaps tile' },
  { id: 'nolangs', label: '0 Languages', hint: 'Skips languages slide' },
  { id: 'onelang', label: '1 Language', hint: 'Singular copy check' },
  { id: 'empty', label: 'Empty Year', hint: 'Zero activity graceful copy' },
  { id: 'longname', label: 'Long Handle', hint: '39-char overflow test' },
];

function buildCalendar(
  year: number,
  seed: number,
  intensity: number,
  peakMonth: number,
  peakWeekday: number,
): CalendarDay[] {
  const rand = mulberry32(seed);
  const monthWeights = Array.from({ length: 12 }, (_, m) => {
    if (m === peakMonth) return 2.4;
    if (Math.abs(m - peakMonth) === 1) return 1.35;
    return 0.65 + rand() * 0.65;
  });
  const dayWeights = Array.from({ length: 7 }, (_, d) => {
    if (d === peakWeekday) return 1.85;
    if (d === 0 || d === 6) return 0.45;
    return 0.9 + rand() * 0.4;
  });

  const days: CalendarDay[] = [];
  const startUtc = Date.UTC(year, 0, 1);
  const totalDays = year === 2026 ? 334 : 365;

  for (let i = 0; i < totalDays; i += 1) {
    const dt = new Date(startUtc + i * 86_400_000);
    const weekday = dt.getUTCDay();
    const month = dt.getUTCMonth();
    const inStreakWindow =
      month === peakMonth && dt.getUTCDate() >= 4 && dt.getUTCDate() <= 27;

    let count =
      rand() < 0.27
        ? 0
        : Math.round(5.5 * rand() * intensity * monthWeights[month] * dayWeights[weekday]);

    if (inStreakWindow && count === 0) {
      count = 2 + Math.round(rand() * 5);
    }

    days.push({
      date: dt.toISOString().slice(0, 10),
      count,
      weekday,
    });
  }

  return days;
}

export function generateMockPayload(
  usernameInput: string,
  year: number,
  preset: MockPreset = 'normal',
): RawWrappedPayload {
  const cleanUser = usernameInput.trim().replace(/^@/, '') || 'arewageek';
  const key = cleanUser.toLowerCase();
  const persona = PERSONAS[key];
  const baseSeed = hashString(`${key}:${year}`);
  const rand = mulberry32(baseSeed);

  const name =
    persona?.name ??
    cleanUser
      .split(/[-_.]/)
      .filter(Boolean)
      .map((part) => part[0].toUpperCase() + part.slice(1))
      .join(' ');

  const intensity =
    (persona?.intensity ?? 1.2 + rand() * 1.6) * (year === 2026 ? 1.18 : 0.92);
  const peakMonth = persona?.peakMonth ?? Math.floor(rand() * 11);
  const peakWeekday = persona?.peakWeekday ?? 1 + Math.floor(rand() * 5);

  const defaultLangs: LanguageEntry[] = persona?.languages ?? [
    { name: 'TypeScript', size: 460 + Math.round(rand() * 160) },
    { name: 'Rust', size: 210 + Math.round(rand() * 90) },
    { name: 'Go', size: 135 + Math.round(rand() * 60) },
    { name: 'Python', size: 95 + Math.round(rand() * 50) },
    { name: 'Shell', size: 45 + Math.round(rand() * 25) },
  ];

  const base: RawWrappedPayload = {
    username: cleanUser,
    name,
    avatarUrl: buildAvatarDataUri(
      name
        .split(/\s+/)
        .map((w) => w[0])
        .join('')
        .slice(0, 2)
        .toUpperCase(),
      cleanUser,
    ),
    year,
    calendar: buildCalendar(year, baseSeed + 17, intensity, peakMonth, peakWeekday),
    stars:
      persona?.stars ?? Math.round(18 + rand() * 260),
    languages: defaultLangs,
  };

  switch (preset) {
    case 'nostars':
      return { ...base, stars: 0 };
    case 'nolangs':
      return { ...base, languages: [] };
    case 'onelang':
      return {
        ...base,
        languages: [{ name: 'TypeScript', size: 1000 }],
      };
    case 'big':
      return {
        ...base,
        stars: 128450,
        calendar: base.calendar.map((d) => ({
          ...d,
          count: d.count * 5 + 3,
        })),
      };
    case 'empty':
      return {
        ...base,
        stars: 0,
        languages: [],
        calendar: base.calendar.map((d) => ({ ...d, count: 0 })),
      };
    case 'longname':
      return {
        ...base,
        username: 'a-very-long-github-username-for-testing',
        name: 'Maximiliano Wolfeschlegelstein',
        languages: [
          { name: 'Jupyter Notebook', size: 540 },
          { name: 'TypeScript', size: 240 },
          { name: 'Objective-C++', size: 120 },
          { name: 'Visual Basic .NET', size: 65 },
          { name: 'Shell', size: 35 },
        ],
      };
    default:
      return base;
  }
}
