'use client';

import { useState } from 'react';
import Link from 'next/link';
import { Copy, Check, FileText, ArrowDown } from 'lucide-react';
import { siteConfig } from '@/data/portfolio';

export default function Hero() {
  const [copied, setCopied] = useState(false);

  const copyEmail = () => {
    navigator.clipboard.writeText(siteConfig.email);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <section className="relative pt-28 pb-16 md:pt-36 md:pb-24 overflow-hidden bg-grid-pattern">
      <div className="max-w-5xl mx-auto px-4 sm:px-6">
        
        <div className="py-4 md:py-8 space-y-8">
          
          {/* Studio Wordmark & Heading Group */}
          <div className="space-y-4">
            <p className="text-xs font-medium text-[var(--color-muted)]">
              Raman Daksh, Senior Software Engineer
            </p>
            <h1 className="font-display text-4xl sm:text-6xl md:text-7xl font-normal text-[var(--color-ink)] leading-[1.04] max-w-3xl">
              Engineering resilient systems and fluid interfaces.
            </h1>
          </div>

          {/* Lead Sentence in Geist */}
          <p className="text-base sm:text-lg text-[var(--color-ink-2)] leading-relaxed max-w-2xl font-normal">
            Architecting high-throughput Laravel APIs, cross-platform Flutter applications, and compiled Go daemons.
          </p>

          {/* Actions: Cadmium Orange Primary + Ghost CV + Email */}
          <div className="flex flex-wrap items-center gap-3 pt-2">
            <a
              href="#highlights"
              className="btn-primary"
            >
              <span>Inspect flagships</span>
              <ArrowDown className="w-3.5 h-3.5" />
            </a>

            <a
              href="/Raman-Daksh.pdf"
              download="Raman-Daksh-Resume.pdf"
              target="_blank"
              rel="noopener noreferrer"
              className="btn-ghost"
              title="Download Raman Daksh Resume PDF"
            >
              <FileText className="w-3.5 h-3.5" />
              <span>Download CV (PDF)</span>
            </a>

            <button
              type="button"
              onClick={copyEmail}
              className="btn-ghost"
              title="Copy email to clipboard"
            >
              {copied ? (
                <span className="flex items-center gap-1.5 text-[var(--color-accent)] font-medium">
                  <Check className="w-3.5 h-3.5" /> Copied {siteConfig.email}
                </span>
              ) : (
                <span className="flex items-center gap-1.5">
                  <Copy className="w-3.5 h-3.5" /> {siteConfig.email}
                </span>
              )}
            </button>
          </div>

          {/* Studio Proof Specifications Strip */}
          <div className="pt-8 border-t border-[var(--color-rule)] grid grid-cols-2 sm:grid-cols-4 gap-4 text-xs">
            <div>
              <span className="block text-[var(--color-muted)] font-normal">Location</span>
              <span className="text-[var(--color-ink)] font-medium">Dehradun, India</span>
            </div>
            <div>
              <span className="block text-[var(--color-muted)] font-normal">Experience</span>
              <span className="text-[var(--color-ink)] font-medium">4+ years production</span>
            </div>
            <div>
              <span className="block text-[var(--color-muted)] font-normal">Core Stack</span>
              <span className="text-[var(--color-ink)] font-medium">Laravel, Flutter, Go, SQL</span>
            </div>
            <div>
              <span className="block text-[var(--color-muted)] font-normal">Availability</span>
              <span className="text-[var(--color-accent)] font-medium">Staff &amp; Contract</span>
            </div>
          </div>

        </div>

      </div>
    </section>
  );
}
