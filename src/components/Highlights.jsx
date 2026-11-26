'use client';

import { ArrowUpRight, ExternalLink, Check, Lock } from 'lucide-react';

function LiveBrowserFrame({ url, title }) {
  return (
    <div className="sheet overflow-hidden flex flex-col group/browser">
      {/* Editorial Frame Header */}
      <div className="px-3.5 py-2.5 bg-[var(--color-paper-2)] border-b border-[var(--color-rule)] flex items-center justify-between gap-3 text-xs">
        {/* Architectural Register Marks */}
        <div className="flex items-center gap-1.5 shrink-0 text-[var(--color-muted)] text-[11px]">
          <span className="w-2 h-2 rounded-full border border-[var(--color-muted)]" />
          <span className="hidden sm:inline">live preview</span>
        </div>

        {/* Address Bar */}
        <div className="flex-1 max-w-sm mx-auto flex items-center gap-2 px-2.5 py-1 rounded-[2px] bg-[var(--color-paper)] border border-[var(--color-rule)] text-xs text-[var(--color-muted)] truncate">
          <Lock className="w-3 h-3 text-[var(--color-accent)] shrink-0" aria-hidden="true" />
          <span className="truncate text-[var(--color-ink)]">{url}</span>
        </div>

        {/* External Link Action */}
        <a
          href={url}
          target="_blank"
          rel="noopener noreferrer"
          className="shrink-0 p-1 text-[var(--color-muted)] hover:text-[var(--color-ink)] transition-colors focus-visible:outline-2 focus-visible:outline-[var(--color-focus)]"
          title={`Open ${title} in new tab`}
        >
          <ExternalLink className="w-3.5 h-3.5" aria-label={`Open ${title} in new tab`} />
        </a>
      </div>

      {/* Live Site Container */}
      <div className="relative w-full h-[280px] sm:h-[420px] lg:h-[500px] bg-[var(--color-paper)]">
        <iframe
          src={url}
          title={title}
          loading="eager"
          className="w-full h-full border-0 pointer-events-none sm:pointer-events-auto"
          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
        />

        {/* Mobile Touch Overlay */}
        <div className="absolute inset-x-0 bottom-0 sm:hidden p-3 bg-gradient-to-t from-black/80 via-black/40 to-transparent flex items-center justify-between pointer-events-auto">
          <span className="text-xs text-white truncate mr-2">Interactive demo</span>
          <a
            href={url}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 px-3 py-1 rounded-[3px] bg-[var(--color-accent)] text-[var(--color-accent-ink)] text-xs font-medium shadow-xs"
          >
            <span>Open</span>
            <ExternalLink className="w-3 h-3" aria-hidden="true" />
          </a>
        </div>
      </div>
    </div>
  );
}

