import { useMemo, useRef, useState } from 'react';
import { ArrowRight, Play, Sparkles } from 'lucide-react';
import { deriveWrappedStats } from '../../lib/derive';
import { gsap, MOTION, useGSAP } from '../../lib/gsap';
import {
  FEATURED_HANDLES,
  generateMockPayload,
  MOCK_PRESETS,
} from '../../lib/mock';
import type { MockPreset, StoryId } from '../../lib/types';
import { SUMMARY_CARDS } from '../summary/cards';

const HANDLE_REGEX = /^[a-zA-Z\d](?:[a-zA-Z\d]|-(?=[a-zA-Z\d])){0,38}$/;

interface LandingProps {
  preset: MockPreset;
  onPresetChange: (preset: MockPreset) => void;
  onLaunch: (username: string, startAt?: StoryId) => void;
}

const MATRIX_DOTS = Array.from({ length: 48 }, (_, i) => {
  const v = Math.sin(i * 12.9898 + 78.233) * 43758.5453;
  const f = v - Math.floor(v);
  return f < 0.28 ? 0 : f < 0.55 ? 1 : f < 0.8 ? 2 : 3;
});

export function Landing({ preset, onPresetChange, onLaunch }: LandingProps) {
  const scopeRef = useRef<HTMLDivElement>(null);
  const [input, setInput] = useState('arewageek');
  const [error, setError] = useState<string | null>(null);

  const previewProfiles = useMemo(
    () =>
      FEATURED_HANDLES.map((item, idx) => ({
        ...item,
        stats: deriveWrappedStats(generateMockPayload(item.username, 2026, 'normal')),
        cardDef: SUMMARY_CARDS[idx % SUMMARY_CARDS.length],
        themeIdx: idx % 3,
      })),
    [],
  );

  useGSAP(
    () => {
      const tl = gsap.timeline({ defaults: { ease: MOTION.easeOut } });
      tl.from('.ld-nav', { y: -14, autoAlpha: 0, duration: 0.42 }, 0.04)
        .from('.ld-hero', { y: 24, autoAlpha: 0, duration: 0.56, stagger: 0.08 }, 0.1)
        .from(
          '.ld-dot',
          {
            scale: 0,
            autoAlpha: 0,
            duration: 0.36,
            ease: MOTION.easeSnap,
            stagger: { each: 0.022, grid: [6, 8], from: 'start' },
          },
          0.25,
        )
        .from('.ld-stamp', { scale: 0.6, rotation: 8, autoAlpha: 0, duration: 0.5, ease: MOTION.easeSnap }, 0.65);
    },
    { scope: scopeRef },
  );

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const clean = input.trim().replace(/^@/, '');
    if (!clean) {
      setError('Type a GitHub username first.');
      return;
    }
    if (!HANDLE_REGEX.test(clean)) {
      setError('Use letters, numbers, and single hyphens (39 characters max).');
      return;
    }
    setError(null);
    onLaunch(clean);
  };

  return (
    <div
      ref={scopeRef}
      className="paper-grain"
      style={{
        minHeight: '100dvh',
        backgroundColor: 'var(--paper)',
        color: 'var(--ink)',
      }}
    >
      {/* Masthead */}
      <header
        className="ld-nav"
        style={{
          maxWidth: 1120,
          margin: '0 auto',
          padding: '20px 24px',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          borderBottom: '1px solid rgba(17, 17, 16, 0.14)',
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
          <span
            style={{
              width: 12,
              height: 12,
              borderRadius: 3,
              backgroundColor: 'var(--vermilion)',
              display: 'inline-block',
            }}
          />
          <span
            style={{
              fontFamily: 'var(--font-display)',
              fontWeight: 800,
              fontSize: 18,
              letterSpacing: '-0.03em',
            }}
          >
            RECAP
          </span>
          <span
            style={{
              fontSize: 10,
              letterSpacing: '0.12em',
              padding: '3px 7px',
              borderRadius: 4,
              border: '1px solid rgba(17,17,16,0.22)',
              opacity: 0.72,
            }}
          >
            VOL. 2026
          </span>
        </div>

        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: 10,
            fontSize: 11,
            letterSpacing: '0.1em',
            textTransform: 'uppercase',
          }}
        >
          <span
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: 6,
              padding: '4px 10px',
              borderRadius: 99,
              backgroundColor: '#111110',
              color: '#D9F94E',
              fontWeight: 600,
            }}
          >
            <Sparkles size={11} />
            <span>SIMULATION MODE</span>
          </span>
        </div>
      </header>

      {/* Hero Section */}
      <section
        style={{
          maxWidth: 1120,
          margin: '0 auto',
          padding: '52px 24px 72px',
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
          gap: 48,
          alignItems: 'center',
        }}
      >
        <div style={{ display: 'flex', flexDirection: 'column', gap: 22 }}>
          <div
            className="ld-hero"
            style={{
              fontSize: 11,
              fontWeight: 600,
              letterSpacing: '0.14em',
              textTransform: 'uppercase',
              color: 'var(--vermilion)',
            }}
          >
            ANNUAL DEVELOPER MONOGRAPH · NO SIGN-IN
          </div>

          <h1
            className="ld-hero"
            style={{
              margin: 0,
              fontFamily: 'var(--font-display)',
              fontWeight: 800,
              fontSize: 'clamp(48px, 7vw, 76px)',
              lineHeight: 0.94,
              letterSpacing: '-0.05em',
            }}
          >
            Your year
            <br />
            <span
              style={{
                fontFamily: 'var(--font-serif)',
                fontStyle: 'italic',
                fontWeight: 400,
                letterSpacing: '-0.02em',
              }}
            >
              pressed in code.
            </span>
          </h1>

          <p
            className="ld-hero"
            style={{
              margin: 0,
              fontSize: 15,
              lineHeight: '24px',
              color: 'var(--ink-soft)',
              maxWidth: 480,
            }}
          >
            Enter any GitHub handle. We replay 2026 as a GSAP-choreographed story —
            commits, streaks, peak seasons, stars, and languages — then press five
            collectible cards ready to download.
          </p>

          {/* Username Input Form */}
          <form
            className="ld-hero"
            noValidate
            onSubmit={handleSubmit}
            style={{ display: 'flex', flexDirection: 'column', gap: 10, maxWidth: 500 }}
          >
            <label
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: 6,
                height: 58,
                padding: '6px 6px 6px 18px',
                borderRadius: 99,
                border: '2px solid var(--ink)',
                backgroundColor: '#FFFFFF',
                boxShadow: '4px 4px 0px var(--ink)',
              }}
            >
              <span style={{ fontWeight: 700, opacity: 0.4 }}>@</span>
              <input
                type="text"
                value={input}
                onChange={(e) => {
                  setInput(e.target.value);
                  setError(null);
                }}
                placeholder="github-username"
                aria-label="GitHub username"
                autoCapitalize="off"
                autoCorrect="off"
                spellCheck={false}
                style={{
                  flex: 1,
                  minWidth: 0,
                  border: 'none',
                  outline: 'none',
                  background: 'transparent',
                  fontSize: 15,
                  fontWeight: 600,
                }}
              />
              <button
                type="submit"
                style={{
                  height: '100%',
                  padding: '0 22px',
                  borderRadius: 99,
                  border: 'none',
                  backgroundColor: 'var(--ink)',
                  color: '#D9F94E',
                  fontFamily: 'var(--font-display)',
                  fontWeight: 700,
                  fontSize: 14.5,
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: 6,
                  whiteSpace: 'nowrap',
                }}
              >
                <span>Open 2026</span>
                <ArrowRight size={15} />
              </button>
            </label>

            {error && (
              <div
                role="alert"
                style={{
                  padding: '9px 14px',
                  borderRadius: 10,
                  backgroundColor: 'var(--ink)',
                  color: 'var(--paper)',
                  fontSize: 12.5,
                }}
              >
                {error}
              </div>
            )}
          </form>

          {/* Quick-Jump Personas + Direct Summary Link */}
          <div className="ld-hero" style={{ display: 'flex', flexWrap: 'wrap', gap: 8, alignItems: 'center' }}>
            <span style={{ fontSize: 11, opacity: 0.6, marginRight: 4 }}>TRY:</span>
            {FEATURED_HANDLES.map((item) => (
              <button
                key={item.username}
                type="button"
                onClick={() => onLaunch(item.username)}
                style={{
                  padding: '5px 11px',
                  borderRadius: 99,
                  border: '1px solid rgba(17,17,16,0.28)',
                  backgroundColor: 'transparent',
                  fontSize: 11.5,
                  fontWeight: 600,
                }}
              >
                @{item.username}
              </button>
            ))}
            <button
              type="button"
              onClick={() => onLaunch(input.trim().replace(/^@/, '') || 'arewageek', 'summary')}
              style={{
                padding: '5px 11px',
                borderRadius: 99,
                border: '1px solid var(--vermilion)',
                backgroundColor: 'transparent',
                color: 'var(--vermilion)',
                fontSize: 11.5,
                fontWeight: 600,
                display: 'inline-flex',
                alignItems: 'center',
                gap: 5,
              }}
            >
              <Play size={10} />
              <span>Skip to cards</span>
            </button>
          </div>
        </div>

        {/* Right Side: Tactile Print Specimen Artwork */}
        <div style={{ position: 'relative', maxWidth: 420, width: '100%', margin: '0 auto' }}>
          <div
            style={{
              padding: 22,
              borderRadius: 16,
              border: '1.5px solid var(--ink)',
              backgroundColor: '#EAE3D2',
              boxShadow: '8px 8px 0px var(--ink)',
              position: 'relative',
            }}
          >
            <div
              style={{
                display: 'flex',
                justifyContent: 'space-between',
                fontSize: 10,
                letterSpacing: '0.12em',
                textTransform: 'uppercase',
                marginBottom: 14,
                opacity: 0.72,
              }}
            >
              <span>SPECIMEN PLATE 01</span>
              <span>53 × 7 MATRIX</span>
            </div>

            <div
              style={{
                display: 'grid',
                gridTemplateColumns: 'repeat(8, 1fr)',
                gap: 7,
              }}
            >
              {MATRIX_DOTS.map((lvl, idx) => (
                <div
                  key={idx}
                  className="ld-dot"
                  style={{
                    aspectRatio: '1 / 1',
                    borderRadius: 5,
                    backgroundColor:
                      lvl === 3
                        ? 'var(--vermilion)'
                        : lvl === 2
                          ? 'var(--ink)'
                          : lvl === 1
                            ? 'rgba(17,17,16,0.28)'
                            : 'rgba(17,17,16,0.08)',
                  }}
                />
              ))}
            </div>

            <div
              className="ld-stamp"
              style={{
                position: 'absolute',
                right: -14,
                top: -18,
                width: 96,
                height: 96,
                borderRadius: 99,
                backgroundColor: '#D9F94E',
                border: '2px solid var(--ink)',
                boxShadow: '4px 4px 0px var(--ink)',
                transform: 'rotate(-10deg)',
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center',
                justifyContent: 'center',
              }}
            >
              <span style={{ fontSize: 9, fontWeight: 700, letterSpacing: '0.1em' }}>
                EDITION
              </span>
              <span
                style={{
                  fontFamily: 'var(--font-display)',
                  fontWeight: 800,
                  fontSize: 26,
                  lineHeight: '26px',
                }}
              >
                2026
              </span>
            </div>
          </div>
        </div>
      </section>

      {/* Edge-Case Simulator Strip */}
      <section
        style={{
          backgroundColor: 'var(--charcoal)',
          color: 'var(--paper)',
          padding: '44px 24px',
        }}
      >
        <div
          style={{
            maxWidth: 1120,
            margin: '0 auto',
            display: 'flex',
            flexDirection: 'column',
            gap: 18,
          }}
        >
          <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'space-between', alignItems: 'baseline', gap: 12 }}>
            <div>
              <div style={{ fontSize: 10.5, letterSpacing: '0.14em', color: '#D9F94E', textTransform: 'uppercase' }}>
                SIMULATION HARNESS
              </div>
              <h2
                style={{
                  margin: '6px 0 0',
                  fontFamily: 'var(--font-serif)',
                  fontStyle: 'italic',
                  fontWeight: 400,
                  fontSize: 32,
                }}
              >
                Test every data edge case before wiring GitHub.
              </h2>
            </div>
            <div style={{ fontSize: 11.5, opacity: 0.65 }}>
              Active preset: <strong style={{ color: '#D9F94E' }}>{preset}</strong>
            </div>
          </div>

          <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8 }}>
            {MOCK_PRESETS.map((item) => {
              const active = item.id === preset;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => onPresetChange(item.id)}
                  style={{
                    padding: '9px 14px',
                    borderRadius: 10,
                    border: active
                      ? '1.5px solid #D9F94E'
                      : '1px solid rgba(243,239,230,0.2)',
                    backgroundColor: active
                      ? '#D9F94E'
                      : 'rgba(243,239,230,0.04)',
                    color: active ? '#111110' : '#F3EFE6',
                    textAlign: 'left',
                    display: 'flex',
                    flexDirection: 'column',
                    gap: 2,
                  }}
                >
                  <span style={{ fontFamily: 'var(--font-display)', fontWeight: 700, fontSize: 12.5 }}>
                    {item.label}
                  </span>
                  <span style={{ fontSize: 10, opacity: active ? 0.8 : 0.6 }}>
                    {item.hint}
                  </span>
                </button>
              );
            })}
          </div>
        </div>
      </section>

      {/* Collectible Card Editions Showcase */}
      <section style={{ maxWidth: 1120, margin: '0 auto', padding: '64px 24px 80px' }}>
        <div style={{ marginBottom: 32 }}>
          <div style={{ fontSize: 10.5, letterSpacing: '0.14em', textTransform: 'uppercase', opacity: 0.6 }}>
            COLLECTIBLE EDITIONS
          </div>
          <h2
            style={{
              margin: '6px 0 8px',
              fontFamily: 'var(--font-display)',
              fontWeight: 800,
              fontSize: 'clamp(30px, 4.5vw, 44px)',
              letterSpacing: '-0.04em',
            }}
          >
            Five print editions. Tap any to watch the story.
          </h2>
        </div>

        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(230px, 1fr))',
            gap: 24,
          }}
        >
          {previewProfiles.map(({ username, note, style, stats, cardDef, themeIdx }) => {
            const CardComp = cardDef.Card;
            return (
              <button
                key={username}
                type="button"
                onClick={() => onLaunch(username)}
                style={{
                  background: 'transparent',
                  border: 'none',
                  padding: 0,
                  textAlign: 'left',
                  display: 'flex',
                  flexDirection: 'column',
                  gap: 12,
                }}
              >
                <div
                  style={{
                    width: '100%',
                    aspectRatio: '342 / 608',
                    borderRadius: 16,
                    overflow: 'hidden',
                    border: '1.5px solid var(--ink)',
                    boxShadow: '6px 6px 0px var(--ink)',
                    position: 'relative',
                    backgroundColor: '#141413',
                  }}
                >
                  <div
                    style={{
                      position: 'absolute',
                      left: '50%',
                      top: '50%',
                      width: 342,
                      height: 608,
                      transform: 'translate(-50%, -50%) scale(0.72)',
                      transformOrigin: 'center',
                      pointerEvents: 'none',
                    }}
                  >
                    <CardComp
                      data={stats}
                      avatar={stats.avatarUrl}
                      themeIndex={themeIdx}
                    />
                  </div>
                </div>

                <div>
                  <div
                    style={{
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'space-between',
                      gap: 8,
                    }}
                  >
                    <span style={{ fontFamily: 'var(--font-display)', fontWeight: 700, fontSize: 15 }}>
                      @{username}
                    </span>
                    <span
                      style={{
                        fontSize: 9.5,
                        fontWeight: 700,
                        letterSpacing: '0.08em',
                        textTransform: 'uppercase',
                        padding: '2px 7px',
                        borderRadius: 99,
                        border: '1px solid var(--ink)',
                      }}
                    >
                      {style}
                    </span>
                  </div>
                  <div style={{ fontSize: 12, opacity: 0.65, marginTop: 3 }}>
                    {note}
                  </div>
                </div>
              </button>
            );
          })}
        </div>
      </section>
    </div>
  );
}
