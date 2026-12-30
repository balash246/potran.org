// Copies only what visitors need into _site/. Notes, scripts and raw data stay out of the public site.
// Run: node scripts/build_site.mjs
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { writeAiFiles } from './ai_site.mjs';

const root = path.dirname(path.dirname(fileURLToPath(import.meta.url)));
const out = path.join(root, '_site');
const files = [
  'index.html', 'lookup.html', 'corrections.html', 'privacy.html',
  'styles.css',
  'chennai/index.html',
  ...fs.readdirSync(path.join(root, 'chennai')).filter(f => f.endsWith('.js') && f !== 'design-check.js').map(f => 'chennai/' + f),
  ...fs.readdirSync(path.join(root, 'fonts')).map(f => 'fonts/' + f)
];

fs.rmSync(out, { recursive: true, force: true });
for (const f of files) {
  fs.mkdirSync(path.dirname(path.join(out, f)), { recursive: true });
  fs.copyFileSync(path.join(root, f), path.join(out, f));
}
writeAiFiles(root, out);
const published = [...files, 'llms.txt', 'robots.txt', 'sitemap.xml', 'chennai/facts.json', 'chennai/facts.md'];

// Every link from one page to another must work on the public site.
const broken = [];
for (const f of files.filter(f => f.endsWith('.html'))) {
  const html = fs.readFileSync(path.join(root, f), 'utf8');
  for (const [, link] of html.matchAll(/(?:href|src)="([^"#?]+)[^"]*"/g)) {
    if (/^(https?|mailto|tel|sms|data):|[${}]/.test(link)) continue;
    const to = path.join(path.dirname(f), link);
    const at = path.join(out, link.endsWith('/') ? path.join(to, 'index.html') : to);
    if (!fs.existsSync(at)) broken.push(`${f} links to ${link}, which is not on the public site`);
  }
}
if (broken.length) { console.error(broken.join('\n')); process.exit(1); }
console.log(`Built _site with ${published.length} files.`);
