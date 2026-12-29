import { useEffect, useMemo, useState } from 'react';

const AREAS = ['All', 'NLP', 'Computer Vision', 'Multimodal'];

const GROUPS = [
  {
    id: 'faculty',
    label: 'Faculty and Principal Investigator',
    emptyText: '',
  },
  {
    id: 'researchers',
    label: 'Researchers and PhD Students',
    emptyText: '',
  },
  {
    id: 'students',
    label: 'Graduate and Undergraduate Students',
    emptyText: 'No student members currently listed. Open to motivated MSc and BSc students interested in NLP and Computer Vision.',
  },
  {
    id: 'alumni',
    label: 'Alumni',
    emptyText: 'No alumni recorded yet — our founding cohort is currently active.',
  },
];

function LinkIcon({ type }) {
  if (type === 'scholar') {
    return <img src="https://cdn.jsdelivr.net/gh/homarr-labs/dashboard-icons/svg/google-scholar.svg" alt="" aria-hidden="true" className="w-4 h-4 flex-shrink-0" />;
  }
  if (type === 'github') {
    return <img src="https://cdn.jsdelivr.net/gh/homarr-labs/dashboard-icons/svg/github-light.svg" alt="" aria-hidden="true" className="w-4 h-4 flex-shrink-0" />;
  }
  if (type === 'huggingface') {
    return <img src="https://cdn.jsdelivr.net/gh/homarr-labs/dashboard-icons/svg/hugging-face.svg" alt="" aria-hidden="true" className="w-4 h-4 flex-shrink-0" />;
  }
  if (type === 'email') {
    return <img src="https://cdn.jsdelivr.net/gh/homarr-labs/dashboard-icons/svg/gmail.svg" alt="" aria-hidden="true" className="w-4 h-4 flex-shrink-0" />;
  }
  if (type === 'linkedin') {
    return (
      <svg className="w-3.5 h-3.5 flex-shrink-0" aria-hidden="true" viewBox="0 0 24 24" fill="currentColor">
        <path d="M19 3a2 2 0 012 2v14a2 2 0 01-2 2H5a2 2 0 01-2-2V5a2 2 0 012-2h14m-.5 15.5v-5.3a3.26 3.26 0 00-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 011.4 1.4v4.93h2.75M6.88 8.56a1.68 1.68 0 001.68-1.68c0-.93-.75-1.69-1.68-1.69a1.69 1.69 0 00-1.69 1.69c0 .93.76 1.68 1.69 1.68m1.39 9.94v-8.37H5.5v8.37h2.77z" />
      </svg>
    );
  }
  return (
    <svg className="w-3.5 h-3.5 flex-shrink-0" aria-hidden="true" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
      <path strokeLinecap="round" strokeLinejoin="round" d="M21 12a9 9 0 01-9 9m9-9a9 9 0 00-9-9m9 9H3m9 9a9 9 0 01-9-9m9 9c1.657 0 3-4.03 3-9s-1.343-9-3-9m0 18c-1.657 0-3-4.03-3-9s1.343-9 3-9" />
    </svg>
  );
}

function getMemberLinks(links = {}) {
  const items = [];
  if (links.scholar) items.push({ key: 'scholar', label: 'Scholar', href: links.scholar, external: true });
  if (links.github) items.push({ key: 'github', label: 'GitHub', href: links.github, external: true });
  if (links.huggingface) items.push({ key: 'huggingface', label: 'Hugging Face', href: links.huggingface, external: true });
  if (links.linkedin) items.push({ key: 'linkedin', label: 'LinkedIn', href: links.linkedin, external: true });
  if (links.website) items.push({ key: 'website', label: 'Website', href: links.website, external: true });
  if (links.email) items.push({ key: 'email', label: 'Email', href: `mailto:${links.email}`, external: false });
  return items;
}

function getAffiliationLines(affiliation) {
  const lines = Array.isArray(affiliation) ? affiliation : String(affiliation || '').split('\n');
  return lines.map((l) => l.trim()).filter(Boolean);
}

