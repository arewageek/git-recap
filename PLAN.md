# Git Recap — Conceptual Architecture & Full Building Plan

This document captures the complete engineering concept, data pipeline, mathematical derivations, timeline state machine, export engine, and viral distribution mechanics behind `git-wrapped.com`, decoupled from its visual styling so we can build our own superior UI on top of a rock-solid foundation.

---

## 1. Core Product Concept & Viral Loop

The product turns raw, public GitHub activity for any calendar year into an interactive, story-driven experience that culminates in a customizable, shareable developer card.

### 1.1 Why the Concept Works (Zero-Friction Viral Loop)
1. **Zero-Auth Entry**: Users never log in via OAuth. They simply type any public GitHub username (`@arewageek`) or open a shared link.
2. **Anticipation Phase (Interactive Loading)**: While the backend queries GitHub's GraphQL API, the story player immediately opens on a live loading stage with cycling developer humor and an animated contribution matrix. It enforces a minimum display threshold (`2,600ms`) so the transition into the story feels deliberate even when the API responds from cache in `50ms`.
3. **Paced Narrative Playback (Story Slides)**: Instead of dumping a dashboard of charts all at once, each metric is given its own dedicated story chapter with a 2-act reveal:
   - **Act 1 (`0ms – 6,000ms`)**: A conversational "Phrase Roller" builds narrative tension (e.g., *"Consistency is key…"* $\rightarrow$ *"And you've been on fire."* $\rightarrow$ *"Let's see your streak."*).
   - **Act 2 (`6,000ms – 12,000ms`)**: The headline stat slams in with an exponential count-up ticker, accompanied by a visual representation (streak blocks, monthly bar towers, weekday scanner, star particle bursts, or language cards).
4. **Personalization & Ownership (Summary Customizer)**: The final slide does not auto-advance (`duration: Infinity`). It hands control to the user to swipe through **5 distinct structural card layouts** and **5 color palettes per layout** (25 combinations), plus a **"You vs Previous Year"** comparison drawer.
5. **Multi-Channel Distribution**:
   - **Multi-Aspect PNG Download**: One-click client-side render in `9:16` (Stories/TikTok), `1:1` (Instagram/LinkedIn square), or `4:3` (X/Twitter/Desktop wide).
   - **Native Mobile Share**: Uses `navigator.share({ files: [pngFile], text })` on supported mobile browsers.
   - **Live GitHub README Badge**: Generates a Markdown snippet (`[![My GitHub Wrapped](.../api/wrapped-card?username=...)](...)`) that developers paste into their profile `README.md`.
   - **Dynamic Social OG Previews**: Sharing the URL (`?u=arewageek&theme=0`) renders the user's personalized card as the `og:image` / `twitter:image`.

### 1.2 URL State & Deep-Linking Contract
The entire application state is addressable via query parameters on a single route:
- `u`: Target GitHub username (e.g., `?u=arewageek`).
- `s`: Active story slide ID (`year`, `intro`, `streak`, `commits`, `month`, `day`, `stars`, `languages`, `summary`). Shallow-updated as the story progresses so refreshing or sharing lands on the exact chapter.
- `theme`: Selected theme index (`0..4`), forwarded to the OG image generator.
- `mock`: Built-in deterministic mock preset (`1`, `nostars`, `nolangs`, `onelang`, `big`, `empty`, `longname`) for instant UI testing without network calls.
- `at`, `t`, `freeze`: Debug parameters to jump straight to slide `at` at timestamp `t` (in ms) and freeze the timeline clock (`freeze=1`).

---

## 2. GitHub Data Pipeline & Derivation Engine

The data architecture is split into two halves:
1. **A thin Edge/Server API** that fetches only the raw primitives from GitHub GraphQL and caches them.
2. **A pure, deterministic Client Derivation Engine** that computes all streaks, buckets, percentages, rankings, and archetypes from the raw payload.

### 2.1 Raw API Contract (`GET /api/github/wrapped?username=<user>&year=<year>`)

