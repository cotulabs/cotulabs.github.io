import { createContext, useContext, useEffect, useRef, useState } from 'react';

const STORAGE_KEY = 'cotulabs-theme-mode';
const VALID_MODES = ['auto', 'morning', 'day', 'sunset', 'night'];

export const THEMES = {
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
    '--input-bg': 'rgba(255, 255, 255, 0.72)',
    '--dialog-bg': '#fff7ed',
    '--cai-rang-opacity': 1,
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
    '--input-bg': 'rgba(255, 255, 255, 0.85)',
    '--dialog-bg': '#f8fafc',
    '--cai-rang-opacity': 0,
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
    '--input-bg': 'rgba(15, 5, 20, 0.5)',
    '--dialog-bg': '#240b2c',
    '--cai-rang-opacity': 0,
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
    '--input-bg': 'rgba(2, 6, 23, 0.55)',
    '--dialog-bg': '#0f172a',
    '--cai-rang-opacity': 0,
  },
};

const ThemeContext = createContext(null);

function getAutoTheme(hour) {
  if (hour >= 5 && hour < 8) return 'morning';
  if (hour >= 8 && hour < 17) return 'day';
  if (hour >= 17 && hour < 19) return 'sunset';
  return 'night';
}

function getVNTimeParts() {
  const formatter = new Intl.DateTimeFormat('en-US', {
    timeZone: 'Asia/Ho_Chi_Minh',
    hour: '2-digit',
    minute: '2-digit',
    second: '2-digit',
    hour12: false,
  });
  const timeStr = formatter.format(new Date());
  const [hStr, mStr, sStr] = timeStr.split(':');
  return {
    timeStr,
    hour: parseInt(hStr, 10),
    minute: parseInt(mStr, 10),
    second: parseInt(sStr, 10),
  };
}

export function ThemeProvider({ children }) {
  const [mode, setModeState] = useState(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      return VALID_MODES.includes(saved) ? saved : 'auto';
    } catch {
      return 'auto';
    }
  });
  const [vnTime, setVnTime] = useState(() => getVNTimeParts().timeStr);
  const lastThemeRef = useRef(null);

  const applyThemeVars = (themeName) => {
    if (lastThemeRef.current === themeName) return;
    lastThemeRef.current = themeName;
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
  };

  const setTimeMode = (nextMode) => {
    const valid = VALID_MODES.includes(nextMode) ? nextMode : 'auto';
    try {
      localStorage.setItem(STORAGE_KEY, valid);
    } catch {
    }
    if (valid === 'auto') {
      lastThemeRef.current = null;
    }
    setModeState(valid);
  };

  useEffect(() => {
    const tick = () => {
      const { timeStr, hour, minute, second } = getVNTimeParts();
      setVnTime(timeStr);

      if (mode === 'auto') {
        applyThemeVars(getAutoTheme(hour));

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
      } else {
        applyThemeVars(mode);
      }
    };

    tick();
    const id = setInterval(tick, 1000);
    return () => clearInterval(id);
  }, [mode]);

  return (
    <ThemeContext.Provider value={{ mode, setTimeMode, vnTime }}>
      {children}
    </ThemeContext.Provider>
  );
}

export function useTheme() {
  return useContext(ThemeContext);
}
