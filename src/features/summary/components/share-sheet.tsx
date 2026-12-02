import { useRef, useState } from 'react';
import { Check, Copy, Link2, Share2, X } from 'lucide-react';
import { StarBanner } from '../../../components/star-banner';
import { copyTextToClipboard } from '../../../lib/export';
import { gsap, MOTION, useGSAP } from '../../../lib/gsap';
import { buildShareUrl } from '../../../lib/share-url';
import type { AppTheme, WrappedStats } from '../../../lib/types';

interface ShareSheetProps {
  data: WrappedStats;
  appTheme: AppTheme;
  cardId: string;
  themeIndex: number;
  onClose: () => void;
}

export function ShareSheet({
  data,
  appTheme,
  cardId,
  themeIndex,
  onClose,
}: ShareSheetProps) {
  const scopeRef = useRef<HTMLDivElement>(null);
  const [mode, setMode] = useState<'story' | 'card'>('story');
  const [copied, setCopied] = useState<'link' | 'readme' | null>(null);

  useGSAP(
    () => {
      gsap.from('.sheet-backdrop', { autoAlpha: 0, duration: 0.22 });
      gsap.from('.sheet-panel', {
        yPercent: 100,
        duration: 0.42,
        ease: MOTION.easeOut,
      });
    },
    { scope: scopeRef },
  );

  const shareUrl = buildShareUrl({
    username: data.username,
    vibe: appTheme,
    mode,
    card: cardId,
    cardTheme: themeIndex,
  });

  const shareText =
    data.totalCommits > 0
      ? `Check out my ${data.year} Git Recap: ${data.totalCommits.toLocaleString('en-US')} commits, a ${data.longestStreak}-day streak, ${data.rank} of devs.`
      : `Check out my ${data.year} Git Recap.`;

  const readmeSnippet = `[![My ${data.year} GitHub Activity](https://gitchart.arewa.live/api/chart?username=${encodeURIComponent(data.username)})](${shareUrl})`;

  const canNativeShare =
    typeof navigator !== 'undefined' && typeof navigator.share === 'function';

  const intents = [
    {
      label: 'X',
      href: `https://x.com/intent/post?text=${encodeURIComponent(shareText)}&url=${encodeURIComponent(shareUrl)}`,
    },
    {
      label: 'LinkedIn',
      href: `https://www.linkedin.com/sharing/share-offsite/?url=${encodeURIComponent(shareUrl)}`,
    },
    {
      label: 'Reddit',
      href: `https://www.reddit.com/submit?url=${encodeURIComponent(shareUrl)}&title=${encodeURIComponent(shareText)}`,
    },
    {
      label: 'WhatsApp',
      href: `https://wa.me/?text=${encodeURIComponent(`${shareText} ${shareUrl}`)}`,
    },
  ];

  const handleCopy = async (kind: 'link' | 'readme', value: string) => {
    const ok = await copyTextToClipboard(value);
    if (ok) {
      setCopied(kind);
      window.setTimeout(() => setCopied(null), 2000);
    }
  };

  const handleNativeShare = async () => {
    if (!canNativeShare) return;
    try {
      await navigator.share({
        title: `@${data.username} — Git Recap ${data.year}`,
        text: shareText,
        url: shareUrl,
      });
    } catch {
      // User dismissed native share sheet
    }
  };

  return (
    <div
      ref={scopeRef}
      data-no-nav="true"
      className="sheet-backdrop"
      onClick={onClose}
      style={{
        position: 'absolute',
        inset: 0,
        zIndex: 35,
        backgroundColor: 'rgba(17, 17, 16, 0.68)',
        display: 'flex',
        alignItems: 'flex-end',
      }}
    >
      <div
        role="dialog"
        aria-label="Share recap"
        className="sheet-panel"
        onClick={(e) => e.stopPropagation()}
        style={{
          width: '100%',
          backgroundColor: '#F3EFE6',
          color: '#111110',
          borderRadius: '20px 20px 0 0',
          padding: '20px 22px 24px',
          display: 'flex',
          flexDirection: 'column',
          gap: 12,
        }}
      >
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <div style={{ fontFamily: 'var(--font-sans)', fontWeight: 800, fontSize: 20, letterSpacing: '-0.03em' }}>
            Share your recap
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close share dialog"
            style={{
              width: 32,
              height: 32,
              borderRadius: 99,
              border: '1.5px solid rgba(17, 17, 16, 0.22)',
              background: 'transparent',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
            }}
          >
            <X size={15} />
          </button>
        </div>

        {/* Link destination toggle: Full story vs Card only */}
        <div
          role="radiogroup"
          aria-label="Link destination"
          style={{
            display: 'grid',
            gridTemplateColumns: '1fr 1fr',
            gap: 4,
            padding: 3,
            borderRadius: 12,
            backgroundColor: 'rgba(17, 17, 16, 0.08)',
          }}
        >
          {(
            [
              ['story', 'Full recap story'],
              ['card', 'Summary card only'],
            ] as const
          ).map(([id, label]) => {
            const active = mode === id;
            return (
              <button
                key={id}
                type="button"
                role="radio"
                aria-checked={active}
                onClick={() => setMode(id)}
                style={{
                  height: 34,
                  borderRadius: 9,
                  border: 'none',
                  backgroundColor: active ? '#111110' : 'transparent',
                  color: active ? '#F3EFE6' : 'rgba(17, 17, 16, 0.72)',
                  fontFamily: 'var(--font-sans)',
                  fontSize: 12,
                  fontWeight: 700,
                }}
              >
                {label}
              </button>
            );
          })}
        </div>

        {/* Direct Link Preview */}
        <div
          style={{
            padding: '9px 12px',
            borderRadius: 10,
            backgroundColor: 'rgba(17, 17, 16, 0.07)',
            fontFamily: 'var(--font-mono)',
            fontSize: 11,
            color: 'rgba(17, 17, 16, 0.8)',
            whiteSpace: 'nowrap',
            overflow: 'hidden',
            textOverflow: 'ellipsis',
            userSelect: 'all',
          }}
        >
          {shareUrl}
        </div>

        {/* Primary Copy + optional Native Share */}
        <div style={{ display: 'flex', gap: 8 }}>
          <button
            type="button"
            onClick={() => handleCopy('link', shareUrl)}
            style={{
              flex: 1,
              height: 46,
              borderRadius: 99,
              border: 'none',
              backgroundColor: '#111110',
              color: '#D9F94E',
              fontFamily: 'var(--font-sans)',
              fontWeight: 700,
              fontSize: 14,
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              gap: 8,
            }}
          >
            {copied === 'link' ? <Check size={16} /> : <Link2 size={16} />}
            <span>{copied === 'link' ? 'Link copied!' : 'Copy recap link'}</span>
          </button>

          {canNativeShare && (
            <button
              type="button"
              onClick={handleNativeShare}
              aria-label="Share via device"
              style={{
                width: 46,
                height: 46,
                borderRadius: 99,
                border: '1.5px solid #111110',
                backgroundColor: 'transparent',
                color: '#111110',
                display: 'inline-flex',
                alignItems: 'center',
                justifyContent: 'center',
                flexShrink: 0,
              }}
            >
              <Share2 size={16} />
            </button>
          )}
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 8 }}>
          {intents.map((item) => (
            <a
              key={item.label}
              href={item.href}
              target="_blank"
              rel="noopener noreferrer"
              style={{
                height: 40,
                borderRadius: 99,
                border: '1.5px solid rgba(17, 17, 16, 0.22)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                textDecoration: 'none',
                fontFamily: 'var(--font-sans)',
                fontWeight: 700,
                fontSize: 13,
              }}
            >
              {item.label} ↗
            </a>
          ))}
        </div>

        {/* GitHub README Embed */}
        <div
          style={{
            borderTop: '1px solid rgba(17, 17, 16, 0.14)',
            paddingTop: 10,
            display: 'flex',
            flexDirection: 'column',
            gap: 6,
          }}
        >
          <div style={{ fontSize: 10, fontWeight: 700, letterSpacing: '0.08em', textTransform: 'uppercase', opacity: 0.65 }}>
            Add to your GitHub README
          </div>
          <div style={{ display: 'flex', gap: 8 }}>
            <div
              style={{
                flex: 1,
                minWidth: 0,
                padding: '8px 10px',
                borderRadius: 10,
                backgroundColor: 'rgba(17, 17, 16, 0.07)',
                fontFamily: 'var(--font-mono)',
                fontSize: 10,
                whiteSpace: 'nowrap',
                overflow: 'hidden',
                textOverflow: 'ellipsis',
                userSelect: 'text',
              }}
            >
              {readmeSnippet}
            </div>
            <button
              type="button"
              onClick={() => handleCopy('readme', readmeSnippet)}
              style={{
                flexShrink: 0,
                padding: '0 12px',
                borderRadius: 10,
                border: 'none',
                backgroundColor: '#111110',
                color: '#F3EFE6',
                display: 'inline-flex',
                alignItems: 'center',
                gap: 5,
                fontSize: 11.5,
                fontWeight: 600,
              }}
            >
              {copied === 'readme' ? <Check size={12} /> : <Copy size={12} />}
              <span>{copied === 'readme' ? 'Copied' : 'Copy'}</span>
            </button>
          </div>
        </div>

        <StarBanner />
      </div>
    </div>
  );
}
