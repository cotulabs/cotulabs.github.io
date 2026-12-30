import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { useTheme } from '../context/ThemeContext';

function normalizeInternalLink(link) {
  if (!link) return null;
  if (/^https?:\/\//.test(link)) return { external: true, href: link };
  const cleaned = link.replace(/^\//, '').replace(/\.html$/, '');
  if (cleaned === 'index' || cleaned === '') return { external: false, to: '/' };
  return { external: false, to: `/${cleaned}` };
}

export default function HomePage() {
  const { vnTime } = useTheme();
  const [newsItems, setNewsItems] = useState([]);
  const [newsIdx, setNewsIdx] = useState(0);
  const [fading, setFading] = useState(false);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    let active = true;
    fetch('/data/news.json', { cache: 'no-store' })
      .then((res) => (res.ok ? res.json() : []))
      .then((data) => {
        if (active && Array.isArray(data)) {
          setNewsItems(data);
        }
      })
      .catch(() => {});
    return () => {
      active = false;
    };
  }, []);

  const advanceNews = () => {
    if (newsItems.length <= 1) return;
    setFading(true);
    setTimeout(() => {
      setNewsIdx((prev) => (prev + 1) % newsItems.length);
      setFading(false);
    }, 220);
  };

  useEffect(() => {
    if (newsItems.length <= 1 || paused) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const id = setInterval(advanceNews, 5500);
    return () => clearInterval(id);
  }, [newsItems.length, paused]);

  const currentNews = newsItems[newsIdx];
  const target = currentNews ? normalizeInternalLink(currentNews.link) : null;

  return (
    <>
      <main id="main-content" className="page-enter relative z-10 flex-1 flex flex-col items-center justify-start pt-[5vh] md:pt-[8vh] pb-6 px-4">
        <div className="max-w-2xl w-full text-center">
          <div className="relative w-36 h-36 md:w-40 md:h-40 mx-auto mb-6 group flex-shrink-0">
            <div className="logo-glow absolute -inset-1.5 block rounded-full blur-md opacity-45 group-hover:opacity-80 animate-pulse-slow" />
            <img src="/logo.png" alt="CoTuLabs Logo" className="logo-img relative w-full h-full rounded-full object-contain border-2 shadow-2xl" />
          </div>

          <div className="inline-flex flex-wrap items-center justify-center gap-2.5 mb-5">
            <div className="pill inline-flex items-center gap-2 px-4 py-1.5 rounded-full text-sm">
              <span className="relative flex h-2 w-2" aria-hidden="true">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" />
                <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500" />
              </span>
              <span className="font-medium">Can Tho, Vietnam</span>
              <span className="text-xs" aria-hidden="true">🇻🇳</span>
            </div>

            <div className="pill inline-flex items-center gap-2 px-4 py-1.5 rounded-full text-sm">
              <svg className="pill-icon w-4 h-4 animate-pulse" aria-hidden="true" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
                <path strokeLinecap="round" strokeLinejoin="round" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
              <span className="font-mono accent-cyan font-semibold tracking-wide">{vnTime}</span>
              <span className="ict-tag text-[10px] font-bold tracking-wider uppercase px-1.5 py-0.5 rounded">ICT</span>
            </div>
          </div>

          <h1 className="heading text-5xl sm:text-6xl font-black tracking-tight mb-1.5 select-none">
            CoTuLabs
          </h1>

          <p className="status-title text-[11px] sm:text-xs font-semibold uppercase tracking-[0.22em] mb-5 select-none">
            Computational Vision and Text Understanding Labs
          </p>

          <p className="subtitle text-base sm:text-lg md:text-xl max-w-2xl mx-auto font-medium leading-relaxed">
            Advancing AI Research through <span className="accent-cyan font-semibold">Natural Language Processing</span> and{' '}
            <span className="accent-blue font-semibold">Computer Vision</span>.
          </p>
        </div>
      </main>

      <footer className="relative z-10 flex flex-col items-center gap-3 pb-6 pt-4 px-4 text-center">
        {currentNews && (
          <div
            onMouseEnter={() => setPaused(true)}
            onMouseLeave={() => setPaused(false)}
            className="pill inline-flex max-w-xl items-center gap-2.5 pl-2 pr-3 py-1.5 rounded-full text-xs sm:text-sm"
          >
            <Link
              to="/news"
              className="badge-gold text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded-full flex-shrink-0 hover:opacity-90"
            >
              News
            </Link>
            {target ? (
              target.external ? (
                <a
                  href={target.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`news-content inline-flex items-baseline gap-2 min-w-0 text-left hover:opacity-90 leading-snug ${fading ? 'is-fading' : ''}`}
                >
                  {currentNews.date && (
                    <>
                      <span className="status-title font-normal tabular-nums flex-shrink-0">{currentNews.date}</span>
                      <span className="status-title flex-shrink-0" aria-hidden="true">&middot;</span>
                    </>
                  )}
                  <span className="font-medium truncate">{currentNews.text}</span>
                </a>
              ) : (
                <Link
                  to={target.to}
                  className={`news-content inline-flex items-baseline gap-2 min-w-0 text-left hover:opacity-90 leading-snug ${fading ? 'is-fading' : ''}`}
                >
                  {currentNews.date && (
                    <>
                      <span className="status-title font-normal tabular-nums flex-shrink-0">{currentNews.date}</span>
                      <span className="status-title flex-shrink-0" aria-hidden="true">&middot;</span>
                    </>
                  )}
                  <span className="font-medium truncate">{currentNews.text}</span>
                </Link>
              )
            ) : (
              <span className={`news-content inline-flex items-baseline gap-2 min-w-0 text-left leading-snug ${fading ? 'is-fading' : ''}`}>
                {currentNews.date && (
                  <>
                    <span className="status-title font-normal tabular-nums flex-shrink-0">{currentNews.date}</span>
                    <span className="status-title flex-shrink-0" aria-hidden="true">&middot;</span>
                  </>
                )}
                <span className="font-medium truncate">{currentNews.text}</span>
              </span>
            )}
            {newsItems.length > 1 && (
              <button
                type="button"
                onClick={advanceNews}
                aria-label="Next announcement"
                className="action-chip w-6 h-6 rounded-full inline-flex items-center justify-center flex-shrink-0 cursor-pointer"
              >
                <svg className="w-3 h-3" aria-hidden="true" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2.5">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M9 5l7 7-7 7" />
                </svg>
              </button>
            )}
          </div>
        )}

        <div className="flex flex-col items-center gap-1.5">
          <span className="status-title text-[10px] uppercase tracking-[0.2em] font-bold">Project Status</span>
          <div className="inline-flex flex-wrap items-center justify-center gap-2">
            <span className="status-pill text-xs font-mono px-3.5 py-1 rounded-md">
              system.init // Coming Soon
            </span>
            <a
              href="https://huggingface.co/cotulabs"
              target="_blank"
              rel="noopener noreferrer"
              className="pill text-xs px-3 py-1 rounded-md font-medium inline-flex items-center gap-1.5 hover:opacity-90"
            >
              <img src="https://cdn.jsdelivr.net/gh/homarr-labs/dashboard-icons/svg/hugging-face.svg" alt="" aria-hidden="true" className="w-4 h-4 flex-shrink-0" />
              <span>Hugging Face</span>
            </a>
          </div>
        </div>
        <p className="status-title text-[10px] opacity-75">
          &copy; 2026 CoTuLabs. All rights reserved.
        </p>
      </footer>
    </>
  );
}