#### Response Schema (`RawWrappedPayload`)
```ts
export interface CalendarDay {
  date: string;    // "YYYY-MM-DD" (e.g. "2026-01-01")
  count: number;   // Total contributions on this date
  weekday: number; // 0 (Sunday) .. 6 (Saturday)
}

export interface LanguageEntry {
  name: string;    // e.g. "TypeScript"
  size: number;    // Byte count or weighted share across user's repositories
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
```

#### How the Backend Queries GitHub GraphQL
Using a server-side `GITHUB_TOKEN` (or pool of tokens), the API executes a single GraphQL query scoped to the requested calendar year (`from: "${year}-01-01T00:00:00Z"`, `to: "${year}-12-31T23:59:59Z"`):

```graphql
query GetUserWrapped($username: String!, $from: DateTime!, $to: DateTime!) {
  user(login: $username) {
    login
    name
    avatarUrl
    contributionsCollection(from: $from, to: $to) {
      contributionCalendar {
        totalContributions
        weeks {
          contributionDays {
            date
            contributionCount
            weekday
          }
        }
      }
    }
    repositories(
      first: 100
      ownerAffiliations: [OWNER]
      isFork: false
      orderBy: { field: UPDATED_AT, direction: DESC }
    ) {
      nodes {
        stargazerCount
        languages(first: 10, orderBy: { field: SIZE, direction: DESC }) {
          edges {
            size
            node {
              name
            }
          }
        }
      }
    }
  }
}
```

> **Backend Aggregation Notes**:
> - `calendar`: Flatten `weeks[].contributionDays` and filter to dates starting with `${year}-`. Map `contributionCount` $\rightarrow$ `count`.
> - `stars`: Sum `stargazerCount` across all non-fork owned repositories.
> - `languages`: Sum language byte sizes (or repo-normalized weights) across repositories, sorted descending by total `size`.

---

### 2.2 Client-Side Deterministic Derivation Engine

Given a `RawWrappedPayload`, a single pure function `deriveWrappedStats(raw: RawWrappedPayload): WrappedStats` computes every metric needed by both the story slides and the summary cards:

```ts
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
  streakStart: string | null; // "YYYY-MM-DD"
  streakEnd: string | null;   // "YYYY-MM-DD"
  calendar: CalendarDay[];
  monthly: number[];          // length 12 (Jan = 0 .. Dec = 11)
  weekday: number[];          // length 7  (Sun = 0 .. Sat = 6)
  bestMonth: { index: number; name: string; commits: number };
  bestDay: { index: number; name: string; commits: number };
  stars: number;
  languages: { name: string; percent: number }[]; // Top 5, integer percents summing to 100
  rank: string;               // e.g. "Top 1%"
  rankPercent: number;        // e.g. 1
  power: string;              // e.g. "Sage Mode"
}
```

#### Exact Algorithms Used in Derivation

1. **Single-Pass Calendar Scan (Totals, Monthly Bucket, Weekday Bucket, Longest Streak)**:
   - Initialize `monthly = Array(12).fill(0)`, `weekday = Array(7).fill(0)`, `totalCommits = 0`.
   - For each `day` in `raw.calendar`:
     - `monthIndex = parseInt(day.date.slice(5, 7), 10) - 1`
     - `monthly[monthIndex] += day.count`
     - `weekday[day.weekday] += day.count`
     - `totalCommits += day.count`
   - **Longest Streak**:
     - Track `currentRun = 0`, `currentStart = null`, and `best = { length: 0, start: null, end: null }`.
     - Iterate chronologically through `raw.calendar`:
       - If `day.count > 0`: set `if (currentRun === 0) currentStart = day.date`, increment `currentRun`, and if `currentRun > best.length`, update `best = { length: currentRun, start: currentStart, end: day.date }`.
       - Else: reset `currentRun = 0`.
   - **Daily Velocity**:
     - `commitsPerDay = Math.round((totalCommits / Math.max(1, raw.calendar.length)) * 10) / 10` (1 decimal place).

