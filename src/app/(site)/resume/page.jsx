import Link from 'next/link';
import { HEADSHOT } from "@/data/headshot";
import Image from 'next/image';
import { ArrowUpRight, Download, Mail } from 'lucide-react';
import { siteConfig, experiences, projects } from '@/data/portfolio';

export const metadata = {
  title: 'Resume — Raman Daksh, Backend / Platform Engineer',
  description:
    'Resume of Raman Daksh, Backend / Platform Engineer in Dehradun, India: Laravel/PHP APIs, PostgreSQL, Redis, Linux deployment since May 2024 (~2.5 years). Open to remote work and relocation.',
  alternates: { canonical: 'https://dakshraman.in/resume' },
  openGraph: {
    title: 'Resume — Raman Daksh, Backend / Platform Engineer',
    description:
      'Laravel/PHP APIs, PostgreSQL, Redis and Linux deployment since May 2024. Experience, skills, selected projects and education.',
    url: 'https://dakshraman.in/resume',
    images: [{ url: '/og.png', width: 1200, height: 630, alt: 'Raman Daksh resume' }],
  },
};

const skillRows = [
  ['Backend', 'PHP, Laravel, REST APIs, Sanctum/JWT auth, queues, WebSockets'],
  ['Data', 'MySQL, PostgreSQL, PostGIS, Redis, SQLite'],
  ['Platform', 'Linux, Nginx, Docker, GitHub Actions CI/CD, TLS automation'],
  ['Secondary', 'Flutter/Dart integration, Vue.js, TypeScript, Go (independent projects)'],
];

const resumeProjects = projects.filter((p) =>
  ['CloudDeck', 'Borrow Nearby', 'Advanced School ERP', 'Laravel AI Debugger', 'Devkit'].some((name) =>
    p.title.startsWith(name),
  ),
);

