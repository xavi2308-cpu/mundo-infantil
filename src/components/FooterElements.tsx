export function Footer3DStar({ size = 38 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 100 100" fill="none" style={{ filter: 'drop-shadow(0 3px 6px rgba(0,0,0,0.35))', flexShrink: 0 }}>
      <defs>
        <radialGradient id="starGlow" cx="42%" cy="38%" r="62%">
          <stop offset="0%" stopColor="#fffde7" />
          <stop offset="25%" stopColor="#fef08a" />
          <stop offset="60%" stopColor="#facc15" />
          <stop offset="100%" stopColor="#eab308" />
        </radialGradient>
      </defs>
      {/* White puffy sticker outline */}
      <path
        d="M50 8 C52.5 8 54.5 10 56 13.5 L64.5 32 C65.5 34 67.5 35.5 69.5 35.8 L89.5 38 C93.5 38.5 95.5 43.5 92.5 46.5 L77.5 60 C76 61.5 75 64 75.5 66 L79.5 86 C80.5 90 76 93.5 72.5 91.5 L53.5 81 C51.5 80 48.5 80 46.5 81 L27.5 91.5 C24 93.5 19.5 90 20.5 86 L24.5 66 C25 64 24 61.5 22.5 60 L7.5 46.5 C4.5 43.5 6.5 38.5 10.5 38 L30.5 35.8 C32.5 35.5 34.5 34 35.5 32 L44 13.5 C45.5 10 47.5 8 50 8 Z"
        fill="#ffffff"
      />
      {/* 3D Dark Bevel */}
      <path
        d="M50 12 L58 30 C59 32 61 33.5 63 34 L81.5 36 C84 36.3 85 39.5 83 41.5 L70 53.5 C68.5 55 67.5 57.5 68 59.5 L71.5 77.5 C72 80 69 82 67 80.5 L51.5 71.5 C50 70.5 48 70.5 46.5 71.5 L31 80.5 C29 82 26 80 26.5 77.5 L30 59.5 C30.5 57.5 29.5 55 28 53.5 L15 41.5 C13 39.5 14 36.3 16.5 36 L35 34 C37 33.5 39 32 40 30 L48 12 C48.5 11 50 11 50 12 Z"
        fill="#ca8a04"
      />
      {/* Shiny Golden Star Body */}
      <path
        d="M50 14 L57 29 C58 31 60 32.5 62 33 L78 35 C80 35.3 81 38 79 39.5 L67 50.5 C65.5 52 65 54 65.5 56 L68.5 72 C69 74 66.5 76 65 74.5 L51.5 66.5 C50 65.5 48.5 65.5 47 66.5 L33.5 74.5 C32 76 29.5 74 30 72 L33 56 C33.5 54 33 52 31.5 50.5 L19.5 39.5 C17.5 38 18.5 35.3 20.5 35 L36.5 33 C38.5 32.5 40.5 31 41.5 29 L48.5 14 C49 13 49.5 13 50 14 Z"
        fill="url(#starGlow)"
      />
      {/* Top highlight */}
      <ellipse cx="44" cy="28" rx="7" ry="3.5" fill="#ffffff" opacity="0.75" transform="rotate(-15 44 28)" />
    </svg>
  )
}

