#!/usr/bin/env python3
"""Build chennai/places.js: which ward and assembly seat each Chennai street and area is in.

Needs: pip install shapely pyarrow
Inputs, downloaded by hand into one folder (they are not kept in this repository):
  wards.geojson     The Corporation's current ward map ("Exist Division"), loaded by its own page
                    https://chennaicorporation.gov.in/gcc/delimited_ward/ from
                    https://chennaicorporation.gov.in/gcc/citizen-details/location-service-lb/assets/GCC_DIVISION.geojson
  division.parquet  Overture Maps theme=divisions/type=division, Chennai box (OpenStreetMap names)
  segment.parquet   Overture Maps theme=transportation/type=segment, Chennai box (OpenStreetMap streets)
Run: python3 scripts/build_chennai_places.py FOLDER
"""
import collections, json, math, pathlib, re, sys
import pyarrow.parquet as pq
from shapely import wkb
from shapely.geometry import Polygon, shape
from shapely.ops import unary_union
from shapely import transform
from shapely.strtree import STRtree

SRC, ROOT = pathlib.Path(sys.argv[1]), pathlib.Path(__file__).resolve().parent.parent
LAT0, LON0 = 13.05, 80.22
KX, KY = 111320 * math.cos(math.radians(LAT0)), 110620
met = lambda g: transform(g, lambda c: (c - [LON0, LAT0]) * [KX, KY])
flat = lambda ring: [c[:2] for c in ring]

# ---- ward and assembly seat shapes, in metres ----
def ward_shape(g):
    ps = g['coordinates'] if g['type'] == 'MultiPolygon' else [g['coordinates']]
    return unary_union([Polygon(flat(p[0]), [flat(h) for h in p[1:]]).buffer(0) for p in ps])
WARD = {int(f['properties']['name']): met(ward_shape(f['geometry'])) for f in json.load(open(SRC / 'wards.geojson'))['features']}
assert sorted(WARD) == list(range(1, 201))
IDS = {'10': 'tvt', '11': 'rknagar', '12': 'perambur', '13': 'kolathur', '14': 'villivakkam', '15': 'tvknagar', '16': 'egmore', '17': 'royapuram', '18': 'harbour', '19': 'chepauk', '20': 'thousand', '21': 'annanagar', '22': 'virugambakkam', '23': 'saidapet', '24': 'tnagar', '25': 'mylapore', '26': 'velachery', '27': 'sholinganallur', '28': 'alandur', '9': 'madhavaram', '7': 'maduravoyal', '8': 'ambattur'}
AC = {IDS[f['properties']['ac']]: met(shape(f['geometry']).buffer(0)) for f in json.load(open(ROOT / 'data/geo/chennai-ac.json'))['features'] if f['properties']['ac'] in IDS}
assert len(AC) == 22, sorted(set(IDS.values()) - set(AC))
def seats_of(g, floor):
    parts = {k: a.intersection(g) for k, a in AC.items() if a.intersects(g)}
    size = (lambda x: x.area) if g.area else (lambda x: x.length)
    total = sum(size(p) for p in parts.values()) or 1
    return [k for k, p in sorted(parts.items(), key=lambda kv: -size(kv[1])) if size(p) / total >= floor]
WSEAT = {n: seats_of(g, .05) for n, g in WARD.items()}

