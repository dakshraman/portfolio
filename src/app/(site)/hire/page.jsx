import Link from 'next/link';
import { ArrowUpRight, CheckCircle2, Download, Mail } from 'lucide-react';
import { siteConfig } from '@/data/portfolio';

export const metadata = {
  title: 'Hire Raman Daksh — Backend / Platform Engineer',
  description:
    'Hire Raman Daksh as a Backend / Platform Engineer: Laravel/PHP APIs, PostgreSQL, Redis, Linux deployment. Remote from India, open to relocation, 30-day notice period.',
  alternates: { canonical: 'https://dakshraman.in/hire' },
  openGraph: {
    title: 'Hire Raman Daksh — Backend / Platform Engineer',
    description:
      'Backend/platform roles: Laravel APIs, databases, queues and deployment, with verifiable open-source projects. Remote or relocation.',
    url: 'https://dakshraman.in/hire',
    images: [{ url: '/og.png', width: 1200, height: 630, alt: 'Hire Raman Daksh' }],
  },
};

const fits = [
  'Backend Engineer (Laravel/PHP) — REST APIs, auth, payments, webhooks, queues',
  'Platform Engineer — Linux/Nginx deployment, Docker, CI/CD, TLS automation',
  'Full-stack roles where the backend is the hard part (Vue.js / Next.js front ends)',
  'Flutter integration against an API I own end to end (secondary skill)',
];

const proof = [
  'CloudDeck (open source): Go daemon + Next.js panel managing 4 PHP runtime versions (8.1–8.4), MariaDB, email and automated TLS',
  'Borrow Nearby: Flutter iOS/Android from 1 codebase on a Laravel API with PostGIS search and WebSocket chat',
  'Advanced School ERP: Laravel + PostgreSQL with 5-role RBAC across admissions, fees, gradebooks and payroll',
  'Laravel AI Debugger and Devkit (open source, 0 external runtime dependencies) — code you can read before you hire',
];

export default function HirePage() {
  return (
    <div className="pt-24 pb-20 md:pt-32 md:pb-28">
      <div className="max-w-[900px] mx-auto px-4 sm:px-6">
        <div className="mb-8">
          <Link href="/" className="text-xs font-mono text-[var(--muted-fg)] hover:text-[var(--accent)] transition-colors">
            ← Back to Home
          </Link>
        </div>

        <h1 className="text-4xl sm:text-5xl font-bold tracking-tight text-[var(--fg-page)] leading-[1.1] mb-6">
          Hire a Backend / Platform Engineer
        </h1>
        <p className="text-base sm:text-lg text-[var(--muted-fg)] leading-relaxed max-w-3xl mb-10">
          I&apos;m Raman Daksh, based in Dehradun, India, with professional engineering experience since May 2024
          (~2.5 years): PHP/Laravel APIs, MySQL/PostgreSQL, Redis queues and Linux deployment. I work async-first
          with written updates and reviewed pull requests, and I only quote numbers I have actually measured.
        </p>

        <div className="flex flex-wrap gap-3 mb-14">
          <a href={`mailto:${siteConfig.email}`} className="btn-primary">
            <Mail className="w-4 h-4" /> {siteConfig.email}
          </a>
          <Link href="/resume" className="btn-ghost">
            View resume <ArrowUpRight className="w-4 h-4" />
          </Link>
          <a href="/Raman-Daksh-Backend-Engineer.pdf" download className="btn-ghost">
            <Download className="w-4 h-4" /> PDF resume
          </a>
        </div>

        <section className="mb-12">
          <h2 className="text-2xl font-bold tracking-tight text-[var(--fg-page)] mb-5">Roles I fit</h2>
          <ul className="space-y-3">
            {fits.map((fit) => (
              <li key={fit} className="flex items-start gap-3 text-base text-[var(--muted-fg)] leading-relaxed">
                <CheckCircle2 className="w-5 h-5 text-[var(--accent)] shrink-0 mt-0.5" />
                <span>{fit}</span>
              </li>
            ))}
          </ul>
        </section>

        <section className="mb-12">
          <h2 className="text-2xl font-bold tracking-tight text-[var(--fg-page)] mb-5">Proof, not adjectives</h2>
          <ul className="space-y-3">
            {proof.map((item) => (
              <li key={item} className="flex items-start gap-3 text-base text-[var(--muted-fg)] leading-relaxed">
                <CheckCircle2 className="w-5 h-5 text-[var(--accent)] shrink-0 mt-0.5" />
                <span>{item}</span>
              </li>
            ))}
          </ul>
          <p className="mt-5 text-sm text-[var(--muted-fg)]">
            Full write-ups are in the{' '}
            <Link href="/#case-studies" className="font-semibold text-[var(--fg-page)] hover:text-[var(--accent)] transition-colors">
              case studies
            </Link>{' '}
            on the homepage.
          </p>
        </section>

        <section className="mb-12">
          <h2 className="text-2xl font-bold tracking-tight text-[var(--fg-page)] mb-5">Logistics</h2>
          <dl className="space-y-3 text-base">
            {[
              ['Location', 'Dehradun, India (IST)'],
              ['Remote', 'Yes — async-first, with an overlap window agreed per team'],
              ['Relocation', 'Open to relocation with visa sponsorship'],
              ['Notice period', '30 days'],
              ['Languages', 'English and Hindi'],
              ['How I work', 'PHPUnit/Pest feature tests, code-review checklist (auth, validation, N+1, error handling), query profiling, rollback notes on deploys'],
            ].map(([label, value]) => (
              <div key={label} className="flex flex-col sm:flex-row sm:gap-6">
                <dt className="font-semibold text-[var(--fg-page)] sm:w-36 shrink-0">{label}</dt>
                <dd className="text-[var(--muted-fg)]">{value}</dd>
              </div>
            ))}
          </dl>
        </section>

        <section className="bento-card p-6 sm:p-8">
          <h2 className="text-xl font-bold text-[var(--fg-page)] mb-3">Project work instead?</h2>
          <p className="text-base text-[var(--muted-fg)] leading-relaxed mb-5">
            For fixed-price MVP sprints and codebase audits, see the freelance page — scoped milestones quoted in
            writing, no hourly rate card.
          </p>
          <Link href="/freelance" className="btn-ghost">
            Freelance engagements <ArrowUpRight className="w-4 h-4" />
          </Link>
        </section>
      </div>
    </div>
  );
}