2. **Peak Month & Peak Weekday**:
   - `bestMonthIndex = argmax(monthly)` (first index with highest value).
   - `bestDayIndex = argmax(weekday)`.

3. **Top 5 Languages with Largest-Remainder Rounding (Guaranteed 100% Sum)**:
   - Filter `raw.languages` to `size > 0`, sort descending by `size`, and take the top `5`.
   - Compute `top5Total = sum(top5.map(l => l.size))`.
   - Filter out noise languages: keep index `0` unconditionally, and keep subsequent languages only if `lang.size / top5Total >= 0.01` ($\ge 1\%$).
   - Re-sum kept languages (`filteredTotal`) and compute exact floating percentages `exact[i] = (lang.size / filteredTotal) * 100`.
   - Take `floored[i] = Math.floor(exact[i])` and compute `remainderCount = 100 - sum(floored)`.
   - Sort indices descending by fractional remainder `exact[i] - floored[i]` and distribute `+1` to the top `remainderCount` entries.
   - Result: integer percentages that always sum to `100%`.

4. **Heatmap Quartile Quantization (`371` cells = `53 weeks × 7 days`)**:
   - Create an array `cells = Array(371).fill(0)`.
   - Extract all non-zero daily counts and sort ascending: `nonZero = calendar.map(d => d.count).filter(c => c > 0).sort((a, b) => a - b)`.
   - Compute empirical quartiles from the user's own distribution:
     - `q25 = nonZero[Math.floor(nonZero.length * 0.25)]`
     - `q50 = nonZero[Math.floor(nonZero.length * 0.50)]`
     - `q75 = nonZero[Math.floor(nonZero.length * 0.75)]`
   - Offset by the weekday of Jan 1 (`offset = calendar[0].weekday`):
     - For each day `i`, cell index `idx = offset + i`.
     - Intensity level `0..4`:
       - `0` if `count <= 0`
       - `1` if `count <= q25`
       - `2` if `count <= q50`
       - `3` if `count <= q75`
       - `4` if `count > q75`
   - Map intensity levels `0..4` to fill opacities `[0.10, 0.28, 0.50, 0.75, 1.00]`. Because quartiles are relative to the user's own activity, every active developer gets a visually rich heatmap regardless of whether their peak day is 5 commits or 90 commits.

5. **Rank & Archetype ("Power Level") Thresholds**:
   | Total Commits (`totalCommits`) | Percentile (`rank`) | Archetype (`power`) |
   | :--- | :--- | :--- |
   | $\ge 9,000$ | Top 0.5% | `God Mode` |
   | $\ge 5,000$ | Top 0.5% | `Super Saiyan` |
   | $\ge 4,000$ | Top 1% | `Super Saiyan` |
   | $\ge 2,000$ | Top 1% | `Sage Mode` |
   | $\ge 1,000$ | Top 2% | `Elite Class` |
   | $\ge 500$ | Top 5% | `Ninja` |
   | $\ge 200$ | Top 20% | `Adventurer` |
   | $\ge 100$ | Top 50% | `Adventurer` |
   | $\ge 50$ | Top 50% | `Rookie` |
   | $< 50$ | Top 80% | `Rookie` |

6. **Initials & First Name Fallbacks**:
   - `firstName`: First whitespace-delimited token of `raw.name`, falling back to `raw.username`.
   - `initials`: If `raw.name` has $\ge 2$ words, first letter of first word + first letter of last word. Otherwise first 2 alphanumeric characters of `name || username`, uppercased.

---

### 2.3 Parallel Previous-Year Fetch & "You vs Last Year" Comparison

As soon as the primary year query (`year = 2026`) succeeds (`isSuccess === true`), the client triggers a background fetch for `year - 1` (`2025`) using the exact same endpoint and derivation function.

