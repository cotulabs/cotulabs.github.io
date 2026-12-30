import { useEffect, useMemo, useRef, useState } from 'react';

const AREAS = ['All', 'NLP', 'Computer Vision', 'Multimodal'];
const PAGE_SIZE = 6;

const AWARD_BADGES = [
  { key: 'bestPaper', label: 'Best Paper', cls: 'badge-gold' },
  { key: 'bestStudentPaper', label: 'Best Student Paper', cls: 'badge-gold' },
  { key: 'oral', label: 'Oral', cls: 'status-pill' },
  { key: 'spotlight', label: 'Spotlight', cls: 'badge-gold' },
  { key: 'honorableMention', label: 'Honorable Mention', cls: 'badge-gold' },
];

function normalizePipeline(pipeline) {
  if (!pipeline) return null;
  if (typeof pipeline === 'string' && pipeline.trim()) {
    return { image: pipeline.trim().startsWith('/') ? pipeline.trim() : `/${pipeline.trim()}`, caption: '' };
  }
  if (typeof pipeline === 'object' && typeof pipeline.image === 'string' && pipeline.image.trim()) {
    const img = pipeline.image.trim();
    return { image: img.startsWith('/') ? img : `/${img}`, caption: pipeline.caption || '' };
  }
  return null;
}

