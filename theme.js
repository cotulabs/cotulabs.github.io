const STORAGE_KEY = 'cotulabs-theme-mode';

const THEMES = {
    morning: {
        '--sky-start': '#fdba74',
        '--sky-end': '#f472b6',
        '--water-start': '#f43f5e',
        '--water-end': '#e11d48',
        '--glow-color-1': 'rgba(251, 146, 60, 0.15)',
        '--glow-color-2': 'rgba(244, 63, 94, 0.15)',
        '--celestial-color': '#ffedd5',
        '--celestial-shadow': 'rgba(251, 146, 60, 0.5)',
        '--sun-cx': 350,
        '--sun-cy': 310,
        '--sun-r': 40,
        '--sun-opacity': 1,
        '--moon-opacity': 0,
        '--moon-cx': 250,
        '--moon-cy': 200,
        '--star-opacity': 0,
        '--bridge-color': '#e9d3e0',
        '--bridge-light-opacity': 0,
        '--bridge-light-color': '#f472b6',
        '--palm-color': '#130a13',
        '--boat-color': '#0d060d',
        '--boat-light-opacity': 0,
        '--water-ripple-opacity': 0.2,
        '--text-primary': '#2d0e27',
        '--text-secondary': '#4a1d3d',
        '--text-muted': '#5c3d52',
        '--heading-color': '#2a0520',
        '--heading-shadow': 'rgba(251, 146, 60, 0.2)',
        '--accent-cyan': '#9a3412',
        '--accent-blue': '#9d174d',
        '--logo-border': 'rgba(243, 204, 138, 0.8)',
        '--logo-bg': '#ffffff',
        '--logo-glow': 'linear-gradient(135deg, rgba(243, 204, 138, 0.75), rgba(251, 146, 60, 0.55), rgba(244, 114, 182, 0.4))',
        '--pill-bg': 'rgba(255, 255, 255, 0.35)',
        '--pill-border': 'rgba(251, 146, 60, 0.3)',
        '--pill-text': '#2d1c2c',
        '--card-bg': 'rgba(255, 250, 245, 0.74)',
        '--card-border': 'rgba(154, 52, 18, 0.16)',
        '--card-hover-border': 'rgba(154, 52, 18, 0.4)',
        '--control-bg': 'rgba(255, 255, 255, 0.5)',
        '--control-border': 'rgba(154, 52, 18, 0.18)',
        '--control-active-bg': 'rgba(255, 237, 213, 0.95)',
        '--control-active-text': '#9a3412',
        '--control-text': '#5c3d52',
        '--control-hover-text': '#2a0520',
        '--ict-bg': 'rgba(251, 146, 60, 0.25)',
        '--ict-text': '#7c2d12',
        '--divider-color': 'rgba(45, 28, 44, 0.15)',
        '--status-bg': '#ffedd5',
        '--status-border': '#fdba74',
        '--status-text': '#9a3412',
        '--badge-gold-bg': 'rgba(154, 52, 18, 0.1)',
        '--badge-gold-border': 'rgba(154, 52, 18, 0.28)',
        '--badge-gold-text': '#7c2d12',
        '--notice-bg': 'rgba(255, 247, 237, 0.78)',
        '--notice-border': 'rgba(154, 52, 18, 0.28)',
        '--notice-text': '#7c2d12',
        '--input-bg': 'rgba(255, 255, 255, 0.72)',
        '--dialog-bg': '#fff7ed',
        '--cai-rang-opacity': 1
    },
    day: {
        '--sky-start': '#38bdf8',
        '--sky-end': '#e0f2fe',
        '--water-start': '#0284c7',
        '--water-end': '#bae6fd',
        '--glow-color-1': 'rgba(14, 165, 233, 0.12)',
        '--glow-color-2': 'rgba(56, 189, 248, 0.12)',
        '--celestial-color': '#fef08a',
        '--celestial-shadow': 'rgba(253, 224, 71, 0.4)',
        '--sun-cx': 700,
        '--sun-cy': 130,
        '--sun-r': 45,
        '--sun-opacity': 1,
        '--moon-opacity': 0,
        '--moon-cx': 250,
        '--moon-cy': 200,
        '--star-opacity': 0,
        '--bridge-color': '#cbd5e1',
        '--bridge-light-opacity': 0,
        '--bridge-light-color': '#38bdf8',
        '--palm-color': '#090d16',
        '--boat-color': '#030509',
        '--boat-light-opacity': 0,
        '--water-ripple-opacity': 0.1,
        '--text-primary': '#0a2643',
        '--text-secondary': '#1e3a5f',
        '--text-muted': '#334e68',
        '--heading-color': '#0a2643',
        '--heading-shadow': 'rgba(10, 38, 67, 0.08)',
        '--accent-cyan': '#0284a8',
        '--accent-blue': '#0a2643',
        '--logo-border': 'rgba(10, 38, 67, 0.18)',
        '--logo-bg': '#ffffff',
        '--logo-glow': 'linear-gradient(135deg, rgba(1, 182, 214, 0.45), rgba(10, 38, 67, 0.2), rgba(243, 204, 138, 0.45))',
        '--pill-bg': 'rgba(255, 255, 255, 0.5)',
        '--pill-border': 'rgba(10, 38, 67, 0.16)',
        '--pill-text': '#0a2643',
        '--card-bg': 'rgba(255, 255, 255, 0.8)',
        '--card-border': 'rgba(10, 38, 67, 0.14)',
        '--card-hover-border': 'rgba(1, 182, 214, 0.55)',
        '--control-bg': 'rgba(255, 255, 255, 0.65)',
        '--control-border': 'rgba(10, 38, 67, 0.16)',
        '--control-active-bg': '#0a2643',
        '--control-active-text': '#f8fafc',
        '--control-text': '#334e68',
        '--control-hover-text': '#0a2643',
        '--ict-bg': 'rgba(10, 38, 67, 0.08)',
        '--ict-text': '#1e3a5f',
        '--divider-color': 'rgba(10, 38, 67, 0.12)',
        '--status-bg': 'rgba(1, 182, 214, 0.12)',
        '--status-border': 'rgba(1, 182, 214, 0.35)',
        '--status-text': '#0284a8',
        '--badge-gold-bg': 'rgba(243, 204, 138, 0.38)',
        '--badge-gold-border': 'rgba(180, 120, 30, 0.35)',
        '--badge-gold-text': '#6b4208',
        '--notice-bg': 'rgba(255, 255, 255, 0.72)',
        '--notice-border': 'rgba(1, 182, 214, 0.35)',
        '--notice-text': '#0a2643',
        '--input-bg': 'rgba(255, 255, 255, 0.85)',
        '--dialog-bg': '#f8fafc',
        '--cai-rang-opacity': 0
    },
    sunset: {
        '--sky-start': '#4c1d95',
        '--sky-end': '#f43f5e',
        '--water-start': '#881337',
        '--water-end': '#be123c',
        '--glow-color-1': 'rgba(219, 39, 119, 0.2)',
        '--glow-color-2': 'rgba(124, 58, 237, 0.2)',
        '--celestial-color': '#ffe4e6',
        '--celestial-shadow': 'rgba(244, 63, 94, 0.6)',
        '--sun-cx': 920,
        '--sun-cy': 320,
        '--sun-r': 45,
        '--sun-opacity': 1,
        '--moon-opacity': 0,
        '--moon-cx': 250,
        '--moon-cy': 200,
        '--star-opacity': 0,
        '--bridge-color': '#1f0824',
        '--bridge-light-opacity': 0.5,
        '--bridge-light-color': '#fda4af',
        '--palm-color': '#120417',
        '--boat-color': '#0a010d',
        '--boat-light-opacity': 0.5,
        '--water-ripple-opacity': 0.25,
        '--text-primary': '#fff1f2',
        '--text-secondary': '#ffe4e6',
        '--text-muted': '#e2e8f0',
        '--heading-color': '#ffffff',
        '--heading-shadow': 'rgba(244, 63, 94, 0.4)',
        '--accent-cyan': '#fef08a',
        '--accent-blue': '#fda4af',
        '--logo-border': 'rgba(243, 204, 138, 0.55)',
        '--logo-bg': '#ffffff',
        '--logo-glow': 'linear-gradient(135deg, rgba(243, 204, 138, 0.55), rgba(244, 63, 94, 0.5), rgba(1, 182, 214, 0.4))',
        '--pill-bg': 'rgba(15, 23, 42, 0.4)',
        '--pill-border': 'rgba(244, 63, 94, 0.2)',
        '--pill-text': '#f1f5f9',
        '--card-bg': 'rgba(30, 10, 36, 0.66)',
        '--card-border': 'rgba(253, 164, 175, 0.24)',
        '--card-hover-border': 'rgba(254, 240, 138, 0.55)',
        '--control-bg': 'rgba(15, 23, 42, 0.48)',
        '--control-border': 'rgba(244, 63, 94, 0.26)',
        '--control-active-bg': 'rgba(136, 19, 55, 0.85)',
        '--control-active-text': '#fef08a',
        '--control-text': '#f1f5f9',
        '--control-hover-text': '#ffffff',
        '--ict-bg': 'rgba(244, 63, 94, 0.2)',
        '--ict-text': '#ffe4e6',
        '--divider-color': 'rgba(255, 255, 255, 0.14)',
        '--status-bg': 'rgba(254, 240, 138, 0.16)',
        '--status-border': 'rgba(254, 240, 138, 0.4)',
        '--status-text': '#fef08a',
        '--badge-gold-bg': 'rgba(254, 240, 138, 0.16)',
        '--badge-gold-border': 'rgba(254, 240, 138, 0.45)',
        '--badge-gold-text': '#fef08a',
        '--notice-bg': 'rgba(30, 10, 36, 0.58)',
        '--notice-border': 'rgba(254, 240, 138, 0.35)',
        '--notice-text': '#fef9c3',
        '--input-bg': 'rgba(15, 5, 20, 0.5)',
        '--dialog-bg': '#240b2c',
        '--cai-rang-opacity': 0
    },
    night: {
        '--sky-start': '#020617',
        '--sky-end': '#0f172a',
        '--water-start': '#020617',
        '--water-end': '#0c1524',
        '--glow-color-1': 'rgba(6, 182, 212, 0.08)',
        '--glow-color-2': 'rgba(59, 130, 246, 0.08)',
        '--celestial-color': '#f8fafc',
        '--celestial-shadow': 'rgba(248, 250, 252, 0.25)',
        '--sun-cx': 700,
        '--sun-cy': 130,
        '--sun-r': 45,
        '--sun-opacity': 0,
        '--moon-opacity': 1,
        '--moon-cx': 250,
        '--moon-cy': 100,
        '--star-opacity': 1,
        '--bridge-color': '#070b13',
        '--bridge-light-opacity': 1,
        '--bridge-light-color': '#d8b4fe',
        '--palm-color': '#030508',
        '--boat-color': '#010204',
        '--boat-light-opacity': 1,
        '--water-ripple-opacity': 0.15,
        '--text-primary': '#f8fafc',
        '--text-secondary': '#94a3b8',
        '--text-muted': '#94a3b8',
        '--heading-color': '#ffffff',
        '--heading-shadow': 'rgba(1, 182, 214, 0.3)',
        '--accent-cyan': '#6adeeb',
        '--accent-blue': '#01b6d6',
        '--logo-border': 'rgba(1, 182, 214, 0.45)',
        '--logo-bg': '#ffffff',
        '--logo-glow': 'linear-gradient(135deg, rgba(1, 182, 214, 0.6), rgba(106, 222, 235, 0.5), rgba(243, 204, 138, 0.45))',
        '--pill-bg': 'rgba(15, 23, 42, 0.6)',
        '--pill-border': 'rgba(30, 41, 59, 0.8)',
        '--pill-text': '#cbd5e1',
        '--card-bg': 'rgba(15, 23, 42, 0.7)',
        '--card-border': 'rgba(51, 65, 85, 0.65)',
        '--card-hover-border': 'rgba(106, 222, 235, 0.5)',
        '--control-bg': 'rgba(15, 23, 42, 0.65)',
        '--control-border': 'rgba(30, 41, 59, 0.85)',
        '--control-active-bg': 'rgba(30, 41, 59, 0.95)',
        '--control-active-text': '#6adeeb',
        '--control-text': '#94a3b8',
        '--control-hover-text': '#f8fafc',
        '--ict-bg': '#1e293b',
        '--ict-text': '#94a3b8',
        '--divider-color': 'rgba(148, 163, 184, 0.16)',
        '--status-bg': 'rgba(1, 182, 214, 0.12)',
        '--status-border': 'rgba(106, 222, 235, 0.35)',
        '--status-text': '#6adeeb',
        '--badge-gold-bg': 'rgba(243, 204, 138, 0.14)',
        '--badge-gold-border': 'rgba(243, 204, 138, 0.45)',
        '--badge-gold-text': '#f3cc8a',
        '--notice-bg': 'rgba(243, 204, 138, 0.08)',
        '--notice-border': 'rgba(243, 204, 138, 0.32)',
        '--notice-text': '#f8e4be',
        '--input-bg': 'rgba(2, 6, 23, 0.55)',
        '--dialog-bg': '#0f172a',
        '--cai-rang-opacity': 0
    }
};

