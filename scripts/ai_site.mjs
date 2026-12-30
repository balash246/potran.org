// Builds the assistant-readable files from chennai/facts.js. Called by scripts/build_site.mjs.
// Only facts the Chennai app already shows. No street list, ward shapes or seat borders.
import fs from 'node:fs';
import path from 'node:path';
import vm from 'node:vm';

const SITE = 'https://potran.org';
const pair = a => ({ en: a[0], ta: a[1] });
const src = a => a.map(([name, url]) => ({ name, url }));

export function loadFacts(root) {
  const text = fs.readFileSync(path.join(root, 'chennai/facts.js'), 'utf8');
  return vm.runInNewContext(
    text + ';({TELL,I,V,M,S,Z,W,B,DONE,REC,SRC,EM,PM,G,DK,CM,CP,HOW,LOOK,BODY,ELECTED,FUND,FROM,ALSO,CITY,CITYFROM,CHAIR,PAYS,GREW,R})',
    {},
    { timeout: 2000, filename: 'chennai/facts.js' }
  );
}

function wardStatus(flag) {
  if (flag === 1) return 'vacant';
  if (flag === 2) return 'removed';
  return 'filled';
}

export function publicData(f) {
  const zones = f.Z.map((z, i) => ({
    number: i + 1,
    name: pair(z),
    chairWard: f.CHAIR[i] || null,
    chairNote: f.CHAIR[i] ? null : 'We found no name.',
    appUrl: `${SITE}/chennai/#zone-${i + 1}`
  }));

  const wards = f.W.map((w, i) => {
    const n = i + 1;
    const status = wardStatus(w[4]);
    const filled = status === 'filled';
    const pad = String(n).padStart(3, '0');
    return {
      number: n,
      area: pair(w[0]),
      zone: w[3] + 1,
      councillor: filled ? w[1] : null,
      partyWhenElectedIn2022: w[2] || null,
      status,
      officialContact: filled ? {
        phone: `94454 67${pad}`,
        email: `ward${pad}@chennaicorporation.gov.in`
      } : null,
      zoneCommitteeChair: f.CHAIR[w[3]] === n,
      appUrl: `${SITE}/chennai/#ward-${n}`,
      oldSharedUrl: `${SITE}/#ch-ward-${n}`
    };
  });

  const seats = f.S.map(s => {
    const vacant = !s[3];
    return {
      id: s[0],
      name: { en: s[1], ta: s[2] },
      mla: vacant ? null : s[3],
      party: vacant ? null : s[4],
      vacant,
      mpArea: s[5],
      alsoHolds: !vacant && f.ALSO[s[0]] ? pair(f.ALSO[s[0]]) : null,
      officialEmail: vacant ? null : `mla${f.EM[s[0]]}@tn.gov.in`,
      appNote: 'The voting area is printed on the voter ID. Assembly seat borders used to find a ward are approximate.'
    };
  });

  const mps = Object.entries(f.M).map(([id, m]) => ({
    id,
    area: pair(m[0]),
    name: m[1],
    party: m[2],
    officialEmail: f.PM[id]
  }));

  return {
    about: {
      name: 'POTRAN',
      subtitle: 'Political Transparency',
      url: `${SITE}/`,
      appUrl: `${SITE}/chennai/`,
      notGovernment: true,
      supportsNoParty: true,
      languages: ['en', 'ta'],
      generatedFrom: 'chennai/facts.js',
      note: 'This file republishes facts the Chennai app already shows. It adds no scores, rankings or extra claims. A missing figure is a gap in the records.'
    },
    corrections: {
      email: f.TELL.mail || null,
      editUrl: f.TELL.edit || null,
      appUrl: `${SITE}/chennai/#wrong`,
      pageUrl: `${SITE}/corrections.html`
    },
    licence: {
      codeAndOwnText: 'MIT',
      omitted: [
        'Street and area names from OpenStreetMap (Open Database Licence) are not in this file.',
        'Assembly seat borders from datameet (CC BY 2.5 India) are not in this file.',
        'Ward shapes from the Greater Chennai Corporation are not in this file.'
      ]
    },
    problems: f.I.map(i => ({
      id: i[0],
      name: pair(i[1]),
      officeThatFixesIt: pair(i[2]),
      phone: i[3],
      representativeToAsk: f.R[i[4]] ? pair(f.R[i[4]]) : i[4],
      representativeCode: i[4],
      money: pair(i[5]),
      note: pair(i[6]),
      question: pair(i[7]),
      complaintDesk: f.G[i[0]]
    })),
    nextElections: {
      councillor: pair(f.V.c),
      mla: pair(f.V.a),
      mp: pair(f.V.p)
    },
    representatives: {
      councillor: {
        elected: pair(f.ELECTED.c),
        moneyThisYear: pair(f.FUND.c[0]),
        whoApprovesWork: pair(f.FUND.c[1]),
        sources: src(f.FROM.c)
      },
      mla: {
        elected: pair(f.ELECTED.a),
        moneyThisYear: pair(f.FUND.a[0]),
        whoApprovesWork: pair(f.FUND.a[1]),
        sources: src(f.FROM.a)
      },
      mp: {
        elected: pair(f.ELECTED.p),
        moneyThisYear: pair(f.FUND.p[0]),
        whoApprovesWork: pair(f.FUND.p[1]),
        sources: src(f.FROM.p)
      }
    },
    zones,
    wards,
    assemblySeats: seats,
    membersOfParliament: mps,
    cityAndState: {
      offices: f.CITY.map(x => ({ job: pair(x[0]), name: x[1], since: pair(x[2]) })),
      sources: src(f.CITYFROM)
    },
    publicFunds: {
      corporationBudgetLines2026_27CroreRupees: f.B.map(b => ({ name: pair(b[0]), croreRupees: b[1] })),
      wardMoneyPerCouncillorLakhRupees: f.GREW.map(([year, amount]) => ({ year, lakhRupees: amount })),
      whoseMoneyPays: f.PAYS.map(x => ({
        thing: pair(x[0]),
        answer: pair(x[1]),
        note: pair(x[2]),
        source: x[3]
      }))
    },
    finishedWork: {
      records: Object.fromEntries(Object.entries(f.REC).map(([k, v]) => [k, { url: v[0], name: pair(v[1]) }])),
      items: f.DONE.map(d => ({
        topic: d[0],
        whatGotDone: pair(d[1]),
        promisedOrCost: pair(d[2]),
        record: d[3]
      }))
    },
    complaintDesks: Object.fromEntries(Object.entries(f.DK).map(([k, d]) => [k, {
      link: d[0] || null,
      linkName: d[1][0] ? pair(d[1]) : null,
      how: pair(d[2]),
      informationOfficerOffice: d[3]
    }])),
    higherComplaintSites: {
      chiefMinisterHelpline: { url: f.CM[0], name: pair(f.CM[1]) },
      centralGrievance: { url: f.CP[0], name: pair(f.CP[1]) }
    },
    bribeComplaint: {
      howAComplaintMoves: f.HOW.map(x => ({ step: pair(x[0]), detail: pair(x[1]) })),
      officialPages: f.LOOK.map(x => ({ name: pair(x[0]), whatItIs: pair(x[1]), url: x[2] })),
      whereToTakeIt: f.BODY.map(x => ({
        when: pair(x[0]),
        who: pair(x[1]),
        how: pair(x[2]),
        officialPage: x[3]
      }))
    },
    sources: f.SRC.map(([name, url]) => ({ name, url }))
  };
}

