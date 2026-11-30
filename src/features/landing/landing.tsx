import { useRef, useState } from 'react';
import { ArrowRight, Layers, SlidersHorizontal } from 'lucide-react';
import { MobileShell } from '../../components/mobile-shell';
import { gsap, MOTION, useGSAP } from '../../lib/gsap';
import { FEATURED_HANDLES, MOCK_PRESETS } from '../../lib/mock';
import type { MockPreset, StoryId } from '../../lib/types';

const HANDLE_REGEX = /^[a-zA-Z\d](?:[a-zA-Z\d]|-(?=[a-zA-Z\d])){0,38}$/;

interface LandingProps {
  preset: MockPreset;
  onPresetChange: (preset: MockPreset) => void;
  onLaunch: (username: string, startAt?: StoryId) => void;
}

export function Landing({ preset, onPresetChange, onLaunch }: LandingProps) {
  const scopeRef = useRef<HTMLDivElement>(null);
  const [input, setInput] = useState('arewageek');
  const [error, setError] = useState<string | null>(null);
  const [showPresets, setShowPresets] = useState(false);

  useGSAP(
    () => {
      gsap.from('.ed-in', {
        y: 16,
        autoAlpha: 0,
        duration: 0.54,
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
      bg="#FAF8F4"
      footerHint="Recap · 2026 Annual Edition (Simulation Mode)"
    >
      {() => (
        <div
          ref={scopeRef}
          style={{
            position: 'absolute',
            inset: 0,
            padding: '24px 24px 26px',
            display: 'flex',
            flexDirection: 'column',
            justifyContent: 'space-between',
            backgroundColor: '#FAF8F4',
            color: '#16231D',
          }}
        >
          {/* Quiet Editorial Header */}
          <header
            className="ed-in"
            style={{
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
            }}
          >
            <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
              <span
                style={{
                  width: 9,
                  height: 9,
                  borderRadius: 99,
                  backgroundColor: '#1E6B4B',
                }}
              />
              <span
                style={{
                  fontWeight: 800,
                  fontSize: 15,
                  letterSpacing: '-0.02em',
                }}
              >
                Recap
              </span>
              <span
                style={{
                  fontFamily: 'var(--font-mono)',
                  fontSize: 10.5,
                  color: '#6C7A73',
                }}
              >
                2026
              </span>
            </div>

            <button
              type="button"
              onClick={() => setShowPresets((v) => !v)}
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: 5,
                padding: '5px 10px',
                borderRadius: 99,
                border: showPresets
                  ? '1px solid #1E6B4B'
                  : '1px solid rgba(22, 35, 29, 0.14)',
                backgroundColor: showPresets ? '#E8F0EB' : '#FFFFFF',
                color: showPresets ? '#1E6B4B' : '#43524B',
                fontSize: 11,
                fontWeight: 600,
              }}
            >
              <SlidersHorizontal size={11} />
              <span>{activePresetLabel}</span>
            </button>
          </header>

          {/* Floating Seamless 2022 Editorial Hero Illustration */}
          <div
            className="ed-in"
            style={{
              display: 'flex',
              justifyContent: 'center',
              alignItems: 'center',
              padding: '4px 0',
            }}
          >
            <img
              src="/illustrations/hero.png"
              alt="Open developer journal with green commit leaves and a warm coffee cup"
              width={830}
              height={627}
              fetchPriority="high"
              style={{
                width: 248,
                height: 'auto',
                display: 'block',
                userSelect: 'none',
              }}
            />
          </div>

          {/* Human Editorial Copy + Clean Input */}
          <div className="ed-in" style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
            <div style={{ textAlign: 'center', display: 'flex', flexDirection: 'column', gap: 8 }}>
              <h1
                style={{
                  margin: 0,
                  fontWeight: 800,
                  fontSize: 32,
                  lineHeight: 1.08,
                  letterSpacing: '-0.035em',
                  color: '#16231D',
                }}
              >
                Your year in code,
                <br />
                <span
                  style={{
                    fontFamily: 'var(--font-serif)',
                    fontStyle: 'italic',
                    fontWeight: 400,
                    fontSize: 35,
                    color: '#1E6B4B',
                  }}
                >
                  told calmly.
                </span>
              </h1>
              <p
                style={{
                  margin: '0 auto',
                  fontSize: 14,
                  lineHeight: '21px',
                  color: '#43524B',
                  maxWidth: 300,
                }}
              >
                Type a GitHub username to walk through your 2026 commits, streaks,
                and stack, then save your card.
              </p>
            </div>

            <form
              noValidate
              onSubmit={handleSubmit}
              style={{ display: 'flex', flexDirection: 'column', gap: 10 }}
            >
              <label
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: 6,
                  height: 50,
                  padding: '0 15px',
                  borderRadius: 14,
                  backgroundColor: '#FFFFFF',
                  border: error
                    ? '1.5px solid #D95D39'
                    : '1.5px solid rgba(22, 35, 29, 0.16)',
                  boxShadow: '0 2px 10px rgba(22, 35, 29, 0.04)',
                }}
              >
                <span
                  style={{
                    fontFamily: 'var(--font-mono)',
                    fontSize: 14,
                    color: '#6C7A73',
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
                    fontSize: 15,
                    fontWeight: 600,
                    color: '#16231D',
                  }}
                />
              </label>

              {error && (
                <div
                  role="alert"
                  style={{
                    fontSize: 12,
                    fontWeight: 500,
                    color: '#D95D39',
                    paddingLeft: 4,
                  }}
                >
                  {error}
                </div>
              )}

              <div style={{ display: 'flex', gap: 8 }}>
                <button
                  type="submit"
                  style={{
                    flex: 1,
                    height: 48,
                    borderRadius: 14,
                    border: 'none',
                    backgroundColor: '#1E6B4B',
                    color: '#FAF8F4',
                    fontWeight: 700,
                    fontSize: 15,
                    display: 'inline-flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    gap: 8,
                    boxShadow: '0 6px 18px rgba(30, 107, 75, 0.22)',
                  }}
                >
                  <span>Open my 2026</span>
                  <ArrowRight size={16} />
                </button>

                <button
                  type="button"
                  onClick={() => onLaunch(cleanHandle, 'summary')}
                  title="Skip directly to summary cards"
                  style={{
                    height: 48,
                    padding: '0 14px',
                    borderRadius: 14,
                    border: '1.5px solid rgba(22, 35, 29, 0.16)',
                    backgroundColor: '#FFFFFF',
                    color: '#16231D',
                    fontWeight: 600,
                    fontSize: 13.5,
                    display: 'inline-flex',
                    alignItems: 'center',
                    gap: 6,
                    whiteSpace: 'nowrap',
                  }}
                >
                  <Layers size={15} />
                  <span>Cards</span>
                </button>
              </div>
            </form>
          </div>

          {/* Preset Drawer or Quick Examples */}
          {showPresets ? (
            <div
              style={{
                borderRadius: 14,
                backgroundColor: '#E8F0EB',
                border: '1px solid rgba(30, 107, 75, 0.2)',
                padding: 12,
                display: 'flex',
                flexDirection: 'column',
                gap: 8,
              }}
            >
              <div
                style={{
                  fontSize: 10.5,
                  fontWeight: 700,
                  letterSpacing: '0.06em',
                  color: '#1E6B4B',
                  textTransform: 'uppercase',
                }}
              >
                Choose simulation preset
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
                        padding: '5px 10px',
                        borderRadius: 8,
                        border: active
                          ? '1px solid #1E6B4B'
                          : '1px solid rgba(22, 35, 29, 0.14)',
                        backgroundColor: active ? '#1E6B4B' : '#FAF8F4',
                        color: active ? '#FAF8F4' : '#16231D',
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
              className="ed-in"
              style={{
                borderTop: '1px solid rgba(22, 35, 29, 0.1)',
                paddingTop: 14,
                display: 'flex',
                flexDirection: 'column',
                gap: 8,
              }}
            >
              <div
                style={{
                  display: 'flex',
                  justifyContent: 'space-between',
                  fontSize: 11,
                  fontWeight: 600,
                  color: '#6C7A73',
                }}
              >
                <span>Try a profile</span>
                <span>No sign-in needed</span>
              </div>
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6 }}>
                {FEATURED_HANDLES.map((item) => (
                  <button
                    key={item.username}
                    type="button"
                    onClick={() => onLaunch(item.username)}
                    style={{
                      padding: '6px 11px',
                      borderRadius: 99,
                      border: '1px solid rgba(22, 35, 29, 0.14)',
                      backgroundColor: '#FFFFFF',
                      fontSize: 12,
                      fontWeight: 600,
                      color: '#16231D',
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