export default function MembersPage() {
  const [members, setMembers] = useState([]);
  const [status, setStatus] = useState('loading');
  const [area, setArea] = useState('All');

  useEffect(() => {
    let active = true;
    fetch('/data/members.json', { cache: 'no-store' })
      .then((res) => {
        if (!res.ok) throw new Error(`HTTP ${res.status}`);
        return res.json();
      })
      .then((data) => {
        if (active) {
          setMembers(Array.isArray(data) ? data : []);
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

  const filtered = useMemo(
    () => members.filter((m) => area === 'All' || (Array.isArray(m.focus) && m.focus.includes(area))),
    [members, area]
  );

  return (
    <>
      <main id="main-content" className="page-enter relative z-10 flex-1 w-full max-w-5xl mx-auto px-4 sm:px-6 pt-8 pb-16">
        <section className="text-center mb-10">
          <div className="pill inline-flex items-center gap-2 px-3.5 py-1 rounded-full text-xs font-medium mb-4">
            <svg className="pill-icon w-3.5 h-3.5" aria-hidden="true" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
              <path strokeLinecap="round" strokeLinejoin="round" d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0z" />
            </svg>
            <span>Our People</span>
          </div>

          <h1 className="heading text-4xl sm:text-5xl font-black tracking-tight mb-3">
            Members
          </h1>

          <p className="subtitle text-base sm:text-lg max-w-2xl mx-auto leading-relaxed">
            Researchers, engineers, and students building <span className="accent-cyan font-semibold">Natural Language Processing</span> and{' '}
            <span className="accent-blue font-semibold">Computer Vision</span> at CoTuLabs in Can Tho, Vietnam.
          </p>
        </section>

        <section aria-label="Filter members" className="flex flex-wrap items-center justify-between gap-3 mb-10">
          <div role="group" aria-label="Filter by research focus" className="flex flex-wrap items-center gap-2">
            {AREAS.map((item) => (
              <button
                key={item}
                type="button"
                onClick={() => setArea(item)}
                aria-pressed={area === item}
                className="filter-pill px-3.5 py-1.5 rounded-full text-xs sm:text-sm font-medium cursor-pointer"
              >
                {item}
              </button>
            ))}
          </div>
          <p aria-live="polite" className="status-title text-xs sm:text-sm tabular-nums">
            {status === 'loading'
              ? 'Loading...'
              : status === 'error'
                ? 'Failed to load'
                : `${filtered.length} ${filtered.length === 1 ? 'member' : 'members'}`}
          </p>
        </section>

        <div className="flex flex-col gap-12">
          {status === 'loading' && (
            <div className="surface-card rounded-2xl p-10 text-center">
              <p className="subtitle text-sm">Loading members...</p>
            </div>
          )}

          {status === 'error' && (
            <div className="surface-card rounded-2xl p-10 text-center">
              <p className="heading font-semibold text-base mb-1">Could not load members</p>
              <p className="subtitle text-sm">
                Check that <code className="font-mono">data/members.json</code> exists.
              </p>
            </div>
          )}

          {status === 'ready' && filtered.length === 0 && (
            <div className="surface-card rounded-2xl p-10 text-center">
              <p className="heading font-semibold text-base mb-1">No matching members</p>
              <p className="subtitle text-sm">Select another research focus filter above.</p>
            </div>
          )}

          {status === 'ready' &&
            filtered.length > 0 &&
            GROUPS.map((group) => {
              const people = filtered.filter((m) => m.group === group.id);
              if (people.length === 0) {
                if (area === 'All' && group.emptyText) {
                  return (
                    <section key={group.id} aria-label={group.label}>
                      <div className="flex items-center gap-3 mb-4">
                        <h2 className="heading text-xl sm:text-2xl font-black tracking-tight">{group.label}</h2>
                        <div className="h-px flex-1 border-t divider" />
                      </div>
                      <div className="surface-card--static rounded-2xl px-5 py-6 text-center" style={{ borderStyle: 'dashed' }}>
                        <p className="subtitle text-xs sm:text-sm italic">{group.emptyText}</p>
                      </div>
                    </section>
                  );
                }
                return null;
              }

              if (group.id === 'alumni') {
                return (
                  <section key={group.id} aria-label={group.label}>
                    <div className="flex items-center gap-3 mb-4">
                      <h2 className="heading text-xl sm:text-2xl font-black tracking-tight">{group.label}</h2>
                      <div className="h-px flex-1 border-t divider" />
                    </div>
                    <ul className="flex flex-col gap-2.5">
                      {people.map((member) => (
                        <li key={member.name} className="surface-card rounded-xl px-4 py-3 flex flex-wrap items-center justify-between gap-3">
                          <div>
                            <p className="heading font-bold text-sm sm:text-base">{member.name}</p>
                            <p className="subtitle text-xs sm:text-sm">
                              {member.role} · {getAffiliationLines(member.affiliation).join(', ')}
                            </p>
                          </div>
                          <div className="flex flex-wrap items-center gap-2">
                            {getMemberLinks(member.links).map((item) => (
                              <a
                                key={item.key}
                                href={item.href}
                                target={item.external ? '_blank' : undefined}
                                rel={item.external ? 'noopener noreferrer' : undefined}
                                className="action-chip px-2.5 py-1 rounded-full text-xs font-medium inline-flex items-center gap-1.5"
                              >
                                <LinkIcon type={item.key} />
                                <span>{item.label}</span>
                              </a>
                            ))}
                          </div>
                        </li>
                      ))}
                    </ul>
                  </section>
                );
              }

              const gridCols = group.id === 'faculty' ? 'grid-cols-1 md:grid-cols-2' : 'grid-cols-1 md:grid-cols-2 lg:grid-cols-3';

              return (
                <section key={group.id} aria-label={group.label}>
                  <div className="flex items-center gap-3 mb-4">
                    <h2 className="heading text-xl sm:text-2xl font-black tracking-tight">{group.label}</h2>
                    <div className="h-px flex-1 border-t divider" />
                  </div>
                  <ul className={`grid ${gridCols} gap-4`}>
                    {people.map((member) => (
                      <li key={member.name} className="surface-card rounded-2xl p-5 flex flex-col gap-4">
                        <div className="flex items-center gap-4">
                          {member.avatar ? (
                            <img src={member.avatar} alt={member.name} className="logo-img w-16 h-16 rounded-full object-cover border-2 flex-shrink-0 shadow-md" />
                          ) : (
                            <div className="avatar-monogram w-16 h-16 rounded-full flex items-center justify-center text-lg font-extrabold tracking-tight flex-shrink-0 shadow-md" aria-hidden="true">
                              {member.initials}
                            </div>
                          )}
                          <div className="min-w-0">
                            <h3 className="heading text-lg font-bold leading-snug truncate">{member.name}</h3>
                            <p className="accent-cyan text-xs sm:text-sm font-semibold mb-0.5">{member.role}</p>
                            {getAffiliationLines(member.affiliation).map((line) => (
                              <p key={line} className="status-title text-xs leading-snug">{line}</p>
                            ))}
                          </div>
                        </div>

                        {Array.isArray(member.interests) && member.interests.length > 0 && (
                          <div className="flex flex-wrap gap-1.5">
                            {member.interests.map((tag) => (
                              <span key={tag} className="ict-tag text-[11px] font-medium px-2.5 py-0.5 rounded-full">
                                {tag}
                              </span>
                            ))}
                          </div>
                        )}

                        <div className="flex flex-wrap gap-2 mt-auto pt-1">
                          {getMemberLinks(member.links).map((item) => (
                            <a
                              key={item.key}
                              href={item.href}
                              target={item.external ? '_blank' : undefined}
                              rel={item.external ? 'noopener noreferrer' : undefined}
                              className="action-chip px-2.5 py-1 rounded-full text-xs font-medium inline-flex items-center gap-1.5"
                            >
                              <LinkIcon type={item.key} />
                              <span>{item.label}</span>
                            </a>
                          ))}
                        </div>
                      </li>
                    ))}
                  </ul>
                </section>
              );
            })}
        </div>
      </main>

      <footer className="relative z-10 flex flex-col items-center gap-2 pb-6 pt-4 px-4 text-center">
        <p className="status-title text-[10px] opacity-75">
          &copy; 2026 CoTuLabs. All rights reserved.
        </p>
      </footer>
    </>
  );
}
