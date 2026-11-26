'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { Menu, X, ArrowUpRight } from 'lucide-react';
import ThemeToggle from './ThemeToggle';

export default function Navigation() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { label: 'Work', href: '#highlights' },
    { label: 'Services', href: '#services' },
    { label: 'Process', href: '#process' },
    { label: 'Pricing', href: '#pricing' },
    { label: 'Writing', href: '#blog' },
  ];

  return (
    <header className={`fixed top-0 left-0 right-0 z-50 transition-colors duration-200 ${
      scrolled 
        ? 'bg-[var(--color-paper)]/95 border-b border-[var(--color-rule)] backdrop-blur-md shadow-xs' 
        : 'bg-[var(--color-paper)]/80 border-b border-transparent backdrop-blur-xs'
    }`}>
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        <nav
          className="h-16 flex items-center justify-between"
          aria-label="Main Navigation"
        >
          {/* Brand & Editorial Title */}
          <Link
            href="/"
            className="flex items-baseline gap-2.5 group focus:outline-none focus-visible:outline-2 focus-visible:outline-[var(--color-focus)]"
            aria-label="Raman Daksh - Home"
          >
            <span className="font-display text-lg sm:text-xl font-normal text-[var(--color-ink)] tracking-tight">
              Raman Daksh
            </span>
            <span className="text-xs text-[var(--color-muted)] font-normal hidden sm:inline">
              Software Engineer
            </span>
          </Link>

          {/* Desktop Nav Links in Studio Typographic Voice */}
          <div className="hidden md:flex items-center gap-6">
            {navLinks.map((item) => (
              <Link
                key={item.label}
                href={item.href}
                className="text-xs font-medium text-[var(--color-muted)] hover:text-[var(--color-ink)] transition-colors focus-visible:outline-2 focus-visible:outline-[var(--color-focus)]"
              >
                {item.label}
              </Link>
            ))}
          </div>

          {/* Right Controls: Theme Toggle + Restrained CTA */}
          <div className="flex items-center gap-3">
            <ThemeToggle />

            <Link
              href="#contact"
              className="hidden sm:inline-flex items-center gap-1.5 px-3.5 py-1.5 text-xs font-medium rounded-[3px] bg-[var(--color-accent)] text-[var(--color-accent-ink)] hover:opacity-90 transition-opacity focus-visible:outline-2 focus-visible:outline-[var(--color-focus)]"
            >
              <span>Get in touch</span>
              <ArrowUpRight className="w-3 h-3" />
            </Link>

            {/* Mobile Menu Button */}
            <button
              onClick={() => setMobileOpen(!mobileOpen)}
              className="md:hidden w-8 h-8 flex items-center justify-center rounded-[3px] border border-[var(--color-rule)] bg-[var(--color-paper-2)] text-[var(--color-ink)] hover:bg-[var(--color-paper-3)] transition-colors focus-visible:outline-2 focus-visible:outline-[var(--color-focus)]"
              aria-label="Toggle navigation menu"
              aria-expanded={mobileOpen}
            >
              {mobileOpen ? <X className="w-4 h-4" /> : <Menu className="w-4 h-4" />}
            </button>
          </div>
        </nav>

        {/* Mobile Dropdown Menu */}
        {mobileOpen && (
          <div className="md:hidden py-4 border-t border-[var(--color-rule)] bg-[var(--color-paper)]">
            <div className="flex flex-col gap-2">
              {navLinks.map((item) => (
                <Link
                  key={item.label}
                  href={item.href}
                  onClick={() => setMobileOpen(false)}
                  className="px-3 py-2 text-sm font-medium text-[var(--color-ink)] hover:bg-[var(--color-paper-2)] rounded-[3px] transition-colors"
                >
                  {item.label}
                </Link>
              ))}
              <div className="pt-3 mt-1 border-t border-[var(--color-rule)]">
                <Link
                  href="#contact"
                  onClick={() => setMobileOpen(false)}
                  className="w-full inline-flex items-center justify-center gap-2 px-4 py-2 text-sm font-medium rounded-[3px] bg-[var(--color-accent)] text-[var(--color-accent-ink)] hover:opacity-90 transition-opacity"
                >
                  <span>Get in touch</span>
                  <ArrowUpRight className="w-4 h-4" />
                </Link>
              </div>
            </div>
          </div>
        )}
      </div>
    </header>
  );
}
