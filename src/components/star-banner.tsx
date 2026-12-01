import { Star } from 'lucide-react';
import { GITHUB_REPO_URL } from '../lib/repo';

export function StarBanner() {
  return (
    <div
      style={{
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        gap: 12,
        padding: '11px 13px',
        borderRadius: 14,
        backgroundColor: 'rgba(17, 17, 16, 0.06)',
      }}
    >
      <div style={{ minWidth: 0, flex: 1 }}>
        <div
          style={{
            fontFamily: 'var(--font-sans)',
            fontSize: 12.5,
            fontWeight: 700,
            lineHeight: '16px',
            color: '#111110',
          }}
        >
          Liked your recap?
        </div>
        <div
          style={{
            fontSize: 11,
            lineHeight: '15px',
            color: 'rgba(17, 17, 16, 0.7)',
            marginTop: 2,
          }}
        >
          Free, no sign-in, no watermark. A GitHub star really helps.
        </div>
      </div>

      <a
        href={GITHUB_REPO_URL}
        target="_blank"
        rel="noopener noreferrer"
        style={{
          flexShrink: 0,
          height: 34,
          padding: '0 12px',
          borderRadius: 99,
          backgroundColor: '#111110',
          color: '#F3EFE6',
          textDecoration: 'none',
          display: 'inline-flex',
          alignItems: 'center',
          gap: 5,
          fontFamily: 'var(--font-sans)',
          fontSize: 12,
          fontWeight: 700,
          whiteSpace: 'nowrap',
        }}
      >
        <Star size={13} fill="#FACC15" color="#FACC15" />
        <span>Star repo</span>
      </a>
    </div>
  );
}
