'use client';

import Link from 'next/link';
import { ArrowUp, ArrowUpRight } from 'lucide-react';
import { siteConfig } from '@/data/portfolio';

export default function Footer() {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="border-t border-[var(--color-rule)] bg-[var(--color-paper-2)] text-[var(--color-ink)] pt-16 pb-12">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 space-y-12">
        
        {/* Studio Mast Statement */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 pb-8 border-b border-[var(--color-rule)]">
          <div>
            <div className="font-display text-2xl font-normal text-[var(--color-ink)] mb-2">
              Raman Daksh
            </div>
            <p className="text-xs sm:text-sm text-[var(--color-ink-2)] max-w-lg leading-relaxed">
              Senior Software Engineer based in Dehradun, India. Architecting scalable Laravel APIs, cross-platform Flutter applications, and compiled Go daemons.
            </p>
          </div>

          <div className="flex items-center gap-3">
            <a href="#contact" className="btn-primary text-xs">
              Start a project
            </a>
            <button
              onClick={scrollToTop}
              className="w-8 h-8 rounded-[2px] border border-[var(--color-rule)] bg-[var(--color-paper)] flex items-center justify-center hover:bg-[var(--color-paper-3)] text-[var(--color-ink)] transition-colors cursor-pointer"
              title="Back to top"
              aria-label="Back to top"
            >
              <ArrowUp className="w-3.5 h-3.5" aria-hidden="true" />
            </button>
          </div>
        </div>

        {/* Directory Columns */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-8 text-xs">
          <div>
            <h4 className="font-medium text-[var(--color-ink)] mb-3">Navigation</h4>
            <ul className="space-y-2 text-[var(--color-muted)]">
              <li><Link href="#highlights" className="hover:text-[var(--color-ink)] transition-colors">Flagship Software</Link></li>
              <li><Link href="#projects" className="hover:text-[var(--color-ink)] transition-colors">Client Projects</Link></li>
              <li><Link href="#services" className="hover:text-[var(--color-ink)] transition-colors">Services</Link></li>
              <li><Link href="#pricing" className="hover:text-[var(--color-ink)] transition-colors">Sprint Pricing</Link></li>
              <li><Link href="#experience" className="hover:text-[var(--color-ink)] transition-colors">Experience</Link></li>
              <li><Link href="#blog" className="hover:text-[var(--color-ink)] transition-colors">Engineering Notes</Link></li>
              <li>
                <a 
                  href="/Raman-Daksh.pdf" 
                  target="_blank" 
                  rel="noopener noreferrer" 
                  className="hover:text-[var(--color-accent)] font-medium text-[var(--color-ink)] transition-colors inline-flex items-center gap-1"
                >
                  <span>Resume (PDF)</span>
                  <ArrowUpRight className="w-3 h-3 text-[var(--color-accent)]" aria-hidden="true" />
                </a>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="font-medium text-[var(--color-ink)] mb-3">Disciplines</h4>
            <ul className="space-y-2 text-[var(--color-muted)]">
              <li><span className="text-[var(--color-ink)]">Laravel</span> Backend Architecture</li>
              <li><span className="text-[var(--color-ink)]">Flutter</span> iOS &amp; Android Apps</li>
              <li><span className="text-[var(--color-ink)]">Go</span> Background Daemons</li>
              <li><span className="text-[var(--color-ink)]">PostgreSQL &amp; Redis</span> Scaling</li>
            </ul>
          </div>

          <div>
            <h4 className="font-medium text-[var(--color-ink)] mb-3">Flagship Builds</h4>
            <ul className="space-y-2 text-[var(--color-muted)]">
              <li>
                <a href="https://clouddeck.dakshraman.in" target="_blank" rel="noopener noreferrer" className="hover:text-[var(--color-accent)] transition-colors inline-flex items-center gap-1">
                  <span>CloudDeck</span>
                  <ArrowUpRight className="w-3 h-3" aria-hidden="true" />
                </a>
              </li>
              <li>
                <a href="https://borrownearby.in" target="_blank" rel="noopener noreferrer" className="hover:text-[var(--color-accent)] transition-colors inline-flex items-center gap-1">
                  <span>Borrow Nearby</span>
                  <ArrowUpRight className="w-3 h-3" aria-hidden="true" />
                </a>
              </li>
              <li>
                <a href="https://devkit.dakshraman.in" target="_blank" rel="noopener noreferrer" className="hover:text-[var(--color-accent)] transition-colors inline-flex items-center gap-1">
                  <span>Devkit</span>
                  <ArrowUpRight className="w-3 h-3" aria-hidden="true" />
                </a>
              </li>
              <li>
                <a href="https://erp-web-lctn.onrender.com/" target="_blank" rel="noopener noreferrer" className="hover:text-[var(--color-accent)] transition-colors inline-flex items-center gap-1">
                  <span>School ERP</span>
                  <ArrowUpRight className="w-3 h-3" aria-hidden="true" />
                </a>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="font-medium text-[var(--color-ink)] mb-3">Connect</h4>
            <ul className="space-y-2 text-[var(--color-muted)]">
              <li><a href={siteConfig.github} target="_blank" rel="noopener noreferrer" className="hover:text-[var(--color-ink)] transition-colors">GitHub</a></li>
              <li><a href={siteConfig.linkedin} target="_blank" rel="noopener noreferrer" className="hover:text-[var(--color-ink)] transition-colors">LinkedIn</a></li>
              <li><a href="https://t.me/dakshraman" target="_blank" rel="noopener noreferrer" className="hover:text-[var(--color-ink)] transition-colors">Telegram</a></li>
              <li><a href={`mailto:${siteConfig.email}`} className="hover:text-[var(--color-ink)] transition-colors">{siteConfig.email}</a></li>
            </ul>
          </div>
        </div>

        {/* Bottom Colophon */}
        <div className="pt-8 border-t border-[var(--color-rule)] flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-[var(--color-muted)]">
          <div>
            &copy; {new Date().getFullYear()} Raman Daksh. All rights reserved.
          </div>
          <div>
            Designed in Studio Editorial aesthetic.
          </div>
        </div>

      </div>
    </footer>
  );
}
