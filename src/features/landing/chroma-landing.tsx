import { useRef, useState } from 'react';
import { ArrowRight, Layers, SlidersHorizontal } from 'lucide-react';
import { MobileShell } from '../../components/mobile-shell';
import { gsap, MOTION, useGSAP } from '../../lib/gsap';
import { FEATURED_HANDLES, MOCK_PRESETS } from '../../lib/mock';
import type { AppTheme, MockPreset, StoryId } from '../../lib/types';

const HANDLE_REGEX = /^[a-zA-Z\d](?:[a-zA-Z\d]|-(?=[a-zA-Z\d])){0,38}$/;

interface ChromaLandingProps {
  theme: AppTheme;
  onThemeChange: (next: AppTheme) => void;
  preset: MockPreset;
  onPresetChange: (preset: MockPreset) => void;
  externalError?: string | null;
  onLaunch: (username: string, startAt?: StoryId) => void;
}

export function ChromaLanding({
  theme,
  onThemeChange,
  preset,
  onPresetChange,
  externalError,
  onLaunch,
}: ChromaLandingProps) {
  const scopeRef = useRef<HTMLDivElement>(null);
  const [input, setInput] = useState('arewageek');
  const [error, setError] = useState<string | null>(null);
  const [showPresets, setShowPresets] = useState(false);

  useGSAP(
    () => {
      gsap.from('.ch-in', {
        y: 22,
        autoAlpha: 0,
        duration: 0.52,
        stagger: 0.06,
        ease: MOTION.easeOut,
      });
    },
    { scope: scopeRef },
  );

  const cleanHandle = input.trim().replace(/^@/, '') || 'arewageek';

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const raw = input.trim().replace(/^@/, '');
    if (!raw) {
      setError('Enter a GitHub username first.');
      return;
    }
    if (!HANDLE_REGEX.test(raw)) {
      setError('Use letters, numbers, and single hyphens (39 chars max).');
      return;
    }
    setError(null);
    onLaunch(raw);
  };

  const activePresetLabel =
    MOCK_PRESETS.find((p) => p.id === preset)?.label ?? 'Standard';

  return (
    <MobileShell
      bg="#1419FF"
      deskBg="#0A0B0E"
      darkDesk
      footerHint="Recap 2026 · Chroma"
    >
      {() => (
        <div
          ref={scopeRef}
          style={{
            position: 'absolute',
            inset: 0,
            padding: '24px 24px 28px',
            display: 'flex',
            flexDirection: 'column',
            justifyContent: 'space-between',
            backgroundColor: '#1419FF',
            color: '#F7F5F0',
            overflow: 'hidden',
          }}
        >
          {/* Subtle Layer-1 Sculptural Background Year Texture */}
          <div
            aria-hidden="true"
            className="chroma-display tabular"
            style={{
              position: 'absolute',
              right: -28,
              top: 76,
              fontSize: 196,
              lineHeight: '164px',
              color: 'transparent',
              WebkitTextStroke: '1.5px rgba(247, 245, 240, 0.14)',
              pointerEvents: 'none',
              userSelect: 'none',
            }}
          >
            26
          </div>

          {/* Clean Top Header */}
          <header
            className="ch-in"
            style={{
              position: 'relative',
              zIndex: 2,
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              gap: 8,
            }}
          >
            <div
              style={{
                display: 'inline-flex',
                padding: 3,
                borderRadius: 99,
                backgroundColor: 'rgba(13, 14, 18, 0.28)',
                gap: 2,
              }}
            >
              {(['chroma', 'zen'] as AppTheme[]).map((t) => {
                const active = t === theme;
                return (
                  <button
                    key={t}
                    type="button"
                    onClick={() => onThemeChange(t)}
                    style={{
                      padding: '5px 11px',
                      borderRadius: 99,
                      border: 'none',
                      backgroundColor: active ? '#F7F5F0' : 'transparent',
                      color: active ? '#0D0E12' : 'rgba(247, 245, 240, 0.78)',
                      fontFamily: 'var(--font-chroma)',
                      fontSize: 11.5,
                      fontWeight: 700,
                    }}
                  >
                    {t === 'chroma' ? 'Chroma' : 'Zen'}
                  </button>
                );
              })}
            </div>

            <button
              type="button"
              onClick={() => setShowPresets((v) => !v)}
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: 5,
                padding: '6px 11px',
                borderRadius: 99,
                border: 'none',
                backgroundColor: showPresets
                  ? '#D6FF38'
                  : 'rgba(13, 14, 18, 0.28)',
                color: showPresets ? '#0D0E12' : '#F7F5F0',
                fontFamily: 'var(--font-mono)',
                fontSize: 10.5,
                fontWeight: 600,
              }}
            >
              <SlidersHorizontal size={11} />
              <span>{activePresetLabel}</span>
            </button>
          </header>

          {/* Unboxed Fluid Hero Typography */}
          <div
            className="ch-in"
            style={{
              position: 'relative',
              zIndex: 2,
              display: 'flex',
              flexDirection: 'column',
              gap: 16,
              marginTop: 20,
            }}
          >
            <div
              style={{
                fontFamily: 'var(--font-mono)',
                fontSize: 11,
                fontWeight: 600,
                letterSpacing: '0.1em',
                color: '#D6FF38',
              }}
            >
              GITHUB RECAP · 2026
            </div>

            <h1
              className="chroma-display"
              style={{
                margin: 0,
                fontSize: 58,
                lineHeight: '54px',
                color: '#F7F5F0',
              }}
            >
              Your year
              <br />
              in code.
            </h1>

            <p
              className="chroma-body"
              style={{
                margin: 0,
                fontSize: 16,
                lineHeight: '23px',
                color: 'rgba(247, 245, 240, 0.82)',
                maxWidth: 300,
              }}
            >
              Type any GitHub username to see their 2026 commits, streaks, and
              top languages.
            </p>
          </div>

          {/* Clean Floating Form */}
          <form
            className="ch-in"
            noValidate
            onSubmit={handleSubmit}
            style={{
              position: 'relative',
              zIndex: 2,
              display: 'flex',
              flexDirection: 'column',
              gap: 10,
            }}
          >
            <label
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: 6,
                height: 54,
                padding: '0 18px',
                borderRadius: 99,
                backgroundColor: '#F7F5F0',
                color: '#0D0E12',
                boxShadow: '0 12px 32px rgba(10, 12, 36, 0.24)',
              }}
            >
              <span
                style={{
                  fontFamily: 'var(--font-mono)',
                  fontSize: 15,
                  fontWeight: 600,
                  color: 'rgba(13, 14, 18, 0.42)',
                }}
              >
                @
              </span>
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
                  fontFamily: 'var(--font-chroma)',
                  fontSize: 16,
                  fontWeight: 700,
                  color: '#0D0E12',
                }}
              />
            </label>

            {(error || externalError) && (
              <div
                role="alert"
                style={{
                  fontSize: 12.5,
                  fontWeight: 600,
                  color: '#D6FF38',
                  paddingLeft: 8,
                }}
              >
                {error || externalError}
              </div>
            )}

            <div style={{ display: 'flex', gap: 8 }}>
              <button
                type="submit"
                className="chroma-body"
                style={{
                  flex: 1,
                  height: 52,
                  borderRadius: 99,
                  border: 'none',
                  backgroundColor: '#D6FF38',
                  color: '#0D0E12',
                  fontWeight: 800,
                  fontSize: 15.5,
                  display: 'inline-flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  gap: 8,
                }}
              >
                <span>See my 2026</span>
                <ArrowRight size={16} />
              </button>

              <button
                type="button"
                onClick={() => onLaunch(cleanHandle, 'summary')}
                className="chroma-body"
                style={{
                  height: 52,
                  padding: '0 16px',
                  borderRadius: 99,
                  border: '1.5px solid rgba(247, 245, 240, 0.36)',
                  backgroundColor: 'transparent',
                  color: '#F7F5F0',
                  fontSize: 14,
                  fontWeight: 700,
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: 6,
                }}
              >
                <Layers size={15} />
                <span>Cards</span>
              </button>
            </div>
          </form>

          {/* Presets or Clean Pill Quick-Handles */}
          {showPresets ? (
            <div
              style={{
                position: 'relative',
                zIndex: 2,
                borderRadius: 18,
                backgroundColor: 'rgba(13, 14, 18, 0.42)',
                padding: 14,
                display: 'flex',
                flexDirection: 'column',
                gap: 10,
              }}
            >
              <div
                style={{
                  fontFamily: 'var(--font-mono)',
                  fontSize: 10,
                  letterSpacing: '0.1em',
                  color: '#D6FF38',
                }}
              >
                SAMPLE DATA PRESET
              </div>
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6 }}>
                {MOCK_PRESETS.map((item) => {
                  const active = item.id === preset;
                  return (
                    <button
                      key={item.id}
                      type="button"
                      onClick={() => {
                        onPresetChange(item.id);
                        setShowPresets(false);
                      }}
                      style={{
                        padding: '6px 11px',
                        borderRadius: 99,
                        border: 'none',
                        backgroundColor: active
                          ? '#D6FF38'
                          : 'rgba(247, 245, 240, 0.14)',
                        color: active ? '#0D0E12' : '#F7F5F0',
                        fontSize: 11.5,
                        fontWeight: 600,
                      }}
                    >
                      {item.label}
                    </button>
                  );
                })}
              </div>
            </div>
          ) : (
            <div
              className="ch-in"
              style={{
                position: 'relative',
                zIndex: 2,
                display: 'flex',
                flexDirection: 'column',
                gap: 10,
              }}
            >
              <div
                style={{
                  fontFamily: 'var(--font-mono)',
                  fontSize: 10.5,
                  letterSpacing: '0.08em',
                  color: 'rgba(247, 245, 240, 0.65)',
                }}
              >
                TRY A PROFILE
              </div>
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: 7 }}>
                {FEATURED_HANDLES.map((item) => (
                  <button
                    key={item.username}
                    type="button"
                    onClick={() => onLaunch(item.username)}
                    style={{
                      padding: '7px 12px',
                      borderRadius: 99,
                      border: 'none',
                      backgroundColor: 'rgba(247, 245, 240, 0.14)',
                      color: '#F7F5F0',
                      fontFamily: 'var(--font-chroma)',
                      fontSize: 12.5,
                      fontWeight: 600,
                    }}
                  >
                    @{item.username}
                  </button>
                ))}
              </div>
            </div>
          )}
        </div>
      )}
    </MobileShell>
  );
}