When the user opens **"You vs 2025"** on the summary slide, a comparison drawer computes 5 rows:
1. **Commits**: `prev.totalCommits` $\rightarrow$ `curr.totalCommits` + delta badge (`Math.round(((curr - prev) / prev) * 100)%`, capped at `+999+%`).
2. **Longest streak**: `prev.longestStreak`d $\rightarrow$ `curr.longestStreak`d + `%` delta badge.
3. **Active days**: `prev.activeDays` $\rightarrow$ `curr.activeDays` + `%` delta badge.
4. **Best month**: `prev.bestMonth.name` $\rightarrow$ `curr.bestMonth.name` (no delta badge).
5. **Best day**: `prev.bestDay.name` $\rightarrow$ `curr.bestDay.name` (no delta badge).

---

### 2.4 Built-In Deterministic Mock Generator (Edge-Case Harness)

To design and test UI layouts without waiting on GitHub API calls, include a seeded pseudo-random generator (Mulberry32 PRNG seeded with `7 * year + 11`) that synthesizes realistic seasonal and weekday commit weights, plus 6 edge-case overrides via `?mock=<preset>`:
- `mock=1`: Standard active developer profile.
- `mock=nostars`: `stars: 0` (verifies the Stars slide is skipped and summary cards swap the "Stars" tile for "Active days").
- `mock=nolangs`: `languages: []` (verifies the Languages slide is skipped and summary cards swap the language breakdown for "Commits by weekday" or "Commits per day").
- `mock=onelang`: `languages: [{ name: "JavaScript", size: 1000 }]` (verifies singular copy: *"This one spoke back"* / *"One language did all the talking"*).
- `mock=big`: `stars: 128450`, high daily commits (verifies large number formatting `128.4K` and dynamic font downscaling).
- `mock=empty`: `0` commits, `0` stars, `[]` languages (verifies graceful zero-activity copy on every slide).
- `mock=longname`: 39-character hyphenated username + `"Jupyter Notebook"` language (verifies overflow protection and auto-fitting typography).

---

## 3. Story Engine Architecture (State Machine & Timeline Clock)

The story player is a self-contained state machine that manages slide progression, sub-slide animation choreography, input gestures, and transitions.

### 3.1 Declarative Slide Registry
Slides are constructed dynamically from `WrappedStats` so empty chapters are omitted cleanly:

| # | Slide ID | Duration | In Progress Bar? | Navigable? | Inclusion Condition | Core Narrative Focus |
| :- | :--- | :--- | :--- | :--- | :--- | :--- |
| 0 | `loading` | `Infinity` | No | No | Always | Animated matrix + cycling status messages while fetching data (min `2,600ms`). |
| 1 | `year` | `4,000ms` | Yes | Yes | Always | Opening title card (`2026` + mini contribution grid). |
| 2 | `intro` | `5,400ms` | Yes | Yes | Always | Avatar reveal + personalized greeting (`"Hey, <firstName>."`). |
| 3 | `streak` | `12,000ms` | Yes | Yes | Always | Phrase roller $\rightarrow$ `longestStreak` count-up + visual streak bar + date range. |
| 4 | `commits` | `12,000ms` | Yes | Yes | Always | Phrase roller $\rightarrow$ `totalCommits` count-up + `commitsPerDay` subtitle. |
| 5 | `month` | `12,000ms` | Yes | Yes | Always | Phrase roller $\rightarrow$ 12-month bar chart growth + `bestMonth.name` reveal & active days in that month. |
| 6 | `day` | `12,000ms` | Yes | Yes | Always | Phrase roller $\rightarrow$ Monday–Sunday sequential highlight scanner $\rightarrow$ snaps onto `bestDay.name`. |
| 7 | `stars` | `12,000ms` | Yes | Yes | `data.stars > 0` | Phrase roller $\rightarrow$ `stars` count-up + particle burst emission on milestone steps. |
| 8 | `languages` | `12,000ms` | Yes | Yes | `data.languages.length > 0` | Phrase roller $\rightarrow$ `#1` hero language card + staggered `#2..#5` ranked list with count-up `%`. |
| 9 | `summary` | `Infinity` | Yes (`barsOnly`) | No (uses card swipe) | Always | Confetti burst + 5-style × 5-theme card carousel + Compare / Save / Share drawers. |

