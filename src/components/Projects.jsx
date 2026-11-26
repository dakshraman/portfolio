'use client';

import { useState } from 'react';
import { ArrowUpRight } from 'lucide-react';
import { projects } from '@/data/portfolio';

const categories = ['All', 'Laravel', 'Flutter', 'DevOps', 'API', 'Full Stack'];
const flagshipTitles = ['CloudDeck', 'Borrow Nearby', 'Devkit', 'Advanced School ERP'];

export default function Projects() {
  const [activeCategory, setActiveCategory] = useState('All');

  // Filter out flagships so this section acts as a distinct client production archive
  const clientProjects = projects.filter(
    (p) => !flagshipTitles.some((flag) => p.title.toLowerCase().includes(flag.toLowerCase()))
  );

  const filteredProjects = clientProjects.filter((project) => {
    if (activeCategory === 'All') return true;
    if (activeCategory === 'Laravel') return project.tags.some((t) => t.toLowerCase().includes('laravel'));
    if (activeCategory === 'Flutter') return project.tags.some((t) => t.toLowerCase().includes('flutter'));
    if (activeCategory === 'DevOps') return project.tags.some((t) => t.toLowerCase().includes('devops') || t.toLowerCase().includes('cloud') || t.toLowerCase().includes('linux'));
    if (activeCategory === 'API') return project.tags.some((t) => t.toLowerCase().includes('api'));
    if (activeCategory === 'Full Stack') return project.tags.some((t) => t.toLowerCase().includes('full stack') || t.toLowerCase().includes('commerce') || t.toLowerCase().includes('crm'));
    return true;
  });

  return (
    <section id="projects" className="py-20 md:py-28 relative border-t border-[var(--color-rule)]">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        
        {/* Section Header */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between mb-12 gap-6">
          <div>
            <p className="text-xs font-medium text-[var(--color-accent)] mb-2">
              Production Archive
            </p>
            <h2 className="font-display text-3xl sm:text-4xl font-normal text-[var(--color-ink)]">
              Client systems delivered to production.
            </h2>
          </div>

          {/* Category Filter Tabs */}
          <div className="w-full sm:w-auto overflow-x-auto no-scrollbar py-1">
            <div className="inline-flex items-center gap-1 p-1 rounded-[3px] border border-[var(--color-rule)] bg-[var(--color-paper-2)]">
              {categories.map((category) => (
                <button
                  key={category}
                  onClick={() => setActiveCategory(category)}
                  className={`whitespace-nowrap shrink-0 px-3 py-1 rounded-[2px] text-xs font-medium transition-colors cursor-pointer ${
                    activeCategory === category
                      ? 'bg-[var(--color-accent)] text-[var(--color-accent-ink)] font-semibold'
                      : 'text-[var(--color-muted)] hover:text-[var(--color-ink)] hover:bg-[var(--color-paper-3)]'
                  }`}
                >
                  {category}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Projects Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredProjects.map((project) => (
            <article
              key={project.title}
              className="sheet p-6 flex flex-col justify-between"
            >
              <div>
                <div className="flex items-center justify-between mb-4">
                  <span className="text-xs px-2 py-0.5 rounded-[2px] bg-[var(--color-paper-2)] text-[var(--color-ink)] border border-[var(--color-rule)] font-normal">
                    {project.category}
                  </span>
                  {(project.link || project.github) && (
                    <a
                      href={project.link || project.github}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="w-7 h-7 rounded-[2px] border border-[var(--color-rule)] flex items-center justify-center text-[var(--color-muted)] hover:text-[var(--color-accent)] hover:border-[var(--color-accent)] transition-colors"
                      aria-label={`Open ${project.title}`}
                    >
                      <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
                    </a>
                  )}
                </div>

                <h3 className="font-display text-lg font-normal text-[var(--color-ink)] mb-2">
                  {(project.link || project.github) ? (
                    <a
                      href={project.link || project.github}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="hover:underline"
                    >
                      {project.title}
                    </a>
                  ) : (
                    project.title
                  )}
                </h3>

                <p className="text-xs sm:text-sm text-[var(--color-ink-2)] leading-relaxed mb-4">
                  {project.description}
                </p>
              </div>

              {/* Tags */}
              <div className="flex flex-wrap gap-1.5 pt-3 border-t border-[var(--color-rule)]">
                {project.tags.map((tag) => (
                  <span
                    key={tag}
                    className="text-[11px] text-[var(--color-muted)] font-normal"
                  >
                    #{tag}
                  </span>
                ))}
              </div>
            </article>
          ))}
        </div>

      </div>
    </section>
  );
}