function BibTeXLogo() {
  return (
    <svg className="h-3.5 w-auto flex-shrink-0" viewBox="0 0 76 25" fill="currentColor" aria-hidden="true">
      <path d="M 0,0.004 L 0,0.602 C 1.73,0.602 2.007,0.602 2.007,1.719 L 2.007,15.176 C 2.007,16.293 1.734,16.293 0,16.293 L 0,16.891 L 8.496,16.891 C 11.656,16.891 13.707,14.641 13.707,12.391 C 13.707,10.164 11.679,8.262 9.039,8.086 C 11.406,7.618 13.062,6.036 13.062,4.157 C 13.062,2.106 11.039,0 7.851,0 L 0,0.004 z M 3.609,7.907 L 3.609,1.579 C 3.609,0.735 3.656,0.61 4.64,0.61 L 7.785,0.61 C 10.214,0.61 11.296,2.594 11.296,4.133 C 11.296,6.02 9.796,7.907 7.144,7.907 L 3.609,7.907 z M 4.64,16.305 C 3.66,16.305 3.613,16.18 3.613,15.336 L 3.613,8.309 L 8.156,8.309 C 10.683,8.309 11.914,10.575 11.914,12.395 C 11.914,14.211 10.515,16.305 7.839,16.305 M 18.41,5.997 C 18.41,4.934 18.535,4.809 20.328,4.809 L 20.328,4.211 C 19.488,4.235 18.199,4.286 17.554,4.286 C 16.91,4.286 15.621,4.239 14.781,4.211 L 14.781,4.809 C 16.492,4.809 16.613,4.934 16.613,5.997 L 16.613,15.114 C 16.613,16.176 16.496,16.301 14.781,16.301 L 14.781,16.899 C 15.621,16.875 16.91,16.829 17.554,16.829 C 18.199,16.829 19.484,16.875 20.328,16.899 L 20.328,16.301 C 18.535,16.301 18.41,16.18 18.41,15.114 M 21.75,4.204 L 21.75,4.801 C 23.386,4.801 23.507,4.95 23.507,5.965 L 23.507,15.133 C 23.507,16.149 23.386,16.297 21.75,16.297 L 21.75,16.895 L 29.226,16.895 C 31.972,16.895 33.707,15.215 33.707,13.489 C 33.707,11.883 32.121,10.524 29.968,10.254 C 31.726,9.887 33.136,8.774 33.136,7.34 C 33.136,5.786 31.406,4.204 28.707,4.204 L 21.75,4.204 z M 25.109,10.004 L 25.109,5.868 C 25.109,4.883 25.234,4.809 26.109,4.809 L 28.511,4.809 C 30.789,4.809 31.164,6.731 31.164,7.321 C 31.164,8.207 30.515,10.004 27.91,10.004 L 25.109,10.004 z M 25.109,10.504 L 28.828,10.504 C 30.933,10.504 31.605,12.411 31.605,13.465 C 31.605,14.594 30.789,16.301 28.531,16.301 L 26.101,16.301 C 25.234,16.301 25.113,16.227 25.113,15.223 M 48.628,0.047 L 34.328,0.047 L 33.91,5.524 L 34.355,5.524 C 34.675,1.422 35.027,0.704 38.867,0.704 C 39.312,0.704 40.035,0.704 40.234,0.704 C 40.707,0.778 40.707,1.079 40.707,1.649 L 40.707,15.129 C 40.707,16.024 40.632,16.297 38.546,16.297 L 37.843,16.297 L 37.843,16.895 C 39.031,16.872 40.269,16.848 41.484,16.848 C 42.695,16.848 43.937,16.872 45.124,16.895 L 45.124,16.297 L 44.433,16.297 C 42.378,16.297 42.304,16.024 42.304,15.129 L 42.304,1.649 C 42.304,1.102 42.304,0.805 42.75,0.704 C 42.945,0.704 43.664,0.704 44.109,0.704 C 47.898,0.704 48.269,1.418 48.589,5.524 L 49.035,5.524 M 60.957,18.133 L 60.511,18.133 C 59.968,21.805 59.648,23.801 55.292,23.801 L 51.855,23.801 C 50.867,23.801 50.82,23.676 50.82,22.825 L 50.82,15.903 L 53.156,15.903 C 55.492,15.903 55.714,16.758 55.714,18.848 L 56.113,18.848 L 56.113,12.407 L 55.714,12.407 C 55.714,14.461 55.492,15.301 53.156,15.301 L 50.82,15.301 L 50.82,9.164 C 50.82,8.329 50.867,8.204 51.855,8.204 L 55.242,8.204 C 59.074,8.204 59.519,9.727 59.867,13 L 60.312,13 L 59.718,7.524 L 47.179,7.524 L 47.179,8.204 C 48.933,8.204 49.214,8.204 49.214,9.317 L 49.214,22.68 C 49.214,23.793 48.937,23.793 47.179,23.793 L 47.179,24.391 L 60.066,24.391 M 67.73,7.524 L 71.394,2.227 C 71.761,1.707 72.507,0.637 74.539,0.61 L 74.539,0.012 C 73.972,0.059 73.031,0.059 72.437,0.059 C 71.621,0.059 70.605,0.059 69.988,0.012 L 69.988,0.61 C 70.781,0.684 70.976,1.18 70.976,1.579 C 70.976,1.875 70.855,2.075 70.679,2.321 L 67.41,7.063 L 63.746,1.7 C 63.574,1.43 63.55,1.352 63.55,1.278 C 63.55,1.055 63.82,0.633 64.64,0.61 L 64.64,0.012 C 63.847,0.059 62.636,0.059 61.82,0.059 C 61.179,0.059 59.941,0.059 59.343,0.012 L 59.343,0.61 C 60.703,0.61 61.148,0.661 61.695,1.43 L 66.472,8.446 L 62.164,14.739 C 61.101,16.278 59.492,16.305 59.019,16.305 L 59.019,16.903 C 59.585,16.856 60.527,16.856 61.121,16.856 C 61.789,16.856 62.953,16.856 63.57,16.903 L 63.57,16.305 C 62.804,16.231 62.582,15.735 62.582,15.336 C 62.582,15.016 62.703,14.84 62.828,14.664 L 66.789,8.883 L 71.097,15.215 C 71.292,15.489 71.292,15.563 71.292,15.637 C 71.292,15.832 71.07,16.258 70.203,16.309 L 70.203,16.907 C 70.996,16.86 72.207,16.86 73.023,16.86 C 73.664,16.86 74.902,16.86 75.503,16.907 L 75.503,16.309 C 73.917,16.309 73.667,16.188 73.175,15.489" />
    </svg>
  );
}

