import { useRef, useState } from 'react';
import { ArrowRight, Layers, SlidersHorizontal } from 'lucide-react';
import { MobileShell } from '../../components/mobile-shell';
import { gsap, MOTION, useGSAP } from '../../lib/gsap';
import { FEATURED_HANDLES, MOCK_PRESETS } from '../../lib/mock';
import type { AppTheme, MockPreset, StoryId } from '../../lib/types';

const HANDLE_REGEX = /^[a-zA-Z\d](?:[a-zA-Z\d]|-(?=[a-zA-Z\d])){0,38}$/;

interface PosterLandingProps {
  theme: AppTheme;
  onThemeChange: (next: AppTheme) => void;
  preset: MockPreset;
  onPresetChange: (preset: MockPreset) => void;
  onLaunch: (username: string, startAt?: StoryId) => void;
}

export function PosterLanding({
  theme,
  onThemeChange,
  preset,
  onPresetChange,
  onLaunch,
}: PosterLandingProps) {
  const scopeRef = useRef<HTMLDivElement>(null);
  const [input, setInput] = useState('arewageek');
  const [error, setError] = useState<string | null>(null);
  const [showPresets, setShowPresets] = useState(false);

  useGSAP(
    () => {
      gsap.from('.ps-in', {
        y: 18,
        autoAlpha: 0,
        duration: 0.48,
        stagger: 0.055,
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
      bg="#0F0F10"
      deskBg="#070708"
      darkDesk
      footerHint="Recap 2026 · Poster Template"
    >
      {() => (
        <div
          ref={scopeRef}
          style={{
            position: 'absolute',
            inset: 0,
            display: 'grid',
            gridTemplateColumns: '42px 1fr',
            backgroundColor: '#0F0F10',
            color: '#F2EFE9',
            overflow: 'hidden',
          }}
        >
          {/* Left Exhibition Spine */}
          <aside
            style={{
              borderRight: '1px solid rgba(242, 239, 233, 0.16)',
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              justifyContent: 'space-between',
              padding: '22px 0',
              fontFamily: 'var(--font-mono)',
              fontSize: 10,
              letterSpacing: '0.14em',
              color: 'rgba(242, 239, 233, 0.5)',
            }}
          >
            <span style={{ color: '#E5391A', fontWeight: 700 }}>26</span>
            <span style={{ writingMode: 'vertical-rl', transform: 'rotate(180deg)' }}>
              GITHUB RECAP // ANNUAL INDEX
            </span>
            <span>00</span>
          </aside>

          {/* Main Asymmetric Poster Canvas */}
          <div
            style={{
              display: 'flex',
              flexDirection: 'column',
              justifyContent: 'space-between',
              minWidth: 0,
            }}
          >
            {/* Top Controls Row */}
            <header
              className="ps-in"
              style={{
                padding: '18px 20px',
                borderBottom: '1px solid rgba(242, 239, 233, 0.16)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                gap: 8,
              }}
            >
              <div
                style={{
                  display: 'inline-flex',
                  border: '1px solid rgba(242, 239, 233, 0.24)',
                  padding: 2,
                  gap: 2,
                }}
              >
                {(['editorial', 'poster'] as AppTheme[]).map((t) => {
                  const active = t === theme;
                  return (
                    <button
                      key={t}
                      type="button"
                      onClick={() => onThemeChange(t)}
                      style={{
                        padding: '4px 9px',
                        border: 'none',
                        backgroundColor: active ? '#F2EFE9' : 'transparent',
                        color: active ? '#0F0F10' : 'rgba(242, 239, 233, 0.65)',
                        fontSize: 10.5,
                        fontWeight: 700,
                        letterSpacing: '0.04em',
                        textTransform: 'uppercase',
                      }}
                    >
                      {t === 'editorial' ? 'Editorial' : 'Poster'}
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
                  padding: '5px 9px',
                  border: showPresets
                    ? '1px solid #F7C600'
                    : '1px solid rgba(242, 239, 233, 0.24)',
                  backgroundColor: showPresets ? '#F7C600' : 'transparent',
                  color: showPresets ? '#0F0F10' : '#F2EFE9',
                  fontFamily: 'var(--font-mono)',
                  fontSize: 10,
                  fontWeight: 600,
                  textTransform: 'uppercase',
                }}
              >
                <SlidersHorizontal size={11} />
                <span>{activePresetLabel}</span>
              </button>
            </header>

            {/* Monumental Vermilion & Concrete Typographic Color-Block */}
            <div
              className="ps-in"
              style={{
                padding: '24px 20px 22px',
                borderBottom: '1px solid rgba(242, 239, 233, 0.16)',
                display: 'flex',
                flexDirection: 'column',
                gap: 16,
              }}
            >
              <div
                style={{
                  display: 'grid',
                  gridTemplateColumns: '1fr 92px',
                  gap: 12,
                  alignItems: 'stretch',
                }}
              >
                <h1
                  style={{
                    margin: 0,
                    fontFamily: 'var(--font-poster)',
                    fontWeight: 800,
                    fontSize: 74,
                    lineHeight: '64px',
                    letterSpacing: '-0.02em',
                    textTransform: 'uppercase',
                    color: '#F2EFE9',
                  }}
                >
                  YOUR
                  <br />
                  YEAR
                  <br />
                  IN CODE
                </h1>

                {/* Bold Vermilion Pigment Column */}
                <div
                  style={{
                    backgroundColor: '#E5391A',
                    color: '#0F0F10',
                    padding: '10px 8px',
                    display: 'flex',
                    flexDirection: 'column',
                    justifyContent: 'space-between',
                    alignItems: 'flex-end',
                  }}
                >
                  <span
                    style={{
                      fontFamily: 'var(--font-mono)',
                      fontSize: 10,
                      fontWeight: 700,
                    }}
                  >
                    VOL.
                  </span>
                  <span
                    className="tabular"
                    style={{
                      fontFamily: 'var(--font-poster)',
                      fontWeight: 800,
                      fontSize: 48,
                      lineHeight: '42px',
                    }}
                  >
                    26
                  </span>
                </div>
              </div>

              <p
                style={{
                  margin: 0,
                  fontSize: 13.5,
                  lineHeight: '20px',
                  color: 'rgba(242, 239, 233, 0.72)',
                  maxWidth: 280,
                }}
              >
                Enter any GitHub username to see their 2026 commits, streak, peak
                month, and top languages.
              </p>
            </div>

            {/* Sharp Ruled Input Form */}
            <form
              className="ps-in"
              noValidate
              onSubmit={handleSubmit}
              style={{
                padding: '20px 20px',
                display: 'flex',
                flexDirection: 'column',
                gap: 10,
              }}
            >
              <label
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: 8,
                  height: 48,
                  padding: '0 14px',
                  backgroundColor: '#F2EFE9',
                  color: '#0F0F10',
                  border: error ? '2px solid #E5391A' : '1px solid #F2EFE9',
                }}
              >
                <span
                  style={{
                    fontFamily: 'var(--font-mono)',
                    fontSize: 14,
                    fontWeight: 700,
                    color: '#E5391A',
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
                    fontFamily: 'var(--font-mono)',
                    fontSize: 14,
                    fontWeight: 600,
                    color: '#0F0F10',
                  }}
                />
              </label>

              {error && (
                <div role="alert" style={{ fontSize: 12, color: '#E5391A' }}>
                  {error}
                </div>
              )}

              <div style={{ display: 'grid', gridTemplateColumns: '1fr auto', gap: 8 }}>
                <button
                  type="submit"
                  style={{
                    height: 48,
                    border: 'none',
                    backgroundColor: '#E5391A',
                    color: '#F2EFE9',
                    fontWeight: 700,
                    fontSize: 14,
                    letterSpacing: '0.02em',
                    display: 'inline-flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    gap: 8,
                  }}
                >
                  <span>See my 2026</span>
                  <ArrowRight size={15} />
                </button>

                <button
                  type="button"
                  onClick={() => onLaunch(cleanHandle, 'summary')}
                  style={{
                    height: 48,
                    padding: '0 14px',
                    border: '1px solid rgba(242, 239, 233, 0.28)',
                    backgroundColor: 'transparent',
                    color: '#F2EFE9',
                    fontSize: 13,
                    fontWeight: 600,
                    display: 'inline-flex',
                    alignItems: 'center',
                    gap: 6,
                  }}
                >
                  <Layers size={14} />
                  <span>Summary</span>
                </button>
              </div>
            </form>

            {/* Bottom Ruled Table: Presets or Quick Profiles */}
            {showPresets ? (
              <div
                style={{
                  borderTop: '1px solid rgba(242, 239, 233, 0.16)',
                  padding: '14px 20px 18px',
                  display: 'flex',
                  flexDirection: 'column',
                  gap: 8,
                  backgroundColor: '#171719',
                }}
              >
                <div
                  style={{
                    fontFamily: 'var(--font-mono)',
                    fontSize: 10,
                    color: '#F7C600',
                    letterSpacing: '0.1em',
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
                          padding: '5px 9px',
                          border: active
                            ? '1px solid #F7C600'
                            : '1px solid rgba(242, 239, 233, 0.2)',
                          backgroundColor: active ? '#F7C600' : 'transparent',
                          color: active ? '#0F0F10' : '#F2EFE9',
                          fontSize: 11,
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
                className="ps-in"
                style={{
                  borderTop: '1px solid rgba(242, 239, 233, 0.16)',
                  display: 'grid',
                  gridTemplateColumns: '1fr 1fr',
                }}
              >
                {FEATURED_HANDLES.map((item, idx) => (
                  <button
                    key={item.username}
                    type="button"
                    onClick={() => onLaunch(item.username)}
                    style={{
                      padding: '13px 16px',
                      border: 'none',
                      borderRight:
                        idx % 2 === 0
                          ? '1px solid rgba(242, 239, 233, 0.14)'
                          : 'none',
                      borderBottom:
                        idx < 2
                          ? '1px solid rgba(242, 239, 233, 0.14)'
                          : 'none',
                      backgroundColor: 'transparent',
                      color: '#F2EFE9',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'space-between',
                      fontFamily: 'var(--font-mono)',
                      fontSize: 11.5,
                      fontWeight: 600,
                    }}
                  >
                    <span>@{item.username}</span>
                    <ArrowRight size={12} style={{ color: '#E5391A' }} />
                  </button>
                ))}
              </div>
            )}
          </div>
        </div>
      )}
    </MobileShell>
  );
}
