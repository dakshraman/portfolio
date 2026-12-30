/*
 * Resume for Raman Daksh — Backend / Platform Engineer.
 * Experience titles/dates/types match LinkedIn (directed 2026-12-30).
 * Claims are limited to verifiable scope (no invented latency/uptime/users).
 *
 * Usage:
 *   node scripts/generate-resume.js           verify public/Raman-Daksh.pdf checksum
 *   node scripts/generate-resume.js --write   regenerate public/Raman-Daksh.pdf
 * After --write, update APPROVED_HASH below to the printed SHA-256.
 */
const fs = require('node:fs');
const path = require('node:path');
const { createHash } = require('node:crypto');

const APPROVED_HASH = '53925b40ca07052537947bb2fc7ad10410a79ac432c94e020d56dfe7d89350d1';
const PDF_PATH = path.join(__dirname, '../public/Raman-Daksh.pdf');

function buildPdf() {
  const PDFDocument = require('pdfkit');
  const doc = new PDFDocument({ size: 'A4', margins: { top: 42, bottom: 42, left: 48, right: 48 } });
  const chunks = [];
  doc.on('data', (c) => chunks.push(c));
  const done = new Promise((res) => doc.on('end', () => res(Buffer.concat(chunks))));

  const h1 = (s) => doc.font('Helvetica-Bold').fontSize(20).text(s);
  const sub = (s) => doc.font('Helvetica-Bold').fontSize(11).fillColor('#1d4ed8').text(s).fillColor('#000');
  const meta = (s) => doc.font('Helvetica').fontSize(9).fillColor('#444').text(s).fillColor('#000');
  const h2 = (s) => { doc.moveDown(0.7); doc.font('Helvetica-Bold').fontSize(11).text(s.toUpperCase()); doc.moveTo(48, doc.y + 2).lineTo(547, doc.y + 2).strokeColor('#ccc').stroke(); doc.moveDown(0.35); };
  const body = (s) => doc.font('Helvetica').fontSize(9.5).text(s, { lineGap: 2 });
  const bullet = (s) => doc.font('Helvetica').fontSize(9.5).text(`•  ${s}`, { indent: 10, lineGap: 2 });
  const role = (title, org, when, where) => {
    doc.moveDown(0.45);
    doc.font('Helvetica-Bold').fontSize(10.5).text(`${title} — ${org}`);
    meta(`${when} · ${where}`);
  };

  h1('RAMAN DAKSH');
  sub('Backend / Platform Engineer');
  meta('Dehradun, India · +91 8958224019 · ramandaksh6161@gmail.com');
  meta('dakshraman.in · github.com/dakshraman · linkedin.com/in/dakshraman');

  h2('Summary');
  body('Backend / Platform Engineer with professional engineering experience since May 2024 (~2.5 years). Core: PHP/Laravel REST APIs, MySQL/PostgreSQL, Redis queues and Linux deployment. Flutter app integration as a secondary skill. AI-assisted development with human-owned verification: PHPUnit/Pest feature tests, code-review checklist, query/N+1 profiling and rollback notes. Performance numbers are only quoted where measured.');

  h2('Skills');
  body('Backend: PHP, Laravel, REST APIs, Sanctum/JWT auth, queues, WebSockets');
  body('Data: MySQL, PostgreSQL, PostGIS, Redis, SQLite');
  body('Platform: Linux, Nginx, Docker, GitHub Actions CI/CD, TLS automation');
  body('Secondary: Flutter/Dart integration, Vue.js, TypeScript, Go (independent projects)');

  h2('Experience');
  role('PHP Developer', 'Inside Softwares', 'Dec 2025 – Present', 'Dehradun, on-site, full-time');
  bullet('Build and deploy Laravel backend APIs: PostgreSQL/MySQL schema work, Redis caching and queue jobs.');
  bullet('Integrate authentication, payments, webhooks and third-party APIs; changes ship with feature tests and query/N+1 checks.');
  role('Laravel Developer', 'Ak Software Solutions', 'Apr 2025 – Nov 2025', 'On-site, full-time');
  bullet('Delivered Laravel + MySQL + Vue.js applications with modular migrations, indexing and role-based permissions.');
  bullet('Configured Linux VPS hosting: Nginx reverse proxies, automated TLS and scheduled jobs.');
  role('Technology Executive', 'PEARL ORGANISATION', 'May 2024 – Apr 2025', 'Dehradun, on-site, full-time');
  bullet('Built Laravel JSON APIs synchronising an e-commerce site and its mobile app (1 shared API contract for web + app).');
  bullet('Mobile integrations: real-time messaging, push notifications, location queries and offline-first SQLite caching.');
  role('Reputation Manager', 'ZENVISTA MEDITECH PRIVATE LIMITED', 'May 2022 – Nov 2022', 'Rudrapur, full-time (pre-engineering)');
  bullet('Digital operations and reputation management: analytics, data tracking and search visibility.');

  h2('Selected Projects (verifiable)');
  bullet('CloudDeck (clouddeck.dakshraman.in, open source) — self-hosted hosting control panel, Go daemon + Next.js; manages 4 PHP runtime versions (8.1–8.4), MariaDB, Postfix/Dovecot email, PowerDNS and automated Let\'s Encrypt TLS.');
  bullet('Borrow Nearby (borrownearby.in) — neighbourhood lending marketplace; Flutter app for iOS/Android from 1 codebase, Laravel API, PostGIS radius search, WebSocket chat, offline-first SQLite.');
  bullet('Advanced School ERP — Laravel + PostgreSQL campus platform: admissions, fee reconciliation, gradebooks, payroll and 5-role RBAC.');
  bullet('Laravel AI Debugger (open source) — CLI runtime diagnostics for stack traces/SQL context, with secret/PII sanitisation before external analysis.');
  bullet('Devkit (devkit.dakshraman.in, open source) — TypeScript toolkit with 0 external runtime dependencies: tokens, payload validation, HTTP contracts.');

  h2('Education');
  body('MCA — Uttaranchal University, Dehradun (2022–2024)');
  body('BCA — Kumaun University (2019–2022)');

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
