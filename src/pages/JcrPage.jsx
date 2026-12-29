import { useEffect, useMemo, useState } from 'react';

const QUARTILES = ['All', 'Q1', 'Q2', 'Q3', 'Q4', 'N/A'];
const INDEXES = ['All', 'SCIE', 'SSCI', 'ESCI', 'AHCI'];
const PAGE_SIZE = 20;

function parseIF(val) {
  if (!val || val === 'N/A') return -1;
  if (val.startsWith('<')) return 0.05;
  const num = parseFloat(val);
  return Number.isNaN(num) ? -1 : num;
}

function getQuartileClass(q) {
  if (q === 'Q1') return 'status-pill';
  if (q === 'Q2') return 'badge-gold';
  return 'ict-tag';
}

function buildPageRange(current, total) {
  if (total <= 7) {
    return Array.from({ length: total }, (_, i) => i + 1);
  }
  const pages = [1];
  if (current > 3) pages.push('...');
  const start = Math.max(2, current - 1);
  const end = Math.min(total - 1, current + 1);
  for (let p = start; p <= end; p++) pages.push(p);
  if (current < total - 2) pages.push('...');
  pages.push(total);
  return pages;
}

export default function JcrPage() {
  const [manifest, setManifest] = useState(null);
  const [allRows, setAllRows] = useState([]);
  const [status, setStatus] = useState('loading');

  const [searchInput, setSearchInput] = useState('');
  const [query, setQuery] = useState('');
  const [quartile, setQuartile] = useState('All');
  const [wosIndex, setWosIndex] = useState('All');
  const [category, setCategory] = useState('All');
  const [sort, setSort] = useState('no-asc');
  const [page, setPage] = useState(1);

  useEffect(() => {
    const meta = document.createElement('meta');
    meta.name = 'robots';
    meta.content = 'noindex, nofollow';
    document.head.appendChild(meta);
    return () => {
      document.head.removeChild(meta);
    };
  }, []);

  useEffect(() => {
    const t = setTimeout(() => setQuery(searchInput), 150);
    return () => clearTimeout(t);
  }, [searchInput]);

  useEffect(() => {
    let active = true;
    (async () => {
      try {
        const mRes = await fetch('/data/jcr.json', { cache: 'no-store' });
        if (!mRes.ok) throw new Error(`HTTP ${mRes.status}`);
        const mData = await mRes.json();
        if (!active) return;
        setManifest(mData);

        const fileUrl = mData.file.startsWith('/') ? mData.file : `/${mData.file}`;
        const dRes = await fetch(fileUrl, { cache: 'no-store' });
        if (!dRes.ok) throw new Error(`HTTP ${dRes.status}`);
        const rows = await dRes.json();
        if (!active) return;
        setAllRows(Array.isArray(rows) ? rows : []);
        setStatus('ready');
      } catch {
        if (active) setStatus('error');
      }
    })();
    return () => {
      active = false;
    };
  }, []);

  const categories = useMemo(
    () => Array.from(new Set(allRows.map((r) => r[5]).filter(Boolean))).sort(),
    [allRows]
  );

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    const list = allRows.filter((row) => {
      if (quartile !== 'All' && row[7] !== quartile) return false;
      if (wosIndex !== 'All' && !row[6].includes(wosIndex)) return false;
      if (category !== 'All' && row[5] !== category) return false;
      if (q) {
        const match =
          row[1].toLowerCase().includes(q) ||
          row[2].toLowerCase().includes(q) ||
          row[3].toLowerCase().includes(q) ||
          row[5].toLowerCase().includes(q);
        if (!match) return false;
      }
      return true;
    });

    const sorted = [...list];
    if (sort === 'if-desc') {
      sorted.sort((a, b) => parseIF(b[4]) - parseIF(a[4]) || a[0] - b[0]);
    } else if (sort === 'if-asc') {
      sorted.sort((a, b) => {
        const av = parseIF(a[4]);
        const bv = parseIF(b[4]);
        if (av === -1 && bv === -1) return a[0] - b[0];
        if (av === -1) return 1;
        if (bv === -1) return -1;
        return av - bv || a[0] - b[0];
      });
    } else if (sort === 'name-asc') {
      sorted.sort((a, b) => a[1].localeCompare(b[1]) || a[0] - b[0]);
    } else {
      sorted.sort((a, b) => a[0] - b[0]);
    }
    return sorted;
  }, [allRows, query, quartile, wosIndex, category, sort]);

  useEffect(() => {
    setPage(1);
  }, [query, quartile, wosIndex, category, sort]);

  const totalItems = filtered.length;
  const totalPages = Math.max(1, Math.ceil(totalItems / PAGE_SIZE));
  const safePage = Math.min(Math.max(1, page), totalPages);
  const startIdx = (safePage - 1) * PAGE_SIZE;
  const endIdx = Math.min(startIdx + PAGE_SIZE, totalItems);
  const visible = useMemo(() => filtered.slice(startIdx, endIdx), [filtered, startIdx, endIdx]);
  const pageRange = useMemo(() => buildPageRange(safePage, totalPages), [safePage, totalPages]);

  const changePage = (nextPage) => {
    setPage(nextPage);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <>
      <main id="main-content" className="page-enter relative z-10 flex-1 w-full max-w-6xl mx-auto px-4 sm:px-6 pt-8 pb-16">
        <section className="text-center mb-8">
          <div className="pill inline-flex items-center gap-2 px-3.5 py-1 rounded-full text-xs font-medium mb-4">
            <span className="font-bold accent-cyan">{manifest?.year ? `JCR ${manifest.year}` : 'JCR'}</span>
            <span>Journal Quartile Ranking List</span>
          </div>

          <h1 className="heading text-3xl sm:text-5xl font-black tracking-tight mb-3">
            {manifest?.title || 'JCR Impact Factors'}
          </h1>

          <p className="subtitle text-sm sm:text-base max-w-2xl mx-auto leading-relaxed">
            Search journals by name, ISSN/EISSN, Web of Science category, index, and quartile.
          </p>
        </section>

        <section aria-label="Filter journals" className="surface-card--static rounded-2xl p-4 sm:p-5 mb-6 flex flex-col gap-4">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-3 items-center">
            <div className="relative md:col-span-5">
              <label htmlFor="jcr-search" className="sr-only">Search journals</label>
              <svg className="w-4 h-4 status-title absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" aria-hidden="true" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
                <path strokeLinecap="round" strokeLinejoin="round" d="M21 21l-4.35-4.35M11 19a8 8 0 100-16 8 8 0 000 16z" />
              </svg>
              <input
                id="jcr-search"
                type="search"
                value={searchInput}
                onChange={(e) => setSearchInput(e.target.value)}
                placeholder="Search journal, ISSN, EISSN, or category..."
                className="search-input w-full pl-10 pr-4 py-2 rounded-full text-sm"
              />
            </div>

            <div className="relative md:col-span-4">
              <label htmlFor="jcr-category" className="sr-only">Filter by WoS Subject Category</label>
              <select
                id="jcr-category"
                value={category}
                onChange={(e) => setCategory(e.target.value)}
                className="search-input appearance-none w-full pl-4 pr-10 py-2 rounded-full text-sm cursor-pointer"
              >
                <option value="All">All Categories ({categories.length})</option>
                {categories.map((c) => (
                  <option key={c} value={c}>{c}</option>
                ))}
              </select>
              <svg className="w-4 h-4 status-title absolute right-3.5 top-1/2 -translate-y-1/2 pointer-events-none" aria-hidden="true" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
                <path strokeLinecap="round" strokeLinejoin="round" d="M19 9l-7 7-7-7" />
              </svg>
            </div>

            <div className="relative md:col-span-3">
              <label htmlFor="jcr-sort" className="sr-only">Sort journals</label>
              <select
                id="jcr-sort"
                value={sort}
                onChange={(e) => setSort(e.target.value)}
                className="search-input appearance-none w-full pl-4 pr-10 py-2 rounded-full text-sm cursor-pointer"
              >
                <option value="no-asc">Rank (No. 1 &rarr; N)</option>
                <option value="if-desc">Impact Factor (High &rarr; Low)</option>
                <option value="if-asc">Impact Factor (Low &rarr; High)</option>
                <option value="name-asc">Journal Name (A &rarr; Z)</option>
              </select>
              <svg className="w-4 h-4 status-title absolute right-3.5 top-1/2 -translate-y-1/2 pointer-events-none" aria-hidden="true" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
                <path strokeLinecap="round" strokeLinejoin="round" d="M19 9l-7 7-7-7" />
              </svg>
            </div>
          </div>

          <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="flex flex-wrap items-center gap-2">
              <div role="group" aria-label="Filter by quartile" className="flex flex-wrap items-center gap-1.5">
                {QUARTILES.map((q) => (
                  <button
                    key={q}
                    type="button"
                    onClick={() => setQuartile(q)}
                    aria-pressed={quartile === q}
                    className="filter-pill px-2.5 py-1 rounded-full text-xs font-medium cursor-pointer"
                  >
                    {q}
                  </button>
                ))}
              </div>
              <span className="status-title text-xs px-1 hidden sm:inline" aria-hidden="true">|</span>
              <div role="group" aria-label="Filter by WoS Index" className="flex flex-wrap items-center gap-1.5">
                {INDEXES.map((idx) => (
                  <button
                    key={idx}
                    type="button"
                    onClick={() => setWosIndex(idx)}
                    aria-pressed={wosIndex === idx}
                    className="filter-pill px-2.5 py-1 rounded-full text-xs font-medium cursor-pointer"
                  >
                    {idx}
                  </button>
                ))}
              </div>
            </div>
            <p aria-live="polite" className="status-title text-xs sm:text-sm tabular-nums">
              {status === 'loading'
                ? 'Loading...'
                : status === 'error'
                  ? 'Failed to load'
                  : `${totalItems.toLocaleString()} ${totalItems === 1 ? 'entry' : 'entries'}`}
            </p>
          </div>
        </section>

        <section aria-label="Journal list" className="surface-card--static rounded-2xl overflow-hidden">
          <div className="overflow-x-auto">
            <table className="jcr-table w-full text-left border-collapse">
              <thead>
                <tr className="text-[11px] uppercase tracking-wider status-title font-semibold">
                  <th scope="col" className="py-3 pl-4 pr-2 w-16">No.</th>
                  <th scope="col" className="py-3 px-3 min-w-[240px]">Journal Name</th>
                  <th scope="col" className="py-3 px-3 whitespace-nowrap">ISSN / EISSN</th>
                  <th scope="col" className="py-3 px-3 text-right whitespace-nowrap">IF</th>
                  <th scope="col" className="py-3 px-3 min-w-[200px]">WoS Subject Category</th>
                  <th scope="col" className="py-3 px-3 whitespace-nowrap">Index</th>
                  <th scope="col" className="py-3 pl-2 pr-4 text-center whitespace-nowrap">Quartile</th>
                </tr>
              </thead>
              <tbody className="text-xs sm:text-sm">
                {status === 'loading' && (
                  <tr>
                    <td colSpan="7" className="py-10 px-4 text-center subtitle text-sm">Loading JCR dataset...</td>
                  </tr>
                )}
                {status === 'error' && (
                  <tr>
                    <td colSpan="7" className="py-10 px-4 text-center">
                      <p className="heading font-semibold text-base mb-1">Could not load JCR data</p>
                      <p className="subtitle text-sm">Check that <code className="font-mono">data/jcr.json</code> exists.</p>
                    </td>
                  </tr>
                )}
                {status === 'ready' && totalItems === 0 && (
                  <tr>
                    <td colSpan="7" className="py-10 px-4 text-center">
                      <p className="heading font-semibold text-base mb-1">No matching journals</p>
                      <p className="subtitle text-sm">Try adjusting your search query or filters.</p>
                    </td>
                  </tr>
                )}
                {status === 'ready' &&
                  visible.map(([no, name, issn, eissn, ifVal, cat, wosIdx, q]) => (
                    <tr key={`${no}-${cat}`} className="align-top transition-colors">
                      <td className="py-2.5 pl-4 pr-2 text-xs status-title tabular-nums">{no}</td>
                      <td className="py-2.5 px-3 font-semibold heading">{name}</td>
                      <td className="py-2.5 px-3 text-xs subtitle tabular-nums whitespace-nowrap">
                        <div>{issn !== 'N/A' ? issn : '—'}</div>
                        <div className="status-title">{eissn !== 'N/A' ? eissn : '—'}</div>
                      </td>
                      <td className="py-2.5 px-3 text-right font-bold accent-cyan tabular-nums whitespace-nowrap">{ifVal}</td>
                      <td className="py-2.5 px-3 text-xs subtitle">{cat}</td>
                      <td className="py-2.5 px-3 text-xs subtitle whitespace-nowrap">{wosIdx}</td>
                      <td className="py-2.5 pl-2 pr-4 text-center whitespace-nowrap">
                        <span className={`${getQuartileClass(q)} text-[11px] font-semibold px-2.5 py-0.5 rounded-full inline-block`}>
                          {q}
                        </span>
                      </td>
                    </tr>
                  ))}
              </tbody>
            </table>
          </div>

          {status === 'ready' && totalItems > 0 && totalPages > 1 && (
            <nav aria-label="Table pagination" className="px-4 py-3 flex flex-wrap items-center justify-between gap-3 text-xs" style={{ borderTop: '1px solid rgba(148, 163, 184, 0.12)' }}>
              <p className="status-title tabular-nums">
                Showing {(startIdx + 1).toLocaleString()}&ndash;{endIdx.toLocaleString()} of {totalItems.toLocaleString()}
              </p>
              <div className="flex flex-wrap items-center gap-1">
                <button
                  type="button"
                  onClick={() => changePage(safePage - 1)}
                  disabled={safePage === 1}
                  className="filter-pill px-2.5 py-1 rounded-full font-medium disabled:opacity-40 disabled:pointer-events-none cursor-pointer"
                >
                  &lsaquo; Prev
                </button>
                {pageRange.map((item, idx) =>
                  item === '...' ? (
                    <span key={`dots-${idx}`} className="status-title px-1.5">...</span>
                  ) : (
                    <button
                      key={item}
                      type="button"
                      onClick={() => changePage(item)}
                      aria-pressed={item === safePage}
                      className="filter-pill px-2.5 py-1 rounded-full font-medium tabular-nums cursor-pointer"
                    >
                      {item}
                    </button>
                  )
                )}
                <button
                  type="button"
                  onClick={() => changePage(safePage + 1)}
                  disabled={safePage === totalPages}
                  className="filter-pill px-2.5 py-1 rounded-full font-medium disabled:opacity-40 disabled:pointer-events-none cursor-pointer"
                >
                  Next &rsaquo;
                </button>
              </div>
            </nav>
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
