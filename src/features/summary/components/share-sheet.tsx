import { useRef, useState } from 'react';
import { Check, Copy, Link2, X } from 'lucide-react';
import { StarBanner } from '../../../components/star-banner';
import { copyTextToClipboard } from '../../../lib/export';
import { gsap, MOTION, useGSAP } from '../../../lib/gsap';
import type { WrappedStats } from '../../../lib/types';

interface ShareSheetProps {
  data: WrappedStats;
  themeIndex: number;
  onClose: () => void;
}

export function ShareSheet({ data, themeIndex, onClose }: ShareSheetProps) {
  const scopeRef = useRef<HTMLDivElement>(null);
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

  const origin = window.location.origin;
  const shareUrl = `${origin}/?u=${encodeURIComponent(data.username)}&s=summary&theme=${themeIndex}`;
  const shareText =
    data.totalCommits > 0
      ? `My ${data.year} in code: ${data.totalCommits.toLocaleString('en-US')} commits, a ${data.longestStreak}-day streak, ${data.rank} of devs.`
      : `Check out my ${data.year} Git Recap.`;
  const readmeSnippet = `[![My ${data.year} Git Recap](${origin}/api/wrapped-card?username=${encodeURIComponent(data.username)}&theme=${themeIndex})](${shareUrl})`;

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
          padding: '20px 22px 26px',
          display: 'flex',
          flexDirection: 'column',
          gap: 14,
        }}
      >
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <div style={{ fontFamily: 'var(--font-serif)', fontStyle: 'italic', fontSize: 32, lineHeight: '32px' }}>
            Share edition
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close share dialog"
            style={{
              width: 34,
              height: 34,
              borderRadius: 99,
              border: '1.5px solid #111110',
              background: 'transparent',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
            }}
          >
            <X size={16} />
          </button>
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 8 }}>
          {intents.map((item) => (
            <a
              key={item.label}
              href={item.href}
              target="_blank"
              rel="noopener noreferrer"
              style={{
                height: 42,
                borderRadius: 99,
                border: '1.5px solid #111110',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                textDecoration: 'none',
                fontFamily: 'var(--font-sans)',
                fontWeight: 700,
                fontSize: 13.5,
              }}
            >
              {item.label} ↗
            </a>
          ))}
        </div>

        <button
          type="button"
          onClick={() => handleCopy('link', shareUrl)}
          style={{
            height: 46,
            borderRadius: 99,
            border: 'none',
            backgroundColor: '#111110',
            color: '#D9F94E',
            fontFamily: 'var(--font-sans)',
            fontWeight: 700,
            fontSize: 14.5,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            gap: 8,
          }}
        >
          {copied === 'link' ? <Check size={16} /> : <Link2 size={16} />}
          <span>{copied === 'link' ? 'Link copied' : 'Copy share link'}</span>
        </button>

        {/* GitHub README Embed */}
        <div
          style={{
            borderTop: '1px solid rgba(17, 17, 16, 0.16)',
            paddingTop: 12,
            display: 'flex',
            flexDirection: 'column',
            gap: 8,
          }}
        >
          <div style={{ fontSize: 10, fontWeight: 700, letterSpacing: '0.1em', textTransform: 'uppercase', opacity: 0.7 }}>
            Embed on GitHub README
          </div>
          <div style={{ display: 'flex', gap: 8 }}>
            <div
              style={{
                flex: 1,
                minWidth: 0,
                padding: '9px 11px',
                borderRadius: 10,
                backgroundColor: 'rgba(17, 17, 16, 0.08)',
                fontSize: 10.5,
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
                padding: '0 14px',
                borderRadius: 10,
                border: 'none',
                backgroundColor: '#111110',
                color: '#F3EFE6',
                display: 'inline-flex',
                alignItems: 'center',
                gap: 6,
                fontSize: 12,
                fontWeight: 600,
              }}
            >
              {copied === 'readme' ? <Check size={13} /> : <Copy size={13} />}
              <span>{copied === 'readme' ? 'Copied' : 'Copy'}</span>
            </button>
          </div>
        </div>

        <StarBanner />
      </div>
    </div>
  );
}
