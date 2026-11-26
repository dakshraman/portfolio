'use client';

import { Compass, Code2, ShieldCheck, Rocket } from 'lucide-react';

const steps = [
  {
    title: 'Discovery & System Blueprint',
    duration: '48 to 72 hours',
    description:
      'Dissecting product requirements, database relationships, and edge cases. Delivering schema architecture, API payload contracts, and fixed sprint milestones.',
    deliverables: ['Schema & Data Architecture', 'API Specs & Endpoints', 'Fixed Sprint Roadmap'],
    icon: Compass,
  },
  {
    title: 'Rapid Sprint Execution',
    duration: 'Weeks 1 to 3',
    description:
      'Milestone-driven engineering with complete visibility. Weekly testable staging builds, async video walkthroughs, and real-time Slack or Telegram progress.',
    deliverables: ['Clean, Documented Code', 'Weekly Staging Deployments', 'Daily Async Standups'],
    icon: Code2,
  },
  {
    title: 'Hardening & QA Stress Testing',
    duration: 'Week 4',
    description:
      'Rigorous verification before production: database query profiling, API rate-limiting checks, OWASP compliance review, and testing across iOS and Android devices.',
    deliverables: ['Zero Critical Vulnerabilities', 'Stress-Tested API Pipelines', 'Automated Test Coverage'],
    icon: ShieldCheck,
  },
  {
    title: 'Zero-Downtime Launch & Warranty',
    duration: 'Launch day and beyond',
    description:
      'Seamless production deployment on cloud infrastructure (Docker, DigitalOcean, or AWS) and store submission. Includes 30 days of complimentary post-launch support.',
    deliverables: ['Live Production Deployment', 'Store Review Approval', '30-Day Bug Warranty'],
    icon: Rocket,
  },
];

export default function Process() {
  return (
    <section id="process" className="py-20 md:py-28 relative border-t border-[var(--color-rule)]">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-6">
          <div>
            <p className="text-xs font-medium text-[var(--color-accent)] mb-2">
              Predictable Delivery
            </p>
            <h2 className="font-display text-3xl sm:text-5xl font-normal text-[var(--color-ink)] leading-tight">
              From whiteboard to production in 4 weeks.
            </h2>
          </div>
          <p className="text-xs sm:text-sm text-[var(--color-ink-2)] max-w-md leading-relaxed">
            A high-velocity, milestone-driven engineering workflow with continuous staging builds and transparent communication.
          </p>
        </div>

        {/* Studio Process Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {steps.map((step, idx) => {
            const Icon = step.icon;
            return (
              <article
                key={step.title}
                className="sheet p-6 flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between mb-4">
                    <span className="text-xs font-display text-[var(--color-accent)] tabular-nums">
                      Step 0{idx + 1}
                    </span>
                    <span className="text-[11px] text-[var(--color-muted)]">
                      {step.duration}
                    </span>
                  </div>

                  <div className="w-8 h-8 rounded-[2px] bg-[var(--color-paper-2)] text-[var(--color-ink)] flex items-center justify-center border border-[var(--color-rule)] mb-3">
                    <Icon className="w-4 h-4" aria-hidden="true" />
                  </div>

                  <h3 className="font-display text-lg font-normal text-[var(--color-ink)] mb-2">
                    {step.title}
                  </h3>
                  <p className="text-xs sm:text-sm text-[var(--color-ink-2)] leading-relaxed mb-4">
                    {step.description}
                  </p>
                </div>

                <div className="pt-3 border-t border-[var(--color-rule)] space-y-1">
                  {step.deliverables.map((item) => (
                    <div key={item} className="text-[11px] text-[var(--color-muted)] flex items-center gap-1.5">
                      <span className="w-1 h-1 rounded-full bg-[var(--color-accent)] shrink-0" />
                      <span>{item}</span>
                    </div>
                  ))}
                </div>
              </article>
            );
          })}
        </div>

      </div>
    </section>
  );
}