*(Optional sponsor/partner slide can be inserted before `summary` if needed, or omitted entirely in our build.)*

### 3.2 Frame-Accurate Millisecond Clock & Choreography Hooks
Instead of chaining fragile CSS `setTimeout` timers that drift or break when a user pauses the story, every slide is driven by a single reactive millisecond clock (`time`, starting at `0` on slide enter):

- **Frame Loop**: On every `requestAnimationFrame(now, delta)`:
  - If `paused` (pointer held down, spacebar toggled, or modal open) or `transitioning`, do nothing.
  - Otherwise: `time.set(time.get() + Math.min(delta, 100))`.
  - When `time.get() >= currentSlide.duration`, trigger `next()`.
- **Sub-Stage Choreography Primitives**:
  1. `useAtTime(thresholdMs: number): boolean`
     - Returns `true` once `time >= thresholdMs`. Used to trigger Act 2 reveals at `6,000ms` (`REVEAL_AT = 6000`).
  2. `useStepIndex(thresholds: number[]): number`
     - Returns the highest index `i` where `time >= thresholds[i]`.
     - Powers the **Phrase Roller** (`[0, 2000, 4000, 6600]`) and the **Weekday Scanner** (stepping across Monday–Sunday every `80ms` starting at `6,000ms` before locking onto `bestDay`).
  3. `<CountUp to={value} at={6000} ms={1600} onStep={cb} />`
     - Subscribes directly to `time.on("change")` and mutates `span.textContent` without React re-renders, using an exponential ease-out curve:
       $$\text{progress} = \text{clamp}\left(\frac{t - \text{at}}{\text{ms}}, 0, 1\right), \quad \text{current} = \text{round}\left(\text{value} \times \left(1 - 2^{-10 \cdot \text{progress}}\right)\right)$$
     - Calls `onStep(current)` so slides like **Streak** (lighting up 11 streak blocks proportionally) and **Stars** (spawning golden-angle `137.5°` star particles every $N$ stars counted) stay locked to the number on screen.

### 3.3 Pointer, Touch & Keyboard Input Model
- **Tap Left / Right**: Tapping the left `30%` of the stage calls `back()`; tapping the right `70%` calls `next()`.
- **Hold to Pause**: `onPointerDown` starts a `220ms` timer. If held longer than `220ms`, `holding = true` pauses the clock and slightly scales the frame (`0.98`) for tactile feedback; releasing resumes the clock without triggering navigation.
- **Horizontal Swipe**: Pointer release with `|dx| > 48px` and `|dx| > |dy|` navigates `next()` (`dx < 0`) or `back()` (`dx > 0`).
- **Keyboard**: `ArrowRight` $\rightarrow$ `next()`, `ArrowLeft` $\rightarrow$ `back()`, `Space` $\rightarrow$ toggle pause. Interactive controls inside slides carry `data-no-nav` so clicking buttons never triggers slide navigation.

---

## 4. Summary Card Engine, Export Pipeline & Viral Sharing

### 4.1 Multi-Template Card Architecture
The summary screen renders a swipeable carousel of card templates. Every template receives the exact same props interface:
```ts
export interface SummaryCardProps {
  data: WrappedStats;
  avatar: string | null; // Pre-fetched base64 data: URL
  themeIndex: number;    // 0..4
}
```

To ensure cards look intentional for every developer profile, every card template implements **Smart Slot Fallbacks**:
- **Stars vs. Active Days**: If `data.stars > 0`, display `StarsEarned`; if `data.stars === 0`, automatically display `ActiveDays` (`calendar.filter(d => d.count > 0).length`).
- **Languages vs. Activity Velocity**: If `data.languages.length > 0`, display top languages; if `data.languages.length === 0`, automatically fall back to `Commits by weekday` or `Commits per day`.
- **Auto-Fitting Text Calculation**: Long usernames (`@a-very-long-github-username-here`), large numbers (`128,450`), or long language names (`Jupyter Notebook`) are measured against their container width and scaled down smoothly between `[minFontSize, maxFontSize]` so text never clips or breaks the grid.

