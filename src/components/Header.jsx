import { Link, NavLink } from 'react-router-dom';
import { useTheme } from '../context/ThemeContext';

const NAV_LINKS = [
  { to: '/', label: 'Home', end: true },
  { to: '/news', label: 'News' },
  { to: '/publications', label: 'Publications' },
  { to: '/members', label: 'Members' },
];

const THEME_BUTTONS = [
  {
    id: 'auto',
    label: 'Auto',
    aria: 'Auto theme',
    icon: <path d="M21.5 2v6h-6M21.34 15.57a10 10 0 1 1-.57-8.38l.73-.73" />,
  },
  {
    id: 'morning',
    label: 'Morning',
    aria: 'Morning theme',
    icon: <path d="M12 2v3M5.22 5.22l2.12 2.12M16.66 7.34l2.12-2.12M22 12h-3M5 12H2M12 17a5 5 0 0 0 5-5H7a5 5 0 0 0 5 5zM17 17H7M20 21H4" />,
  },
  {
    id: 'day',
    label: 'Day',
    aria: 'Day theme',
    icon: (
      <>
        <circle cx="12" cy="12" r="4" />
        <path d="M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M6.34 17.66l-1.41 1.41M19.07 4.93l-1.41 1.41" />
      </>
    ),
  },
  {
    id: 'sunset',
    label: 'Sunset',
    aria: 'Sunset theme',
    icon: (
      <>
        <path d="M12 2v8M5.22 10.22l1.42 1.42M17.36 11.64l1.42-1.42M22 18h-12M2 18h4" />
        <path d="M16 18a4 4 0 0 0-8 0" />
        <path d="M20 21H4" />
      </>
    ),
  },
  {
    id: 'night',
    label: 'Night',
    aria: 'Night theme',
    icon: <path d="M12 3a6 6 0 0 0 9 9 9 9 0 1 1-9-9Z" />,
  },
];

export default function Header() {
  const { mode, setTimeMode } = useTheme();

  return (
    <>
      <a href="#main-content" className="skip-link">
        Skip to main content
      </a>
      <header className="relative z-40 w-full max-w-6xl mx-auto px-4 sm:px-6 pt-4 pb-2 flex flex-wrap items-center justify-between gap-3">
        <nav aria-label="Main navigation" className="glass-bar flex items-center gap-1 p-1 rounded-full">
          <Link to="/" className="flex items-center gap-2 pl-1 pr-2 py-0.5 rounded-full" aria-label="CoTuLabs Home">
            <img src="/logo.png" alt="CoTuLabs" className="logo-img w-7 h-7 rounded-full object-contain border" />
            <span className="hidden md:inline text-sm font-extrabold tracking-tight heading pr-1">CoTuLabs</span>
          </Link>
          <ul className="flex items-center gap-0.5">
            {NAV_LINKS.map((link) => (
              <li key={link.to}>
                <NavLink
                  to={link.to}
                  end={link.end}
                  className="nav-link inline-flex items-center px-3 py-1.5 rounded-full text-xs sm:text-sm font-medium whitespace-nowrap"
                >
                  {link.label}
                </NavLink>
              </li>
            ))}
          </ul>
        </nav>

        <div role="group" aria-label="Time of day theme" className="glass-bar flex items-center gap-1 p-1 rounded-full text-xs">
          {THEME_BUTTONS.map((btn) => (
            <button
              key={btn.id}
              type="button"
              onClick={() => setTimeMode(btn.id)}
              aria-pressed={mode === btn.id}
              aria-label={btn.aria}
              className="theme-btn px-2.5 py-1.5 rounded-full font-medium flex items-center gap-1 cursor-pointer"
            >
              <svg className="w-3.5 h-3.5" aria-hidden="true" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                {btn.icon}
              </svg>
              <span className="hidden sm:inline">{btn.label}</span>
            </button>
          ))}
        </div>
      </header>
    </>
  );
}