const line = (label, value) => value == null || value === '' ? '' : `- ${label}: ${value}\n`;
const both = p => p ? `${p.en} / ${p.ta}` : '';

export function toMarkdown(data) {
  const out = [];
  const w = s => out.push(s);
  w(`# POTRAN Chennai facts\n`);
  w(`${data.about.note}\n`);
  w(`POTRAN is not a government website, and it supports no party.\n`);
  w(`English and Tamil are both kept. Sources and the dates written in those source names are unchanged.\n`);
  w(`The picture app is at ${data.about.appUrl}. A ward opens at ${SITE}/chennai/#ward-174 (ward 174 as an example). Old shared links such as ${SITE}/#ch-ward-174 still work.\n`);
  w(`This file does not map a ward to an MLA or MP. The app asks for the voting area on the voter ID, because assembly seat borders are approximate.\n`);

  w(`\n## Corrections\n`);
  w(line('Email', data.corrections.email));
  w(line('Edit the facts', data.corrections.editUrl));
  w(line('In the app', data.corrections.appUrl));
  w(line('Corrections page', data.corrections.pageUrl));

  w(`\n## Who fixes a problem\n`);
  for (const p of data.problems) {
    w(`\n### ${p.name.en} / ${p.name.ta}\n`);
    w(line('Office that fixes it', both(p.officeThatFixesIt)));
    w(line('Phone', p.phone));
    w(line('Representative to ask', both(p.representativeToAsk)));
    w(line('Money', both(p.money)));
    w(line('Note', both(p.note)));
    w(line('Question the app suggests', both(p.question)));
  }

  w(`\n## Next elections\n`);
  w(line('Councillor', both(data.nextElections.councillor)));
  w(line('MLA', both(data.nextElections.mla)));
  w(line('MP', both(data.nextElections.mp)));

  w(`\n## Representatives\n`);
  for (const [role, r] of Object.entries(data.representatives)) {
    w(`\n### ${role}\n`);
    w(line('Elected', both(r.elected)));
    w(line('Money this year', both(r.moneyThisYear)));
    w(line('Who approves the work', both(r.whoApprovesWork)));
    for (const s of r.sources) w(`- Source: ${s.name} — ${s.url}\n`);
  }

  w(`\n## City and state\n`);
  for (const o of data.cityAndState.offices) {
    w(`- ${both(o.job)}: ${o.name}, ${both(o.since)}\n`);
  }
  for (const s of data.cityAndState.sources) w(`- Source: ${s.name} — ${s.url}\n`);

  w(`\n## Zones\n`);
  for (const z of data.zones) {
    const chair = z.chairWard ? `chair ward ${z.chairWard}` : z.chairNote;
    w(`- Zone ${z.number}: ${both(z.name)}. ${chair}. ${z.appUrl}\n`);
  }

  w(`\n## Wards and councillors\n`);
  w(`Councillor names are from the Corporation list. Party is the party when elected in 2022, as stored in the facts file. Official ward phone and email are shown only when the app shows a councillor.\n`);
  for (const ward of data.wards) {
    w(`\n### Ward ${ward.number}: ${both(ward.area)}\n`);
    w(line('Zone', String(ward.zone)));
    w(line('Status', ward.status));
    w(line('Councillor', ward.councillor));
    w(line('Party when elected in 2022', ward.partyWhenElectedIn2022));
    if (ward.officialContact) {
      w(line('Official phone', ward.officialContact.phone));
      w(line('Official email', ward.officialContact.email));
    }
    if (ward.zoneCommitteeChair) w(`- Zone committee chair ward, elected March 2022.\n`);
    w(line('App', ward.appUrl));
  }

  w(`\n## Assembly seats and MLAs\n`);
  for (const s of data.assemblySeats) {
    w(`\n### ${s.name.en} / ${s.name.ta}\n`);
    w(line('Id', s.id));
    w(line('MLA', s.vacant ? 'vacant' : s.mla));
    w(line('Party', s.party));
    w(line('Also holds', s.alsoHolds ? both(s.alsoHolds) : null));
    w(line('MP area', s.mpArea));
    w(line('Official email', s.officialEmail));
  }

  w(`\n## Members of Parliament\n`);
  for (const m of data.membersOfParliament) {
    w(`- ${m.id}: ${both(m.area)}. ${m.name}, ${m.party}. ${m.officialEmail}\n`);
  }

  w(`\n## Public funds\n`);
  w(`\n### Corporation budget lines, 2026-27, crore rupees\n`);
  for (const b of data.publicFunds.corporationBudgetLines2026_27CroreRupees) {
    w(`- ${both(b.name)}: ${b.croreRupees}\n`);
  }
  w(`\n### Ward money for each councillor, lakh rupees a year\n`);
  for (const g of data.publicFunds.wardMoneyPerCouncillorLakhRupees) {
    w(`- ${g.year}: ${g.lakhRupees}\n`);
  }
  w(`\n### Whose money pays for this\n`);
  for (const p of data.publicFunds.whoseMoneyPays) {
    w(`- ${both(p.thing)}: ${both(p.answer)}. ${both(p.note)} Source: ${p.source}\n`);
  }

  w(`\n## Finished work\n`);
  for (const [k, r] of Object.entries(data.finishedWork.records)) {
    w(`- Record ${k}: ${both(r.name)} — ${r.url}\n`);
  }
  for (const d of data.finishedWork.items) {
    w(`- ${d.topic}: ${both(d.whatGotDone)}. ${both(d.promisedOrCost)}. Record ${d.record}.\n`);
  }

  w(`\n## Complaint desks\n`);
  for (const [k, d] of Object.entries(data.complaintDesks)) {
    w(`\n### ${k}\n`);
    w(line('Link', d.link));
    w(line('Link name', d.linkName ? both(d.linkName) : null));
    w(line('How', both(d.how)));
    w(line('Information officer office', d.informationOfficerOffice));
  }
  w(line('CM helpline', `${both(data.higherComplaintSites.chiefMinisterHelpline.name)} — ${data.higherComplaintSites.chiefMinisterHelpline.url}`));
  w(line('Central grievance', `${both(data.higherComplaintSites.centralGrievance.name)} — ${data.higherComplaintSites.centralGrievance.url}`));

  w(`\n## Bribe complaints\n`);
  w(`This page lists no cases, names or totals.\n`);
  for (const s of data.bribeComplaint.howAComplaintMoves) {
    w(`- ${both(s.step)}: ${both(s.detail)}\n`);
  }
  w(`\n### Where to take a complaint\n`);
  for (const b of data.bribeComplaint.whereToTakeIt) {
    w(`- ${both(b.when)}: ${both(b.who)}. ${both(b.how)}. ${b.officialPage}\n`);
  }
  w(`\n### Official pages\n`);
  for (const p of data.bribeComplaint.officialPages) {
    w(`- ${both(p.name)}: ${both(p.whatItIs)} ${p.url}\n`);
  }

  w(`\n## Sources\n`);
  for (const s of data.sources) w(`- ${s.name} — ${s.url}\n`);

  w(`\n## Licence\n`);
  w(`The code and POTRAN's own text are under the MIT licence.\n`);
  for (const n of data.licence.omitted) w(`- ${n}\n`);
  return out.join('');
}

