import Link from 'next/link';
import { ArrowUpRight, Check, ShieldCheck, Mail, Clock, Rocket } from 'lucide-react';
import { siteConfig, services, testimonials } from '@/data/portfolio';

export const metadata = {
  title: 'Hire Senior Freelance Laravel & Flutter Developer',
  description:
    'Hire Raman Daksh for freelance Laravel and Flutter development. Senior engineering partner for scalable backends, high-throughput APIs, and cross-platform apps.',
  keywords: [
    'Hire Freelance Developer',
    'Hire Laravel Developer India',
    'Freelance Flutter Developer',
    'Senior Full Stack Engineer',
    'Hire Remote Developer',
    'Fractional CTO Laravel',
    'Dehradun Developer',
    'MVP Developer for Startups',
  ],
  alternates: {
    canonical: 'https://dakshraman.in/freelance',
  },
  openGraph: {
    title: 'Hire Senior Freelance Laravel & Flutter Developer | Raman Daksh',
    description:
      'Direct engineering partnerships with founders. High-performance Laravel backends, REST APIs, and Flutter mobile apps. 20+ products shipped.',
    url: 'https://dakshraman.in/freelance',
    images: [{ url: '/og.png', width: 1200, height: 630, alt: 'Hire Raman Daksh' }],
  },
};

const freelanceFaqs = [
  {
    q: 'How fast can you start on our project?',
    a: 'Depending on current sprint allocations, I can typically kick off discovery within 48 to 72 hours of signed agreement. Critical audits can start almost immediately.',
  },
  {
    q: 'Do you work with clients in US, UK, and European timezones?',
    a: 'Yes. Over 80% of my client base is international. I offer 3 to 4 hours of live synchronous daily overlap with EST, PST, or GMT hours, paired with clear async Loom screen recordings and daily Slack or Discord standup reports.',
  },
  {
    q: 'What are your standard engagement models?',
    a: 'I offer two transparent models: Fixed-Price Product Sprints (best for MVPs and scoped milestones with 30-day bug warranty) and Fractional Retainers ($45 to $65 per hour, 10 to 30 hours per week embedded into your engineering team).',
  },
  {
    q: 'What happens after the product is launched?',
    a: 'Every fixed milestone project includes a complimentary 30-day post-launch warranty covering defect fixes, critical performance tuning, and deployment adjustments.',
  },
];

