/*
 * Resume for Raman Daksh — Backend / Platform Engineer.
 * Experience titles/dates/types match LinkedIn (directed 2026-12-30).
 * Claims are limited to verifiable scope (no invented latency/uptime/users).
 *
 * Design: one-page A4, single-column ATS-friendly flow, navy/slate accents,
 * letter-spaced section headings, right-aligned dates, hanging-indent bullets.
 * Uses PDFKit built-in Helvetica so CI/Netlify builds reproduce it exactly.
 *
 * Usage:
 *   node scripts/generate-resume.js           verify public/Raman-Daksh-Backend-Engineer.pdf checksum
 *   node scripts/generate-resume.js --write   regenerate public/Raman-Daksh-Backend-Engineer.pdf
 * After --write, update APPROVED_HASH below to the printed SHA-256.
 */
const fs = require('node:fs');
const path = require('node:path');
const { createHash } = require('node:crypto');

const APPROVED_HASH = 'f0d1bb30e570709c9b8b9e417f6a4008846b0bec2637967c34ef9b511565208f';
const PDF_PATH = path.join(__dirname, '../public/Raman-Daksh-Backend-Engineer.pdf');

// Palette — navy/slate, used sparingly for hierarchy.
const NAVY = '#16283f';
const ACCENT = '#1b4f9c';
const SLATE = '#526173';
const BODY = '#232a33';
const RULE = '#d7dee8';

