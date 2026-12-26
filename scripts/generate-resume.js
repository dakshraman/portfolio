/* Regenerates the international engineering resume from verified portfolio facts.
 * Pass an output path to test generation without changing the public download. */
async function main() {
  const [{ default: fs }, { default: path }, { default: PDFDocument }] = await Promise.all([
    import('node:fs'),
    import('node:path'),
    import('pdfkit'),
  ]);
  const target = process.argv[2] || path.join(__dirname, '../public/Raman-Daksh.pdf');
  const doc = new PDFDocument({
    size: 'A4',
    margins: { top: 30, bottom: 30, left: 36, right: 36 },
    info: { Title: 'Raman Daksh | Software Engineer', Author: 'Raman Daksh' },
  });
  const stream = fs.createWriteStream(target);
  doc.pipe(stream);
  const width = doc.page.width - 72;
  const text = (value, options = {}) => doc.font('Helvetica').fontSize(9).fillColor('#222222').text(value, { width, lineGap: 0.6, ...options });
  const heading = (value) => {
    doc.moveDown(0.35).font('Helvetica-Bold').fontSize(10).fillColor('#222222').text(value.toUpperCase(), { width });
    doc.moveTo(36, doc.y).lineTo(36 + width, doc.y).lineWidth(0.5).stroke('#888888');
    doc.moveDown(0.2);
  };
  const title = (value) => doc.font('Helvetica-Bold').fontSize(9).fillColor('#111111').text(value, { width, lineGap: 0.7 });
  const bullet = (value) => text('• ' + value, { indent: 8 });
  doc.font('Helvetica-Bold').fontSize(20).fillColor('#111111').text('RAMAN DAKSH', { align: 'center' });
  doc.font('Helvetica-Bold').fontSize(11).text('Software Engineer | Backend, Full-Stack & Mobile', { align: 'center' });
  text('Dehradun, India | +91 8958224019 | ramandaksh6161@gmail.com', { align: 'center' });
  text('dakshraman.in | github.com/dakshraman | linkedin.com/in/dakshraman', { align: 'center' });
  text('Open to international remote work and visa-sponsored relocation', { align: 'center' });
  heading('Summary');
  text('Software engineer focused on Laravel/PHP, REST APIs, Flutter and full-stack product development. Professional engineering experience since 2024, including backend services, database design, payment integrations, mobile APIs and Linux deployments. Builds open-source developer tools and applies AI-assisted development to implementation and debugging.');
  heading('Technical Skills');
  text('Backend: PHP, Laravel, REST APIs, authentication (Sanctum/JWT), queues, WebSockets, Go');
  text('Frontend & mobile: Flutter, Dart, TypeScript, JavaScript, React, Next.js, Vue.js, Inertia.js');
  text('Data & infrastructure: PostgreSQL, MySQL/MariaDB, Redis, PostGIS, SQLite, Firebase, Docker, Linux, Nginx, Git, CI/CD');
  text('AI-assisted engineering: AI coding assistants, runtime diagnostics, context-aware debugging, secret sanitization');
  heading('Professional Experience');
  title('InsideSoftwares | Laravel Developer / Full-Stack Engineer · Jun 2025 – Present | Dehradun, India');
  bullet('Develop and deploy Laravel backend APIs and microservices; design PostgreSQL schemas, optimize Eloquent queries and implement Redis caching and queue jobs.');
  bullet('Integrate authentication, payment gateways, webhooks and third-party APIs for production applications.');
  title('AK Software Solutions | Full-Stack Laravel Developer · Jan 2025 – Jun 2025 | Dehradun, India');
  bullet('Delivered Laravel, MySQL and Vue.js applications; implemented modular migrations, indexing and role-based permissions.');
  bullet('Configured Linux VPS hosting with Nginx reverse proxy, TLS certificates and scheduled jobs.');
  title('Pearl Organisation | API Developer (Laravel & Flutter) / Technology Executive · May 2024 – May 2025 | Dehradun, India');
  bullet('Built Laravel JSON APIs for Apnademand to synchronize the e-commerce site and mobile app; developed mobile features including real-time messaging, push notifications and location queries.');
  bullet('Collaborated on API payload contracts and offline-first SQLite integration for mobile applications.');
  title('Zenvista Meditech | Technical Operations & Reputation Specialist · May 2022 – Oct 2022 | Rudrapur, India');
  bullet('Supported digital operations, analytics, technical data tracking and search visibility.');
  heading('Selected Projects');
  title('CloudDeck | Go, Next.js, TypeScript, Linux');
  text('Open-source hosting control panel managing PHP runtimes, TLS, databases, DNS and mail through a Go background service. github.com/dakshraman/clouddeck');
  title('Borrow Nearby | Flutter, Laravel, PostgreSQL/PostGIS, WebSockets');
  text('Built a neighborhood lending app with radius-based discovery, real-time messaging and a cross-platform mobile interface. borrownearby.in');
  title('Laravel AI Debugger | PHP, Laravel, CLI');
  text('Open-source runtime diagnostics tool for stack traces, SQL context, secret sanitization and AI-assisted debugging. github.com/dakshraman/laravel-ai-debugger');
  title('Devkit | TypeScript, Node.js, Bun');
  text('Zero-external-dependency utilities for token generation, payload validation and HTTP contracts. devkit.dakshraman.in');
  title('Advanced School ERP | Laravel, PostgreSQL, Inertia.js, React');
  text('Campus administration system covering admissions, fee reconciliation, gradebooks, payroll and role-based access. github.com/dakshraman/eduai');
  heading('Education');
  text('MCA, Computer Applications | Uttaranchal University, Dehradun | 2022–2024');
  text('BCA, Computer Applications | Kumaun University, Rudrapur | 2019–2022');
  doc.end();
  await new Promise((resolve, reject) => { stream.on('finish', resolve); stream.on('error', reject); });
  console.log('Generated resume:', target);
}
main().catch((err) => { console.error(err); process.exitCode = 1; });
