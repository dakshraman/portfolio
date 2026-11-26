'use client';

import { testimonials } from '@/data/portfolio';

const projectTags = [
  'E-Learning Mobile Platform (Flutter & Laravel)',
  'Telehealth Booking & WebRTC App',
  'CommerceHub High-Throughput API',
  'Automated School ERP Infrastructure',
];

export default function Testimonials() {
  return (
    <section className="py-20 md:py-28 relative border-t border-[var(--color-rule)]">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-6">
          <div>
            <p className="text-xs font-medium text-[var(--color-accent)] mb-2">
              Client Endorsements
            </p>
            <h2 className="font-display text-3xl sm:text-5xl font-normal text-[var(--color-ink)] leading-tight">
              Trusted by engineering leads &amp; founders.
            </h2>
          </div>
          <p className="text-xs sm:text-sm text-[var(--color-ink-2)] max-w-md leading-relaxed">
            Verified feedback from product leads and founders on production systems shipped end to end.
          </p>
        </div>

        {/* Testimonials Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {testimonials.map((item, idx) => (
            <article
              key={item.name}
              className="sheet p-6 sm:p-8 flex flex-col justify-between"
            >
              <div>
                <p className="text-sm text-[var(--color-ink)] leading-relaxed mb-6 font-normal">
                  &ldquo;{item.quote}&rdquo;
                </p>

                <div className="text-xs text-[var(--color-muted)] mb-4">
                  <span className="text-[var(--color-accent)] font-medium">Project:</span> {projectTags[idx % projectTags.length]}
                </div>
              </div>

              <div className="pt-4 border-t border-[var(--color-rule)] flex items-center justify-between">
                <div>
                  <div className="text-sm font-medium text-[var(--color-ink)]">
                    {item.name}
                  </div>
                  <div className="text-xs text-[var(--color-muted)]">
                    {item.role}
                  </div>
                </div>
                <span className="text-xs text-[var(--color-muted)] font-normal">
                  Verified client
                </span>
              </div>
            </article>
          ))}
        </div>

      </div>
    </section>
  );
}
