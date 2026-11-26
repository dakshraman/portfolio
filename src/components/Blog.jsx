'use client';

import Link from 'next/link';
import { ArrowUpRight } from 'lucide-react';
import { blogs } from '@/data/portfolio';

export default function Blog() {
  const featuredBlogs = blogs.slice(0, 4);

  return (
    <section id="blog" className="py-20 md:py-28 relative border-t border-[var(--color-rule)]">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-6">
          <div>
            <p className="text-xs font-medium text-[var(--color-accent)] mb-2">
              Engineering Notes
            </p>
            <h2 className="font-display text-3xl sm:text-5xl font-normal text-[var(--color-ink)] leading-tight">
              Latest technical writing.
            </h2>
          </div>
          <p className="text-xs sm:text-sm text-[var(--color-ink-2)] max-w-md leading-relaxed">
            Architectural patterns, benchmark studies, and practical guides on Laravel, Flutter, real-time systems, and software security.
          </p>
        </div>

        {/* Blog Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {featuredBlogs.map((article) => (
            <Link
              key={article.slug}
              href={`/blog/${article.slug}`}
              className="sheet p-6 sm:p-8 flex flex-col justify-between group block"
            >
              <div>
                <div className="flex items-center justify-between mb-3 text-xs text-[var(--color-muted)]">
                  <div className="flex items-center gap-2">
                    <span>{article.date}</span>
                    <span>/</span>
                    <span>{article.readTime}</span>
                  </div>
                  <ArrowUpRight className="w-3.5 h-3.5 text-[var(--color-muted)] group-hover:text-[var(--color-accent)] transition-colors" aria-hidden="true" />
                </div>

                <h3 className="font-display text-xl font-normal text-[var(--color-ink)] mb-3 group-hover:text-[var(--color-accent)] transition-colors">
                  {article.title}
                </h3>

                <p className="text-xs sm:text-sm text-[var(--color-ink-2)] leading-relaxed mb-6">
                  {article.excerpt}
                </p>
              </div>

              <div className="pt-3 border-t border-[var(--color-rule)] flex flex-wrap gap-1.5">
                {article.tags.map((tag) => (
                  <span
                    key={tag}
                    className="text-[11px] px-2 py-0.5 rounded-[2px] bg-[var(--color-paper-2)] text-[var(--color-muted)] border border-[var(--color-rule)]"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </Link>
          ))}
        </div>

      </div>
    </section>
  );
}
