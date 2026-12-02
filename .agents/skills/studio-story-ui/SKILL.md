---
name: studio-story-ui
description: >-
  Studio-grade mobile story & interactive recap UI craft rules derived from analyzing
  high-budget interactive editorial products. Enforces fluid variable-width typography,
  spatial freedom over boxed wireframes, optical contrast, tactile motion continuity,
  and anti-clone originality. Activate before designing or refining any mobile story,
  recap, card customizer, or expressive typographic UI.
---

# Studio Story UI Craft Protocol

This skill distills what separates a **high-budget, fluid, studio-crafted interactive experience** from a rigid, boxed, low-budget "vibecoded" interface. Apply these principles to invent **original** visual systems — never to clone another app's layout, palette, or card structure.

---

## 1. Fluid Typography Over Rigid Fonts

Rigid, narrow, or mismatched fonts are the fastest way to make a UI feel cheap.

- **Use expressive variable-width grotesks** (or unified modern sans families with strong weight/width contrast):
  - Display numerals & headlines: heavy weight (`800–900`), wide or slightly extended optical stance (`font-variation-settings: "wdth" 115–125` where supported), tight negative tracking (`-0.04em` to `-0.07em`), and tight optical line-height (`0.88–0.96`).
  - Supporting copy: stay inside the **same** primary typeface family at a calmer weight (`500–700`) and normal width (`"wdth" 100–105`) so headlines and body feel unified rather than pasted together.
  - Monospace (`10–12px`): strictly for small labels, dates, and tabular counters — never for long body paragraphs.
- **Avoid rigid/cliché font traps**:
  - Do not use stiff narrow condensed fonts (`Barlow Condensed`, `Impact`) as the default display face for modern consumer apps — they read like rigid spreadsheets or bargain flyers.
  - Do not use comic/marker fonts (`Permanent Marker`) or stretched gimmick fonts (`Syne` 800 on numerals).
  - Do not combine 3+ unrelated font personalities on a single mobile screen.
- **Optical Auto-Fitting**:
  - Scale hero numbers and names dynamically to fill their safe horizontal column (`342px` inside a `390px` mobile frame) rather than wrapping awkwardly or shrinking everything to a timid uniform size. A 2-digit streak (`29`) should feel sculptural (`160–220px`); a 5-digit commit total (`12,480`) should scale cleanly to fill the exact same column width without touching edges.

---

## 2. Spatial Freedom Over Boxed Wireframes

Low-budget UIs trap every piece of content inside 1px bordered boxes and fill margins with decorative chrome. Studio UIs let elements breathe directly on the canvas.

- **Delete every box that doesn't earn its border**:
  - If a metric, headline, or chart sits cleanly on a full-bleed background, **do not wrap it in a card or bordered box**.
  - Reserve containers only for genuinely grouped interactive controls (inputs, sheets, compact bento tiles) or tactile focal artifacts (a photo print, a hero card).
- **Zero irrelevant chrome or filler sidebars**:
  - Never add decorative vertical sidebars, rotated spine text, fake serial numbers, or corner `+` crop marks that steal precious horizontal width on a `390px` mobile viewport.
  - Every visible element must directly serve the user's comprehension or action.
- **Generous negative space is a luxury signal**:
  - Maintain a clean `24px` outer safe margin on mobile canvases.
  - Leave deliberate breathing room around the single hero element so the eye lands immediately in under 0.5 seconds.

---

## 3. Three-Layer Visual Hierarchy & Optical Contrast

Every screen in a story or recap must have **strictly three visual layers** — never four or five competing blocks:

1. **Layer 1 — Full-Bleed Surface & Subtle Texture**:
   - A confident, intentional **solid flat pigment** surface (warm archival paper, matte black, botanical green, bold clay, or butter yellow) — **never vibecoded radial/linear glow gradients** on dark cards. At most one subtle geometric texture (`opacity <= 0.25–0.32`) that never competes with foreground legibility.
2. **Layer 2 — One Dominant Sculptural Hero**:
   - Exactly **one** oversized focal element per screen: a giant auto-fitted numeral, an expressive chart, a seamless transparent editorial illustration, or a full-prominence summary card.
   - If two elements fight for attention, demote one to Layer 3 or remove it.
3. **Layer 3 — Minimal Grounding Copy**:
   - One crisp `11–12px` label + one short, plain-English human sentence (strictly following `human-ui-copy` — zero AI-slop poetry like *"told calmly"*, *"quiet consistency"*, *"breakout season"*, or *"weapons of choice"*).
- **Optical Luminance Contrast**:
  - Compute perceived brightness (`0.299*R + 0.587*G + 0.114*B < 140`) to guarantee crisp foreground contrast on every surface — never guess light/dark text colors.

---

## 4. Physical Continuity & Tactile Motion (GSAP)

High-budget motion feels like a single connected physical world, not disconnected slides.

- **Motif-Driven Transitions**:
  - Connect consecutive screens through a shared physical cue (a color-linked preview element, a continuous GSAP `clipPath` wipe, or a shared focal scale) rather than generic fades.
- **No Dead Empty Voids**:
  - Never leave 80% of the screen blank for 3–5 seconds waiting for a text roller to finish. Bring the visual stage in early (`0.0–0.5s`) and let numbers/bars animate in smoothly (`0.5s–1.8s`).
- **One Easing Family**:
  - Lock entrances to `expo.out`, transitions to `power3.inOut`, and subtle tactile landings to `back.out(1.3)`. Avoid chaotic random tilts (`rotate(-2deg)` on every box) and chunky cartoon black drop shadows (`6px 6px 0 #000`).

---

## 5. Summary & Customizer Restraint

- **Make the Artifact the Hero**:
  - Never squash the final summary card down to 60% size just to cram 4 rows of controls (style tabs + color dots + primary buttons + secondary links) underneath it.
  - Use **progressive disclosure**: keep the main summary screen calm and spacious with a clean top utility bar and a minimal 3-action bottom dock (`Style`, `Save`, `Share`), opening clean slide-up sheets for layout/color customization, multi-aspect export (`9:16`, `1:1`, `4:3`), and sharing.
- **Smart Data Fallbacks**:
  - When a user has `0` stars, swap the stars slot for `Active days`.
  - When a user has `0` languages, swap the language breakdown for `Commits per day` or weekday distribution. Never render an empty broken slot.

---

## 6. Anti-Clone & Pre-Ship Visual Checklist

Before shipping any UI screen, verify every item via **actual headless browser screenshots** (`1440×900` desktop + `390×844` mobile):

- [ ] **Originality**: Does this layout, composition, and visual language stand on its own rather than mirroring a reference URL's structure?
- [ ] **Typographic Fluidity**: Do numbers and headlines feel expansive, confident, and optically balanced (not stiff, narrow, or stretched)?
- [ ] **Zero Box Clutter**: Have all unnecessary borders, filler sidebars, and decorative chrome been deleted?
- [ ] **Zero Truncation**: Is every headline, number, button, and pill comfortably inside the `24px` safe margin with zero edge clipping?
- [ ] **Plain Human Copy**: Is every word plain, conversational English with zero AI-slop buzzwords?
