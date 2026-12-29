export default function Backdrop() {
  return (
    <>
      <div
        className="glow-1 fixed top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] blur-[120px] rounded-full pointer-events-none z-0"
        aria-hidden="true"
      />
      <div
        className="glow-2 fixed bottom-1/4 left-1/2 -translate-x-1/2 translate-y-1/2 w-[400px] h-[400px] blur-[100px] rounded-full pointer-events-none z-0"
        aria-hidden="true"
      />
      <div className="backdrop-scene fixed inset-0 pointer-events-none select-none z-0 overflow-hidden" aria-hidden="true">
        <svg className="w-full h-full object-cover" viewBox="0 0 1200 600" preserveAspectRatio="xMidYMax slice" xmlns="http://www.w3.org/2000/svg">
          <defs>
            <linearGradient id="skyGrad" x1="0%" y1="0%" x2="0%" y2="100%">
              <stop offset="0%" stopColor="var(--sky-start)" style={{ transition: 'stop-color var(--transition-duration) ease-in-out' }} />
              <stop offset="100%" stopColor="var(--sky-end)" style={{ transition: 'stop-color var(--transition-duration) ease-in-out' }} />
            </linearGradient>
            <linearGradient id="waterGrad" x1="0%" y1="0%" x2="0%" y2="100%">
              <stop offset="0%" stopColor="var(--water-start)" style={{ transition: 'stop-color var(--transition-duration) ease-in-out' }} />
              <stop offset="100%" stopColor="var(--water-end)" style={{ transition: 'stop-color var(--transition-duration) ease-in-out' }} />
            </linearGradient>
            <radialGradient id="lanternGlow" cx="50%" cy="0%" r="100%">
              <stop offset="0%" stopColor="#fef08a" stopOpacity="0.6" />
              <stop offset="50%" stopColor="#eab308" stopOpacity="0.2" />
              <stop offset="100%" stopColor="#eab308" stopOpacity="0" />
            </radialGradient>
          </defs>
          <rect width="1200" height="400" fill="url(#skyGrad)" />
          <g id="stars" style={{ opacity: 'var(--star-opacity)', transition: 'opacity var(--transition-duration) ease-in-out' }}>
            <circle className="star star-fast" cx="150" cy="80" r="1.5" fill="#fff" />
            <circle className="star star-slow" cx="280" cy="120" r="1" fill="#fff" />
            <circle className="star star-medium" cx="420" cy="60" r="2" fill="#fff" />
            <circle className="star star-fast" cx="600" cy="100" r="1" fill="#fff" />
            <circle className="star star-slow" cx="750" cy="70" r="1.5" fill="#fff" />
            <circle className="star star-medium" cx="900" cy="140" r="1" fill="#fff" />
            <circle className="star star-fast" cx="1050" cy="90" r="2" fill="#fff" />
            <circle className="star star-slow" cx="1120" cy="110" r="1.2" fill="#fff" />
            <circle className="star star-medium" cx="50" cy="150" r="1.5" fill="#fff" />
          </g>
          <circle
            id="sun"
            cx="700"
            cy="130"
            r="45"
            fill="var(--celestial-color)"
            style={{
              opacity: 'var(--sun-opacity)',
              filter: 'drop-shadow(0 0 25px var(--celestial-shadow))',
              transition: 'all var(--transition-duration) ease-in-out',
            }}
          />
          <path
            id="moon"
            d="M0,0 a36,36 0 0,0 50,50 a45,45 0 0,1 -50,-50"
            fill="var(--celestial-color)"
            transform="translate(250, 100)"
            style={{
              opacity: 'var(--moon-opacity)',
              filter: 'drop-shadow(0 0 15px var(--celestial-shadow))',
              transition: 'opacity var(--transition-duration) ease-in-out',
            }}
          />
          <g id="can-tho-bridge" style={{ transition: 'fill var(--transition-duration) ease-in-out' }}>
            <rect x="198" y="380" width="4" height="23" fill="var(--bridge-color)" />
            <rect x="298" y="380" width="4" height="21" fill="var(--bridge-color)" />
            <rect x="898" y="380" width="4" height="21" fill="var(--bridge-color)" />
            <rect x="998" y="380" width="4" height="23" fill="var(--bridge-color)" />
            <path d="M 432 430 L 444 350 L 447 260 L 447 150 L 453 150 L 453 260 L 456 350 L 468 430 L 460 430 L 451 350 Q 450 340 449 350 L 440 430 Z" fill="var(--bridge-color)" />
            <path d="M 732 430 L 744 350 L 747 260 L 747 150 L 753 150 L 753 260 L 756 350 L 768 430 L 760 430 L 751 350 Q 750 340 749 350 L 740 430 Z" fill="var(--bridge-color)" />
            <rect x="50" y="378" width="1100" height="4" fill="var(--bridge-color)" />
            <g stroke="var(--bridge-color)" strokeWidth="0.5" opacity="0.4">
              <line x1="450" y1="160" x2="420" y2="380" />
              <line x1="450" y1="175" x2="395" y2="380" />
              <line x1="450" y1="190" x2="370" y2="380" />
              <line x1="450" y1="205" x2="345" y2="380" />
              <line x1="450" y1="220" x2="320" y2="380" />
              <line x1="450" y1="235" x2="295" y2="380" />
              <line x1="450" y1="250" x2="270" y2="380" />
              <line x1="450" y1="160" x2="480" y2="380" />
              <line x1="450" y1="175" x2="505" y2="380" />
              <line x1="450" y1="190" x2="530" y2="380" />
              <line x1="450" y1="205" x2="555" y2="380" />
              <line x1="450" y1="220" x2="580" y2="380" />
              <line x1="450" y1="235" x2="605" y2="380" />
              <line x1="450" y1="250" x2="630" y2="380" />
              <line x1="750" y1="160" x2="720" y2="380" />
              <line x1="750" y1="175" x2="695" y2="380" />
              <line x1="750" y1="190" x2="670" y2="380" />
              <line x1="750" y1="205" x2="645" y2="380" />
              <line x1="750" y1="220" x2="620" y2="380" />
              <line x1="750" y1="235" x2="595" y2="380" />
              <line x1="750" y1="250" x2="570" y2="380" />
              <line x1="750" y1="160" x2="780" y2="380" />
              <line x1="750" y1="175" x2="805" y2="380" />
              <line x1="750" y1="190" x2="830" y2="380" />
              <line x1="750" y1="205" x2="855" y2="380" />
              <line x1="750" y1="220" x2="880" y2="380" />
              <line x1="750" y1="235" x2="905" y2="380" />
              <line x1="750" y1="250" x2="930" y2="380" />
            </g>
          </g>
          <g style={{ opacity: 'var(--bridge-light-opacity)', transition: 'opacity var(--transition-duration) ease-in-out' }}>
            <line
              x1="50"
              y1="378"
              x2="1150"
              y2="378"
              stroke="var(--bridge-light-color)"
              strokeWidth="1.5"
              style={{ filter: 'drop-shadow(0 0 3px var(--bridge-light-color))' }}
            />
            <g stroke="var(--bridge-light-color)" strokeWidth="0.8" opacity="0.7" style={{ filter: 'drop-shadow(0 0 2px var(--bridge-light-color))' }}>
              <line x1="450" y1="160" x2="420" y2="380" />
              <line x1="450" y1="175" x2="395" y2="380" />
              <line x1="450" y1="190" x2="370" y2="380" />
              <line x1="450" y1="205" x2="345" y2="380" />
              <line x1="450" y1="220" x2="320" y2="380" />
              <line x1="450" y1="235" x2="295" y2="380" />
              <line x1="450" y1="250" x2="270" y2="380" />
              <line x1="450" y1="160" x2="480" y2="380" />
              <line x1="450" y1="175" x2="505" y2="380" />
              <line x1="450" y1="190" x2="530" y2="380" />
              <line x1="450" y1="205" x2="555" y2="380" />
              <line x1="450" y1="220" x2="580" y2="380" />
              <line x1="450" y1="235" x2="605" y2="380" />
              <line x1="450" y1="250" x2="630" y2="380" />
              <line x1="750" y1="160" x2="720" y2="380" />
              <line x1="750" y1="175" x2="695" y2="380" />
              <line x1="750" y1="190" x2="670" y2="380" />
              <line x1="750" y1="205" x2="645" y2="380" />
              <line x1="750" y1="220" x2="620" y2="380" />
              <line x1="750" y1="235" x2="595" y2="380" />
              <line x1="750" y1="250" x2="570" y2="380" />
              <line x1="750" y1="160" x2="780" y2="380" />
              <line x1="750" y1="175" x2="805" y2="380" />
              <line x1="750" y1="190" x2="830" y2="380" />
              <line x1="750" y1="205" x2="855" y2="380" />
              <line x1="750" y1="220" x2="880" y2="380" />
              <line x1="750" y1="235" x2="905" y2="380" />
              <line x1="750" y1="250" x2="930" y2="380" />
            </g>
            <circle cx="450" cy="150" r="2" fill="var(--bridge-light-color)" />
            <circle cx="750" cy="150" r="2" fill="var(--bridge-light-color)" />
          </g>
          <rect y="400" width="1200" height="200" fill="url(#waterGrad)" />
          <path className="wave-1" d="M -50 415 Q 150 408, 350 415 T 750 415 T 1150 415 T 1550 415 L 1550 600 L -50 600 Z" fill="url(#waterGrad)" opacity="0.8" />
          <path
            className="wave-1"
            d="M -50 420 Q 200 415, 450 420 T 950 420 T 1450 420"
            stroke="var(--celestial-color)"
            strokeWidth="0.8"
            fill="none"
            style={{ opacity: 'var(--water-ripple-opacity)', transition: 'stroke var(--transition-duration) ease-in-out' }}
          />
          <g fill="var(--palm-color)" style={{ transition: 'fill var(--transition-duration) ease-in-out' }}>
            <path d="M -10 400 Q 100 400, 180 408 L 180 420 L -10 420 Z" />
            <path d="M 30 403 Q 40 375, 10 360 Q 30 375, 40 403" />
            <path d="M 30 403 Q 50 380, 50 365 Q 45 385, 30 403" />
            <path d="M 30 403 Q 15 385, -5 375 Q 15 390, 30 403" />
            <path d="M 100 405 Q 115 370, 95 350 Q 105 375, 100 405" />
            <path d="M 100 405 Q 130 380, 135 360 Q 120 385, 100 405" />
            <path d="M 100 405 Q 80 385, 65 370 Q 85 390, 100 405" />
          </g>
          <g fill="var(--palm-color)" style={{ transition: 'fill var(--transition-duration) ease-in-out' }}>
            <path d="M 1020 408 Q 1100 400, 1210 400 L 1210 420 L 1020 420 Z" />
            <path d="M 1120 403 Q 1110 375, 1140 360 Q 1120 375, 1120 403" />
            <path d="M 1120 403 Q 1090 380, 1090 365 Q 1100 385, 1120 403" />
            <path d="M 1120 403 Q 1145 380, 1165 370 Q 1140 385, 1120 403" />
          </g>
          <g id="traditional-boat">
            <path d="M 820 460 Q 880 475, 940 460 Q 880 465, 820 460" fill="var(--boat-color)" style={{ transition: 'fill var(--transition-duration) ease-in-out' }} />
            <path d="M 865 461 Q 880 442, 895 461" fill="var(--boat-color)" style={{ transition: 'fill var(--transition-duration) ease-in-out' }} />
            <line x1="840" y1="462" x2="810" y2="475" stroke="var(--boat-color)" strokeWidth="1.5" style={{ transition: 'stroke var(--transition-duration) ease-in-out' }} />
            <path d="M 845 462 C 845 456, 850 452, 854 456 C 854 462, 848 462, 845 462 Z" fill="var(--boat-color)" style={{ transition: 'fill var(--transition-duration) ease-in-out' }} />
            <circle
              cx="880"
              cy="455"
              r="3.5"
              fill="#fef08a"
              style={{
                opacity: 'var(--boat-light-opacity)',
                filter: 'drop-shadow(0 0 6px #facc15)',
                transition: 'opacity var(--transition-duration) ease-in-out',
              }}
            />
            <ellipse
              cx="880"
              cy="466"
              rx="20"
              ry="4"
              fill="url(#lanternGlow)"
              style={{ opacity: 'var(--boat-light-opacity)', transition: 'opacity var(--transition-duration) ease-in-out' }}
            />
          </g>
          <g id="cai-rang-market">
            <g className="cai-rang-boat-1" style={{ transformBox: 'fill-box', transformOrigin: 'center' }}>
              <path d="M -25 0 Q 0 8, 25 0 Q 0 2, -25 0" fill="var(--boat-color)" />
              <path d="M -10 -1 Q 0 -11, 10 -1 Z" fill="var(--boat-color)" />
              <line x1="-16" y1="0" x2="-10" y2="-18" stroke="var(--boat-color)" strokeWidth="1.2" />
              <circle cx="-10" cy="-18" r="2.2" fill="#eab308" style={{ filter: 'drop-shadow(0 0 1px #facc15)' }} />
              <path d="M 12 0 L 14 -7 L 16 0 Z" fill="var(--boat-color)" />
              <path d="M 10 -7 L 18 -7 L 14 -11 Z" fill="var(--boat-color)" />
            </g>
            <g className="cai-rang-boat-2" style={{ transformBox: 'fill-box', transformOrigin: 'center' }}>
              <path d="M -18 0 Q 0 6, 18 0 Q 0 1, -18 0" fill="var(--boat-color)" />
              <path d="M -7 0 Q 0 -8, 7 0 Z" fill="var(--boat-color)" />
              <line x1="-12" y1="0" x2="-8" y2="-14" stroke="var(--boat-color)" strokeWidth="1" />
              <circle cx="-8" cy="-14" r="1.8" fill="#22c55e" />
              <path d="M 8 0 L 10 -5 L 12 0 Z" fill="var(--boat-color)" />
              <path d="M 7 -5 L 13 -5 L 10 -8 Z" fill="var(--boat-color)" />
            </g>
            <g className="cai-rang-boat-3" style={{ transformBox: 'fill-box', transformOrigin: 'center' }}>
              <path d="M -12 0 Q 0 4, 12 0 Z" fill="var(--boat-color)" />
              <path d="M -4 0 Q 0 -5, 4 0 Z" fill="var(--boat-color)" />
              <line x1="-8" y1="0" x2="-5" y2="-10" stroke="var(--boat-color)" strokeWidth="0.8" />
              <circle cx="-5" cy="-10" r="1.5" fill="#f97316" />
            </g>
            <g className="cai-rang-boat-4" style={{ transformBox: 'fill-box', transformOrigin: 'center' }}>
              <path d="M -20 0 Q 0 7, 20 0 Q 0 2, -20 0" fill="var(--boat-color)" />
              <path d="M -8 -1 Q 0 -10, 8 -1 Z" fill="var(--boat-color)" />
              <line x1="-13" y1="0" x2="-8" y2="-16" stroke="var(--boat-color)" strokeWidth="1.1" />
              <circle cx="-8" cy="-16" r="2" fill="#eab308" />
              <path d="M 10 0 L 12 -6 L 14 0 Z" fill="var(--boat-color)" />
              <path d="M 9 -6 L 15 -6 L 12 -9 Z" fill="var(--boat-color)" />
            </g>
          </g>
          <path className="wave-2" d="M -50 475 Q 200 465, 450 475 T 950 475 T 1450 475 L 1450 600 L -50 600 Z" fill="url(#waterGrad)" opacity="0.4" />
          <g fill="var(--boat-color)" style={{ transition: 'fill var(--transition-duration) ease-in-out' }}>
            <path d="M 320 490 Q 325 487, 330 490 Q 325 493, 320 490 Z" />
            <path d="M 323 489 Q 325 482, 327 489 Z" />
            <path d="M 520 530 Q 527 526, 534 530 Q 527 534, 520 530 Z" />
            <path d="M 720 500 Q 724 497, 728 500 Q 724 503, 720 500 Z" />
          </g>
        </svg>
      </div>
      <div className="backdrop-scrim fixed inset-0 pointer-events-none z-0" aria-hidden="true" />
    </>
  );
}
