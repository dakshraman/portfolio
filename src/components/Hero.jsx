'use client';

import { useEffect, useRef, useState } from 'react';
import { HEADSHOT } from "@/data/headshot";
import Stack from './Stack';
import { Copy, ArrowDown, Download, ArrowUpRight } from 'lucide-react';
import Image from 'next/image';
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
          <Image
            src={HEADSHOT}
            alt="Raman Daksh, Backend / Platform Engineer"
            width={112}
            height={112}
            priority
            className="mx-auto mb-5 rounded-full object-cover ring-2 ring-[var(--subtle-border)]"
          />
          <h1>Raman Daksh</h1>
          <h2>Backend / Platform Engineer</h2>
          <p className="intro-copy">
            Laravel/PHP APIs, Linux deployment and developer tools since May 2024 (~2.5 years). Flutter integration as a secondary skill.
          </p>
          <div className="hero-actions">
            <a href="#highlights" className="btn-primary">
              View work <ArrowDown size={17} />
            </a>
            <a
              href="/Raman-Daksh-Backend-Engineer.pdf"
              download="Raman-Daksh-Backend-Engineer.pdf"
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
          <strong>May 2024</strong> Engineering since (~2.5 yrs)
        </div>
        <div>
          <strong>MCA</strong> Computer Applications
        </div>
        <div className="availability">
          <i /> Remote worldwide · Open to relocation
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
