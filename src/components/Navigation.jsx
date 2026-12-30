'use client';

import { useState, useEffect, useRef } from 'react';
import Link from 'next/link';
import { Menu, X, ArrowUpRight } from 'lucide-react';
import ThemeToggle from './ThemeToggle';

const destinations = {
  highlights: 'Work',
  experience: 'Experience',
  about: 'Skills',
  'case-studies': 'Case Studies',
  services: 'Services',
  process: 'Process',
  pricing: 'Pricing',
};

export default function Navigation() {
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState('');
  const toggle = useRef(null);

  useEffect(() => {
    const update = () => {
      const current = Object.keys(destinations).filter(
        (id) => document.getElementById(id)?.getBoundingClientRect().top <= 150,
      );
      setActive(current.at(-1) || '');
    };
    update();
    window.addEventListener('scroll', update, { passive: true });
    return () => window.removeEventListener('scroll', update);
  }, []);

  return (
    <header
      className="mast"
      onKeyDown={(e) => {
        if (open && e.key === 'Escape') {
          setOpen(false);
          toggle.current.focus();
        }
      }}
      onBlur={(e) => {
        if (!e.currentTarget.contains(e.relatedTarget)) setOpen(false);
      }}
    >
      <nav className="shell" aria-label="Main">
        <Link
          href="/"
          onClick={() => setOpen(false)}
          className="wordmark"
          aria-label="Raman Daksh home"
        >
          Raman Daksh
        </Link>
        <div id="destinations" className={open ? 'menu expanded' : 'menu'}>
          {Object.entries(destinations).map(([id, label]) => (
            <Link
              key={id}
              href={'/#' + id}
              aria-current={active === id ? 'location' : undefined}
              onClick={() => setOpen(false)}
            >
              {label}
            </Link>
          ))}
          <Link href="/resume" onClick={() => setOpen(false)}>Resume</Link>
          <Link href="/hire" onClick={() => setOpen(false)}>Hire</Link>
        </div>
        <div className="flex items-center gap-3">
          <ThemeToggle />
          <Link
            className="talk"
            href="/#contact"
            onClick={() => setOpen(false)}
          >
            Contact <ArrowUpRight size={16} />
          </Link>
          <button
            ref={toggle}
            aria-label="Toggle menu"
            aria-expanded={open}
            aria-controls="destinations"
            className="menu-switch"
            onClick={() => setOpen(!open)}
          >
            {open ? <X /> : <Menu />}
          </button>
        </div>
      </nav>
      <div className="read-progress" />
    </header>
  );
}