export function llmsTxt(data) {
  const mail = data.corrections.email || 'the address on the corrections page';
  return `# POTRAN

> POTRAN (Political Transparency) is a civic site for Chennai, in English and Tamil. It shows who is responsible for what, what public money they have, and what got done. It is not a government website, and it supports no party.

Base URL: ${SITE}/

The public site is a picture-first app. A fetch of / or /chennai/ often sees only the first screen, or a JavaScript redirect. Read the files below for the facts.

How to read the data: [chennai/facts.md](${SITE}/chennai/facts.md) is the plain-text copy. [chennai/facts.json](${SITE}/chennai/facts.json) is the same facts with field names. Both are built from chennai/facts.js, the file the app uses. English and Tamil are kept. Source names and links are kept, including any checked date written in a source name. Do not add scores, rankings, praise or blame.

How to link a person to a ward in the app: ${SITE}/chennai/#ward-174 opens ward 174. ${SITE}/chennai/#zone-13 opens zone 13. ${SITE}/chennai/#wards opens all wards. Old shared links such as ${SITE}/#ch-ward-174 still work.

The facts files list each ward's councillor, and they list MLAs and MPs by assembly seat. They do not map a ward to a seat. The app asks for the voting area on the voter ID, because assembly seat borders are approximate.

How to report a correction: email ${mail}, use "Something wrong here?" in the app (${SITE}/chennai/#wrong), or open ${SITE}/corrections.html. If you can, give an official source. Do not send private phone numbers, home addresses or accusations.

Licence: the code and POTRAN's own text are under the MIT licence. Street and area names, ward shapes and assembly seat borders are left out of the facts files. Those parts have their own terms.

## Facts

- [Chennai facts, markdown](${SITE}/chennai/facts.md): Wards, councillors, MLAs, MPs, who fixes what, public funds, finished work, complaint routes and sources
- [Chennai facts, JSON](${SITE}/chennai/facts.json): The same facts with field names

## Pages people use

- [Chennai app](${SITE}/chennai/): Picture-first app. Needs JavaScript
- [Corrections](${SITE}/corrections.html): How to report a mistake
- [Privacy](${SITE}/privacy.html): What the site stores
`;
}