function buildPdf() {
  const PDFDocument = require('pdfkit');
  const doc = new PDFDocument({
    size: 'A4',
    margins: { top: 34, bottom: 24, left: 46, right: 46 },
    info: {
      Title: 'Raman Daksh — Backend / Platform Engineer',
      Author: 'Raman Daksh',
      Subject: 'Resume',
      Keywords: 'Laravel, PHP, REST APIs, PostgreSQL, Redis, Flutter, Linux, Docker',
    },
  });
  const chunks = [];
  doc.on('data', (c) => chunks.push(c));
  const done = new Promise((res) => doc.on('end', () => res(Buffer.concat(chunks))));

  const LEFT = doc.page.margins.left;
  const RIGHT = doc.page.width - doc.page.margins.right;
  const WIDTH = RIGHT - LEFT;

  const rule = (color = RULE, weight = 0.75, gapAfter = 0) => {
    doc.save()
      .moveTo(LEFT, doc.y)
      .lineTo(RIGHT, doc.y)
      .lineWidth(weight)
      .strokeColor(color)
      .stroke()
      .restore();
    doc.y += gapAfter;
  };

  // ---- Header -------------------------------------------------------------
  doc.font('Helvetica-Bold').fontSize(25).fillColor(NAVY)
    .text('Raman Daksh', LEFT, doc.y, { characterSpacing: 0.4 });
  doc.y += 3;
  doc.font('Helvetica-Bold').fontSize(11).fillColor(ACCENT)
    .text('BACKEND / PLATFORM ENGINEER', LEFT, doc.y, { characterSpacing: 2.2 });
  doc.y += 7;
  doc.font('Helvetica').fontSize(9).fillColor(SLATE)
    .text('Dehradun, India  ·  +91 8958224019  ·  ramandaksh6161@gmail.com', LEFT, doc.y);
  doc.y += 2.5;
  doc.font('Helvetica').fontSize(9).fillColor(SLATE)
    .text('dakshraman.in  ·  github.com/dakshraman  ·  linkedin.com/in/dakshraman', LEFT, doc.y);
  doc.y += 11;
  rule(ACCENT, 2.25, 3);
  rule(RULE, 0.75, 0);

  // ---- Section helpers ------------------------------------------------------
  const section = (title) => {
    doc.y += 8.5;
    doc.font('Helvetica-Bold').fontSize(10).fillColor(NAVY)
      .text(title.toUpperCase(), LEFT, doc.y, { characterSpacing: 1.9 });
    doc.y += 4.5;
    rule(RULE, 0.75, 7);
  };

  const paragraph = (text) => {
    doc.font('Helvetica').fontSize(9.3).fillColor(BODY)
      .text(text, LEFT, doc.y, { width: WIDTH, lineGap: 2.4, align: 'left' });
  };

  const bullet = (segments) => {
    // Manual styled word-wrap: PDFKit `continued` text breaks bold segments
    // onto fresh lines, so wrap words ourselves with per-word styles.
    const textX = LEFT + 15;
    const maxW = WIDTH - 15;
    const fontSize = 9.3;
    const lineH = 12.1;
    const words = [];
    segments.forEach((seg) => {
      seg.text.split(/(\s+)/).forEach((part) => {
        if (part.trim()) words.push({ text: part, bold: seg.bold, color: seg.color });
      });
    });
    const measure = (w) => doc.font(w.bold ? 'Helvetica-Bold' : 'Helvetica').fontSize(fontSize).widthOfString(w.text);
    const spaceW = doc.font('Helvetica').fontSize(fontSize).widthOfString(' ');
    const lines = [[]];
    let lineW = 0;
    words.forEach((w) => {
      const ww = measure(w);
      const add = (lines[lines.length - 1].length ? spaceW : 0) + ww;
      if (lineW + add > maxW && lines[lines.length - 1].length) {
        lines.push([w]); lineW = ww;
      } else {
        lines[lines.length - 1].push(w); lineW += add;
      }
    });
    const startY = doc.y;
    const savedBottom = doc.page.margins.bottom;
    doc.page.margins.bottom = -10000; // manual layout: stop auto page-breaks per word
    doc.font('Helvetica-Bold').fontSize(fontSize).fillColor(ACCENT)
      .text('•', LEFT + 3, startY, { width: 10 });
    lines.forEach((line, li) => {
      let x = textX;
      line.forEach((w) => {
        doc.font(w.bold ? 'Helvetica-Bold' : 'Helvetica').fontSize(fontSize)
          .fillColor(w.color || BODY)
          .text(w.text, x, startY + li * lineH, { lineBreak: false });
        x += measure(w) + spaceW;
      });
    });
    doc.page.margins.bottom = savedBottom;
    doc.y = startY + lines.length * lineH + 2.6;
  };

  const skillRow = (label, value) => {
    const labelW = 82;
    const startY = doc.y;
    doc.font('Helvetica-Bold').fontSize(9.3).fillColor(NAVY)
      .text(label, LEFT, startY, { width: labelW });
    doc.font('Helvetica').fontSize(9.3).fillColor(BODY)
      .text(value, LEFT + labelW, startY, { width: WIDTH - labelW, lineGap: 2.4 });
    doc.y += 2.8;
  };

  const role = (title, company, dates, meta) => {
    doc.y += 5.5;
    const startY = doc.y;
    doc.font('Helvetica-Bold').fontSize(10.2).fillColor(NAVY)
      .text(title, LEFT, startY, { width: WIDTH - 150 });
    doc.font('Helvetica-Bold').fontSize(8.9).fillColor(SLATE)
      .text(dates, RIGHT - 150, startY + 1, { width: 150, align: 'right' });
    doc.y = Math.max(doc.y, startY + 13);
    const companyY = doc.y;
    doc.font('Helvetica-BoldOblique').fontSize(9.4).fillColor(ACCENT)
      .text(company, LEFT, companyY, { width: WIDTH - 190 });
    doc.font('Helvetica').fontSize(8.9).fillColor(SLATE)
      .text(meta, RIGHT - 190, companyY + 0.5, { width: 190, align: 'right' });
    doc.y = Math.max(doc.y, companyY + 12.5);
  };

  // ---- Summary --------------------------------------------------------------
  section('Summary');
  paragraph(
    'Backend / Platform Engineer with professional engineering experience since May 2024 ' +
    '(~2.5 years). Core: PHP/Laravel REST APIs, MySQL/PostgreSQL, Redis queues and Linux ' +
    'deployment, with Flutter app integration as a secondary skill. AI-assisted development ' +
    'with human-owned verification — PHPUnit/Pest feature tests, code-review checklist, ' +
    'query/N+1 profiling and rollback notes. Performance numbers are only quoted where measured.'
  );

  // ---- Skills ---------------------------------------------------------------
  section('Skills');
  skillRow('Backend', 'PHP, Laravel, REST APIs, Sanctum/JWT auth, queues, WebSockets');
  skillRow('Data', 'MySQL, PostgreSQL, PostGIS, Redis, SQLite');
  skillRow('Platform', 'Linux, Nginx, Docker, GitHub Actions CI/CD, TLS automation');
  skillRow('Secondary', 'Flutter/Dart integration, Vue.js, TypeScript, Go (independent projects)');

  // ---- Experience -------------------------------------------------------------
  section('Experience');
  doc.y -= 5.5; // first role supplies its own top spacing
  role('PHP Developer', 'Inside Softwares', 'Dec 2025 – Present', 'Dehradun · On-site · Full-time');
  bullet([{ text: 'Build and deploy Laravel backend APIs: PostgreSQL/MySQL schema work, Redis caching and queue jobs.' }]);
  bullet([{ text: 'Integrate authentication, payments, webhooks and third-party APIs; changes ship with feature tests and query/N+1 checks.' }]);

  role('Laravel Developer', 'Ak Software Solutions', 'Apr 2025 – Nov 2025', 'On-site · Full-time');
  bullet([{ text: 'Delivered Laravel + MySQL + Vue.js applications with modular migrations, indexing and role-based permissions.' }]);
  bullet([{ text: 'Configured Linux VPS hosting: Nginx reverse proxies, automated TLS and scheduled jobs.' }]);

  role('Technology Executive', 'PEARL ORGANISATION', 'May 2024 – Apr 2025', 'Dehradun · On-site · Full-time');
  bullet([{ text: 'Built Laravel JSON APIs synchronising an e-commerce site and its mobile app — ' }, { text: '1 shared API contract', bold: true }, { text: ' for web + app.' }]);
  bullet([{ text: 'Mobile integrations: real-time messaging, push notifications, location queries and offline-first SQLite caching.' }]);

  role('Reputation Manager', 'ZENVISTA MEDITECH PRIVATE LIMITED', 'May 2022 – Nov 2022', 'Rudrapur · Full-time');
  bullet([{ text: 'Digital operations and reputation management (pre-engineering): analytics, data tracking and search visibility.' }]);

  // ---- Selected Projects -------------------------------------------------------
  section('Selected Projects');
  bullet([
    { text: 'CloudDeck', bold: true, color: NAVY },
    { text: '  ·  clouddeck.dakshraman.in · open source — self-hosted hosting control panel (Go daemon + Next.js) managing ' },
    { text: '4 PHP runtime versions (8.1–8.4),', bold: true },
    { text: 'MariaDB, Postfix/Dovecot email, PowerDNS and automated Let’s Encrypt TLS.' },
  ]);
  bullet([
    { text: 'Borrow Nearby', bold: true, color: NAVY },
    { text: '  ·  borrownearby.in — neighbourhood lending marketplace; Flutter app for iOS/Android from ' },
    { text: '1 codebase,', bold: true },
    { text: 'Laravel API, PostGIS radius search, WebSocket chat, offline-first SQLite.' },
  ]);
  bullet([
    { text: 'Advanced School ERP', bold: true, color: NAVY },
    { text: ' — Laravel + PostgreSQL campus platform: admissions, fee reconciliation, gradebooks, payroll and ' },
    { text: '5-role RBAC.', bold: true },
  ]);
  bullet([
    { text: 'Laravel AI Debugger', bold: true, color: NAVY },
    { text: '  ·  open source — CLI runtime diagnostics for stack traces/SQL context, with secret/PII sanitisation before external analysis.' },
  ]);
  bullet([
    { text: 'Devkit', bold: true, color: NAVY },
    { text: '  ·  devkit.dakshraman.in · open source — TypeScript toolkit with ' },
    { text: '0 external runtime dependencies:', bold: true },
    { text: 'tokens, payload validation, HTTP contracts.' },
  ]);

  // ---- Education -----------------------------------------------------------------
  section('Education');
  const edu = (degree, school, years) => {
    const startY = doc.y;
    const savedBottom = doc.page.margins.bottom;
    doc.page.margins.bottom = -10000;
    doc.font('Helvetica-Bold').fontSize(9.6).fillColor(NAVY)
      .text(degree, LEFT, startY, { lineBreak: false });
    const degreeW = doc.widthOfString(degree);
    doc.font('Helvetica').fontSize(9.6).fillColor(BODY)
      .text(` — ${school}`, LEFT + degreeW, startY, { lineBreak: false });
    doc.font('Helvetica-Bold').fontSize(8.9).fillColor(SLATE)
      .text(years, RIGHT - 110, startY + 0.5, { width: 110, align: 'right', lineBreak: false });
    doc.page.margins.bottom = savedBottom;
    doc.x = LEFT;
    doc.y = startY + 15;
  };
  edu('MCA', 'Uttaranchal University, Dehradun', '2022 – 2024');
  edu('BCA', 'Kumaun University', '2019 – 2022');

  // ---- Footer ----------------------------------------------------------------------
  doc.y += 5;
  rule(RULE, 0.75, 4);
  doc.page.margins.bottom = -10000;
  doc.font('Helvetica').fontSize(8.4).fillColor(SLATE)
    .text('dakshraman.in', LEFT, doc.y, { width: WIDTH, align: 'center', characterSpacing: 0.6, lineBreak: false });

  doc.end();
  return done;
}

async function main() {
  if (process.argv.includes('--write')) {
    const bytes = await buildPdf();
    fs.writeFileSync(PDF_PATH, bytes);
    console.log('Wrote', PDF_PATH, bytes.length, 'bytes');
    console.log('SHA-256:', createHash('sha256').update(bytes).digest('hex'));
    console.log('Now update APPROVED_HASH in this script to the hash above.');
    return;
  }
  const bytes = fs.readFileSync(PDF_PATH);
  const hash = createHash('sha256').update(bytes).digest('hex');
  if (hash !== APPROVED_HASH || !bytes.subarray(0, 5).equals(Buffer.from('%PDF-'))) {
    throw new Error('Resume checksum mismatch. Regenerate with --write, review, then update APPROVED_HASH.');
  }
  console.log('Verified resume:', PDF_PATH);
  console.log('SHA-256:', hash);
}
main().catch((err) => { console.error(err.message); process.exitCode = 1; });