### 4.2 Distinct Card Archetypes to Support
We can design our own elevated visual versions of these 5 structural archetypes:
1. **Bento Grid**: Modular tiles combining a monthly bar chart, streak block counter, peak month/day/stars badges, a segmented multi-color language bar, archetype badge, and full-year heatmap.
2. **Editorial Cover**: Album-art/magazine focal graphic visualizing the 12 months of activity + numbered specification list of top stats + full-year heatmap.
3. **Typographic Poster**: High-impact poster layout pairing a full-width contribution heatmap with a 2-column breakdown (Top Languages + Peak Moments) and oversized horizontal stat rules.
4. **Headline Statement**: Narrative typography card (*"This year I shipped X commits — Top Y% of devs"*) paired with compact stat pills and heatmap.
5. **Glass / Studio OG**: Refined dark & light studio themes with subtle radial lighting, grid texture, framed contribution calendar, and a symmetric $2 \times 4$ metric grid.

---

### 4.3 Client-Side DOM-to-PNG Rasterization Pipeline
Exporting crisp, high-DPI social images directly in the browser requires solving three notorious browser quirks: **CORS canvas tainting**, **aspect-ratio framing**, and **Safari WebKit foreignObject rendering bugs**.

1. **Pre-Converting the Avatar to a Base64 Data URI**:
   - As soon as `data.avatarUrl` arrives, the client fetches `${avatarUrl}&s=240` as a `Blob` and reads it via `FileReader.readAsDataURL(blob)`.
   - Passing this `data:image/png;base64,...` string to `<img src={avatar} />` inside the card guarantees `html-to-image` never hits cross-origin canvas tainting when rasterizing.
2. **Off-Screen Multi-Aspect Framing Stage**:
   - An off-screen container (`position: absolute; left: -9999px; top: 0; pointer-events: none`) renders the active card inside one of 3 aspect-ratio wrappers:
     | Format ID | Aspect Ratio | Logical Stage (`dw × dh`) | Output PNG (`w × h`) | Scale Factor (`w / dw`) | Composition |
     | :--- | :--- | :--- | :--- | :--- | :--- |
     | `story` | `9:16` | `342 × 608` | `1080 × 1920` | `3.1579×` | Full-bleed card with square outer corners. |
     | `square` | `1:1` | `540 × 540` | `1080 × 1080` | `2.0×` | Card scaled and tilted `-4deg` over a dark backdrop with giant outlined year typography and footer watermark. |
     | `wide` | `4:3` | `720 × 540` | `1440 × 1080` | `2.0×` | Card scaled and tilted `-4deg` in center over wide outlined `"2026"` backdrop typography and footer watermark. |
