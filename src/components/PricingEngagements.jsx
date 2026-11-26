'use client';

import { useState } from 'react';
import Link from 'next/link';
import { 
  Check, 
  ArrowRight, 
  ShieldCheck, 
  Code2, 
  Calendar
} from 'lucide-react';
import { useLocale } from '@/context/LocaleContext';

export default function PricingEngagements() {
  const [activeTab, setActiveTab] = useState('fixed');
  const [selectedHours, setSelectedHours] = useState(20);
  const { country, formatPrice } = useLocale();

  return (
    <section id="pricing" className="py-20 md:py-28 relative border-t border-[var(--color-rule)]">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        
        {/* Section Header */}
        <div className="max-w-2xl mb-12">
          <p className="text-xs font-medium text-[var(--color-accent)] mb-2">
            Transparent Engagements
          </p>
          <h2 className="font-display text-3xl sm:text-5xl font-normal text-[var(--color-ink)] leading-tight mb-3">
            Straightforward pricing with zero surprises.
          </h2>
          <p className="text-xs sm:text-sm text-[var(--color-ink-2)] leading-relaxed">
            Choose between fixed-price product sprints with guaranteed delivery or flexible fractional capacity embedded directly into your engineering team.
          </p>
        </div>

        {/* Tab Selection */}
        <div className="flex mb-10">
          <div className="inline-flex p-1 rounded-[3px] border border-[var(--color-rule)] bg-[var(--color-paper-2)]">
            <button
              onClick={() => setActiveTab('fixed')}
              className={`px-4 py-1.5 rounded-[2px] text-xs font-medium whitespace-nowrap transition-colors cursor-pointer ${
                activeTab === 'fixed'
                  ? 'bg-[var(--color-accent)] text-[var(--color-accent-ink)] font-semibold'
                  : 'text-[var(--color-muted)] hover:text-[var(--color-ink)]'
              }`}
            >
              Fixed-price sprints
            </button>
            <button
              onClick={() => setActiveTab('fractional')}
              className={`px-4 py-1.5 rounded-[2px] text-xs font-medium whitespace-nowrap transition-colors cursor-pointer ${
                activeTab === 'fractional'
                  ? 'bg-[var(--color-accent)] text-[var(--color-accent-ink)] font-semibold'
                  : 'text-[var(--color-muted)] hover:text-[var(--color-ink)]'
              }`}
            >
              Fractional &amp; retainer
            </button>
          </div>
        </div>

        {/* Dynamic Content */}
        {activeTab === 'fixed' ? (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
            
            {/* MVP Sprint */}
            <article className="lg:col-span-7 sheet crop p-6 sm:p-8 flex flex-col justify-between">
              <div>
                <div className="flex items-center justify-between mb-4">
                  <span className="text-xs font-medium text-[var(--color-accent)]">
                    Primary Sprint Package
                  </span>
                  <span className="text-xs text-[var(--color-muted)] tabular-nums">
                    3 to 5 weeks delivery
                  </span>
                </div>

                <h3 className="font-display text-2xl sm:text-3xl font-normal text-[var(--color-ink)] mb-2">
                  Full-Cycle MVP Sprint
                </h3>
                <p className="text-sm text-[var(--color-ink-2)] leading-relaxed mb-6">
                  Turn your product concept into a production-ready application. Complete ownership across backend architecture, mobile apps, database design, and store deployment.
                </p>

                {/* Price Box */}
                <div className="p-4 rounded-[2px] bg-[var(--color-paper-2)] border border-[var(--color-rule)] mb-6">
                  <div className="flex items-baseline gap-2">
                    <span className="text-2xl sm:text-3xl font-normal font-display text-[var(--color-ink)]">
                      Custom Quote
                    </span>
                    <span className="text-xs text-[var(--color-muted)] tabular-nums">
                      (Typically {formatPrice(3500)} to {formatPrice(7500)})
                    </span>
                  </div>
                  <p className="text-xs text-[var(--color-ink-2)] mt-1">
                    Structured milestone billing: 40% kickoff, 30% after staging build, 30% upon production deployment.
                  </p>
                </div>

                {/* Deliverables */}
                <div className="space-y-2.5 mb-6 text-xs text-[var(--color-ink)]">
                  <p className="font-medium text-[var(--color-ink)] mb-2">Included in this sprint:</p>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                    <div className="flex items-center gap-2">
                      <Check className="w-3.5 h-3.5 text-[var(--color-accent)] shrink-0" aria-hidden="true" />
                      <span>Laravel backend &amp; REST APIs</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <Check className="w-3.5 h-3.5 text-[var(--color-accent)] shrink-0" aria-hidden="true" />
                      <span>Flutter cross-platform app</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <Check className="w-3.5 h-3.5 text-[var(--color-accent)] shrink-0" aria-hidden="true" />
                      <span>Relational schema design &amp; indexing</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <Check className="w-3.5 h-3.5 text-[var(--color-accent)] shrink-0" aria-hidden="true" />
                      <span>Stripe / Razorpay payment gateways</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <Check className="w-3.5 h-3.5 text-[var(--color-accent)] shrink-0" aria-hidden="true" />
                      <span>Role-based admin portal</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <Check className="w-3.5 h-3.5 text-[var(--color-accent)] shrink-0" aria-hidden="true" />
                      <span>30-day post-launch bug warranty</span>
                    </div>
                  </div>
                </div>
              </div>

              <div className="pt-4 border-t border-[var(--color-rule)] flex flex-col sm:flex-row items-center justify-between gap-4">
                <span className="text-xs text-[var(--color-muted)]">
                  Direct communication via Slack or Telegram
                </span>
                <Link href="#contact" className="btn-primary w-full sm:w-auto">
                  <span>Discuss your project</span>
                  <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                </Link>
              </div>
            </article>

            {/* Architecture Audit */}
            <article className="lg:col-span-5 sheet p-6 sm:p-8 flex flex-col justify-between">
              <div>
                <div className="flex items-center justify-between mb-4">
                  <span className="text-xs font-medium text-[var(--color-accent)]">
                    Targeted Review
                  </span>
                  <span className="text-xs text-[var(--color-muted)] tabular-nums">
                    3 business days
                  </span>
                </div>

                <h3 className="font-display text-2xl font-normal text-[var(--color-ink)] mb-2">
                  Codebase &amp; Architecture Audit
                </h3>
                <p className="text-xs sm:text-sm text-[var(--color-ink-2)] leading-relaxed mb-6">
                  Diagnose slow APIs, uncover database query bottlenecks, and resolve security vulnerabilities in your Laravel backend or Flutter apps.
                </p>

                <div className="p-4 rounded-[2px] bg-[var(--color-paper-2)] border border-[var(--color-rule)] mb-6">
                  <div className="text-2xl font-normal font-display text-[var(--color-ink)] tabular-nums">
                    {formatPrice(950)}
                  </div>
                  <div className="text-xs text-[var(--color-muted)] mt-0.5">
                    Flat fee ({country.currency}), full comprehensive review delivered in 72 hours.
                  </div>
                </div>

                <ul className="space-y-2 text-xs text-[var(--color-ink)] mb-6">
                  <li className="flex items-start gap-2">
                    <Check className="w-3.5 h-3.5 text-[var(--color-accent)] shrink-0 mt-0.5" aria-hidden="true" />
                    <span>Slow query and N+1 query profiling report</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <Check className="w-3.5 h-3.5 text-[var(--color-accent)] shrink-0 mt-0.5" aria-hidden="true" />
                    <span>Authentication, security, and rate limiting audit</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <Check className="w-3.5 h-3.5 text-[var(--color-accent)] shrink-0 mt-0.5" aria-hidden="true" />
                    <span>Actionable summary report with 45-minute walkthrough</span>
                  </li>
                </ul>
              </div>

              <div className="pt-4 border-t border-[var(--color-rule)]">
                <Link href="#contact" className="btn-ghost w-full justify-center">
                  <span>Book code audit</span>
                  <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                </Link>
              </div>
            </article>

          </div>
        ) : (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
            
            {/* Fractional Staff Developer */}
            <article className="lg:col-span-7 sheet crop p-6 sm:p-8 flex flex-col justify-between">
              <div>
                <div className="flex items-center justify-between mb-4">
                  <span className="text-xs font-medium text-[var(--color-accent)]">
                    Dedicated Engineering
                  </span>
                  <span className="text-xs text-[var(--color-muted)]">
                    Weekly retainer
                  </span>
                </div>

                <h3 className="font-display text-2xl sm:text-3xl font-normal text-[var(--color-ink)] mb-2">
                  Fractional Staff Developer
                </h3>
                <p className="text-sm text-[var(--color-ink-2)] leading-relaxed mb-6">
                  Embed a senior Laravel and Flutter specialist into your team without the lengthy recruitment cycle or payroll overhead.
                </p>

                <div className="p-4 rounded-[2px] bg-[var(--color-paper-2)] border border-[var(--color-rule)] mb-6">
                  <div className="flex items-baseline gap-2">
                    <span className="text-2xl sm:text-3xl font-normal font-display text-[var(--color-ink)] tabular-nums">
                      {formatPrice(45)} to {formatPrice(65)}
                    </span>
                    <span className="text-xs text-[var(--color-muted)]">
                      per hour
                    </span>
                  </div>
                  <div className="text-xs text-[var(--color-muted)] mt-1">
                    Flexible packages from 10 to 30 hours per week, billed weekly.
                  </div>
                </div>

                <div className="space-y-2 text-xs text-[var(--color-ink)] mb-6">
                  <div className="flex items-center gap-2">
                    <Check className="w-3.5 h-3.5 text-[var(--color-accent)] shrink-0" aria-hidden="true" />
                    <span>Daily async standups via Slack or Discord</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Check className="w-3.5 h-3.5 text-[var(--color-accent)] shrink-0" aria-hidden="true" />
                    <span>Core feature development and system refactoring</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Check className="w-3.5 h-3.5 text-[var(--color-accent)] shrink-0" aria-hidden="true" />
                    <span>Pull request reviews and architectural guidance</span>
                  </div>
                </div>
              </div>

              <div className="pt-4 border-t border-[var(--color-rule)] flex flex-col sm:flex-row items-center justify-between gap-4">
                <span className="text-xs text-[var(--color-muted)]">
                  Cancel or adjust anytime with 1 week notice
                </span>
                <Link href="#contact" className="btn-primary w-full sm:w-auto">
                  <span>Check retainer availability</span>
                  <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                </Link>
              </div>
            </article>

            {/* Capacity Planner */}
            <article className="lg:col-span-5 sheet p-6 sm:p-8 flex flex-col justify-between">
              <div>
                <p className="text-xs font-medium text-[var(--color-accent)] mb-2">
                  Capacity Planner
                </p>
                <h3 className="font-display text-2xl font-normal text-[var(--color-ink)] mb-2">
                  Estimate Weekly Commitment
                </h3>
                <p className="text-xs text-[var(--color-ink-2)] leading-relaxed mb-6">
                  Adjust hours below to calculate dedicated weekly capacity for your engineering sprint.
                </p>

                <div className="p-4 rounded-[2px] bg-[var(--color-paper-2)] border border-[var(--color-rule)] mb-6">
                  <div className="flex justify-between items-center text-xs mb-2">
                    <span className="text-[var(--color-muted)]">Weekly Hours:</span>
                    <span className="font-medium text-base text-[var(--color-accent)] tabular-nums">
                      {selectedHours} hrs/week
                    </span>
                  </div>

                  <input
                    type="range"
                    min="10"
                    max="35"
                    step="5"
                    value={selectedHours}
                    onChange={(e) => setSelectedHours(Number(e.target.value))}
                    className="w-full h-1.5 rounded-[1px] bg-[var(--color-rule)] accent-[var(--color-accent)] cursor-pointer"
                  />

                  <div className="flex justify-between text-[10px] text-[var(--color-muted)] mt-2">
                    <span>10h (Part-time)</span>
                    <span>20h (Core sprint)</span>
                    <span>35h (Full focus)</span>
                  </div>

                  <div className="mt-4 pt-3 border-t border-[var(--color-rule)] flex items-center justify-between text-xs">
                    <span className="text-[var(--color-muted)]">Estimated weekly cost:</span>
                    <span className="font-medium text-base text-[var(--color-ink)] tabular-nums">
                      {formatPrice(selectedHours * 50)} to {formatPrice(selectedHours * 60)}
                    </span>
                  </div>
                </div>
              </div>

              <div className="pt-4 border-t border-[var(--color-rule)]">
                <Link href="#contact" className="btn-ghost w-full justify-center">
                  <span>Inquire about this block</span>
                  <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                </Link>
              </div>
            </article>

          </div>
        )}

        {/* Currency localization notice */}
        <div className="mt-8 p-3 rounded-[2px] bg-[var(--color-paper-2)] border border-[var(--color-rule)] flex items-center gap-2.5 text-xs">
          <span className="text-base leading-none">{country.flag}</span>
          <span className="text-[var(--color-ink-2)]">
            Rates localized for <strong>{country.name}</strong> ({country.currency}, {country.symbol}) with {country.overlap}.
          </span>
        </div>

        {/* Guarantees */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-12 pt-8 border-t border-[var(--color-rule)] text-xs">
          <div className="flex items-start gap-3">
            <ShieldCheck className="w-5 h-5 text-[var(--color-accent)] shrink-0 mt-0.5" aria-hidden="true" />
            <div>
              <div className="font-medium text-[var(--color-ink)] mb-0.5">30-day bug warranty</div>
              <div className="text-[var(--color-muted)]">Zero-cost post-launch defect fixes on fixed-price projects.</div>
            </div>
          </div>
          <div className="flex items-start gap-3">
            <Code2 className="w-5 h-5 text-[var(--color-accent)] shrink-0 mt-0.5" aria-hidden="true" />
            <div>
              <div className="font-medium text-[var(--color-ink)] mb-0.5">Complete code ownership</div>
              <div className="text-[var(--color-muted)]">All repositories, deployment credentials, and assets belong to you.</div>
            </div>
          </div>
          <div className="flex items-start gap-3">
            <Calendar className="w-5 h-5 text-[var(--color-accent)] shrink-0 mt-0.5" aria-hidden="true" />
            <div>
              <div className="font-medium text-[var(--color-ink)] mb-0.5">Transparent invoicing</div>
              <div className="text-[var(--color-muted)]">Verifiable weekly time tracking and clear milestone sign-offs.</div>
            </div>
          </div>
        </div>

      </div>
    </section>
  );
}