# ---- area names ----
SKIP = {'Chennai', 'Chennai District', 'Chennai Metropolitan Area', 'Central Square', 'Raj Bhavan', 'Reserve Bank Staff Quarters', 'Park Square colony', 'Government Estate', 'Jeppiar Nagar', 'TNHB', 'Central Government Officers Quarters, General Pool Accomodation', 'Thuraipakkam', 'St. Thomas Mount Cantonment', 'St.Thomas Mount-Pallavaram Cantonment Board'}
SPELL = {'K.K.Nagar': 'K.K. Nagar', 'Thiyagaraya Nagar': 'T. Nagar', 'Maruthur Gopalan Ramachandran Nagar': 'MGR Nagar', 'Seethakadhi Nagar': 'Seethakathi Nagar', 'Gandhinagar': 'Gandhi Nagar', 'Metukuppam': 'Mettukuppam'}
# Tamil spellings we added where the map has none. Still to be checked by a native reader.
TA = {**{'Balakrishna Nagar': 'பாலகிருஷ்ணா நகர்', 'Britania Nagar': 'பிரிட்டானியா நகர்', 'Broadway': 'பிராட்வே', 'CIT Nagar': 'சி.ஐ.டி. நகர்', 'Chinnaiyan Colony': 'சின்னையன் காலனி', 'Collector Nagar': 'கலெக்டர் நகர்', 'Erukkanchery': 'எருக்கஞ்சேரி', 'GKM Colony': 'ஜி.கே.எம். காலனி', 'Golden Colony': 'கோல்டன் காலனி', 'Golden George Nagar': 'கோல்டன் ஜார்ஜ் நகர்', 'ICF Colony': 'ஐ.சி.எஃப். காலனி', 'Jalladiampet': 'ஜல்லடியன்பேட்டை', 'Jawahar Nagar': 'ஜவஹர் நகர்', 'Kadapakkam': 'கடப்பாக்கம்', 'Kakkanji Colony': 'கக்கன்ஜி காலனி', 'Kaladipet': 'காலடிப்பேட்டை', 'Kallikuppam': 'கள்ளிக்குப்பம்', 'Kannigapuram': 'கன்னிகாபுரம்', 'Kargil Nagar': 'கார்கில் நகர்', 'Kellys': 'கெல்லீஸ்', 'Kilpauk Garden': 'கீழ்ப்பாக்கம் கார்டன்', 'Lloyds Colony': 'லாயிட்ஸ் காலனி', 'MKB Nagar': 'எம்.கே.பி. நகர்', 'MRC Nagar': 'எம்.ஆர்.சி. நகர்', 'Manjampakkam': 'மஞ்சம்பாக்கம்', 'Mettukuppam': 'மேட்டுக்குப்பம்', 'Moolakothalam': 'மூலக்கொத்தளம்', 'PTC Colony': 'பி.டி.சி. காலனி', 'Padi Pudhu Nagar': 'பாடி புதுநகர்', 'Pudupet': 'புதுப்பேட்டை', 'Pudur': 'புதூர்', 'Rajaji Nagar': 'ராஜாஜி நகர்', 'SIDCO Nagar': 'சிட்கோ நகர்', 'Sembium': 'செம்பியம்', 'Shanthi Colony': 'சாந்தி காலனி', 'Sharma Nagar': 'சர்மா நகர்', 'Stanley Nagar': 'ஸ்டான்லி நகர்', 'Sundarapuram': 'சுந்தரபுரம்', 'Thiru Vi Ka Nagar': 'திரு.வி.க. நகர்', 'Tirumurthy Nagar': 'திருமூர்த்தி நகர்', 'Tollgate': 'டோல்கேட்', 'Vinayaga Puram': 'விநாயகபுரம்', 'AGS Officers Colony': 'ஏ.ஜி.எஸ். அலுவலர் காலனி', 'Assisi Nagar': 'அசிசி நகர்', 'Secretariat Colony': 'செயலகக் காலனி'},
      'K.K. Nagar': 'கே.கே. நகர்', 'T. Nagar': 'தி. நகர்', 'George Town': 'ஜார்ஜ் டவுன்'}
AREA = []  # (en, ta, major, point)
for x in pq.read_table(SRC / 'division.parquet').to_pylist():
    n = x['names'] and x['names']['primary']
    if not n: continue
    c = dict(x['names']['common'] or [])
    en = SPELL.get(c.get('en') or n, c.get('en') or n)
    if re.match(r'(Ward|Zone)\s?\d', en) or en in SKIP or not re.search('[A-Za-z]', en): continue
    p = met(wkb.loads(x['geometry']))
    w = next((k for k, g in WARD.items() if g.distance(p) < 1), 0)
    if re.fullmatch(r'[A-Z]{1,2} Block', en) and 101 <= w <= 104: en = f'Anna Nagar {en}'
    if re.fullmatch(r'Sector \d+', en) and w in (136, 137): en = f'K.K. Nagar {en}'
    AREA.append((en, TA.get(en) or c.get('ta') or '', x['subtype'] in ('macrohood', 'locality'), p))

# What each ward is called. The Corporation's own list still carries area names from before the 2018
# redrawing (it calls ward 176 Besant Nagar; the ward is in Velachery), so names come from the map instead.
NAMES = json.load(open(ROOT / 'data/chennai-ward-areas.json')) if (ROOT / 'data/chennai-ward-areas.json').exists() else None