3. **Font Readiness, Safari Warmup & LRU Blob Cache**:
   - Await `document.fonts.ready` before rasterizing.
   - On Safari (`/^((?!chrome|android|crios|fxios).)*safari/i`), call `toBlob(node, options)` **3 times sequentially** (Safari's SVG `foreignObject` renderer often drops web fonts and nested images on pass 1 and 2, succeeding on pass 3).
   - Cache the resulting `Promise<Blob>` in an in-memory `Map` keyed by `${formatId}:${cardStyleIndex}:${themeIndex}:${hasAvatar}:${username}` (up to 6 entries), and pre-warm the cache `350ms` after the user opens the "Save image" sheet so clicking **Download** is instantaneous.

---

### 4.4 Server-Side Dynamic OG & GitHub README Card Endpoint
- **Endpoint**: `GET /api/github/wrapped-card?username=<user>&theme=<0..4>`
- **Purpose**:
  1. Powers `<meta property="og:image">` and `<meta name="twitter:image">` when someone shares `https://.../2026?u=arewageek` on X, LinkedIn, Slack, Discord, or iMessage.
  2. Powers the live GitHub profile README embed:
     ```markdown
     [![My 2026 GitHub Wrapped](https://.../api/github/wrapped-card?username=arewageek&theme=0)](https://.../2026?u=arewageek)
     ```
- **Implementation**: Uses `next/og` (`ImageResponse` / Satori) or a headless edge renderer to render a `1200 × 630` card from the cached `WrappedStats` payload with `Cache-Control: public, s-maxage=3600, stale-while-revalidate=86400`.

---

## 5. Step-by-Step Implementation Roadmap

To build our version with an even better UI and clean architecture, we should execute in 6 modular phases:

### Phase 1 — Core Types, Derivation Engine & Deterministic Mock Harness
- Define `RawWrappedPayload` and `WrappedStats` TypeScript contracts.
- Implement `deriveWrappedStats(raw)` with single-pass calendar aggregation, streak date-range detection, quartile heatmap quantization, and Largest-Remainder language normalization.
- Implement the deterministic Mulberry32 mock generator (`?mock=1|nostars|nolangs|onelang|big|empty|longname`) so every data edge case is testable immediately.

### Phase 2 — GitHub GraphQL API & Caching Layer
- Build `GET /api/github/wrapped?username=<user>&year=<year>` querying GitHub's GraphQL API (`contributionsCollection` + `repositories`).
- Add graceful error handling (404 user not found, rate-limit fallback, input validation matching `/^[a-zA-Z\d](?:[a-zA-Z\d]|-(?=[a-zA-Z\d])){0,38}$/`).
- Configure response caching and client-side query caching (`staleTime: Infinity`) with parallel prefetching of `year - 1` once `year` resolves.

### Phase 3 — Story Engine, Timeline Clock & Audio Controller
- Build `<StoryEngine>` with fixed logical stage coordinates and responsive `ResizeObserver` viewport scaling.
- Implement the `requestAnimationFrame` millisecond clock, progress bar strip, hold-to-pause gesture, swipe/tap navigation zones, keyboard shortcuts, and URL `?s=<slideId>` shallow synchronization.
- Build the reusable choreography hooks (`useAtTime`, `useStepIndex`, `<CountUp>`, `<PhraseRoller>`, `<AutoFitText>`) and optional background music loop controller.

### Phase 4 — Narrative Story Chapters (Our Elevated UI)
- Build each story chapter component consuming `WrappedStats` and the timeline hooks:
  1. `LoadingStage` (animated contribution matrix + witty status ticker)
  2. `YearStage` (bold year opener + contribution matrix preview)
  3. `IntroStage` (avatar + personalized greeting)
  4. `StreakStage` (longest streak count-up + visual streak bar + exact date range)
  5. `CommitsStage` (total commits count-up + daily commit velocity)
  6. `PeakMonthStage` (12-month comparative bar visualization + best month reveal)
  7. `PeakDayStage` (Monday–Sunday kinetic scanner + best weekday reveal)
  8. `StarsStage` (star count-up + milestone particle bursts)
  9. `LanguagesStage` (`#1` hero language spotlight + `#2–#5` breakdown)

### Phase 5 — Summary Card Customizer, YoY Comparison & Multi-Aspect Exporter
- Build the 5 interchangeable summary card templates (`Bento`, `Cover`, `Poster`, `Headline`, `Studio/OG`) and their color theme palettes, complete with smart fallbacks for 0-star and 0-language profiles.
- Build the **"You vs Last Year"** comparison drawer computing YoY deltas across commits, streak, active days, peak month, and peak day.
- Build the off-screen multi-aspect (`9:16` Story, `1:1` Square, `4:3` Wide) PNG rasterizer with base64 avatar pre-conversion, cache pre-warming, Safari 3-pass rendering fix, social share intents, and README Markdown copy.

### Phase 6 — Landing Experience & Dynamic OG / README Card Endpoint
- Build the landing page (username input pill with validation, live counter/recent developers marquee, and featured developer showcase).
- Build `GET /api/github/wrapped-card` (`1200 × 630` dynamic image endpoint) for rich social link previews and live GitHub profile README badges.
