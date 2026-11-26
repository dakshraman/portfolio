'use client';

import { Icon } from '@iconify/react';
import { Terminal, CheckCircle2, ShieldCheck } from 'lucide-react';
import { aboutText } from '@/data/portfolio';

const track1 = [
  { name: 'Laravel', icon: 'logos:laravel', category: 'Backend' },
  { name: 'Flutter', icon: 'logos:flutter', category: 'Mobile' },
  { name: 'PHP', icon: 'logos:php', category: 'Backend' },
  { name: 'Go', icon: 'logos:go', category: 'Systems' },
  { name: 'Python', icon: 'logos:python', category: 'Backend' },
  { name: 'REST APIs', icon: 'tabler:api', category: 'Backend' },
  { name: 'MySQL', icon: 'logos:mysql-icon', category: 'Database' },
  { name: 'PostgreSQL', icon: 'logos:postgresql', category: 'Database' },
  { name: 'Redis', icon: 'logos:redis', category: 'Cache' },
  { name: 'React', icon: 'logos:react', category: 'Frontend' },
  { name: 'Next.js', icon: 'logos:nextjs-icon', category: 'Frontend' },
  { name: 'Dart', icon: 'logos:dart', category: 'Mobile' },
];

const track2 = [
  { name: 'Docker', icon: 'logos:docker-icon', category: 'DevOps' },
  { name: 'Linux', icon: 'logos:linux-tux', category: 'Systems' },
  { name: 'Nginx', icon: 'logos:nginx', category: 'Web Server' },
  { name: 'Git', icon: 'logos:git-icon', category: 'VCS' },
  { name: 'TypeScript', icon: 'logos:typescript-icon', category: 'Frontend' },
  { name: 'Tailwind CSS', icon: 'logos:tailwindcss-icon', category: 'Styling' },
  { name: 'Vue.js', icon: 'logos:vue', category: 'Frontend' },
  { name: 'CI/CD Pipelines', icon: 'logos:github-actions', category: 'DevOps' },
  { name: 'PostGIS', icon: 'logos:postgresql', category: 'Spatial' },
  { name: 'Android', icon: 'logos:android-icon', category: 'Mobile' },
  { name: 'iOS', icon: 'logos:apple', category: 'Mobile' },
  { name: 'PowerDNS', icon: 'tabler:network', category: 'Networking' },
];

export default function About() {
  return (
    <section id="about" className="py-20 md:py-28 relative border-t border-[var(--color-rule)]">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-6">
          <div>
            <p className="text-xs font-medium text-[var(--color-accent)] mb-2">
              Background &amp; Philosophy
            </p>
            <h2 className="font-display text-3xl sm:text-5xl font-normal text-[var(--color-ink)] leading-tight">
              Engineering with purpose.
            </h2>
          </div>
          <p className="text-xs sm:text-sm text-[var(--color-ink-2)] max-w-md leading-relaxed">
            Bridging high-level product strategy with low-level implementation details. Built to scale, not just to demo.
          </p>
        </div>

        {/* Narrative & Principles */}
        <article className="sheet crop p-6 sm:p-9 mb-12">
          <h3 className="font-display text-2xl font-normal text-[var(--color-ink)] mb-4">
            Code that scales with your ambition.
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 text-sm text-[var(--color-ink-2)] leading-relaxed mb-8">
            {aboutText.map((paragraph, i) => (
              <p key={i}>{paragraph}</p>
            ))}
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 pt-6 border-t border-[var(--color-rule)]">
            <div className="flex items-start gap-3">
              <CheckCircle2 className="w-5 h-5 text-[var(--color-accent)] shrink-0 mt-0.5" aria-hidden="true" />
              <div>
                <h4 className="text-sm font-medium text-[var(--color-ink)]">
                  Pragmatic Architecture
                </h4>
                <p className="text-xs text-[var(--color-muted)] mt-1 leading-relaxed">
                  No unnecessary complexity. Choosing proven patterns for current scale and future extensibility.
                </p>
              </div>
            </div>

            <div className="flex items-start gap-3">
              <ShieldCheck className="w-5 h-5 text-[var(--color-accent)] shrink-0 mt-0.5" aria-hidden="true" />
              <div>
                <h4 className="text-sm font-medium text-[var(--color-ink)]">
                  Clear Ownership
                </h4>
                <p className="text-xs text-[var(--color-muted)] mt-1 leading-relaxed">
                  Proactive communication, transparent staging builds, and reliable delivery milestones.
                </p>
              </div>
            </div>
          </div>
        </article>

        {/* Technical Stack */}
        <div>
          <div className="flex items-center gap-2 mb-4">
            <Terminal className="w-4 h-4 text-[var(--color-accent)]" aria-hidden="true" />
            <h3 className="text-xs font-medium text-[var(--color-ink)]">
              Technical Stack &amp; Tooling
            </h3>
          </div>

          <div className="marquee-container marquee-mask space-y-3 overflow-hidden py-1">
            <div className="animate-marquee-left gap-3">
              {[...track1, ...track1].map((tech, idx) => (
                <div
                  key={`track1-${tech.name}-${idx}`}
                  className="shrink-0 px-3 py-1.5 rounded-[2px] bg-[var(--color-paper-2)] border border-[var(--color-rule)] flex items-center gap-2.5 text-xs text-[var(--color-ink)]"
                >
                  <Icon icon={tech.icon} className="w-4 h-4 shrink-0" />
                  <span className="font-medium">{tech.name}</span>
                  <span className="text-[10px] text-[var(--color-muted)]">{tech.category}</span>
                </div>
              ))}
            </div>

            <div className="animate-marquee-right gap-3">
              {[...track2, ...track2].map((tech, idx) => (
                <div
                  key={`track2-${tech.name}-${idx}`}
                  className="shrink-0 px-3 py-1.5 rounded-[2px] bg-[var(--color-paper-2)] border border-[var(--color-rule)] flex items-center gap-2.5 text-xs text-[var(--color-ink)]"
                >
                  <Icon icon={tech.icon} className="w-4 h-4 shrink-0" />
                  <span className="font-medium">{tech.name}</span>
                  <span className="text-[10px] text-[var(--color-muted)]">{tech.category}</span>
                </div>
              ))}
            </div>
          </div>
        </div>

      </div>
    </section>
  );
}