# ---- streets ----
ROADS = {'residential', 'living_street', 'unclassified', 'tertiary', 'secondary', 'primary', 'trunk', 'pedestrian', 'service'}
PLAIN = re.compile(r"(?i)^(the )?(service|main|cross|link|approach|access|internal)?\s*(road|street|lane|avenue|rd|st)\.?$")
maj = [a for a in AREA if a[2]]
MT, WT, WK = STRtree([a[3] for a in maj]), STRtree(list(WARD.values())), list(WARD)
hits = collections.defaultdict(lambda: collections.defaultdict(list))  # (name, area) -> ward -> pieces
for x in pq.read_table(SRC / 'segment.parquet').to_pylist():
    n = x['names'] and x['names']['primary']
    if not n or x['subtype'] != 'road' or x['class'] not in ROADS: continue
    n = re.sub(r'\s+', ' ', dict(x['names']['common'] or []).get('en') or n).strip()
    if PLAIN.match(n) or not re.search('[A-Za-z]{2}', n) or len(n) > 60 or re.search(r'[|;~^]', n) or re.search(r'(?i)flyover|bridge|parking|ramp|subway|entrance|u.?turn|towards|extension to', n): continue
    g = met(wkb.loads(x['geometry']))
    for i in WT.query(g, predicate='intersects'):
        piece = g.intersection(WARD[WK[i]])
        if piece.length < 15: continue
        hits[(n, maj[MT.nearest(piece.centroid)][0])][WK[i]].append(piece)

if __name__ == '__main__' and NAMES is None:
    for n in range(1, 201):
        top = sorted(((sum(p.length for p in v[n]), k[0], k[1]) for k, v in hits.items() if n in v), reverse=True)[:9]
        print(n, WSEAT[n], [(b, c) for a, b, c in top])
    sys.exit()

# ---- check the hand-picked ward names against the map: each must be in the ward or close to it ----
by_name = collections.defaultdict(list)
for a in AREA: by_name[a[0]].append(a)
street_wards = collections.defaultdict(set)
for (n, a), v in hits.items():
    for w in v: street_wards[a].add(w)
ta_of = lambda n: next((a[1] for a in by_name[n] if a[1]), '')
for w, ns in NAMES.items():
    for n in ns:
        assert n in by_name, f'{n} is not a place on the map (ward {w})'
        d = min(a[3].distance(WARD[int(w)]) for a in by_name[n])
        if d > 700: print(f'far: ward {w} {n} {d:.0f} m')

# ---- areas and the wards they cover ----
size = lambda v: sum(p.length for p in v)
cover = collections.defaultdict(collections.Counter)
for (n, a), v in hits.items():
    for w, ps in v.items(): cover[a][w] += size(ps)
areas = {}  # (en, home ward) -> [en, ta, wards]
for en, ta, big, p in AREA:
    home = sorted((g.distance(p), k) for k, g in WARD.items())
    if home[0][0] > 60: continue
    ws = [k for d, k in home if d < (60 if big else 90)]
    if big:
        total = sum(cover[en].values()) or 1
        ws = sorted({*ws, *(w for w, c in cover[en].items() if c / total >= .06), *(int(w) for w, ns in NAMES.items() if en in ns)}, key=lambda w: -cover[en][w])
    old = areas.get((en, home[0][1])) or next((v for k, v in areas.items() if big and k[0] == en), None)
    if old: old[2] = list(dict.fromkeys(old[2] + ws)); old[1] = old[1] or ta
    else: areas[(en, home[0][1])] = [en, ta, ws]
for w, ns in NAMES.items():  # a ward's own name must always lead to it
    for n in ns:
        got = [v for v in areas.values() if v[0] == n]
        if got and not any(int(w) in v[2] for v in got): min(got, key=lambda v: 0)[2].append(int(w))

# ---- streets, grouped by nearest area, then by ward (and seat, where a ward has more than one) ----
A = sorted(areas.values(), key=lambda v: v[0])
index = {}
for i, v in enumerate(A):
    if v[0] in {m[0] for m in maj}: index.setdefault(v[0], i)
streets = collections.defaultdict(lambda: collections.defaultdict(list))
outside = {}
for (n, a), v in hits.items():
    if a not in index:  # nearest named area lies outside the Corporation
        outside.setdefault(a, len(A)); 
        if outside[a] == len(A): A.append([a, ta_of(a), []]); index[a] = outside[a]
        index[a] = outside[a]
    whole = unary_union([p for ps in v.values() for p in ps])
    seat = ''
    if any(len(WSEAT[w]) > 1 for w in v):
        ok = [k for k, g in AC.items() if g.buffer(-100).contains(whole)]
        seat = ':' + ok[0] if ok else ''
    streets[index[a]]['.'.join(map(str, sorted(v, key=lambda w: -size(v[w])))) + seat].append((size([whole]), n))