export function robotsTxt() {
  return `User-agent: *
Allow: /

Sitemap: ${SITE}/sitemap.xml
`;
}

export function sitemapXml() {
  const urls = [
    `${SITE}/`,
    `${SITE}/chennai/`,
    `${SITE}/corrections.html`,
    `${SITE}/privacy.html`,
    `${SITE}/llms.txt`,
    `${SITE}/chennai/facts.md`,
    `${SITE}/chennai/facts.json`
  ];
  return `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urls.map(u => `  <url><loc>${u}</loc></url>`).join('\n')}
</urlset>
`;
}

export function writeAiFiles(root, out) {
  const data = publicData(loadFacts(root));
  if (data.wards.length !== 200) throw new Error(`expected 200 wards, found ${data.wards.length}`);
  fs.writeFileSync(path.join(out, 'llms.txt'), llmsTxt(data));
  fs.writeFileSync(path.join(out, 'robots.txt'), robotsTxt());
  fs.writeFileSync(path.join(out, 'sitemap.xml'), sitemapXml());
  fs.mkdirSync(path.join(out, 'chennai'), { recursive: true });
  fs.writeFileSync(path.join(out, 'chennai/facts.json'), JSON.stringify(data, null, 2) + '\n');
  fs.writeFileSync(path.join(out, 'chennai/facts.md'), toMarkdown(data));
  return data;
}