export function Footer3DTrophy({ size = 48 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 100 100" fill="none" style={{ filter: 'drop-shadow(0 4px 8px rgba(0,0,0,0.22))', flexShrink: 0 }}>
      <defs>
        <linearGradient id="trophyGoldGrad" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#fffbeb" />
          <stop offset="20%" stopColor="#fef08a" />
          <stop offset="55%" stopColor="#f59e0b" />
          <stop offset="100%" stopColor="#b45309" />
        </linearGradient>
        <linearGradient id="trophyHandle" x1="0%" y1="0%" x2="100%" y2="0%">
          <stop offset="0%" stopColor="#f59e0b" />
          <stop offset="50%" stopColor="#fef08a" />
          <stop offset="100%" stopColor="#d97706" />
        </linearGradient>
        <linearGradient id="trophyBaseGrad" x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stopColor="#d97706" />
          <stop offset="50%" stopColor="#92400e" />
          <stop offset="100%" stopColor="#78350f" />
        </linearGradient>
      </defs>

      {/* White Sticker Outline */}
      <path
        d="M14 36 C14 24 22 17 32 17 L68 17 C78 17 86 24 86 36 C86 48 76 57 67 59 L64 68 L74 71 C77 72 78 75 78 79 L76 87 C76 91 73 94 69 94 L31 94 C27 94 24 91 24 87 L22 79 C22 75 23 72 26 71 L36 68 L33 59 C24 57 14 48 14 36 Z"
        fill="#ffffff"
      />

      {/* Handles */}
      <path
        d="M26 27 C16 27 15 38 18 47 C21 54 28 56 34 52"
        stroke="url(#trophyHandle)"
        strokeWidth="7"
        strokeLinecap="round"
        fill="none"
      />
      <path
        d="M74 27 C84 27 85 38 82 47 C79 54 72 56 66 52"
        stroke="url(#trophyHandle)"
        strokeWidth="7"
        strokeLinecap="round"
        fill="none"
      />

      {/* Cup Body */}
      <path
        d="M27 23 C27 23 29 63 50 63 C71 63 73 23 73 23 Z"
        fill="url(#trophyGoldGrad)"
        stroke="#b45309"
        strokeWidth="1.5"
      />

      {/* Cup Rim Interior */}
      <ellipse cx="50" cy="23" rx="23" ry="6.5" fill="#78350f" stroke="#fef08a" strokeWidth="2" />
      <ellipse cx="50" cy="23.5" rx="19" ry="4.5" fill="#451a03" />

      {/* Embossed star on trophy */}
      <polygon
        points="50,33 52.2,38 57.5,38.8 53.6,42.5 54.7,47.8 50,45 45.3,47.8 46.4,42.5 42.5,38.8 47.8,38"
        fill="#fef9c3"
        stroke="#ca8a04"
        strokeWidth="0.8"
      />

      {/* Stem */}
      <path d="M46 63 L43 73 L57 73 L54 63 Z" fill="url(#trophyBaseGrad)" stroke="#78350f" strokeWidth="1" />

      {/* Base tiers */}
      <rect x="30" y="73" width="40" height="7" rx="3.5" fill="url(#trophyGoldGrad)" stroke="#b45309" strokeWidth="1" />
      <rect x="25" y="80" width="50" height="11" rx="5" fill="url(#trophyBaseGrad)" stroke="#451a03" strokeWidth="1.5" />

      {/* Curved Gloss Highlight */}
      <path d="M31 26 C31 36 35 53 45 57 C39 51 36 38 36 26 Z" fill="#ffffff" opacity="0.5" />
    </svg>
  )
}

export function Footer3DHeart({ size = 26 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 100 100" fill="none" style={{ filter: 'drop-shadow(0 3px 6px rgba(220,38,38,0.45))', flexShrink: 0 }}>
      <defs>
        <radialGradient id="heart3d" cx="35%" cy="30%" r="65%">
          <stop offset="0%" stopColor="#fca5a5" />
          <stop offset="25%" stopColor="#ef4444" />
          <stop offset="70%" stopColor="#dc2626" />
          <stop offset="100%" stopColor="#991b1b" />
        </radialGradient>
      </defs>
      {/* White Sticker Outline */}
      <path
        d="M50 88 C45 84 10 58 10 32 C10 16 22 6 36 6 C44 6 48 10 50 14 C52 10 56 6 64 6 C78 6 90 16 90 32 C90 58 55 84 50 88 Z"
        fill="#ffffff"
      />
      {/* Red Heart */}
      <path
        d="M50 82 C46 78 16 54 16 32 C16 19 25 11 36 11 C43 11 47 15 50 19 C53 15 57 11 64 11 C75 11 84 19 84 32 C84 54 54 78 50 82 Z"
        fill="url(#heart3d)"
        stroke="#991b1b"
        strokeWidth="1.5"
      />
      {/* Gloss Highlight */}
      <ellipse cx="32" cy="24" rx="9" ry="4.5" fill="#ffffff" opacity="0.75" transform="rotate(-30 32 24)" />
    </svg>
  )
}

export function FooterChartIcon({ size = 20 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" style={{ flexShrink: 0 }}>
      {/* Axis line */}
      <path d="M3 3V20C3 20.6 3.4 21 4 21H21" stroke="#ffffff" strokeWidth="2.5" strokeLinecap="round" />
      {/* Bar 1 */}
      <rect x="7" y="14" width="3.5" height="5" rx="1.5" fill="#ffffff" />
      {/* Bar 2 */}
      <rect x="12" y="9" width="3.5" height="10" rx="1.5" fill="#ffffff" />
      {/* Bar 3 */}
      <rect x="17" y="5" width="3.5" height="14" rx="1.5" fill="#ffffff" />
    </svg>
  )
}