function escapeHtml(value) {
    return String(value ?? '').replace(/[&<>"']/g, char => ({
        '&': '&amp;',
        '<': '&lt;',
        '>': '&gt;',
        '"': '&quot;',
        "'": '&#39;'
    }[char]));
}

function getBackdropMarkup() {
    return `
    <div class="glow-1 fixed top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] blur-[120px] rounded-full pointer-events-none z-0"></div>
    <div class="glow-2 fixed bottom-1/4 left-1/2 -translate-x-1/2 translate-y-1/2 w-[400px] h-[400px] blur-[100px] rounded-full pointer-events-none z-0"></div>
    <div class="backdrop-scene fixed inset-0 pointer-events-none select-none z-0 overflow-hidden" aria-hidden="true">
      <svg class="w-full h-full object-cover" viewBox="0 0 1200 600" preserveAspectRatio="xMidYMax slice" xmlns="http://www.w3.org/2000/svg">
        <defs>
          <linearGradient id="skyGrad" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stop-color="var(--sky-start)" style="transition: stop-color var(--transition-duration) ease-in-out;" />
            <stop offset="100%" stop-color="var(--sky-end)" style="transition: stop-color var(--transition-duration) ease-in-out;" />
          </linearGradient>
          <linearGradient id="waterGrad" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stop-color="var(--water-start)" style="transition: stop-color var(--transition-duration) ease-in-out;" />
            <stop offset="100%" stop-color="var(--water-end)" style="transition: stop-color var(--transition-duration) ease-in-out;" />
          </linearGradient>
          <radialGradient id="lanternGlow" cx="50%" cy="0%" r="100%">
            <stop offset="0%" stop-color="#fef08a" stop-opacity="0.6" />
            <stop offset="50%" stop-color="#eab308" stop-opacity="0.2" />
            <stop offset="100%" stop-color="#eab308" stop-opacity="0" />
          </radialGradient>
        </defs>
        <rect width="1200" height="400" fill="url(#skyGrad)" />
        <g id="stars" style="opacity: var(--star-opacity); transition: opacity var(--transition-duration) ease-in-out;">
          <circle class="star star-fast" cx="150" cy="80" r="1.5" fill="#fff" />
          <circle class="star star-slow" cx="280" cy="120" r="1" fill="#fff" />
          <circle class="star star-medium" cx="420" cy="60" r="2" fill="#fff" />
          <circle class="star star-fast" cx="600" cy="100" r="1" fill="#fff" />
          <circle class="star star-slow" cx="750" cy="70" r="1.5" fill="#fff" />
          <circle class="star star-medium" cx="900" cy="140" r="1" fill="#fff" />
          <circle class="star star-fast" cx="1050" cy="90" r="2" fill="#fff" />
          <circle class="star star-slow" cx="1120" cy="110" r="1.2" fill="#fff" />
          <circle class="star star-medium" cx="50" cy="150" r="1.5" fill="#fff" />
        </g>
        <circle id="sun" cx="var(--sun-cx)" cy="var(--sun-cy)" r="var(--sun-r)" fill="var(--celestial-color)"
                style="opacity: var(--sun-opacity); filter: drop-shadow(0 0 25px var(--celestial-shadow)); transition: all var(--transition-duration) ease-in-out;" />
        <path id="moon" d="M0,0 a36,36 0 0,0 50,50 a45,45 0 0,1 -50,-50" fill="var(--celestial-color)"
              transform="translate(250, 100)"
              style="opacity: var(--moon-opacity); filter: drop-shadow(0 0 15px var(--celestial-shadow)); transition: opacity var(--transition-duration) ease-in-out;" />
        <g id="can-tho-bridge" style="transition: fill var(--transition-duration) ease-in-out;">
          <rect x="198" y="380" width="4" height="23" fill="var(--bridge-color)" />
          <rect x="298" y="380" width="4" height="21" fill="var(--bridge-color)" />
          <rect x="898" y="380" width="4" height="21" fill="var(--bridge-color)" />
          <rect x="998" y="380" width="4" height="23" fill="var(--bridge-color)" />
          <path d="M 432 430 L 444 350 L 447 260 L 447 150 L 453 150 L 453 260 L 456 350 L 468 430 L 460 430 L 451 350 Q 450 340 449 350 L 440 430 Z" fill="var(--bridge-color)" />
          <path d="M 732 430 L 744 350 L 747 260 L 747 150 L 753 150 L 753 260 L 756 350 L 768 430 L 760 430 L 751 350 Q 750 340 749 350 L 740 430 Z" fill="var(--bridge-color)" />
          <rect x="50" y="378" width="1100" height="4" fill="var(--bridge-color)" />
          <g stroke="var(--bridge-color)" stroke-width="0.5" opacity="0.4">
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
        <g style="opacity: var(--bridge-light-opacity); transition: opacity var(--transition-duration) ease-in-out;">
          <line x1="50" y1="378" x2="1150" y2="378" stroke="var(--bridge-light-color)" stroke-width="1.5" style="filter: drop-shadow(0 0 3px var(--bridge-light-color));" />
          <g stroke="var(--bridge-light-color)" stroke-width="0.8" opacity="0.7" style="filter: drop-shadow(0 0 2px var(--bridge-light-color));">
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
        <path class="wave-1" d="M -50 415 Q 150 408, 350 415 T 750 415 T 1150 415 T 1550 415 L 1550 600 L -50 600 Z" fill="url(#waterGrad)" opacity="0.8" />
        <path class="wave-1" d="M -50 420 Q 200 415, 450 420 T 950 420 T 1450 420" stroke="var(--celestial-color)" stroke-width="0.8" fill="none" style="opacity: var(--water-ripple-opacity); transition: stroke var(--transition-duration) ease-in-out;" />
        <g fill="var(--palm-color)" style="transition: fill var(--transition-duration) ease-in-out;">
          <path d="M -10 400 Q 100 400, 180 408 L 180 420 L -10 420 Z" />
          <path d="M 30 403 Q 40 375, 10 360 Q 30 375, 40 403" />
          <path d="M 30 403 Q 50 380, 50 365 Q 45 385, 30 403" />
          <path d="M 30 403 Q 15 385, -5 375 Q 15 390, 30 403" />
          <path d="M 100 405 Q 115 370, 95 350 Q 105 375, 100 405" />
          <path d="M 100 405 Q 130 380, 135 360 Q 120 385, 100 405" />
          <path d="M 100 405 Q 80 385, 65 370 Q 85 390, 100 405" />
        </g>
        <g fill="var(--palm-color)" style="transition: fill var(--transition-duration) ease-in-out;">
          <path d="M 1020 408 Q 1100 400, 1210 400 L 1210 420 L 1020 420 Z" />
          <path d="M 1120 403 Q 1110 375, 1140 360 Q 1120 375, 1120 403" />
          <path d="M 1120 403 Q 1090 380, 1090 365 Q 1100 385, 1120 403" />
          <path d="M 1120 403 Q 1145 380, 1165 370 Q 1140 385, 1120 403" />
        </g>
        <g id="traditional-boat">
          <path d="M 820 460 Q 880 475, 940 460 Q 880 465, 820 460" fill="var(--boat-color)" style="transition: fill var(--transition-duration) ease-in-out;" />
          <path d="M 865 461 Q 880 442, 895 461" fill="var(--boat-color)" style="transition: fill var(--transition-duration) ease-in-out;" />
          <line x1="840" y1="462" x2="810" y2="475" stroke="var(--boat-color)" stroke-width="1.5" style="transition: stroke var(--transition-duration) ease-in-out;" />
          <path d="M 845 462 C 845 456, 850 452, 854 456 C 854 462, 848 462, 845 462 Z" fill="var(--boat-color)" style="transition: fill var(--transition-duration) ease-in-out;" />
          <circle cx="880" cy="455" r="3.5" fill="#fef08a" style="opacity: var(--boat-light-opacity); filter: drop-shadow(0 0 6px #facc15); transition: opacity var(--transition-duration) ease-in-out;" />
          <ellipse cx="880" cy="466" rx="20" ry="4" fill="url(#lanternGlow)" style="opacity: var(--boat-light-opacity); transition: opacity var(--transition-duration) ease-in-out;" />
        </g>
        <g id="cai-rang-market">
          <g class="cai-rang-boat-1" style="transform-box: fill-box; transform-origin: center;">
            <path d="M -25 0 Q 0 8, 25 0 Q 0 2, -25 0" fill="var(--boat-color)" />
            <path d="M -10 -1 Q 0 -11, 10 -1 Z" fill="var(--boat-color)" />
            <line x1="-16" y1="0" x2="-10" y2="-18" stroke="var(--boat-color)" stroke-width="1.2" />
            <circle cx="-10" cy="-18" r="2.2" fill="#eab308" style="filter: drop-shadow(0 0 1px #facc15);" />
            <path d="M 12 0 L 14 -7 L 16 0 Z" fill="var(--boat-color)" />
            <path d="M 10 -7 L 18 -7 L 14 -11 Z" fill="var(--boat-color)" />
          </g>
          <g class="cai-rang-boat-2" style="transform-box: fill-box; transform-origin: center;">
            <path d="M -18 0 Q 0 6, 18 0 Q 0 1, -18 0" fill="var(--boat-color)" />
            <path d="M -7 0 Q 0 -8, 7 0 Z" fill="var(--boat-color)" />
            <line x1="-12" y1="0" x2="-8" y2="-14" stroke="var(--boat-color)" stroke-width="1" />
            <circle cx="-8" cy="-14" r="1.8" fill="#22c55e" />
            <path d="M 8 0 L 10 -5 L 12 0 Z" fill="var(--boat-color)" />
            <path d="M 7 -5 L 13 -5 L 10 -8 Z" fill="var(--boat-color)" />
          </g>
          <g class="cai-rang-boat-3" style="transform-box: fill-box; transform-origin: center;">
            <path d="M -12 0 Q 0 4, 12 0 Z" fill="var(--boat-color)" />
            <path d="M -4 0 Q 0 -5, 4 0 Z" fill="var(--boat-color)" />
            <line x1="-8" y1="0" x2="-5" y2="-10" stroke="var(--boat-color)" stroke-width="0.8" />
            <circle cx="-5" cy="-10" r="1.5" fill="#f97316" />
          </g>
          <g class="cai-rang-boat-4" style="transform-box: fill-box; transform-origin: center;">
            <path d="M -20 0 Q 0 7, 20 0 Q 0 2, -20 0" fill="var(--boat-color)" />
            <path d="M -8 -1 Q 0 -10, 8 -1 Z" fill="var(--boat-color)" />
            <line x1="-13" y1="0" x2="-8" y2="-16" stroke="var(--boat-color)" stroke-width="1.1" />
            <circle cx="-8" cy="-16" r="2" fill="#eab308" />
            <path d="M 10 0 L 12 -6 L 14 0 Z" fill="var(--boat-color)" />
            <path d="M 9 -6 L 15 -6 L 12 -9 Z" fill="var(--boat-color)" />
          </g>
        </g>
        <path class="wave-2" d="M -50 475 Q 200 465, 450 475 T 950 475 T 1450 475 L 1450 600 L -50 600 Z" fill="url(#waterGrad)" opacity="0.4" />
        <g fill="var(--boat-color)" style="transition: fill var(--transition-duration) ease-in-out;">
          <path d="M 320 490 Q 325 487, 330 490 Q 325 493, 320 490 Z" />
          <path d="M 323 489 Q 325 482, 327 489 Z" />
          <path d="M 520 530 Q 527 526, 534 530 Q 527 534, 520 530 Z" />
          <path d="M 720 500 Q 724 497, 728 500 Q 724 503, 720 500 Z" />
        </g>
      </svg>
    </div>
    <div class="backdrop-scrim fixed inset-0 pointer-events-none z-0" aria-hidden="true"></div>`;
}

