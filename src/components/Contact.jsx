'use client';

import { useState } from 'react';
import { 
  Send, 
  Check, 
  Copy
} from 'lucide-react';
import { LinkedinIcon, TelegramIcon } from './Icons';
import { siteConfig } from '@/data/portfolio';

export default function Contact() {
  const [copied, setCopied] = useState(false);
  const [copiedDetails, setCopiedDetails] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [errorMsg, setErrorMsg] = useState(null);

  const [formState, setFormState] = useState({
    name: '',
    email: '',
    service: 'Full-Cycle MVP (Laravel + Flutter)',
    budget: '$3,000 to $6,000',
    timeline: 'Within 1 month',
    message: '',
  });

  const servicesList = [
    { id: 'Full-Cycle MVP (Laravel + Flutter)', label: 'Full MVP Sprint' },
    { id: 'Laravel Backend Architecture', label: 'Laravel Backend' },
    { id: 'Flutter Mobile App', label: 'Flutter Mobile App' },
    { id: 'REST API Design & Architecture', label: 'REST API Design' },
    { id: 'Fractional Staff Engineer', label: 'Fractional Retainer' },
    { id: 'Architecture & Code Audit', label: 'Code & Security Audit' },
  ];

  const budgetList = [
    { id: '< $3,000', label: '< $3,000' },
    { id: '$3,000 to $6,000', label: '$3,000 to $6,000' },
    { id: '$6,000 to $15,000+', label: '$6,000 to $15,000+' },
    { id: 'Hourly / Retainer ($45 to $65/hr)', label: 'Hourly ($45 to $65/hr)' },
  ];

  const timelineList = [
    { id: 'ASAP (2 to 3 weeks)', label: 'ASAP (2 to 3 weeks)' },
    { id: 'Within 1 month', label: 'Within 1 month' },
    { id: '2 to 3 months', label: '2 to 3 months' },
    { id: 'Flexible / Ongoing', label: 'Flexible / Ongoing' },
  ];

  const copyEmail = () => {
    navigator.clipboard.writeText(siteConfig.email);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const copyFormDetails = () => {
    const text = `Name: ${formState.name}\nEmail: ${formState.email}\nService: ${formState.service}\nBudget: ${formState.budget}\nTimeline: ${formState.timeline}\nMessage: ${formState.message}`;
    navigator.clipboard.writeText(text);
    setCopiedDetails(true);
    setTimeout(() => setCopiedDetails(false), 2000);
  };

  // Gmail Web direct compose URL fallback
  const gmailWebUrl = `https://mail.google.com/mail/?view=cm&fs=1&to=${encodeURIComponent(
    siteConfig.email
  )}&su=${encodeURIComponent(
    `Project Inquiry: ${formState.service} from ${formState.name || 'Startup Client'}`
  )}&body=${encodeURIComponent(
    `Hi Raman,

Name: ${formState.name}
Email: ${formState.email}
Service: ${formState.service}
Budget Range: ${formState.budget}
Timeline: ${formState.timeline}

Project Details:
${formState.message}
`
  )}`;

  const handleSubmit = async (e) => {
    if (e) e.preventDefault();
    setIsSubmitting(true);
    setErrorMsg(null);

    const payload = {
      name: formState.name,
      email: formState.email,
      service: formState.service,
      budget: formState.budget,
      timeline: formState.timeline,
      message: formState.message,
    };

    try {
      const res = await fetch('/api/contact', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(payload),
      });

      const data = await res.json().catch(() => ({}));

      if (!res.ok) {
        throw new Error(data.error || 'Failed to dispatch email.');
      }

      setSubmitted(true);
    } catch (err) {
      console.warn('API submission failed, falling back:', err);
      try {
        const formData = new URLSearchParams({
          'form-name': 'contact',
          name: formState.name,
          email: formState.email,
          service: formState.service,
          budget: formState.budget,
          timeline: formState.timeline,
          message: formState.message,
        });

        await fetch('/', {
          method: 'POST',
          headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
          body: formData.toString(),
        });
        setSubmitted(true);
      } catch {
        setErrorMsg('Could not send message automatically. Please click "Open in Web Gmail" below.');
        setSubmitted(true);
      }
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <section id="contact" className="py-20 md:py-28 relative border-t border-[var(--color-rule)]">
      <div className="max-w-5xl mx-auto px-4 sm:px-6">
        
        {/* Section Header */}
        <div className="max-w-2xl mb-12">
          <p className="text-xs font-medium text-[var(--color-accent)] mb-2">
            Initiate Contact
          </p>
          <h2 className="font-display text-3xl sm:text-5xl font-normal text-[var(--color-ink)] leading-tight mb-3">
            Ready to ship? Let&apos;s discuss your roadmap.
          </h2>
          <p className="text-xs sm:text-sm text-[var(--color-ink-2)] leading-relaxed">
            Direct collaboration with founders and engineering teams. No agency middlemen, no sales gatekeepers.
          </p>
        </div>

        {/* Form or Success State */}
        {submitted ? (
          <article className="sheet crop p-8 sm:p-12 text-center space-y-4">
            <div className="w-10 h-10 rounded-full bg-[var(--color-paper-2)] text-[var(--color-accent)] border border-[var(--color-rule)] flex items-center justify-center mx-auto">
              <Check className="w-5 h-5" aria-hidden="true" />
            </div>
            
            <h3 className="font-display text-2xl font-normal text-[var(--color-ink)]">
              Inquiry dispatched successfully.
            </h3>
            
            {errorMsg ? (
              <p className="text-xs text-[var(--color-ink-2)] max-w-md mx-auto">
                {errorMsg}
              </p>
            ) : (
              <p className="text-xs sm:text-sm text-[var(--color-ink-2)] max-w-md mx-auto">
                Thank you! Your project brief has been sent to <span className="text-[var(--color-ink)] font-medium">{siteConfig.email}</span>. I review all inquiries personally and respond within 24 hours.
              </p>
            )}

            <div className="pt-4 flex flex-wrap items-center justify-center gap-3">
              <a
                href={gmailWebUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-primary"
              >
                <span>Open in Web Gmail</span>
              </a>
              <button
                type="button"
                onClick={() => setSubmitted(false)}
                className="btn-ghost"
              >
                <span>Send another message</span>
              </button>
            </div>
          </article>
        ) : (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            
            {/* Direct Channels */}
            <div className="lg:col-span-5 space-y-6">
              <article className="sheet p-6 space-y-4">
                <h3 className="font-display text-lg font-normal text-[var(--color-ink)]">
                  Direct channels
                </h3>
                <p className="text-xs text-[var(--color-ink-2)] leading-relaxed">
                  Prefer direct messaging over forms? Reach out through any of these verified channels:
                </p>

                <div className="space-y-3 pt-2 text-xs">
                  <div className="flex items-center justify-between py-2 border-b border-[var(--color-rule)]">
                    <span className="text-[var(--color-muted)]">Email</span>
                    <button
                      type="button"
                      onClick={copyEmail}
                      className="text-[var(--color-ink)] hover:text-[var(--color-accent)] font-medium inline-flex items-center gap-1 cursor-pointer"
                    >
                      {copied ? (
                        <span className="text-[var(--color-accent)] flex items-center gap-1">
                          <Check className="w-3 h-3" /> Copied
                        </span>
                      ) : (
                        <span className="flex items-center gap-1">
                          <Copy className="w-3 h-3" /> {siteConfig.email}
                        </span>
                      )}
                    </button>
                  </div>

                  <div className="flex items-center justify-between py-2 border-b border-[var(--color-rule)]">
                    <span className="text-[var(--color-muted)]">LinkedIn</span>
                    <a
                      href={siteConfig.linkedin}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-[var(--color-ink)] hover:text-[var(--color-accent)] font-medium inline-flex items-center gap-1"
                    >
                      <LinkedinIcon className="w-3.5 h-3.5" />
                      <span>in/dakshraman</span>
                    </a>
                  </div>

                  <div className="flex items-center justify-between py-2">
                    <span className="text-[var(--color-muted)]">Telegram</span>
                    <a
                      href="https://t.me/dakshraman"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-[var(--color-ink)] hover:text-[var(--color-accent)] font-medium inline-flex items-center gap-1"
                    >
                      <TelegramIcon className="w-3.5 h-3.5" />
                      <span>@dakshraman</span>
                    </a>
                  </div>
                </div>
              </article>
            </div>

            {/* Form */}
            <article className="lg:col-span-7 sheet crop p-6 sm:p-8">
              <form onSubmit={handleSubmit} className="space-y-4">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs text-[var(--color-muted)] mb-1">Your Name</label>
                    <input
                      type="text"
                      required
                      value={formState.name}
                      onChange={(e) => setFormState({ ...formState, name: e.target.value })}
                      placeholder="Jane Doe"
                      className="w-full px-3 py-2 rounded-[2px] border border-[var(--color-rule)] bg-[var(--color-paper-2)] text-xs text-[var(--color-ink)] focus:outline-2 focus:outline-[var(--color-focus)]"
                    />
                  </div>
                  <div>
                    <label className="block text-xs text-[var(--color-muted)] mb-1">Work Email</label>
                    <input
                      type="email"
                      required
                      value={formState.email}
                      onChange={(e) => setFormState({ ...formState, email: e.target.value })}
                      placeholder="jane@company.com"
                      className="w-full px-3 py-2 rounded-[2px] border border-[var(--color-rule)] bg-[var(--color-paper-2)] text-xs text-[var(--color-ink)] focus:outline-2 focus:outline-[var(--color-focus)]"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                  <div>
                    <label className="block text-xs text-[var(--color-muted)] mb-1">Discipline</label>
                    <select
                      value={formState.service}
                      onChange={(e) => setFormState({ ...formState, service: e.target.value })}
                      className="w-full px-2.5 py-2 rounded-[2px] border border-[var(--color-rule)] bg-[var(--color-paper-2)] text-xs text-[var(--color-ink)] focus:outline-2 focus:outline-[var(--color-focus)]"
                    >
                      {servicesList.map((s) => (
                        <option key={s.id} value={s.id}>{s.label}</option>
                      ))}
                    </select>
                  </div>
                  <div>
                    <label className="block text-xs text-[var(--color-muted)] mb-1">Budget</label>
                    <select
                      value={formState.budget}
                      onChange={(e) => setFormState({ ...formState, budget: e.target.value })}
                      className="w-full px-2.5 py-2 rounded-[2px] border border-[var(--color-rule)] bg-[var(--color-paper-2)] text-xs text-[var(--color-ink)] focus:outline-2 focus:outline-[var(--color-focus)]"
                    >
                      {budgetList.map((b) => (
                        <option key={b.id} value={b.id}>{b.label}</option>
                      ))}
                    </select>
                  </div>
                  <div>
                    <label className="block text-xs text-[var(--color-muted)] mb-1">Timeline</label>
                    <select
                      value={formState.timeline}
                      onChange={(e) => setFormState({ ...formState, timeline: e.target.value })}
                      className="w-full px-2.5 py-2 rounded-[2px] border border-[var(--color-rule)] bg-[var(--color-paper-2)] text-xs text-[var(--color-ink)] focus:outline-2 focus:outline-[var(--color-focus)]"
                    >
                      {timelineList.map((t) => (
                        <option key={t.id} value={t.id}>{t.label}</option>
                      ))}
                    </select>
                  </div>
                </div>

                <div>
                  <label className="block text-xs text-[var(--color-muted)] mb-1">Project Brief</label>
                  <textarea
                    required
                    rows={4}
                    value={formState.message}
                    onChange={(e) => setFormState({ ...formState, message: e.target.value })}
                    placeholder="Outline your project scope, target timeline, or existing repository links…"
                    className="w-full px-3 py-2 rounded-[2px] border border-[var(--color-rule)] bg-[var(--color-paper-2)] text-xs text-[var(--color-ink)] resize-none focus:outline-2 focus:outline-[var(--color-focus)]"
                  />
                </div>

                <div className="flex flex-col sm:flex-row items-center gap-3">
                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className="w-full sm:flex-1 btn-primary justify-center cursor-pointer disabled:opacity-60"
                  >
                    {isSubmitting ? (
                      <span>Dispatching…</span>
                    ) : (
                      <span className="flex items-center gap-1.5">
                        <span>Send project brief</span>
                        <Send className="w-3.5 h-3.5" aria-hidden="true" />
                      </span>
                    )}
                  </button>
                  <button
                    type="button"
                    onClick={copyFormDetails}
                    className="btn-ghost text-xs cursor-pointer w-full sm:w-auto"
                    title="Copy brief details to clipboard"
                  >
                    {copiedDetails ? (
                      <span className="flex items-center gap-1 text-[var(--color-accent)]">
                        <Check className="w-3.5 h-3.5" /> Copied brief
                      </span>
                    ) : (
                      <span className="flex items-center gap-1">
                        <Copy className="w-3.5 h-3.5" /> Copy brief
                      </span>
                    )}
                  </button>
                </div>
              </form>
            </article>

          </div>
        )}

      </div>
    </section>
  );
}
