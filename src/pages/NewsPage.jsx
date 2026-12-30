import { useEffect, useMemo, useState } from 'react';

export default function NewsPage() {
  const [items, setItems] = useState([]);
  const [status, setStatus] = useState('loading');
  const [category, setCategory] = useState('All');

  useEffect(() => {
    let active = true;
    fetch('/data/news.json', { cache: 'no-store' })
      .then((res) => {
        if (!res.ok) throw new Error(`HTTP ${res.status}`);
        return res.json();
      })
      .then((data) => {
        if (active) {
          setItems(Array.isArray(data) ? data : []);
          setStatus('ready');
        }
      })
      .catch(() => {
        if (active) setStatus('error');
      });
    return () => {
      active = false;
    };
  }, []);

  const categories = useMemo(
    () => ['All', ...Array.from(new Set(items.map((item) => item.category).filter(Boolean)))],
    [items]
  );

  const filtered = useMemo(
    () => items.filter((item) => category === 'All' || item.category === category),
    [items, category]
  );

  return (
    <>
      <main id="main-content" className="page-enter relative z-10 flex-1 w-full max-w-4xl mx-auto px-4 sm:px-6 pt-8 pb-16">
        <section className="text-center mb-10">
          <div className="pill inline-flex items-center gap-2 px-3.5 py-1 rounded-full text-xs font-medium mb-4">
            <svg className="pill-icon w-3.5 h-3.5" aria-hidden="true" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
              <path strokeLinecap="round" strokeLinejoin="round" d="M19 20H5a2 2 0 01-2-2V6a2 2 0 012-2h10a2 2 0 012 2v1m2 13a2 2 0 01-2-2V7m2 13a2 2 0 002-2V9a2 2 0 00-2-2h-2m-4-3H9M7 16h6M7 8h6v4H7V8z" />
            </svg>
            <span>Lab Updates</span>
          </div>

          <h1 className="heading text-4xl sm:text-5xl font-black tracking-tight mb-3">
            News
          </h1>

          <p className="subtitle text-base sm:text-lg max-w-2xl mx-auto leading-relaxed">
            Announcements, paper acceptances, and milestones from CoTuLabs.
          </p>
        </section>

        {categories.length > 1 && (
          <section aria-label="Filter news" className="flex flex-wrap items-center justify-between gap-3 mb-6">
            <div role="group" aria-label="Filter by category" className="flex flex-wrap items-center gap-2">
              {categories.map((cat) => (
                <button
                  key={cat}
                  type="button"
                  onClick={() => setCategory(cat)}
                  aria-pressed={category === cat}
                  className="filter-pill px-3.5 py-1.5 rounded-full text-xs sm:text-sm font-medium cursor-pointer"
                >
                  {cat}
                </button>
              ))}
            </div>
            <p aria-live="polite" className="status-title text-xs sm:text-sm tabular-nums">
              {status === 'ready' ? `${filtered.length} ${filtered.length === 1 ? 'item' : 'items'}` : ''}
            </p>
          </section>
        )}

        <section aria-label="News list" className="surface-card--static rounded-2xl px-5 sm:px-6 py-2">
          {status === 'loading' && (
            <p className="subtitle text-sm py-8 text-center">Loading news...</p>
          )}

          {status === 'error' && (
            <p className="subtitle text-sm py-8 text-center">
              Could not load <code className="font-mono">data/news.json</code>.
            </p>
          )}

          {status === 'ready' && filtered.length === 0 && (
            <p className="subtitle text-sm py-8 text-center">No updates found.</p>
          )}

          {status === 'ready' && filtered.length > 0 && (
            <ul className="news-list">
              {filtered.map((item, idx) => (
                <li key={`${item.date}-${idx}`} className="py-3.5 flex flex-col sm:flex-row sm:items-baseline gap-1 sm:gap-5">
                  <span className="w-24 flex-shrink-0 text-xs sm:text-sm font-semibold accent-cyan tabular-nums">
                    {item.date || '—'}
                  </span>
                  <div className="flex-1 min-w-0 text-sm sm:text-base leading-relaxed" style={{ color: 'var(--text-primary)' }}>
                    {item.venue && item.venueUrl && item.text.includes(item.venue) ? (
                      <>
                        {item.text.split(item.venue)[0]}
                        <a
                          href={item.venueUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="accent-cyan font-medium hover:underline"
                        >
                          {item.venue}
                        </a>
                        {item.text.split(item.venue).slice(1).join(item.venue)}
                      </>
                    ) : (
                      item.text
                    )}
                  </div>
                </li>
              ))}
            </ul>
          )}
        </section>
      </main>

      <footer className="relative z-10 flex flex-col items-center gap-2 pb-6 pt-4 px-4 text-center">
        <p className="status-title text-[10px] opacity-75">
          &copy; 2026 CoTuLabs. All rights reserved.
        </p>
      </footer>
    </>
  );
}
