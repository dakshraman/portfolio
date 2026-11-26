'use client';

import { Calendar, MapPin, FileText, ArrowUpRight } from 'lucide-react';
import { experiences } from '@/data/portfolio';

export default function Experience() {
  return (
    <section id="experience" className="py-20 md:py-28 relative border-t border-[var(--color-rule)]">
      <div className="max-w-5xl mx-auto px-4 sm:px-6">
        
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-6">
          <div>
            <p className="text-xs font-medium text-[var(--color-accent)] mb-2">
              Career Experience
            </p>
            <h2 className="font-display text-3xl sm:text-4xl font-normal text-[var(--color-ink)]">
              Work history &amp; engineering leadership.
            </h2>
          </div>
          <div className="flex flex-col sm:flex-row items-start sm:items-center gap-4">
            <p className="text-xs sm:text-sm text-[var(--color-ink-2)] max-w-sm">
              4+ years engineering scalable web APIs, real-time mobile platforms, and Linux cloud infrastructure.
            </p>
            <a
              href="/Raman-Daksh.pdf"
              target="_blank"
              rel="noopener noreferrer"
              className="btn-ghost text-xs shrink-0 inline-flex items-center gap-1.5"
              title="Download Raman Daksh Resume PDF"
            >
              <FileText className="w-3.5 h-3.5 text-[var(--color-accent)]" aria-hidden="true" />
              <span>Resume PDF</span>
              <ArrowUpRight className="w-3 h-3" aria-hidden="true" />
            </a>
          </div>
        </div>

        {/* Studio Specimen Set Rows */}
        <div className="border-t border-[var(--color-ink)]">
          {experiences.map((exp) => (
            <article 
              key={`${exp.company}-${exp.period}`}
              className="py-8 border-b border-[var(--color-rule)] grid grid-cols-1 md:grid-cols-12 gap-4 md:gap-6 items-start"
            >
              {/* Left Column: Period & Location */}
              <div className="md:col-span-3 text-xs text-[var(--color-muted)] space-y-1">
                <div className="font-medium text-[var(--color-ink)] tabular-nums">
                  {exp.period}
                </div>
                <div className="flex items-center gap-1">
                  <MapPin className="w-3 h-3 text-[var(--color-accent)] shrink-0" aria-hidden="true" />
                  <span>{exp.location}</span>
                </div>
              </div>

              {/* Middle Column: Role & Company & Description */}
              <div className="md:col-span-9 space-y-3">
                <div className="flex flex-col sm:flex-row sm:items-baseline justify-between gap-1">
                  <h3 className="font-display text-xl sm:text-2xl font-normal text-[var(--color-ink)]">
                    {exp.role}
                  </h3>
                  <span className="text-xs font-medium text-[var(--color-accent)]">
                    {exp.company}
                  </span>
                </div>

                <p className="text-sm text-[var(--color-ink-2)] leading-relaxed">
                  {exp.description}
                </p>

                {/* Technologies List */}
                <div className="flex flex-wrap gap-1.5 pt-1">
                  {exp.technologies.map((tech) => (
                    <span
                      key={tech}
                      className="text-xs px-2 py-0.5 rounded-[2px] bg-[var(--color-paper-2)] text-[var(--color-ink)] border border-[var(--color-rule)]"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>
            </article>
          ))}
        </div>

      </div>
    </section>
  );
}