def names(l):
    seen, out = set(), []
    for _, n in sorted(l, key=lambda x: (-x[0], x[1])):
        n = re.sub(r'(\d) (st|nd|rd|th)\b', r'\1\2', n.replace('"', "'"))
        if n.isupper() or n[0].islower(): n = ' '.join(x if re.match(r'\d', x) else x[:1].upper() + (x[1:].lower() if n.isupper() else x[1:]) for x in n.split())
        if n.lower() not in seen: seen.add(n.lower()); out.append(n)
    return '|'.join(out)
# streets and colonies already matched to a ward by hand from the electoral rolls (data/known-streets.json)
for p in json.loads((ROOT / 'data/known-streets.json').read_text()):
    n, _, a = p['n'].partition(', ')
    if a not in index : continue
    if any(v[0] == n and set(p['w']) & set(v[2]) for v in A): continue
    seat = ':' + IDS[p['ac']] if p.get('ac') in IDS and any(len(WSEAT[w]) > 1 for w in p['w']) else ''
    streets[index[a]]['.'.join(map(str, p['w'])) + seat].append((1, n))
STREETS = {i: {k: names(l) for k, l in sorted(g.items())} for i, g in sorted(streets.items())}

# ---- shapes: steps of 5 metres, each point stored as the change from the one before ----
def enc(v):
    v = ~(v << 1) if v < 0 else v << 1
    s = ''
    while v >= 32: s += chr((32 | v & 31) + 63); v >>= 5
    return s + chr(v + 63)
def shape_text(g, tol):
    g = g.simplify(tol); out = []
    for p in (g.geoms if hasattr(g, 'geoms') else [g]):
        if not hasattr(p, 'exterior') or p.area < 400: continue
        x0 = y0 = 0; s = ''
        for x, y in list(p.exterior.coords)[:-1]:
            x, y = round(x / 5), round(y / 5)
            if s and (x, y) == (x0, y0): continue
            s += enc(x - x0) + enc(y - y0); x0, y0 = x, y
        out.append(s)
    return ' '.join(out)
city = unary_union([g.buffer(5) for g in WARD.values()]).buffer(300)
js = lambda o: json.dumps(o, ensure_ascii=False, separators=(',', ':'))
out = {
    'made': '2026-12-30',
    'areas': A,
    'streets': STREETS,
    'wardSeats': [WSEAT[n] for n in range(1, 201)],
    'origin': [LAT0, LON0, KX / 5, KY / 5],
    'wards': [shape_text(WARD[n], 5) for n in range(1, 201)],
    'seats': {k: shape_text(g.intersection(city), 15) for k, g in AC.items()},
}
text = ('/* Made by scripts/build_chennai_places.py. Do not edit by hand.\n'
        '   Ward shapes: Greater Chennai Corporation ward map (the wards of the 2018 gazette notice). Street and area names:\n'
        '   (c) OpenStreetMap contributors, Open Database Licence, through Overture Maps 2026-12-16. Assembly seat borders: datameet, approximate. */\n'
        'window.POTRAN_PLACES=' + js(out) + ';\n')
(ROOT / 'chennai/places.js').write_text(text)

# ---- put the ward names in the facts file ----
page = ROOT / 'chennai/facts.js'
s = page.read_text(); head, tail = s.split('const W=[\n', 1); body, rest = tail.split('\n];', 1)
rows = body.split('\n'); assert len(rows) == 200
new = []
for i, r in enumerate(rows):
    row = json.loads(r.split('  // ')[0].rstrip(','))
    ns = NAMES[str(i + 1)]; row[0] = [', '.join(ns), ', '.join(ta_of(n) or n for n in ns)]
    new.append(json.dumps(row, ensure_ascii=False))
page.write_text(head + 'const W=[\n' + '\n'.join(x + (',' if i < 199 else '') + f'  // ward {i + 1}' for i, x in enumerate(new)) + '\n];' + rest)
print(len(A), 'areas,', sum(t.count('|') + 1 for g in STREETS.values() for t in g.values()), 'street entries,', len(text) // 1024, 'KB')
print('no Tamil name:', sorted({n for ns in NAMES.values() for n in ns if not ta_of(n)}))
