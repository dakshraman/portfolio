'use client';

import Link from 'next/link';
import { ArrowUpRight, Check, Server, Smartphone, Cpu, Cloud, Database, Wrench } from 'lucide-react';
import { services } from '@/data/portfolio';

const serviceIcons = {
  laravel: Server,
  flutter: Smartphone,
  api: Cpu,
  devops: Cloud,
  architecture: Database,
  consulting: Wrench,
};

export default function Services() {
  const primaryServices = services.filter((s) => s.slug === 'laravel-development' || s.slug === 'flutter-app-development');
  const specializedServices = services.filter(
    (s) => s.slug === 'api-design-development' || s.slug === 'devops' || s.slug === 'system-architecture' || s.slug === 'it-consulting'
  );

  return (
    <section id="services" className="py-20 md:py-28 relative border-t border-[var(--color-rule)]">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-6">
          <div>
            <p className="text-xs font-medium text-[var(--color-accent)] mb-2">
              Engineering Disciplines
            </p>
            <h2 className="font-display text-3xl sm:text-5xl font-normal text-[var(--color-ink)] leading-tight">
              Specialized technical execution.
            </h2>
          </div>
          <p className="text-xs sm:text-sm text-[var(--color-ink-2)] max-w-md leading-relaxed">
            Direct senior engineering without agency overhead, from scalable API architecture to native mobile deployment.
          </p>
        </div>

        {/* 2 Flagship Pillars */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
          {primaryServices.map((service) => {
            const Icon = serviceIcons[service.icon] || Server;
            return (
              <article
                key={service.slug}
                className="sheet crop p-6 sm:p-8 flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between mb-6">
                    <div className="w-10 h-10 rounded-[2px] bg-[var(--color-paper-2)] text-[var(--color-accent)] flex items-center justify-center border border-[var(--color-rule)]">
                      <Icon className="w-5 h-5" aria-hidden="true" />
                    </div>
                    <span className="text-xs font-medium text-[var(--color-accent)]">
                      Core discipline
                    </span>
                  </div>

                  <h3 className="font-display text-2xl font-normal text-[var(--color-ink)] mb-3">
                    {service.title}
                  </h3>
                  <p className="text-sm text-[var(--color-ink-2)] leading-relaxed mb-6">
                    {service.description}
                  </p>

                  <div className="space-y-2 mb-6">
                    {service.features.map((feature) => (
                      <div key={feature} className="flex items-center gap-2 text-xs text-[var(--color-ink)]">
                        <Check className="w-3.5 h-3.5 text-[var(--color-accent)] shrink-0" aria-hidden="true" />
                        <span>{feature}</span>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="pt-4 border-t border-[var(--color-rule)] flex items-center justify-between">
                  <span className="text-xs text-[var(--color-muted)]">
                    Production discipline
                  </span>
                  <Link
                    href={`/services/${service.slug}`}
                    className="inline-flex items-center gap-1 text-xs font-medium text-[var(--color-ink)] hover:text-[var(--color-accent)] transition-colors"
                  >
                    <span>Details</span>
                    <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
                  </Link>
                </div>
              </article>
            );
          })}
        </div>

        {/* 4 Specialized Capabilities */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {specializedServices.map((service) => {
            const Icon = serviceIcons[service.icon] || Server;
            return (
              <article
                key={service.slug}
                className="sheet p-5 flex flex-col justify-between"
              >
                <div>
                  <div className="w-8 h-8 rounded-[2px] bg-[var(--color-paper-2)] text-[var(--color-accent)] flex items-center justify-center border border-[var(--color-rule)] mb-3">
                    <Icon className="w-4 h-4" aria-hidden="true" />
                  </div>
                  <h3 className="font-display text-base font-normal text-[var(--color-ink)] mb-1.5">
                    {service.title}
                  </h3>
                  <p className="text-xs text-[var(--color-ink-2)] leading-relaxed mb-4">
                    {service.description}
                  </p>
                </div>

                <Link
                  href={`/services/${service.slug}`}
                  className="inline-flex items-center gap-1 text-xs font-medium text-[var(--color-accent)] hover:underline pt-2 border-t border-[var(--color-rule)]"
                >
                  <span>Explore service</span>
                  <ArrowUpRight className="w-3 h-3" aria-hidden="true" />
                </Link>
              </article>
            );
          })}
        </div>

      </div>
    </section>
  );
}
