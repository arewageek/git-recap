import { useRef, useState } from 'react';
import { ArrowRight, Disc3, Play, SlidersHorizontal } from 'lucide-react';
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

const WAVE_BARS = [14, 24, 18, 32, 22, 36, 26, 16, 30, 38, 24, 18, 28, 34, 20, 14, 26, 32, 22, 16];

export function Landing({ preset, onPresetChange, onLaunch }: LandingProps) {
  const scopeRef = useRef<HTMLDivElement>(null);
  const [input, setInput] = useState('arewageek');
  const [error, setError] = useState<string | null>(null);
  const [showPresets, setShowPresets] = useState(false);

  useGSAP(
    () => {
      gsap.from('.dk-in', {
        y: 18,
        autoAlpha: 0,
        duration: 0.52,
        stagger: 0.06,
        ease: MOTION.easeOut,
      });

      gsap.to('.dk-reel', {
        rotation: 360,
        duration: 7.5,
        repeat: -1,
        ease: 'none',
        transformOrigin: '50% 50%',
      });

      gsap.to('.dk-led', {
        opacity: 0.3,
        duration: 1.1,
        repeat: -1,
        yoyo: true,
        ease: 'sine.inOut',
      });

      gsap.to('.dk-wave', {
        scaleY: 0.35,
        duration: 0.75,
        repeat: -1,
        yoyo: true,
        ease: 'sine.inOut',
        stagger: { each: 0.055, from: 'center' },
        transformOrigin: 'center center',
      });
    },
    { scope: scopeRef },
  );

  const cleanHandle = input.trim().replace(/^@/, '') || 'arewageek';

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const raw = input.trim().replace(/^@/, '');
    if (!raw) {
      setError('Type a GitHub username first.');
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
      bg="#111317"
      footerHint="Recap Field Recorder · Simulated GitHub Data"
    >
      {() => (
        <div
          ref={scopeRef}
          style={{
            position: 'absolute',
            inset: 0,
            padding: '22px 22px 24px',
            display: 'flex',
            flexDirection: 'column',
            justifyContent: 'space-between',
            color: '#F4F1EA',
            background:
              'radial-gradient(120% 55% at 50% 0%, rgba(255, 77, 0, 0.12) 0%, rgba(17, 19, 23, 0) 65%), #111317',
          }}
        >
          {/* Hardware Masthead */}
          <header
            className="dk-in"
            style={{
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
            }}
          >
            <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
              <span
                className="dk-led"
                style={{
                  width: 8,
                  height: 8,
                  borderRadius: 99,
                  backgroundColor: '#FF4D00',
                  boxShadow: '0 0 10px rgba(255, 77, 0, 0.75)',
                }}
              />
              <span
                style={{
                  fontFamily: 'var(--font-mono)',
                  fontSize: 11,
                  fontWeight: 600,
                  letterSpacing: '0.12em',
                }}
              >
                RECAP // 26
              </span>
            </div>

            <button
              type="button"
              onClick={() => setShowPresets((v) => !v)}
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: 6,
                padding: '5px 10px',
                borderRadius: 99,
                border: showPresets
                  ? '1px solid #C8F135'
                  : '1px solid rgba(244, 241, 234, 0.16)',
                backgroundColor: showPresets
                  ? 'rgba(200, 241, 53, 0.12)'
                  : 'rgba(255, 255, 255, 0.03)',
                color: showPresets ? '#C8F135' : 'rgba(244, 241, 234, 0.78)',
                fontFamily: 'var(--font-mono)',
                fontSize: 10,
                fontWeight: 600,
                letterSpacing: '0.06em',
                textTransform: 'uppercase',
              }}
            >
              <SlidersHorizontal size={11} />
              <span>{activePresetLabel}</span>
            </button>
          </header>

          {/* Interactive Tape Deck Cassette Visual */}
          <div
            className="dk-in"
            style={{
              borderRadius: 20,
              backgroundColor: '#181B22',
              border: '1px solid rgba(255, 255, 255, 0.09)',
              padding: 16,
              display: 'flex',
              flexDirection: 'column',
              gap: 14,
              boxShadow: 'inset 0 1px 0 rgba(255, 255, 255, 0.06)',
            }}
          >
            {/* Cassette Sticker Header */}
            <div
              style={{
                borderRadius: 12,
                backgroundColor: '#F4F1EA',
                color: '#121316',
                padding: '10px 12px',
                display: 'flex',
                flexDirection: 'column',
                gap: 6,
              }}
            >
              <div
                style={{
                  display: 'flex',
                  justifyContent: 'space-between',
                  alignItems: 'center',
                  fontFamily: 'var(--font-mono)',
                  fontSize: 9.5,
                  fontWeight: 700,
                  letterSpacing: '0.1em',
                  color: '#646873',
                }}
              >
                <span>SIDE A · ANNUAL TAPE</span>
                <span style={{ color: '#FF4D00' }}>C-365</span>
              </div>
              <div
                style={{
                  fontFamily: 'var(--font-display)',
                  fontWeight: 700,
                  fontSize: 18,
                  letterSpacing: '-0.02em',
                  whiteSpace: 'nowrap',
                  overflow: 'hidden',
                  textOverflow: 'ellipsis',
                }}
              >
                @{cleanHandle}
              </div>
            </div>

            {/* Dual-Reel Window */}
            <div
              style={{
                height: 92,
                borderRadius: 12,
                backgroundColor: '#0D0E12',
                border: '1px solid rgba(255, 255, 255, 0.07)',
                padding: '0 20px',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                gap: 12,
              }}
            >
              {/* Left Spool */}
              <svg width="52" height="52" viewBox="0 0 52 52" aria-hidden="true">
                <g className="dk-reel">
                  <circle cx="26" cy="26" r="23" fill="none" stroke="rgba(244,241,234,0.2)" strokeWidth="2" />
                  <circle cx="26" cy="26" r="14" fill="none" stroke="#F4F1EA" strokeWidth="1.5" strokeDasharray="6 4" />
                  <circle cx="26" cy="26" r="5" fill="#FF4D00" />
                </g>
              </svg>

              {/* Magnetic Waveform Window */}
              <div
                style={{
                  flex: 1,
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  gap: 3,
                  height: 44,
                }}
              >
                {WAVE_BARS.map((h, i) => (
                  <span
                    key={i}
                    className="dk-wave"
                    style={{
                      width: 2.5,
                      height: h,
                      borderRadius: 99,
                      backgroundColor: i % 5 === 0 ? '#FF4D00' : 'rgba(244, 241, 234, 0.42)',
                    }}
                  />
                ))}
              </div>

              {/* Right Spool */}
              <svg width="52" height="52" viewBox="0 0 52 52" aria-hidden="true">
                <g className="dk-reel">
                  <circle cx="26" cy="26" r="23" fill="none" stroke="rgba(244,241,234,0.2)" strokeWidth="2" />
                  <circle cx="26" cy="26" r="14" fill="none" stroke="#F4F1EA" strokeWidth="1.5" strokeDasharray="6 4" />
                  <circle cx="26" cy="26" r="5" fill="#C8F135" />
                </g>
              </svg>
            </div>
          </div>

          {/* Headline + Input Form */}
          <div className="dk-in" style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
            <div>
              <h1
                style={{
                  margin: 0,
                  fontFamily: 'var(--font-display)',
                  fontWeight: 700,
                  fontSize: 34,
                  lineHeight: 1.05,
                  letterSpacing: '-0.035em',
                }}
              >
                Replay your year
                <br />
                <span style={{ color: 'rgba(244, 241, 234, 0.54)' }}>in code.</span>
              </h1>
              <p
                style={{
                  margin: '8px 0 0',
                  fontSize: 13.5,
                  lineHeight: '20px',
                  color: 'rgba(244, 241, 234, 0.65)',
                }}
              >
                Commits, streaks, peak months, stars, and stack — turned into a story
                and 5 collectible cards.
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
                  padding: '0 14px',
                  borderRadius: 14,
                  backgroundColor: '#181B22',
                  border: error
                    ? '1.5px solid #FF4D00'
                    : '1px solid rgba(255, 255, 255, 0.14)',
                }}
              >
                <span
                  style={{
                    fontFamily: 'var(--font-mono)',
                    fontSize: 14,
                    color: 'rgba(244, 241, 234, 0.4)',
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
                    color: '#F4F1EA',
                  }}
                />
              </label>

              {error && (
                <div
                  role="alert"
                  style={{
                    fontSize: 12,
                    color: '#FF7A45',
                    paddingLeft: 2,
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
                    height: 50,
                    borderRadius: 14,
                    border: 'none',
                    backgroundColor: '#FF4D00',
                    color: '#FFFFFF',
                    fontFamily: 'var(--font-display)',
                    fontWeight: 700,
                    fontSize: 15,
                    display: 'inline-flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    gap: 8,
                  }}
                >
                  <Play size={15} fill="currentColor" />
                  <span>Play 2026</span>
                </button>

                <button
                  type="button"
                  onClick={() => onLaunch(cleanHandle, 'summary')}
                  title="Jump straight to summary cards"
                  style={{
                    height: 50,
                    padding: '0 14px',
                    borderRadius: 14,
                    border: '1px solid rgba(244, 241, 234, 0.16)',
                    backgroundColor: 'rgba(255, 255, 255, 0.04)',
                    color: '#F4F1EA',
                    fontFamily: 'var(--font-display)',
                    fontWeight: 600,
                    fontSize: 13,
                    display: 'inline-flex',
                    alignItems: 'center',
                    gap: 6,
                    whiteSpace: 'nowrap',
                  }}
                >
                  <Disc3 size={15} />
                  <span>Cards</span>
                </button>
              </div>
            </form>
          </div>

          {/* Preset Drawer (Collapsible so viewport stays clean) */}
          {showPresets ? (
            <div
              style={{
                borderRadius: 14,
                backgroundColor: '#181B22',
                border: '1px solid rgba(200, 241, 53, 0.3)',
                padding: 12,
                display: 'flex',
                flexDirection: 'column',
                gap: 8,
              }}
            >
              <div
                style={{
                  fontFamily: 'var(--font-mono)',
                  fontSize: 9.5,
                  letterSpacing: '0.1em',
                  color: '#C8F135',
                  textTransform: 'uppercase',
                }}
              >
                TEST DATA PRESET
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
                        borderRadius: 8,
                        border: active
                          ? '1px solid #C8F135'
                          : '1px solid rgba(255,255,255,0.12)',
                        backgroundColor: active ? '#C8F135' : 'transparent',
                        color: active ? '#111317' : '#F4F1EA',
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
            /* Quick-Load Handles */
            <div
              className="dk-in"
              style={{
                borderTop: '1px solid rgba(255, 255, 255, 0.08)',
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
                  alignItems: 'center',
                  fontFamily: 'var(--font-mono)',
                  fontSize: 10,
                  letterSpacing: '0.1em',
                  color: 'rgba(244, 241, 234, 0.45)',
                }}
              >
                <span>QUICK LOAD</span>
                <span>NO SIGN-IN REQUIRED</span>
              </div>
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 6 }}>
                {FEATURED_HANDLES.map((item) => (
                  <button
                    key={item.username}
                    type="button"
                    onClick={() => onLaunch(item.username)}
                    style={{
                      padding: '8px 10px',
                      borderRadius: 10,
                      border: '1px solid rgba(255, 255, 255, 0.09)',
                      backgroundColor: 'rgba(255, 255, 255, 0.03)',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'space-between',
                      fontFamily: 'var(--font-mono)',
                      fontSize: 11.5,
                      fontWeight: 600,
                    }}
                  >
                    <span>@{item.username}</span>
                    <ArrowRight size={12} style={{ opacity: 0.45 }} />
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
