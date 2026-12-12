// Cairo "window" scene — flat vector illustration drawn for Ahmed.
// Skyline (Cairo Tower, domes, minarets), a felucca on the river, a
// floating laptop and a floating code window. Palette is the site
// palette only: cream, sand, ink, burnt orange.

export default function WindowScene({ className = '' }) {
  return (
    <svg
      viewBox="0 0 1440 810"
      preserveAspectRatio="xMidYMid slice"
      className={className}
      role="img"
      aria-label="Illustrated view from a Cairo window: skyline, river felucca, floating laptop and code window"
    >
      {/* sky */}
      <rect width="1440" height="810" fill="#f3e3c2" />
      {/* sun */}
      <circle cx="1150" cy="150" r="56" fill="#e8590c" />
      <circle cx="1150" cy="150" r="78" fill="none" stroke="#e8590c" strokeWidth="2" opacity="0.35" />
      {/* clouds */}
      <g fill="#faf6ec">
        <ellipse cx="260" cy="130" rx="90" ry="26" />
        <ellipse cx="330" cy="110" rx="70" ry="22" />
        <ellipse cx="760" cy="90" rx="80" ry="20" />
        <ellipse cx="830" cy="110" rx="60" ry="18" />
      </g>
      {/* birds */}
      <g stroke="#1c1917" strokeWidth="3" fill="none" strokeLinecap="round">
        <path d="M520 180 q10 -10 20 0 q10 -10 20 0" />
        <path d="M600 140 q8 -8 16 0 q8 -8 16 0" />
        <path d="M980 220 q8 -8 16 0 q8 -8 16 0" />
      </g>

      {/* ---- skyline (ink silhouette) ---- */}
      <g fill="#1c1917">
        {/* far buildings */}
        <rect x="0" y="560" width="120" height="150" />
        <rect x="140" y="600" width="90" height="110" />
        <rect x="250" y="580" width="70" height="130" />
        {/* Cairo Tower */}
        <path d="M360 710 L372 470 L388 470 L400 710 Z" />
        <path d="M366 470 L394 470 L404 420 L356 420 Z" />
        <rect x="372" y="400" width="16" height="22" />
        <circle cx="380" cy="392" r="6" />
        {/* mid buildings */}
        <rect x="420" y="590" width="110" height="120" />
        <rect x="550" y="610" width="80" height="100" />
        {/* mosque dome + minaret */}
        <path d="M700 710 L700 640 A55 55 0 0 1 810 640 L810 710 Z" />
        <rect x="748" y="560" width="14" height="60" />
        <circle cx="755" cy="552" r="10" />
        <rect x="830" y="520" width="12" height="190" />
        <rect x="822" y="500" width="28" height="22" rx="4" />
        <circle cx="836" cy="492" r="8" />
        {/* more buildings */}
        <rect x="870" y="600" width="120" height="110" />
        <rect x="1010" y="570" width="90" height="140" />
        <rect x="1120" y="610" width="110" height="100" />
        <rect x="1250" y="580" width="80" height="130" />
        <rect x="1350" y="600" width="90" height="110" />
        {/* windows on the silhouette */}
        <g fill="#f3e3c2">
          <rect x="30" y="590" width="12" height="16" />
          <rect x="60" y="590" width="12" height="16" />
          <rect x="30" y="630" width="12" height="16" />
          <rect x="440" y="620" width="12" height="16" />
          <rect x="470" y="620" width="12" height="16" />
          <rect x="890" y="630" width="12" height="16" />
          <rect x="920" y="630" width="12" height="16" />
          <rect x="1030" y="600" width="12" height="16" />
          <rect x="1270" y="610" width="12" height="16" />
        </g>
      </g>

      {/* ---- river ---- */}
      <rect x="0" y="710" width="1440" height="100" fill="#e8d9b8" />
      <g stroke="#1c1917" strokeWidth="2" fill="none" opacity="0.25">
        <path d="M0 745 q40 -8 80 0 t80 0 t80 0 t80 0 t80 0 t80 0 t80 0 t80 0" />
        <path d="M0 775 q40 -8 80 0 t80 0 t80 0 t80 0 t80 0 t80 0 t80 0 t80 0" />
      </g>
      {/* felucca */}
      <g>
        <path d="M1180 760 L1300 760 L1270 782 L1210 782 Z" fill="#1c1917" />
        <path d="M1240 760 L1240 640 L1310 760 Z" fill="#e8590c" />
        <path d="M1236 760 L1236 660 L1180 760 Z" fill="#f4efe4" stroke="#1c1917" strokeWidth="2" />
      </g>

      {/* ---- floating laptop ---- */}
      <g className="float-slow" transform="rotate(-5 880 330)">
        <ellipse cx="880" cy="452" rx="120" ry="14" fill="#1c1917" opacity="0.12" />
        <g>
          <rect x="800" y="252" width="160" height="112" rx="8" fill="#1c1917" />
          <rect x="812" y="264" width="136" height="88" rx="4" fill="#faf6ec" />
          <rect x="824" y="278" width="70" height="8" rx="4" fill="#e8590c" />
          <rect x="824" y="294" width="112" height="8" rx="4" fill="#1c1917" opacity="0.75" />
          <rect x="824" y="310" width="88" height="8" rx="4" fill="#1c1917" opacity="0.5" />
          <rect x="824" y="326" width="100" height="8" rx="4" fill="#1c1917" opacity="0.35" />
          <path d="M780 364 L980 364 L1000 388 L760 388 Z" fill="#1c1917" />
          <rect x="856" y="368" width="48" height="6" rx="3" fill="#f4efe4" opacity="0.6" />
        </g>
      </g>

      {/* ---- floating code window ---- */}
      <g className="float-slow float-delayed" transform="rotate(4 300 300)">
        <ellipse cx="300" cy="392" rx="110" ry="12" fill="#1c1917" opacity="0.12" />
        <g>
          <rect x="200" y="230" width="200" height="132" rx="10" fill="#faf6ec" stroke="#1c1917" strokeWidth="2" />
          <rect x="200" y="230" width="200" height="30" rx="10" fill="#1c1917" />
          <circle cx="222" cy="245" r="6" fill="#e8590c" />
          <circle cx="244" cy="245" r="6" fill="#f4efe4" opacity="0.7" />
          <circle cx="266" cy="245" r="6" fill="#f4efe4" opacity="0.4" />
          <rect x="218" y="278" width="120" height="9" rx="4" fill="#e8590c" />
          <rect x="218" y="298" width="160" height="9" rx="4" fill="#1c1917" opacity="0.7" />
          <rect x="218" y="318" width="100" height="9" rx="4" fill="#1c1917" opacity="0.45" />
          <rect x="218" y="338" width="140" height="9" rx="4" fill="#1c1917" opacity="0.3" />
        </g>
      </g>

      {/* ---- window frame ---- */}
      <g fill="none" stroke="#1c1917">
        <rect x="8" y="8" width="1424" height="794" strokeWidth="16" />
        <line x1="720" y1="8" x2="720" y2="802" strokeWidth="6" opacity="0.9" />
        <line x1="8" y1="405" x2="1432" y2="405" strokeWidth="6" opacity="0.9" />
      </g>
    </svg>
  );
}
