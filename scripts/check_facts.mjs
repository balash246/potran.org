// Checks chennai/facts.js, the file people edit to correct a fact. Run: node scripts/check_facts.mjs
// It catches broken edits and unofficial contacts. It cannot tell whether a fact is true: a person checks the source.
import fs from 'node:fs';
import path from 'node:path';
import vm from 'node:vm';
import { fileURLToPath } from 'node:url';

const root = path.dirname(path.dirname(fileURLToPath(import.meta.url)));
const text = fs.readFileSync(path.join(root, 'chennai/facts.js'), 'utf8');
const errors = [], err = m => errors.push(m);
let f;
try {
  f = vm.runInNewContext(text + ';({TELL,I,V,M,S,Z,W,B,DONE,REC,SRC,EM,PM,G,DK,CM,CP,HOW,LOOK,BODY,ELECTED,FUND,FROM,ALSO,CITY,CITYFROM,CHAIR,PAYS,GREW})', {}, { timeout: 2000, filename: 'chennai/facts.js' });
} catch (e) {
  console.error('chennai/facts.js does not load. A quote, comma or bracket is probably missing.\n  ' + String(e.stack).split('\n').slice(0, 4).join('\n  '));
  process.exit(1);
}
const str = x => typeof x === 'string' && x.trim() !== '';
const pair = (x, where) => { if (!Array.isArray(x) || x.length !== 2 || !x.every(str)) err(`${where}: needs English and Tamil`); };

f.I.forEach(i => {
  pair(i[1], `problem ${i[0]} name`); pair(i[2], `problem ${i[0]} office`); [5, 6, 7].forEach(n => pair(i[n], `problem ${i[0]} text ${n}`));
  if (!/^\d[\d ]{2,14}$/.test(i[3])) err(`problem ${i[0]}: phone "${i[3]}" is not a number`);
  if (!'cap'.includes(i[4]) || !f.G[i[0]]) err(`problem ${i[0]}: unknown leader or office code`);
});
if (f.W.length !== 200) err(`there must be 200 wards, found ${f.W.length}`);
f.W.forEach((w, i) => {
  pair(w[0], `ward ${i + 1} area`);
  if (!f.Z[w[3]]) err(`ward ${i + 1}: unknown zone`);
  if (![undefined, 1, 2].includes(w[4])) err(`ward ${i + 1}: the last number must be 1 (vacant), 2 (removed) or left out`);
  if (!!w[4] === !!w[1]) err(`ward ${i + 1}: needs either a councillor or a vacant mark, not both or neither`);
});
f.Z.forEach((z, i) => pair(z, `zone ${i + 1}`));
Object.entries(f.M).forEach(([k, m]) => { pair(m[0], `MP area ${k}`); if (!str(m[1]) || !f.PM[k]) err(`MP area ${k}: name or email missing`); });
if (f.S.length !== 22) err(`there must be 22 assembly seats, found ${f.S.length}`);
f.S.forEach(s => { pair([s[1], s[2]], `seat ${s[0]}`); if (!f.M[s[5]]) err(`seat ${s[0]}: unknown MP area "${s[5]}"`); if (!f.EM[s[0]]) err(`seat ${s[0]}: no office email`); });
f.DONE.forEach((d, i) => { pair(d[1], `finished work ${i + 1}`); pair(d[2], `finished work ${i + 1} cost or promise`); if (!f.REC[d[3]]) err(`finished work ${i + 1}: needs an official record (${Object.keys(f.REC).join(' or ')})`); });
f.B.forEach(b => { pair(b[0], 'budget line'); if (typeof b[1] !== 'number') err(`budget line ${b[0][0]}: the amount must be a plain number`); });
f.SRC.forEach(s => { if (!str(s[0]) || !str(s[1])) err(`source "${s[0]}": needs a name and a link`); });

// more on each leader
const web = (x, where) => { if (!str(x) || !x.startsWith('https://')) err(`${where}: needs a source link`); };
'cap'.split('').forEach(r => { pair(f.ELECTED[r], `elected ${r}`); f.FUND[r].forEach(x => pair(x, `money ${r}`)); if (!f.FROM[r].length) err(`leader ${r}: no source`); f.FROM[r].forEach(x => web(x[1], x[0])); });
Object.entries(f.ALSO).forEach(([k, x]) => { pair(x, `second job ${k}`); if (!f.S.some(s => s[0] === k)) err(`second job: unknown seat "${k}"`); });
f.CITY.forEach(x => { pair(x[0], 'city job'); pair(x[2], `${x[0][0]} since`); if (!str(x[1])) err(`${x[0][0]}: no name`); });
f.CITYFROM.forEach(x => web(x[1], x[0]));
if (f.CHAIR.length !== f.Z.length) err('there must be one chair ward (or 0) for each zone');
f.CHAIR.forEach((n, z) => { if (n && f.W[n - 1]?.[3] !== z) err(`zone ${z + 1}: chair ward ${n} is not in that zone`); });
f.PAYS.forEach(x => { [0, 1, 2].forEach(n => pair(x[n], `who pays: ${x[0][0]}`)); web(x[3], x[0][0]); });
f.GREW.forEach(x => { if (!str(x[0]) || typeof x[1] !== 'number') err(`ward money ${x[0]}: the amount must be a plain number`); });

// contacts and links
const own = f.TELL.mail;
for (const m of text.match(/[\w.+-]+@[\w.-]+\w/g) || []) if (m !== own && !/@([\w-]+\.)*(gov\.in|nic\.in|sansad\.in)$/i.test(m)) err(`${m}: only official government email addresses are allowed`);
if (own && !/^[\w.+-]+@[\w-]+(\.[\w-]+)+$/.test(own)) err('TELL.mail is not an email address');
if (f.TELL.edit && !f.TELL.edit.startsWith('https://github.com/')) err('TELL.edit must be a GitHub link');
if (/http:\/\//.test(text)) err('links must start with https://');
const code = text.replace(/https?:\/\/[^'"\s]+/g, '');
for (const m of code.match(/(?<!\d)[6-9]\d{4}\s?\d{5}(?!\d)/g) || []) if (!['94987 94987', '94981 80936'].includes(m)) err(`${m}: looks like a mobile number. Only official helplines are allowed; add a new one to scripts/check_facts.mjs with its source`);
if (/\b\d{4}\s\d{4}\s\d{4}\b/.test(code)) err('a 12-digit number that looks like an Aadhaar number');
if (/<|javascript:|\bfetch\(|\bdocument\b|\bwindow\b|\beval\(/i.test(code)) err('facts.js may hold facts only, no HTML or program code');

if (errors.length) { console.error(errors.length + ' problems in chennai/facts.js:\n  ' + errors.join('\n  ')); process.exit(1); }
console.log(`Facts file is well formed: ${f.W.length} wards, ${f.S.length} seats, ${f.I.length} problems, ${f.SRC.length} sources.`);
