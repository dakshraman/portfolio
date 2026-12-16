'use client';

import { useEffect, useRef, useState } from 'react';
import Stack from './Stack';
import { Copy, ArrowDown, Download, ArrowUpRight } from 'lucide-react';
import { siteConfig } from '@/data/portfolio';

export default function Hero() {
  const [feedback, setFeedback] = useState('');
  const timer = useRef(null);

  useEffect(() => () => clearTimeout(timer.current), []);

  async function copyEmail() {
    clearTimeout(timer.current);
    try {
      await navigator.clipboard.writeText(siteConfig.email);
      setFeedback('Email copied');
      timer.current = setTimeout(() => setFeedback(''), 2400);
    } catch {
      setFeedback('Select the email address to copy it manually');
    }
  }

  return (
    <section className="intro shell">
      <div className="hero-grid">
        <div className="identity">
          <h1>Raman Daksh</h1>
          <h2>Senior Software Engineer</h2>
          <p className="intro-copy">
            Cloud platforms, APIs and mobile apps for startups.
          </p>
          <div className="hero-actions">
            <a href="#highlights" className="btn-primary">
              View work <ArrowDown size={17} />
            </a>
            <a
              href="/Raman-Daksh.pdf"
              download="Raman-Daksh-Resume.pdf"
              className="btn-ghost"
            >
              Download CV <Download size={17} />
            </a>
          </div>
        </div>
        <Stack />
      </div>
      <div className="hero-foot">
        <div>
          <strong>4+</strong> Years of experience
        </div>
        <div>
          <strong>20+</strong> Products shipped
        </div>
        <div className="availability">
          <i /> Available for work
        </div>
        <div className="email-wrap">
          <button
            type="button"
            onClick={copyEmail}
            title="Copy email to clipboard"
            aria-label={`Copy email address ${siteConfig.email}`}
          >
            <Copy size={15} />
            <span className="select-all">{siteConfig.email}</span>
          </button>
          <span role="status">{feedback}</span>
        </div>
        <a href={siteConfig.github}>
          GitHub <ArrowUpRight size={16} />
        </a>
        <a href={siteConfig.linkedin}>
          LinkedIn <ArrowUpRight size={16} />
        </a>
      </div>
    </section>
  );
}