export default function FreelancePage() {
  const breadcrumbJsonLd = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'Home', item: 'https://dakshraman.in' },
      { '@type': 'ListItem', position: 2, name: 'Hire Freelance Developer', item: 'https://dakshraman.in/freelance' },
    ],
  };

  const faqJsonLd = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: freelanceFaqs.map((faq) => ({
      '@type': 'Question',
      name: faq.q,
      acceptedAnswer: {
        '@type': 'Answer',
        text: faq.a,
      },
    })),
  };

  return (
    <div className="pt-24 pb-20 md:pt-32 md:pb-28">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }}
      />

      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        {/* Breadcrumb Navigation */}
        <div className="mb-8">
          <Link
            href="/"
            className="inline-flex items-center gap-1.5 text-xs text-[var(--color-muted)] hover:text-[var(--color-ink)] transition-colors"
          >
            <span>Back to Home</span>
          </Link>
        </div>

        {/* Hero Banner */}
        <div className="max-w-4xl mb-16 space-y-4">
          <p className="text-xs font-medium text-[var(--color-accent)]">
            Senior Freelance Engineering
          </p>

          <h1 className="font-display text-4xl sm:text-6xl font-normal text-[var(--color-ink)] leading-[1.06] mb-4">
            Hire a senior Laravel and Flutter developer for your next critical product milestone.
          </h1>

          <p className="text-base text-[var(--color-ink-2)] leading-relaxed max-w-2xl mb-6">
            Direct founder-to-engineer collaboration with zero agency bureaucracy. Building battle-tested Laravel backends, ultra-responsive REST APIs, and native iOS and Android Flutter applications.
          </p>

          <div className="flex flex-wrap items-center gap-3 pt-2">
            <Link
              href="/#contact"
              className="btn-primary"
            >
              <Mail className="w-3.5 h-3.5" aria-hidden="true" />
              <span>Discuss project scope</span>
            </Link>

            <a
              href={siteConfig.telegram}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-ghost"
            >
              <span>Instant Telegram chat</span>
              <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
            </a>

            <div className="flex items-center gap-1.5 text-xs text-[var(--color-muted)] sm:ml-2">
              <ShieldCheck className="w-4 h-4 text-[var(--color-accent)] shrink-0" aria-hidden="true" />
              <span>30-day bug warranty included</span>
            </div>
          </div>
        </div>

        {/* Value Props Strip */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 p-5 mb-16 sheet">
          <div>
            <div className="text-xl font-medium text-[var(--color-accent)] tabular-nums">4+ Years</div>
            <div className="text-xs text-[var(--color-ink)] font-medium mt-0.5">Production Experience</div>
            <div className="text-[11px] text-[var(--color-muted)]">Verified track record</div>
          </div>
          <div>
            <div className="text-xl font-medium text-[var(--color-ink)] tabular-nums">Sub-50ms</div>
            <div className="text-xs text-[var(--color-ink)] font-medium mt-0.5">API Latency Target</div>
            <div className="text-[11px] text-[var(--color-muted)]">Redis &amp; query optimization</div>
          </div>
          <div>
            <div className="text-xl font-medium text-[var(--color-ink)] tabular-nums">4h Overlap</div>
            <div className="text-xs text-[var(--color-ink)] font-medium mt-0.5">International Timezones</div>
            <div className="text-[11px] text-[var(--color-muted)]">US, UK, and European clients</div>
          </div>
          <div>
            <div className="text-xl font-medium text-[var(--color-ink)] tabular-nums">100% IP</div>
            <div className="text-xs text-[var(--color-ink)] font-medium mt-0.5">Code Ownership</div>
            <div className="text-[11px] text-[var(--color-muted)]">Direct repository access</div>
          </div>
        </div>

        {/* Technical Offerings */}
        <div className="mb-20">
          <p className="text-xs font-medium text-[var(--color-accent)] mb-2">Technical Capabilities</p>
          <h2 className="font-display text-2xl sm:text-3xl font-normal text-[var(--color-ink)] mb-8">
            How I partner with engineering teams
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {services.map((service) => (
              <article key={service.slug} className="sheet p-6 flex flex-col justify-between">
                <div>
                  <h3 className="font-display text-lg font-normal text-[var(--color-ink)] mb-2">
                    {service.title}
                  </h3>
                  <p className="text-xs sm:text-sm text-[var(--color-ink-2)] leading-relaxed mb-4">
                    {service.description}
                  </p>
                </div>
                <div className="pt-3 border-t border-[var(--color-rule)]">
                  <Link
                    href={`/services/${service.slug}`}
                    className="text-xs font-medium text-[var(--color-accent)] hover:underline inline-flex items-center gap-1"
                  >
                    <span>View specifications</span>
                    <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
                  </Link>
                </div>
              </article>
            ))}
          </div>
        </div>

        {/* Engagement Models */}
        <div className="mb-20">
          <p className="text-xs font-medium text-[var(--color-accent)] mb-2">Pricing &amp; Collaboration</p>
          <h2 className="font-display text-2xl sm:text-3xl font-normal text-[var(--color-ink)] mb-8">
            Transparent engagement structures
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <article className="sheet crop p-8 flex flex-col justify-between">
              <div>
                <span className="text-xs font-medium text-[var(--color-accent)] mb-2 block">
                  Fixed-price product sprints
                </span>
                <h3 className="font-display text-2xl font-normal text-[var(--color-ink)] mb-2">Full-Cycle MVP Builds</h3>
                <p className="text-sm text-[var(--color-ink-2)] mb-6 leading-relaxed">
                  Ideal for launching new products from concept. Complete ownership across backend architecture, database design, mobile apps, and cloud deployment with fixed milestones.
                </p>
                <div className="p-4 rounded-[2px] bg-[var(--color-paper-2)] border border-[var(--color-rule)] mb-6">
                  <div className="text-2xl font-display text-[var(--color-ink)] tabular-nums">$3,500 to $7,500</div>
                  <div className="text-xs text-[var(--color-muted)] mt-1">3 to 5 weeks delivery, 30-day bug warranty</div>
                </div>
              </div>
              <Link href="/#contact" className="w-full btn-primary justify-center">
                Inquire about sprint slots
              </Link>
            </article>

            <article className="sheet p-8 flex flex-col justify-between">
              <div>
                <span className="text-xs font-medium text-[var(--color-accent)] mb-2 block">
                  Fractional staff engineer
                </span>
                <h3 className="font-display text-2xl font-normal text-[var(--color-ink)] mb-2">Embedded Developer Retainer</h3>
                <p className="text-sm text-[var(--color-ink-2)] mb-6 leading-relaxed">
                  Add senior technical capacity to your team. Work on roadmap features, refactoring critical bottlenecks, and reviewing PRs with daily async updates.
                </p>
                <div className="p-4 rounded-[2px] bg-[var(--color-paper-2)] border border-[var(--color-rule)] mb-6">
                  <div className="text-2xl font-display text-[var(--color-ink)] tabular-nums">$45 to $65 / hour</div>
                  <div className="text-xs text-[var(--color-muted)] mt-1">10 to 30 hrs/week, weekly billing, cancel anytime</div>
                </div>
              </div>
              <Link href="/#contact" className="w-full btn-ghost justify-center">
                Check retainer availability
              </Link>
            </article>
          </div>
        </div>

        {/* Client Endorsements */}
        <div className="mb-20">
          <p className="text-xs font-medium text-[var(--color-accent)] mb-2">Verified Feedback</p>
          <h2 className="font-display text-2xl sm:text-3xl font-normal text-[var(--color-ink)] mb-8">
            What founders and leads say
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {testimonials.map((t, idx) => (
              <article key={idx} className="sheet p-6 flex flex-col justify-between">
                <p className="text-sm text-[var(--color-ink)] leading-relaxed mb-6 font-normal">
                  &ldquo;{t.quote}&rdquo;
                </p>
                <div className="pt-4 border-t border-[var(--color-rule)]">
                  <div className="text-sm font-medium text-[var(--color-ink)]">{t.name}</div>
                  <div className="text-xs text-[var(--color-muted)]">{t.role}</div>
                </div>
              </article>
            ))}
          </div>
        </div>

        {/* FAQ */}
        <div className="mb-20">
          <p className="text-xs font-medium text-[var(--color-accent)] mb-2">Direct Answers</p>
          <h2 className="font-display text-2xl sm:text-3xl font-normal text-[var(--color-ink)] mb-8">
            Frequently asked questions
          </h2>

          <div className="space-y-4">
            {freelanceFaqs.map((faq, i) => (
              <div key={i} className="sheet p-6">
                <h3 className="font-display text-base font-normal text-[var(--color-ink)] mb-2">
                  {faq.q}
                </h3>
                <p className="text-xs sm:text-sm text-[var(--color-ink-2)] leading-relaxed">
                  {faq.a}
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* Bottom Inbound Banner */}
        <div className="sheet crop p-8 sm:p-12 text-center">
          <div className="max-w-2xl mx-auto space-y-4">
            <h2 className="font-display text-3xl sm:text-4xl font-normal text-[var(--color-ink)]">
              Ready to ship your application?
            </h2>
            <p className="text-xs sm:text-sm text-[var(--color-ink-2)] leading-relaxed">
              Submit your project scope or book a technical discovery conversation. Transparent quote within 24 hours.
            </p>
            <div className="pt-4 flex flex-col sm:flex-row items-center justify-center gap-3">
              <Link href="/#contact" className="btn-primary w-full sm:w-auto">
                <Mail className="w-3.5 h-3.5" aria-hidden="true" />
                <span>Start project inquiry</span>
              </Link>
              <a
                href={siteConfig.telegram}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-ghost w-full sm:w-auto"
              >
                <span>Chat via Telegram</span>
                <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
              </a>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