export default function ResumePage() {
  const personJsonLd = {
    '@context': 'https://schema.org',
    '@type': 'Person',
    name: 'Raman Daksh',
    jobTitle: 'Backend / Platform Engineer',
    email: siteConfig.email,
    url: 'https://dakshraman.in/resume',
    sameAs: [siteConfig.github, siteConfig.linkedin],
    address: { '@type': 'PostalAddress', addressLocality: 'Dehradun', addressCountry: 'IN' },
  };

  return (
    <div className="pt-24 pb-20 md:pt-32 md:pb-28">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(personJsonLd) }}
      />
      <div className="max-w-[900px] mx-auto px-4 sm:px-6">
        <div className="mb-8">
          <Link href="/" className="text-xs font-mono text-[var(--muted-fg)] hover:text-[var(--accent)] transition-colors">
            ← Back to Home
          </Link>
        </div>

        <header className="flex flex-col sm:flex-row sm:items-center gap-6 mb-10">
          <Image
            src={HEADSHOT}
            alt="Raman Daksh, Backend / Platform Engineer"
            width={112}
            height={112}
            priority
            className="rounded-full object-cover ring-2 ring-[var(--subtle-border)]"
          />
          <div>
            <h1 className="text-4xl sm:text-5xl font-bold tracking-tight text-[var(--fg-page)]">Raman Daksh</h1>
            <p className="text-lg font-medium text-[var(--accent)] mt-1">Backend / Platform Engineer</p>
            <p className="text-sm text-[var(--muted-fg)] mt-2">
              Dehradun, India · +91 8958224019 · {siteConfig.email}
              <br />
              dakshraman.in · github.com/dakshraman · linkedin.com/in/dakshraman
            </p>
          </div>
        </header>

        <div className="flex flex-wrap gap-3 mb-14">
          <a href="/Raman-Daksh-Backend-Engineer.pdf" download className="btn-primary">
            <Download className="w-4 h-4" /> Download PDF resume
          </a>
          <Link href="/hire" className="btn-ghost">
            Hire me <ArrowUpRight className="w-4 h-4" />
          </Link>
          <a href={`mailto:${siteConfig.email}`} className="btn-ghost">
            <Mail className="w-4 h-4" /> Email
          </a>
        </div>

        <section className="mb-12">
          <h2 className="text-sm font-mono uppercase tracking-[0.2em] text-[var(--fg-page)] font-bold border-b border-[var(--subtle-border)] pb-2 mb-4">Summary</h2>
          <p className="text-base text-[var(--muted-fg)] leading-relaxed">
            Backend / Platform Engineer with professional engineering experience since May 2024 (~2.5 years).
            Core: PHP/Laravel REST APIs, MySQL/PostgreSQL, Redis queues and Linux deployment, with Flutter app
            integration as a secondary skill. AI-assisted development with human-owned verification: PHPUnit/Pest
            feature tests, code-review checklist, query/N+1 profiling and rollback notes. Performance numbers are
            only quoted where measured.
          </p>
        </section>

        <section className="mb-12">
          <h2 className="text-sm font-mono uppercase tracking-[0.2em] text-[var(--fg-page)] font-bold border-b border-[var(--subtle-border)] pb-2 mb-4">Skills</h2>
          <dl className="space-y-2 text-base">
            {skillRows.map(([label, value]) => (
              <div key={label} className="flex flex-col sm:flex-row sm:gap-6">
                <dt className="font-semibold text-[var(--fg-page)] sm:w-28 shrink-0">{label}</dt>
                <dd className="text-[var(--muted-fg)]">{value}</dd>
              </div>
            ))}
          </dl>
        </section>

        <section className="mb-12">
          <h2 className="text-sm font-mono uppercase tracking-[0.2em] text-[var(--fg-page)] font-bold border-b border-[var(--subtle-border)] pb-2 mb-6">Experience</h2>
          <div className="space-y-8">
            {experiences.map((job) => (
              <article key={`${job.role}-${job.company}`}>
                <div className="flex flex-wrap items-baseline justify-between gap-2">
                  <h3 className="text-lg font-bold text-[var(--fg-page)]">{job.role}</h3>
                  <span className="text-sm font-mono text-[var(--muted-fg)]">{job.period}</span>
                </div>
                <p className="text-sm font-medium text-[var(--accent)]">
                  {job.company} <span className="text-[var(--muted-fg)] font-normal">· {job.location}</span>
                </p>
                <p className="text-base text-[var(--muted-fg)] leading-relaxed mt-2">{job.description}</p>
              </article>
            ))}
          </div>
        </section>

        <section className="mb-12">
          <h2 className="text-sm font-mono uppercase tracking-[0.2em] text-[var(--fg-page)] font-bold border-b border-[var(--subtle-border)] pb-2 mb-6">Selected Projects</h2>
          <ul className="space-y-4">
            {resumeProjects.map((project) => (
              <li key={project.title} className="text-base leading-relaxed">
                <span className="font-bold text-[var(--fg-page)]">{project.title}</span>
                {(project.link || project.github) && (
                  <>
                    {' — '}
                    <a
                      href={project.link || project.github}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-[var(--accent)] hover:underline inline-flex items-center gap-0.5"
                    >
                      {(project.link || project.github).replace('https://', '')}
                      <ArrowUpRight className="w-3.5 h-3.5" />
                    </a>
                  </>
                )}
                <span className="text-[var(--muted-fg)]">. {project.description}</span>
              </li>
            ))}
          </ul>
        </section>

        <section>
          <h2 className="text-sm font-mono uppercase tracking-[0.2em] text-[var(--fg-page)] font-bold border-b border-[var(--subtle-border)] pb-2 mb-4">Education</h2>
          <div className="space-y-2 text-base">
            <p className="flex flex-wrap justify-between gap-2">
              <span><strong className="text-[var(--fg-page)]">MCA</strong> <span className="text-[var(--muted-fg)]">— Uttaranchal University, Dehradun</span></span>
              <span className="font-mono text-sm text-[var(--muted-fg)]">2022 – 2024</span>
            </p>
            <p className="flex flex-wrap justify-between gap-2">
              <span><strong className="text-[var(--fg-page)]">BCA</strong> <span className="text-[var(--muted-fg)]">— Kumaun University</span></span>
              <span className="font-mono text-sm text-[var(--muted-fg)]">2019 – 2022</span>
            </p>
          </div>
        </section>
      </div>
    </div>
  );
}
