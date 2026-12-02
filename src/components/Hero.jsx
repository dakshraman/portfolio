'use client';

import { useState } from 'react';
import Link from 'next/link';
import { ArrowUpRight, Copy, Check, ArrowDown, FileText, Download } from 'lucide-react';
import { siteConfig } from '@/data/portfolio';
import { useLocale } from '@/context/LocaleContext';

export default function Hero() {
  const [copied, setCopied] = useState(false);
  const { country } = useLocale();

  const copyEmail = () => {
    navigator.clipboard.writeText(siteConfig.email);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <section className="relative pt-24 pb-12 md:pt-32 md:pb-20 overflow-hidden bg-grid-pattern">
      <div className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8 xl:px-12 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-end py-4 md:py-8">
          {/* Left Column: Statement & Actions */}
          <div className="lg:col-span-8 space-y-6 md:space-y-8">
            <div className="space-y-4">
              <div className="flex flex-wrap items-center gap-2 text-xs font-mono text-[var(--muted-fg)]">
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 shrink-0" />
                <span className="text-[var(--fg-page)] font-medium">Raman Daksh</span>
                <span>&middot;</span>
                <span>Senior Software Engineer &amp; Full-Stack Architect</span>
                {country && (
                  <>
                    <span className="hidden sm:inline">&middot;</span>
                    <span className="hidden sm:inline text-emerald-500 font-medium">
                      {country.name} &middot; {country.overlap}
                    </span>
                  </>
                )}
              </div>

              <h1 className="text-4xl sm:text-5xl lg:text-6xl xl:text-[4rem] font-semibold tracking-tight text-[var(--fg-page)] leading-[1.06]">
                Engineering resilient systems and fluid interfaces.
              </h1>
            </div>

            <p className="text-base sm:text-lg text-[var(--muted-fg)] leading-relaxed max-w-2xl font-normal">
              I help startups turn complex ideas into production software — from relational schemas and high-throughput APIs to store-ready iOS and Android apps.
            </p>

            {/* Primary & Secondary Actions */}
            <div className="flex flex-wrap items-center gap-3 pt-2">
              <Link href="#contact" className="btn-primary">
                <span>Get in touch</span>
                <ArrowUpRight className="w-4 h-4" />
              </Link>
              <Link href="#highlights" className="btn-ghost">
                <span>See work</span>
                <ArrowDown className="w-4 h-4" />
              </Link>
              <a
                href="/Raman-Daksh.pdf"
                download="Raman-Daksh-Resume.pdf"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 px-3 py-2 text-xs font-mono font-medium text-[var(--muted-fg)] hover:text-[var(--fg-page)] transition-colors"
                title="Download Raman Daksh Resume PDF"
              >
                <FileText className="w-3.5 h-3.5 text-[var(--accent)]" />
                <span>Download CV</span>
              </a>
            </div>
          </div>

          {/* Right Column: Quiet Engineering Spec Card */}
          <div className="lg:col-span-4">
            <div className="bento-card p-5 sm:p-6 space-y-4">
              <div className="flex items-center justify-between text-xs font-mono text-[var(--muted-fg)] pb-3 border-b border-[var(--subtle-border)]">
                <span>Profile</span>
                <span className="text-emerald-500 font-medium">Available for hire</span>
              </div>

              <div className="grid grid-cols-2 gap-4 tabular-nums">
                <div>
                  <div className="text-2xl font-semibold text-[var(--fg-page)]">4+ yrs</div>
                  <div className="text-xs text-[var(--muted-fg)] mt-0.5">Production experience</div>
                </div>
                <div>
                  <div className="text-2xl font-semibold text-[var(--fg-page)]">20+</div>
                  <div className="text-xs text-[var(--muted-fg)] mt-0.5">Products shipped</div>
                </div>
              </div>

              <div className="pt-3 border-t border-[var(--subtle-border)] flex items-center justify-between gap-2 text-xs font-mono">
                <button
                  type="button"
                  onClick={copyEmail}
                  className="hover:text-[var(--accent)] transition-colors cursor-pointer text-left truncate"
                  title="Copy email to clipboard"
                >
                  {copied ? (
                    <span className="text-emerald-500 font-medium flex items-center gap-1.5">
                      <Check className="w-3.5 h-3.5 shrink-0" /> Copied email
                    </span>
                  ) : (
                    <span className="flex items-center gap-1.5 text-[var(--muted-fg)] hover:text-[var(--fg-page)] truncate">
                      <Copy className="w-3.5 h-3.5 shrink-0" /> {siteConfig.email}
                    </span>
                  )}
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