export default function Highlights() {
  return (
    <section id="highlights" className="py-20 md:py-32 relative border-t border-[var(--color-rule)]">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 relative z-10">
        
        {/* Section Header */}
        <div className="max-w-3xl mb-16 md:mb-20">
          <p className="text-xs font-medium text-[var(--color-accent)] mb-3">
            Selected Software
          </p>
          <h2 className="font-display text-3xl sm:text-5xl font-normal text-[var(--color-ink)] leading-tight mb-4">
            Four production systems engineered from concept to deployment.
          </h2>
          <p className="text-base text-[var(--color-ink-2)] leading-relaxed">
            Architectural breakdowns of production systems: compiled Go daemons, hyper-local Flutter mobile marketplaces, zero-dependency TypeScript tooling, and campus enterprise ERPs.
          </p>
        </div>

        {/* Flagship Showcases Stack */}
        <div className="space-y-16 md:space-y-24">

          {/* FLAGSHIP 01: CloudDeck */}
          <article className="sheet crop p-6 sm:p-8 lg:p-10">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center">
              
              <div className="lg:col-span-5 space-y-5">
                <div>
                  <span className="text-xs font-medium text-[var(--color-accent)]">
                    01 / Cloud Infrastructure &amp; DevOps
                  </span>
                  <h3 className="font-display text-2xl sm:text-3xl font-normal text-[var(--color-ink)] mt-1 mb-2">
                    CloudDeck: Linux Hosting Control Panel
                  </h3>
                  <p className="text-sm text-[var(--color-ink-2)] leading-relaxed">
                    Traditional server control panels consume over 1GB idle RAM before handling traffic. CloudDeck combines a compiled Go background daemon with a Next.js interface to idle under 50MB RAM while orchestrating multi-PHP sockets, automated Let&apos;s Encrypt TLS, MariaDB, and PowerDNS.
                  </p>
                </div>

                {/* Technical Points */}
                <div className="space-y-2 text-xs text-[var(--color-ink)]">
                  <div className="flex items-center gap-2">
                    <Check className="w-3.5 h-3.5 text-[var(--color-accent)] shrink-0" aria-hidden="true" />
                    <span>Compiled Go background daemon idling under 50MB</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Check className="w-3.5 h-3.5 text-[var(--color-accent)] shrink-0" aria-hidden="true" />
                    <span>Automated Let&apos;s Encrypt TLS certificate provisioning</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Check className="w-3.5 h-3.5 text-[var(--color-accent)] shrink-0" aria-hidden="true" />
                    <span>Isolated multi-PHP FPM sockets (8.1 through 8.4)</span>
                  </div>
                </div>

                {/* Metrics */}
                <div className="grid grid-cols-3 gap-3 pt-2 border-t border-[var(--color-rule)]">
                  <div>
                    <div className="text-xl font-medium text-[var(--color-accent)] tabular-nums">&lt; 50 MB</div>
                    <div className="text-xs text-[var(--color-muted)]">Idle RAM</div>
                  </div>
                  <div>
                    <div className="text-xl font-medium text-[var(--color-ink)] tabular-nums">Multi-PHP</div>
                    <div className="text-xs text-[var(--color-muted)]">FPM Sockets</div>
                  </div>
                  <div>
                    <div className="text-xl font-medium text-[var(--color-ink)] tabular-nums">Open</div>
                    <div className="text-xs text-[var(--color-muted)]">Source</div>
                  </div>
                </div>

                {/* Actions */}
                <div className="pt-2 flex flex-wrap items-center gap-3">
                  <a
                    href="https://clouddeck.dakshraman.in"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn-primary"
                  >
                    <span>Visit live platform</span>
                    <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
                  </a>
                  <a
                    href="https://github.com/dakshraman/clouddeck"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn-ghost"
                  >
                    <span>GitHub repository</span>
                    <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
                  </a>
                </div>
              </div>

              {/* Preview */}
              <div className="lg:col-span-7">
                <LiveBrowserFrame 
                  url="https://clouddeck.dakshraman.in" 
                  title="CloudDeck Control Panel Demo"
                />
              </div>

            </div>
          </article>


          {/* FLAGSHIP 02: Borrow Nearby */}
          <article className="sheet crop p-6 sm:p-8 lg:p-10">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center">
              
              <div className="lg:col-span-7 order-2 lg:order-1">
                <LiveBrowserFrame 
                  url="https://borrownearby.in" 
                  title="Borrow Nearby Mobile Marketplace"
                />
              </div>

              <div className="lg:col-span-5 space-y-5 order-1 lg:order-2">
                <div>
                  <span className="text-xs font-medium text-[var(--color-accent)]">
                    02 / Mobile Application &amp; Spatial Database
                  </span>
                  <h3 className="font-display text-2xl sm:text-3xl font-normal text-[var(--color-ink)] mt-1 mb-2">
                    Borrow Nearby: Peer-to-Peer Marketplace
                  </h3>
                  <p className="text-sm text-[var(--color-ink-2)] leading-relaxed">
                    A hyper-local equipment sharing ecosystem built on Flutter and Laravel. Features sub-50ms geospatial query execution using PostgreSQL PostGIS, real-time WebSocket negotiation, and offline-first state synchronization.
                  </p>
                </div>

                <div className="space-y-2 text-xs text-[var(--color-ink)]">
                  <div className="flex items-center gap-2">
                    <Check className="w-3.5 h-3.5 text-[var(--color-accent)] shrink-0" aria-hidden="true" />
                    <span>PostGIS spatial indexing with sub-50ms radius resolution</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Check className="w-3.5 h-3.5 text-[var(--color-accent)] shrink-0" aria-hidden="true" />
                    <span>Real-time WebSocket chat and delivery escrow updates</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Check className="w-3.5 h-3.5 text-[var(--color-accent)] shrink-0" aria-hidden="true" />
                    <span>Cross-platform Flutter codebase shipped to iOS &amp; Android</span>
                  </div>
                </div>

                <div className="grid grid-cols-3 gap-3 pt-2 border-t border-[var(--color-rule)]">
                  <div>
                    <div className="text-xl font-medium text-[var(--color-accent)] tabular-nums">&lt; 50ms</div>
                    <div className="text-xs text-[var(--color-muted)]">Spatial queries</div>
                  </div>
                  <div>
                    <div className="text-xl font-medium text-[var(--color-ink)] tabular-nums">2 Apps</div>
                    <div className="text-xs text-[var(--color-muted)]">iOS &amp; Android</div>
                  </div>
                  <div>
                    <div className="text-xl font-medium text-[var(--color-ink)] tabular-nums">Live</div>
                    <div className="text-xs text-[var(--color-muted)]">Production</div>
                  </div>
                </div>

                <div className="pt-2 flex flex-wrap items-center gap-3">
                  <a
                    href="https://borrownearby.in"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn-primary"
                  >
                    <span>Visit live platform</span>
                    <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
                  </a>
                </div>
              </div>

            </div>
          </article>


          {/* FLAGSHIP 03: Devkit */}
          <article className="sheet crop p-6 sm:p-8 lg:p-10">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center">
              
              <div className="lg:col-span-5 space-y-5">
                <div>
                  <span className="text-xs font-medium text-[var(--color-accent)]">
                    03 / Developer Tooling &amp; Runtime SDK
                  </span>
                  <h3 className="font-display text-2xl sm:text-3xl font-normal text-[var(--color-ink)] mt-1 mb-2">
                    Devkit: Zero-Dependency TypeScript Toolkit
                  </h3>
                  <p className="text-sm text-[var(--color-ink-2)] leading-relaxed">
                    Designed to eliminate repetitive boilerplate in full-stack applications. Devkit packages tree-shakeable, zero-external-dependency utilities for cryptographically secure token generation, schema validation, and typed HTTP contracts across Node, Bun, and Cloudflare Workers.
                  </p>
                </div>

                <div className="space-y-2 text-xs text-[var(--color-ink)]">
                  <div className="flex items-center gap-2">
                    <Check className="w-3.5 h-3.5 text-[var(--color-accent)] shrink-0" aria-hidden="true" />
                    <span>Zero external dependencies with 100% strict type safety</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Check className="w-3.5 h-3.5 text-[var(--color-accent)] shrink-0" aria-hidden="true" />
                    <span>1.4KB gzipped universal bundle for Node, Bun, and Workers</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Check className="w-3.5 h-3.5 text-[var(--color-accent)] shrink-0" aria-hidden="true" />
                    <span>Cryptographic token routines built on standard Web Crypto API</span>
                  </div>
                </div>

                <div className="grid grid-cols-3 gap-3 pt-2 border-t border-[var(--color-rule)]">
                  <div>
                    <div className="text-xl font-medium text-[var(--color-accent)] tabular-nums">0 Deps</div>
                    <div className="text-xs text-[var(--color-muted)]">Zero CVE risks</div>
                  </div>
                  <div>
                    <div className="text-xl font-medium text-[var(--color-ink)] tabular-nums">1.4 KB</div>
                    <div className="text-xs text-[var(--color-muted)]">Gzipped size</div>
                  </div>
                  <div>
                    <div className="text-xl font-medium text-[var(--color-ink)] tabular-nums">100%</div>
                    <div className="text-xs text-[var(--color-muted)]">Type coverage</div>
                  </div>
                </div>

                <div className="pt-2 flex flex-wrap items-center gap-3">
                  <a
                    href="https://devkit.dakshraman.in"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn-primary"
                  >
                    <span>Read documentation</span>
                    <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
                  </a>
                  <a
                    href="https://github.com/dakshraman/devkit"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn-ghost"
                  >
                    <span>GitHub repository</span>
                    <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
                  </a>
                </div>
              </div>

              <div className="lg:col-span-7">
                <LiveBrowserFrame 
                  url="https://devkit.dakshraman.in" 
                  title="Devkit Documentation Demo"
                />
              </div>

            </div>
          </article>


          {/* FLAGSHIP 04: Advanced School ERP */}
          <article className="sheet crop p-6 sm:p-8 lg:p-10">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center">
              
              <div className="lg:col-span-7 order-2 lg:order-1">
                <LiveBrowserFrame 
                  url="https://erp-web-lctn.onrender.com/" 
                  title="Advanced School ERP Platform Demo"
                />
              </div>

              <div className="lg:col-span-5 space-y-5 order-1 lg:order-2">
                <div>
                  <span className="text-xs font-medium text-[var(--color-accent)]">
                    04 / Enterprise Campus Management
                  </span>
                  <h3 className="font-display text-2xl sm:text-3xl font-normal text-[var(--color-ink)] mt-1 mb-2">
                    Advanced School ERP: Campus Operations SaaS
                  </h3>
                  <p className="text-sm text-[var(--color-ink-2)] leading-relaxed">
                    Campus operations SaaS managing student admissions, online fee gateway reconciliation, automated gradebook generation, and staff payroll for 500+ active campus members across 5 permission tiers.
                  </p>
                </div>

                <div className="space-y-2 text-xs text-[var(--color-ink)]">
                  <div className="flex items-center gap-2">
                    <Check className="w-3.5 h-3.5 text-[var(--color-accent)] shrink-0" aria-hidden="true" />
                    <span>Granular 5-role RBAC permissions (Admin, Teacher, Parent)</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Check className="w-3.5 h-3.5 text-[var(--color-accent)] shrink-0" aria-hidden="true" />
                    <span>Automated payment reconciliation with instant receipt generation</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Check className="w-3.5 h-3.5 text-[var(--color-accent)] shrink-0" aria-hidden="true" />
                    <span>Automated gradebook compiler delivering verified transcripts</span>
                  </div>
                </div>

                <div className="grid grid-cols-3 gap-3 pt-2 border-t border-[var(--color-rule)]">
                  <div>
                    <div className="text-xl font-medium text-[var(--color-accent)] tabular-nums">500+</div>
                    <div className="text-xs text-[var(--color-muted)]">Active users</div>
                  </div>
                  <div>
                    <div className="text-xl font-medium text-[var(--color-ink)] tabular-nums">5 Tiers</div>
                    <div className="text-xs text-[var(--color-muted)]">Role access</div>
                  </div>
                  <div>
                    <div className="text-xl font-medium text-[var(--color-ink)] tabular-nums">PostgreSQL</div>
                    <div className="text-xs text-[var(--color-muted)]">Relational core</div>
                  </div>
                </div>

                <div className="pt-2 flex flex-wrap items-center gap-3">
                  <a
                    href="https://erp-web-lctn.onrender.com/"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn-primary"
                  >
                    <span>Launch live ERP demo</span>
                    <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
                  </a>
                  <a
                    href="https://github.com/dakshraman/eduai"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn-ghost"
                  >
                    <span>GitHub repository</span>
                    <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
                  </a>
                </div>
              </div>

            </div>
          </article>

        </div>
      </div>
    </section>
  );
}