function getHeaderMarkup(activePage) {
    const links = [
        { id: 'home', label: 'Home', href: 'index.html' },
        { id: 'publications', label: 'Publications', href: 'publications.html' },
        { id: 'members', label: 'Members', href: 'members.html' }
    ];

    const navItems = links.map(link => {
        const current = link.id === activePage ? ' aria-current="page"' : '';
        return `<li><a href="${link.href}"${current} class="nav-link inline-flex items-center px-3 py-1.5 rounded-full text-xs sm:text-sm font-medium whitespace-nowrap">${link.label}</a></li>`;
    }).join('');

    return `
    <a href="#main-content" class="skip-link">Skip to main content</a>
    <header class="relative z-40 w-full max-w-6xl mx-auto px-4 sm:px-6 pt-4 pb-2 flex flex-wrap items-center justify-between gap-3">
        <nav aria-label="Main navigation" class="glass-bar flex items-center gap-1 p-1 rounded-full">
            <a href="index.html" class="flex items-center gap-2 pl-1 pr-2 py-0.5 rounded-full" aria-label="CoTuLabs Home">
                <img src="logo.png" alt="CoTuLabs" class="logo-img w-7 h-7 rounded-full object-contain border">
                <span class="hidden md:inline text-sm font-extrabold tracking-tight heading pr-1">CoTuLabs</span>
            </a>
            <ul class="flex items-center gap-0.5">
                ${navItems}
            </ul>
        </nav>

        <div role="group" aria-label="Time of day theme" class="glass-bar flex items-center gap-1 p-1 rounded-full text-xs">
            <button type="button" onclick="setTimeMode('auto')" id="btn-auto" aria-pressed="true" aria-label="Auto theme" class="theme-btn px-2.5 py-1.5 rounded-full font-medium flex items-center gap-1">
                <svg class="w-3.5 h-3.5" aria-hidden="true" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round">
                    <path d="M21.5 2v6h-6M21.34 15.57a10 10 0 1 1-.57-8.38l.73-.73" />
                </svg>
                <span class="hidden sm:inline">Auto</span>
            </button>
            <button type="button" onclick="setTimeMode('morning')" id="btn-morning" aria-pressed="false" aria-label="Morning theme" class="theme-btn px-2.5 py-1.5 rounded-full font-medium flex items-center gap-1">
                <svg class="w-3.5 h-3.5" aria-hidden="true" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round">
                    <path d="M12 2v3M5.22 5.22l2.12 2.12M16.66 7.34l2.12-2.12M22 12h-3M5 12H2M12 17a5 5 0 0 0 5-5H7a5 5 0 0 0 5 5zM17 17H7M20 21H4" />
                </svg>
                <span class="hidden sm:inline">Morning</span>
            </button>
            <button type="button" onclick="setTimeMode('day')" id="btn-day" aria-pressed="false" aria-label="Day theme" class="theme-btn px-2.5 py-1.5 rounded-full font-medium flex items-center gap-1">
                <svg class="w-3.5 h-3.5" aria-hidden="true" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round">
                    <circle cx="12" cy="12" r="4" />
                    <path d="M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M6.34 17.66l-1.41 1.41M19.07 4.93l-1.41 1.41" />
                </svg>
                <span class="hidden sm:inline">Day</span>
            </button>
            <button type="button" onclick="setTimeMode('sunset')" id="btn-sunset" aria-pressed="false" aria-label="Sunset theme" class="theme-btn px-2.5 py-1.5 rounded-full font-medium flex items-center gap-1">
                <svg class="w-3.5 h-3.5" aria-hidden="true" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round">
                    <path d="M12 2v8M5.22 10.22l1.42 1.42M17.36 11.64l1.42-1.42M22 18h-12M2 18h4" />
                    <path d="M16 18a4 4 0 0 0-8 0" />
                    <path d="M20 21H4" />
                </svg>
                <span class="hidden sm:inline">Sunset</span>
            </button>
            <button type="button" onclick="setTimeMode('night')" id="btn-night" aria-pressed="false" aria-label="Night theme" class="theme-btn px-2.5 py-1.5 rounded-full font-medium flex items-center gap-1">
                <svg class="w-3.5 h-3.5" aria-hidden="true" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round">
                    <path d="M12 3a6 6 0 0 0 9 9 9 9 0 1 1-9-9Z" />
                </svg>
                <span class="hidden sm:inline">Night</span>
            </button>
        </div>
    </header>`;
}

