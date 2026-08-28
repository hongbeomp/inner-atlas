export function PortraitEmblem({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 420 420"
      className={className}
      role="img"
      aria-label="A quiet figure at a window with a book and a lantern"
    >
      <defs>
        <linearGradient id="sky" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#163f45" />
          <stop offset="55%" stopColor="#1f5c58" />
          <stop offset="100%" stopColor="#c9862a" />
        </linearGradient>
        <linearGradient id="glass" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#f6efe3" stopOpacity="0.22" />
          <stop offset="100%" stopColor="#f6efe3" stopOpacity="0.04" />
        </linearGradient>
        <radialGradient id="glow" cx="50%" cy="42%" r="48%">
          <stop offset="0%" stopColor="#f1d48a" stopOpacity="0.55" />
          <stop offset="100%" stopColor="#f1d48a" stopOpacity="0" />
        </radialGradient>
      </defs>
      <circle cx="210" cy="210" r="204" fill="url(#sky)" />
      <circle cx="210" cy="210" r="196" fill="none" stroke="#e8d7b0" strokeWidth="3" />
      <circle cx="210" cy="210" r="178" fill="url(#glow)" />
      <circle cx="132" cy="118" r="3" fill="#f6efe3" opacity="0.85" />
      <circle cx="176" cy="92" r="2" fill="#f6efe3" opacity="0.7" />
      <circle cx="248" cy="108" r="2.4" fill="#f6efe3" opacity="0.8" />
      <circle cx="300" cy="140" r="1.8" fill="#f6efe3" opacity="0.65" />
      <circle cx="112" cy="168" r="1.6" fill="#f6efe3" opacity="0.6" />
      <circle cx="286" cy="88" r="18" fill="#f3e6c4" opacity="0.9" />
      <path
        d="M70 292h280v48H70z"
        fill="#12282c"
        opacity="0.55"
      />
      <path d="M96 168h228v132H96z" fill="url(#glass)" stroke="#e8d7b0" strokeWidth="4" />
      <path d="M210 168v132" stroke="#e8d7b0" strokeWidth="3" opacity="0.7" />
      <path d="M96 234h228" stroke="#e8d7b0" strokeWidth="3" opacity="0.5" />
      <path
        d="M168 300c8-38 22-62 42-62s34 24 42 62"
        fill="#1a3d40"
      />
      <circle cx="210" cy="214" r="22" fill="#d8c4a0" />
      <path
        d="M188 208c8-16 36-16 44 0 2 8-6 14-22 14s-24-6-22-14z"
        fill="#2a241c"
      />
      <path d="M154 300c10-46 28-78 56-78 8 0 16 2 22 7-18 10-30 34-34 71H154z" fill="#245c57" />
      <rect x="248" y="248" width="36" height="28" rx="3" fill="#c45c6a" />
      <rect x="252" y="252" width="28" height="4" fill="#f6efe3" opacity="0.45" />
      <rect x="252" y="260" width="20" height="3" fill="#f6efe3" opacity="0.3" />
      <path d="M118 248c8-18 28-18 36 0v20H118v-20z" fill="#c4a35a" />
      <path d="M136 230c0-8 0-16 0-16" stroke="#e8d7b0" strokeWidth="2" />
      <circle cx="136" cy="212" r="5" fill="#f1d48a" />
    </svg>
  );
}

export function Mark({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 32 32" className={className} aria-hidden>
      <circle cx="16" cy="16" r="15" fill="none" stroke="currentColor" strokeWidth="1.5" />
      <path
        d="M10 21c2-7 5-11 6-11s4 4 6 11"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.5"
      />
      <circle cx="16" cy="12" r="2.2" fill="currentColor" />
    </svg>
  );
}
