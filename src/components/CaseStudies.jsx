import Link from 'next/link';
import { ArrowUpRight } from 'lucide-react';

const caseStudies = [
  {
    title: 'CloudDeck — Self-Hosted Hosting Control Panel',
    problem:
      'Running several PHP sites on one VPS usually means hand-editing Nginx vhosts, juggling PHP-FPM pools per version, and renewing TLS certificates by hand.',
    approach:
      'Built an open-source control panel: a Go daemon owns the system layer (Nginx, PHP-FPM, MariaDB, Postfix/Dovecot email, PowerDNS) and a Next.js UI drives it. It manages 4 PHP runtime versions (8.1–8.4) side by side with automated Let\u2019s Encrypt TLS.',
    outcome:
      'One panel provisions a site, its database, mailbox and certificate without manual server config. Code is public — the architecture is inspectable, not a claim.',
    tags: ['Go', 'Next.js', 'Linux', 'Nginx', 'TLS automation'],
    href: 'https://clouddeck.dakshraman.in',
    linkLabel: 'clouddeck.dakshraman.in',
  },
  {
    title: 'Borrow Nearby — Neighbourhood Lending Marketplace',
    problem:
      'A lending marketplace needs location search, real-time chat between neighbours, and an app that still works on patchy connections — from one small codebase.',
    approach:
      'Flutter app for iOS and Android from 1 codebase, backed by a Laravel API: PostGIS radius search for nearby items, WebSocket chat, and offline-first SQLite caching so listings survive connectivity drops.',
    outcome:
      'Live product at borrownearby.in, with the mobile and backend halves sharing one API contract instead of drifting apart.',
    tags: ['Flutter', 'Laravel', 'PostGIS', 'WebSockets', 'SQLite'],
    href: 'https://borrownearby.in',
    linkLabel: 'borrownearby.in',
  },
  {
    title: 'Advanced School ERP — Campus Platform',
    problem:
      'School administration spreads across admissions, fees, gradebooks and payroll, each with different staff permissions — spreadsheets stop being auditable fast.',
    approach:
      'Laravel + PostgreSQL platform covering admissions, fee reconciliation, gradebooks and payroll behind 5-role RBAC, so each role sees and changes only what it should.',
    outcome:
      'One system of record for campus operations, with permission boundaries enforced in the backend rather than by convention.',
    tags: ['Laravel', 'PostgreSQL', 'RBAC', 'REST APIs'],
    href: 'https://erp-web-lctn.onrender.com/',
    linkLabel: 'Live demo',
  },
];

export default function CaseStudies() {
  return (
    <section id="case-studies" className="py-20 md:py-28 relative">
      <div className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8 xl:px-12">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-14 gap-4">
          <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-[var(--fg-page)]">
            Case studies
          </h2>
          <p className="text-sm text-[var(--muted-fg)] max-w-md">
            Real systems, with the problem, the approach and what shipped — numbers only where they can be checked.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {caseStudies.map((study) => (
            <article key={study.title} className="bento-card p-6 sm:p-8 flex flex-col">
              <h3 className="text-xl font-bold text-[var(--fg-page)] mb-5">{study.title}</h3>
              <dl className="space-y-4 text-sm leading-relaxed flex-1">
                <div>
                  <dt className="font-mono text-[11px] uppercase tracking-wider text-[var(--accent)] font-semibold mb-1">Problem</dt>
                  <dd className="text-[var(--muted-fg)]">{study.problem}</dd>
                </div>
                <div>
                  <dt className="font-mono text-[11px] uppercase tracking-wider text-[var(--accent)] font-semibold mb-1">Approach</dt>
                  <dd className="text-[var(--muted-fg)]">{study.approach}</dd>
                </div>
                <div>
                  <dt className="font-mono text-[11px] uppercase tracking-wider text-[var(--accent)] font-semibold mb-1">Outcome</dt>
                  <dd className="text-[var(--muted-fg)]">{study.outcome}</dd>
                </div>
              </dl>
              <div className="pt-5 mt-6 border-t border-[var(--subtle-border)] flex flex-wrap items-center gap-1.5">
                {study.tags.map((tag) => (
                  <span key={tag} className="text-[11px] font-mono px-2 py-0.5 rounded-md bg-[var(--muted-bg)] text-[var(--muted-fg)]">
                    {tag}
                  </span>
                ))}
                <a
                  href={study.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="ml-auto inline-flex items-center gap-1 text-xs font-semibold text-[var(--fg-page)] hover:text-[var(--accent)] transition-colors"
                >
                  {study.linkLabel} <ArrowUpRight className="w-3.5 h-3.5" />
                </a>
              </div>
            </article>
          ))}
        </div>

        <p className="mt-8 text-sm text-[var(--muted-fg)]">
          More builds — Laravel AI Debugger, Laravel Browser Guard, Devkit — are in{' '}
          <Link href="/#projects" className="font-semibold text-[var(--fg-page)] hover:text-[var(--accent)] transition-colors">
            selected work
          </Link>
          .
        </p>
      </div>
    </section>
  );
}