let currentMode = 'auto';
let lastAppliedTheme = null;

function applyTheme(themeName) {
    if (lastAppliedTheme === themeName) return;
    lastAppliedTheme = themeName;
    const root = document.documentElement;
    const theme = THEMES[themeName] || THEMES.night;
    for (const [key, val] of Object.entries(theme)) {
        root.style.setProperty(key, val);
    }

    const sun = document.getElementById('sun');
    const moon = document.getElementById('moon');
    if (sun) {
        sun.setAttribute('cx', theme['--sun-cx']);
        sun.setAttribute('cy', theme['--sun-cy']);
        sun.setAttribute('r', theme['--sun-r']);
        sun.style.opacity = theme['--sun-opacity'];
    }
    if (moon) {
        moon.setAttribute('transform', `translate(${theme['--moon-cx']}, ${theme['--moon-cy']})`);
        moon.style.opacity = theme['--moon-opacity'];
    }
}

function getAutoTheme(hour) {
    if (hour >= 5 && hour < 8) return 'morning';
    if (hour >= 8 && hour < 17) return 'day';
    if (hour >= 17 && hour < 19) return 'sunset';
    return 'night';
}

function updateVNTime() {
    const date = new Date();
    const formatter = new Intl.DateTimeFormat('en-US', {
        timeZone: 'Asia/Ho_Chi_Minh',
        hour: '2-digit',
        minute: '2-digit',
        second: '2-digit',
        hour12: false
    });
    const timeStr = formatter.format(date);
    const clockEl = document.getElementById('vn-time');
    if (clockEl) {
        clockEl.textContent = timeStr;
    }

    const [hStr, mStr, sStr] = timeStr.split(':');
    const hour = parseInt(hStr, 10);
    const minute = parseInt(mStr, 10);
    const second = parseInt(sStr, 10);

    if (currentMode === 'auto') {
        applyTheme(getAutoTheme(hour));

        const t = hour + minute / 60 + second / 3600;
        const sun = document.getElementById('sun');
        const moon = document.getElementById('moon');

        if (t >= 5 && t <= 19) {
            const f = (t - 5) / 14;
            const sunCx = 150 + f * 900;
            const sunCy = 80 + 250 * Math.pow(2 * f - 1, 2);
            let sunOpacity = 1;
            if (f < 0.05) sunOpacity = f / 0.05;
            else if (f > 0.95) sunOpacity = (1 - f) / 0.05;

            if (sun) {
                sun.setAttribute('cx', sunCx);
                sun.setAttribute('cy', sunCy);
                sun.style.opacity = sunOpacity;
            }
            if (moon) {
                moon.style.opacity = 0;
            }
            document.documentElement.style.setProperty('--star-opacity', 0);
        } else {
            let tOffset = t - 19;
            if (tOffset < 0) tOffset += 24;
            const fMoon = tOffset / 10;
            const moonCx = 150 + fMoon * 900;
            const moonCy = 80 + 250 * Math.pow(2 * fMoon - 1, 2);
            let moonOpacity = 1;
            if (fMoon < 0.05) moonOpacity = fMoon / 0.05;
            else if (fMoon > 0.95) moonOpacity = (1 - fMoon) / 0.05;

            if (moon) {
                moon.setAttribute('transform', `translate(${moonCx}, ${moonCy})`);
                moon.style.opacity = moonOpacity;
            }
            if (sun) {
                sun.style.opacity = 0;
            }
            let starOpacity = 1;
            if (fMoon < 0.1) starOpacity = fMoon / 0.1;
            else if (fMoon > 0.9) starOpacity = (1 - fMoon) / 0.1;
            document.documentElement.style.setProperty('--star-opacity', starOpacity);
        }
    }
}

