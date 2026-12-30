// Design-system checks for every POTRAN page. Run: node scripts/check_design.mjs
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const root = path.dirname(path.dirname(fileURLToPath(import.meta.url)));
const read = f => fs.readFileSync(path.join(root, f), 'utf8');
const errors = [];
const err = m => errors.push(m);

const design = read('DESIGN_SYSTEM.md');
const css = read('styles.css');
const priv = read('privacy.html');
const corr = read('corrections.html');

const pic = read('chennai/index.html');
if (!/One look for every page/.test(design)) err('DESIGN_SYSTEM.md must describe the shared look');
['#fbeaf0', '#0b3a45', '#0b4a57', '#06262d', '#ecf7f7', '#031a1f', '#d9306f'].forEach(c => {
  if (!css.includes(c) || !pic.includes(c) ) err(`${c} must be in both styles.css and chennai/index.html: the pages share one palette`);
});
if (!/--tap: 48px/.test(css)) err('styles.css must keep 48px tap targets');
if (!/Hind Madurai/.test(css) || !/Mukta Malar/.test(css) || !/Baloo Thambi 2/.test(css)) err('styles.css must use the shared fonts');
[['corrections.html', corr], ['privacy.html', priv]].forEach(([f, t]) => { if (!/href="fonts\/chennai\.css"/.test(t)) err(`${f} must load the shared fonts`); });
if (/fonts\.googleapis\.com|fonts\.gstatic\.com/.test(corr + css + pic + priv)) err('no page may load Google Fonts');
for (const [, f] of read('fonts/chennai.css').matchAll(/url\(["']?([^"')]+)/g)) if (!fs.existsSync(path.join(root, 'fonts', f))) err(`missing self-hosted font file ${f}`);
['HindMadurai', 'BalooThambi2', 'MuktaMalar'].forEach(f => { if (!fs.existsSync(path.join(root, `fonts/OFL-${f}.txt`))) err(`missing font licence for ${f}`); });
if (!fs.existsSync(path.join(root, 'chennai/index.html'))) err('chennai/ app must stay in the repository');
if (!/'chennai\/'/.test(read('index.html'))) err('index.html must open the picture app first');
if (!/href="styles.css"/.test(priv) || !/href="styles.css"/.test(corr)) err('privacy.html and corrections.html must share styles.css');

const bannedColor = /#c62828|#d4351c|#00703c|#1f4fa8|#ffc94d|#8a5200|#fff1d1/i;
[['styles.css', css], ['privacy.html', priv], ['corrections.html', corr]].forEach(([f, t]) => {
  if (bannedColor.test(t)) err(`${f}: retired status or enamel colour found`);
});

const banned = /\b(best ward|worst ward|corrupt|shame|leaderboard|scorecard)\b/i;
if (!/location\.hash/.test(read('lookup.html')) || !/#ch-/.test(read('index.html'))) err('old Chennai links (#ch-ward-174) must keep opening the picture app');
['styles.css', 'corrections.html', 'privacy.html'].forEach(f => {
  if (banned.test(read(f))) err(`${f}: editorial or ranking language found`);
});

if (!/chennai\/#wrong/.test(corr)) err('corrections.html needs the correction link');
if (!/not a government website/.test(corr)) err('corrections.html must say this is not a government website');
if (/google-analytics|gtag\(|fbevents/i.test(corr + priv + pic)) err('no analytics trackers');

if (errors.length) { console.error(errors.length + ' errors:\n  ' + errors.join('\n  ')); process.exit(1); }
console.log('Design checks passed: one palette, shared fonts, old links kept.');