function StarIcon() {
  return (
    <svg className="w-3 h-3 flex-shrink-0" aria-hidden="true" viewBox="0 0 20 20" fill="currentColor">
      <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.286 3.957a1 1 0 00.95.69h4.16c.969 0 1.371 1.24.588 1.81l-3.366 2.446a1 1 0 00-.364 1.118l1.287 3.957c.3.921-.755 1.688-1.54 1.118l-3.366-2.446a1 1 0 00-1.175 0l-3.366 2.446c-.784.57-1.838-.197-1.539-1.118l1.287-3.957a1 1 0 00-.364-1.118L2.05 9.384c-.783-.57-.38-1.81.588-1.81h4.16a1 1 0 00.95-.69l1.286-3.957z" />
    </svg>
  );
}

export default function PublicationsPage() {
  const [publications, setPublications] = useState([]);
  const [status, setStatus] = useState('loading');
  const [area, setArea] = useState('All');
  const [year, setYear] = useState('All');
  const [query, setQuery] = useState('');
  const [visibleCount, setVisibleCount] = useState(PAGE_SIZE);

  const [bibtexPub, setBibtexPub] = useState(null);
  const [copyStatus, setCopyStatus] = useState('');
  const [pipelineViewer, setPipelineViewer] = useState(null);

  const bibtexDialogRef = useRef(null);
  const pipelineDialogRef = useRef(null);
  const sentinelRef = useRef(null);

  useEffect(() => {
    let active = true;
    fetch('/data/publications.json', { cache: 'no-store' })
      .then((res) => {
        if (!res.ok) throw new Error(`HTTP ${res.status}`);
        return res.json();
      })
      .then((data) => {
        if (active) {
          setPublications(Array.isArray(data) ? data : []);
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

  const years = useMemo(
    () => ['All', ...Array.from(new Set(publications.map((p) => p.year))).sort((a, b) => b - a)],
    [publications]
  );

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return publications.filter((pub) => {
      if (area !== 'All' && pub.area !== area) return false;
      if (year !== 'All' && String(pub.year) !== String(year)) return false;
      if (q) {
        const haystack = [
          pub.title,
          pub.venue,
          pub.area,
          pub.highlight || '',
          ...(pub.badges || []),
          pub.authors.map((a) => a.name).join(' '),
        ]
          .join(' ')
          .toLowerCase();
        if (!haystack.includes(q)) return false;
      }
      return true;
    });
  }, [publications, area, year, query]);

  useEffect(() => {
    setVisibleCount(PAGE_SIZE);
  }, [area, year, query]);

  const visible = useMemo(() => filtered.slice(0, visibleCount), [filtered, visibleCount]);
  const hasMore = visible.length < filtered.length;

  useEffect(() => {
    if (!hasMore || !sentinelRef.current || !('IntersectionObserver' in window)) return;
    const obs = new IntersectionObserver(
      (entries) => {
        if (entries.some((e) => e.isIntersecting)) {
          setVisibleCount((c) => Math.min(c + PAGE_SIZE, filtered.length));
        }
      },
      { rootMargin: '200px 0px' }
    );
    obs.observe(sentinelRef.current);
    return () => obs.disconnect();
  }, [hasMore, filtered.length]);

  const grouped = useMemo(() => {
    const map = new Map();
    visible.forEach((pub) => {
      if (!map.has(pub.year)) map.set(pub.year, []);
      map.get(pub.year).push(pub);
    });
    return Array.from(map.entries()).sort((a, b) => b[0] - a[0]);
  }, [visible]);

  const openBibtex = (pub) => {
    setBibtexPub(pub);
    setCopyStatus('');
    bibtexDialogRef.current?.showModal();
  };

  const openPipeline = (pub, pipe) => {
    setPipelineViewer({ title: pub.title, ...pipe });
    pipelineDialogRef.current?.showModal();
  };

  const copyBibtex = async () => {
    if (!bibtexPub) return;
    try {
      await navigator.clipboard.writeText(bibtexPub.bibtex);
      setCopyStatus('Copied!');
    } catch {
      setCopyStatus('Select text to copy');
    }
  };

  return (
    <>
      <main id="main-content" className="page-enter relative z-10 flex-1 w-full max-w-5xl mx-auto px-4 sm:px-6 pt-8 pb-16">
        <section className="text-center mb-10">
          <div className="pill inline-flex items-center gap-2 px-3.5 py-1 rounded-full text-xs font-medium mb-4">
            <svg className="pill-icon w-3.5 h-3.5" aria-hidden="true" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
              <path strokeLinecap="round" strokeLinejoin="round" d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253" />
            </svg>
            <span>Research Output</span>
          </div>

          <h1 className="heading text-4xl sm:text-5xl font-black tracking-tight mb-3">
            Publications
          </h1>

          <p className="subtitle text-base sm:text-lg max-w-2xl mx-auto leading-relaxed">
            Selected papers in <span className="accent-cyan font-semibold">Natural Language Processing</span>,{' '}
            <span className="accent-blue font-semibold">Computer Vision</span>, and Multimodal AI from CoTuLabs.
          </p>
        </section>

        <section aria-label="Filter publications" className="surface-card rounded-2xl p-4 sm:p-5 mb-10 flex flex-col gap-4">
          <div className="flex flex-col sm:flex-row gap-3 sm:items-center sm:justify-between">
            <div className="relative flex-1 max-w-md">
              <label htmlFor="pub-search" className="sr-only">Search publications</label>
              <svg className="w-4 h-4 status-title absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" aria-hidden="true" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
                <path strokeLinecap="round" strokeLinejoin="round" d="M21 21l-4.35-4.35M11 19a8 8 0 100-16 8 8 0 000 16z" />
              </svg>
              <input
                id="pub-search"
                type="search"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search title, author, or venue..."
                className="search-input w-full pl-10 pr-4 py-2 rounded-full text-sm"
              />
            </div>
            <p aria-live="polite" className="status-title text-xs sm:text-sm tabular-nums">
              {status === 'loading'
                ? 'Loading...'
                : status === 'error'
                  ? 'Failed to load'
                  : `${filtered.length} ${filtered.length === 1 ? 'publication' : 'publications'}`}
            </p>
          </div>

          <div className="flex flex-wrap items-center justify-between gap-3">
            <div role="group" aria-label="Filter by research area" className="flex flex-wrap items-center gap-2">
              {AREAS.map((item) => (
                <button
                  key={item}
                  type="button"
                  onClick={() => setArea(item)}
                  aria-pressed={area === item}
                  className="filter-pill px-3 py-1 rounded-full text-xs font-medium cursor-pointer"
                >
                  {item}
                </button>
              ))}
            </div>
            <div role="group" aria-label="Filter by year" className="flex flex-wrap items-center gap-2">
              {years.map((yr) => (
                <button
                  key={yr}
                  type="button"
                  onClick={() => setYear(String(yr))}
                  aria-pressed={String(year) === String(yr)}
                  className="filter-pill px-3 py-1 rounded-full text-xs font-medium tabular-nums cursor-pointer"
                >
                  {yr === 'All' ? 'All Years' : yr}
                </button>
              ))}
            </div>
          </div>
        </section>

        <div className="flex flex-col gap-10">
          {status === 'loading' && (
            <div className="surface-card--static rounded-2xl p-10 text-center">
              <p className="subtitle text-sm">Loading publications...</p>
            </div>
          )}

          {status === 'error' && (
            <div className="surface-card--static rounded-2xl p-10 text-center">
              <p className="heading font-semibold text-base mb-1">Could not load publications</p>
              <p className="subtitle text-sm">
                Check that <code className="font-mono">data/publications.json</code> exists.
              </p>
            </div>
          )}

          {status === 'ready' && filtered.length === 0 && (
            <div className="surface-card--static rounded-2xl p-10 text-center">
              <p className="heading font-semibold text-base mb-1">No matching publications found</p>
              <p className="subtitle text-sm">Try clearing your search query or selecting another filter.</p>
            </div>
          )}

          {status === 'ready' &&
            grouped.map(([yr, items]) => (
              <section key={yr} aria-label={`Publications from ${yr}`}>
                <div className="flex items-center gap-3 mb-4">
                  <h2 className="heading text-2xl font-black tracking-tight tabular-nums">{yr}</h2>
                  <div className="h-px flex-1 border-t divider" />
                </div>
                <ul className="flex flex-col gap-4">
                  {items.map((pub) => {
                    const pipe = normalizePipeline(pub.pipeline);
                    const hasEqual = pub.authors.some((a) => a.equal);
                    const hasCorresponding = pub.authors.some((a) => a.corresponding);
                    const authorNotes = [
                      hasEqual ? '* Equal contribution' : '',
                      hasCorresponding ? '† Corresponding author' : '',
                    ]
                      .filter(Boolean)
                      .join(', ');

                    return (
                      <li key={pub.id} className="surface-card--static rounded-2xl p-5 sm:p-6">
                        <div className={pipe ? 'flex flex-col md:flex-row gap-5 md:gap-6 items-start' : ''}>
                          {pipe && (
                            <figure className="w-full md:w-64 lg:w-72 flex-shrink-0 flex flex-col gap-2">
                              <button
                                type="button"
                                onClick={() => openPipeline(pub, pipe)}
                                className="block w-full bg-white rounded-xl p-2 border border-slate-200 overflow-hidden cursor-zoom-in hover:opacity-95 transition-opacity"
                                aria-label={`View pipeline figure for ${pub.title}`}
                              >
                                <img
                                  src={pipe.image}
                                  alt={`Pipeline diagram for ${pub.title}`}
                                  loading="lazy"
                                  decoding="async"
                                  className="w-full h-auto md:h-40 object-contain rounded-lg"
                                />
                              </button>
                              {pipe.caption && (
                                <figcaption className="status-title text-[11px] leading-snug">{pipe.caption}</figcaption>
                              )}
                            </figure>
                          )}

                          <div className="flex-1 min-w-0">
                            <div className="flex flex-wrap items-center gap-2 mb-3">
                              <span className="status-pill text-[11px] font-semibold px-2.5 py-0.5 rounded-full">
                                {pub.venue}
                              </span>
                              <span className="ict-tag text-[11px] font-semibold px-2.5 py-0.5 rounded-full">
                                {pub.area}
                              </span>
                              {pub.highlight && (
                                <span className="badge-gold text-[11px] font-semibold px-2.5 py-0.5 rounded-full">
                                  {pub.highlight}
                                </span>
                              )}
                              {Array.isArray(pub.badges) &&
                                pub.badges.filter(Boolean).map((badge) => (
                                  <span key={badge} className="ict-tag text-[11px] font-semibold px-2.5 py-0.5 rounded-full">
                                    {badge}
                                  </span>
                                ))}
                              {pub.awards &&
                                AWARD_BADGES.filter((b) => pub.awards[b.key]).map((badge) => (
                                  <span
                                    key={badge.key}
                                    className={`${badge.cls} text-[11px] font-semibold px-2.5 py-0.5 rounded-full inline-flex items-center gap-1`}
                                  >
                                    <StarIcon />
                                    <span>{badge.label}</span>
                                  </span>
                                ))}
                            </div>

                            <h3 className="heading text-lg sm:text-xl font-bold leading-snug mb-2">
                              {pub.title}
                            </h3>

                            <p className={`subtitle text-sm leading-relaxed ${authorNotes ? 'mb-1' : 'mb-4'}`}>
                              {pub.authors.map((author, i) => {
                                const markers = `${author.equal ? '*' : ''}${author.corresponding ? '†' : ''}`;
                                return (
                                  <span key={`${author.name}-${i}`}>
                                    {i > 0 && ', '}
                                    <span
                                      className={author.lab ? 'font-semibold' : ''}
                                      style={author.lab ? { color: 'var(--text-primary)' } : undefined}
                                    >
                                      {author.name}
                                    </span>
                                    {markers && <sup className="accent-cyan font-semibold ml-0.5">{markers}</sup>}
                                  </span>
                                );
                              })}
                            </p>
                            {authorNotes && <p className="status-title text-[11px] mb-4">{authorNotes}</p>}

                            <details className="mb-4 group">
                              <summary className="cursor-pointer select-none text-xs font-semibold accent-cyan inline-flex items-center gap-1">
                                <span>Abstract</span>
                              </summary>
                              <p className="subtitle text-sm leading-relaxed text-justify mt-2 pt-2 border-t divider">
                                {pub.abstract}
                              </p>
                            </details>

                            <div className="flex flex-wrap items-center gap-2">
                              {pub.links?.paper && (
                                <a href={pub.links.paper} target="_blank" rel="noopener noreferrer" className="action-chip px-3 py-1 rounded-full text-xs font-medium inline-flex items-center gap-1.5">
                                  Paper
                                </a>
                              )}
                              {pub.links?.code && (
                                <a href={pub.links.code} target="_blank" rel="noopener noreferrer" className="action-chip px-3 py-1 rounded-full text-xs font-medium inline-flex items-center gap-1.5">
                                  <img src="https://cdn.jsdelivr.net/gh/homarr-labs/dashboard-icons/svg/github-light.svg" alt="" aria-hidden="true" className="w-4 h-4 flex-shrink-0" />
                                  <span>Code</span>
                                </a>
                              )}
                              {pub.links?.huggingface && (
                                <a href={pub.links.huggingface} target="_blank" rel="noopener noreferrer" className="action-chip px-3 py-1 rounded-full text-xs font-medium inline-flex items-center gap-1.5">
                                  <img src="https://cdn.jsdelivr.net/gh/homarr-labs/dashboard-icons/svg/hugging-face.svg" alt="" aria-hidden="true" className="w-4 h-4 flex-shrink-0" />
                                  <span>Hugging Face</span>
                                </a>
                              )}
                              {pub.links?.dataset && (
                                <a href={pub.links.dataset} target="_blank" rel="noopener noreferrer" className="action-chip px-3 py-1 rounded-full text-xs font-medium inline-flex items-center gap-1.5">
                                  Dataset
                                </a>
                              )}
                              {pub.bibtex && (
                                <button
                                  type="button"
                                  onClick={() => openBibtex(pub)}
                                  aria-label="Show BibTeX citation"
                                  title="BibTeX"
                                  className="action-chip px-3 py-1 rounded-full text-xs font-medium inline-flex items-center gap-1.5 cursor-pointer"
                                >
                                  <BibTeXLogo />
                                </button>
                              )}
                            </div>
                          </div>
                        </div>
                      </li>
                    );
                  })}
                </ul>
              </section>
            ))}

          {hasMore && (
            <div ref={sentinelRef} className="flex flex-col items-center gap-2 pt-2">
              <button
                type="button"
                onClick={() => setVisibleCount((c) => Math.min(c + PAGE_SIZE, filtered.length))}
                className="action-chip px-5 py-2 rounded-full text-xs sm:text-sm font-medium cursor-pointer"
              >
                Load more ({filtered.length - visible.length} remaining)
              </button>
            </div>
          )}
        </div>
      </main>

      <dialog
        ref={bibtexDialogRef}
        onClick={(e) => {
          if (e.target === bibtexDialogRef.current) bibtexDialogRef.current.close();
        }}
        className="bibtex-dialog rounded-2xl max-w-2xl w-[92vw] p-0 shadow-2xl m-auto"
        aria-labelledby="bibtex-paper-title"
      >
        <div className="p-5 sm:p-6">
          <div className="flex items-start justify-between gap-4 mb-4">
            <p id="bibtex-paper-title" className="heading text-sm sm:text-base font-bold line-clamp-2">
              {bibtexPub?.title}
            </p>
            <button
              type="button"
              onClick={() => bibtexDialogRef.current?.close()}
              aria-label="Close citation dialog"
              className="action-chip w-8 h-8 rounded-full inline-flex items-center justify-center flex-shrink-0 cursor-pointer"
            >
              <svg className="w-4 h-4" aria-hidden="true" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
                <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
              </svg>
            </button>
          </div>

          <pre className="search-input rounded-xl p-4 text-xs sm:text-sm font-mono overflow-x-auto leading-relaxed whitespace-pre">
            <code>{bibtexPub?.bibtex}</code>
          </pre>

          <div className="flex items-center justify-end gap-2 mt-4">
            <span aria-live="polite" className="text-xs font-medium accent-cyan">
              {copyStatus}
            </span>
            <button
              type="button"
              onClick={copyBibtex}
              className="status-pill px-4 py-1.5 rounded-full text-xs sm:text-sm font-semibold inline-flex items-center gap-1.5 hover:opacity-90 transition-opacity cursor-pointer"
            >
              <svg className="w-3.5 h-3.5" aria-hidden="true" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
                <path strokeLinecap="round" strokeLinejoin="round" d="M8 16H6a2 2 0 01-2-2V6a2 2 0 012-2h8a2 2 0 012 2v2m-6 12h8a2 2 0 002-2v-8a2 2 0 00-2-2h-8a2 2 0 00-2 2v8a2 2 0 002 2z" />
              </svg>
              <span>Copy BibTeX</span>
            </button>
          </div>
        </div>
      </dialog>

      <dialog
        ref={pipelineDialogRef}
        onClick={(e) => {
          if (e.target === pipelineDialogRef.current) pipelineDialogRef.current.close();
        }}
        className="bibtex-dialog rounded-2xl max-w-[96vw] w-[96vw] max-h-[94vh] overflow-hidden p-0 shadow-2xl m-auto"
        aria-labelledby="pipeline-paper-title"
      >
        <div className="p-4 sm:p-5 flex flex-col gap-3 max-h-[94vh] overflow-hidden">
          <div className="flex items-center justify-between gap-4 flex-shrink-0">
            <p id="pipeline-paper-title" className="heading text-sm sm:text-base font-bold line-clamp-1 min-w-0">
              {pipelineViewer?.title}
            </p>
            <div className="flex items-center gap-2 flex-shrink-0">
              <a
                href={pipelineViewer?.image || '#'}
                target="_blank"
                rel="noopener noreferrer"
                className="action-chip px-3 py-1 rounded-full text-xs font-medium inline-flex items-center gap-1.5"
              >
                <span>Open original</span>
                <svg className="w-3.5 h-3.5" aria-hidden="true" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
                </svg>
              </a>
              <button
                type="button"
                onClick={() => pipelineDialogRef.current?.close()}
                aria-label="Close image viewer"
                className="action-chip w-8 h-8 rounded-full inline-flex items-center justify-center cursor-pointer"
              >
                <svg className="w-4 h-4" aria-hidden="true" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
                </svg>
              </button>
            </div>
          </div>

          <figure className="flex flex-col gap-2 flex-1 min-h-0 overflow-hidden">
            <div className="bg-white rounded-xl p-2 sm:p-3 border border-slate-200 overflow-hidden flex-1 min-h-0 flex items-center justify-center">
              {pipelineViewer?.image && (
                <img
                  src={pipelineViewer.image}
                  alt={`Pipeline diagram for ${pipelineViewer.title}`}
                  className="max-w-full max-h-[76vh] w-auto h-auto object-contain rounded-lg"
                />
              )}
            </div>
            {pipelineViewer?.caption && (
              <figcaption className="subtitle text-xs sm:text-sm leading-snug flex-shrink-0">
                {pipelineViewer.caption}
              </figcaption>
            )}
          </figure>
        </div>
      </dialog>

      <footer className="relative z-10 flex flex-col items-center gap-2 pb-6 pt-4 px-4 text-center">
        <p className="status-title text-[10px] opacity-75">
          &copy; 2026 CoTuLabs. All rights reserved.
        </p>
      </footer>
    </>
  );
}