function setTimeMode(mode) {
    const validModes = ['auto', 'morning', 'day', 'sunset', 'night'];
    if (!validModes.includes(mode)) mode = 'auto';
    currentMode = mode;

    try {
        localStorage.setItem(STORAGE_KEY, mode);
    } catch (_) {
    }

    validModes.forEach(m => {
        const btn = document.getElementById(`btn-${m}`);
        if (btn) {
            btn.setAttribute('aria-pressed', m === mode ? 'true' : 'false');
        }
    });

    if (mode === 'auto') {
        lastAppliedTheme = null;
        updateVNTime();
    } else {
        applyTheme(mode);
    }
}

function initCoTuLabsPage(activePage) {
    document.body.classList.toggle('is-subpage', activePage !== 'home');

    const backdropMount = document.getElementById('backdrop-mount');
    if (backdropMount) {
        backdropMount.innerHTML = getBackdropMarkup();
    }

    const headerMount = document.getElementById('header-mount');
    if (headerMount) {
        headerMount.innerHTML = getHeaderMarkup(activePage);
    }

    let savedMode = 'auto';
    try {
        savedMode = localStorage.getItem(STORAGE_KEY) || 'auto';
    } catch (_) {
    }

    setTimeMode(savedMode);
    if (savedMode !== 'auto') {
        updateVNTime();
    }
    setInterval(updateVNTime, 1000);
}
