#!/usr/bin/env python3
"""Build data/geo/chennai-ac.json, the Chennai constituency borders.

No third-party packages needed. Usage:

  python3 scripts/build_geo.py --ac path/to/datameet/maps/assembly-constituencies/India_AC

Source
  --ac       datameet/maps, India_AC shapefile (CC BY 2.5 India). Scraped from ECI
             polling-station locations; boundaries are coarse and slightly shifted.
"""
import argparse, json, os, sys
sys.path.insert(0, os.path.dirname(__file__))
from shp import read_dbf, read_shp  # noqa: E402

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
CHENNAI_BOX = (79.9, 12.75, 80.4, 13.35)  # lon/lat box around the Chennai metro area


def rnd(ring, k=5):
    return [[round(x, k), round(y, k)] for x, y in ring]


def build_ac(base):
    fields, rows = read_dbf(base + '.dbf')
    shapes = read_shp(base + '.shp')
    feats = []
    for row, g in zip(rows, shapes):
        if row['ST_NAME'] != 'TAMIL NADU' or not g:
            continue
        b = g['bbox']
        if not (b[2] > CHENNAI_BOX[0] and b[0] < CHENNAI_BOX[2] and b[3] > CHENNAI_BOX[1] and b[1] < CHENNAI_BOX[3]):
            continue
        feats.append({'type': 'Feature',
                      'properties': {'ac': row['AC_NO'], 'name': row['AC_NAME'], 'pc_no': row['PC_NO'], 'pc': row['PC_NAME']},
                      'geometry': {'type': 'Polygon', 'coordinates': [rnd(r) for r in g['rings']]}})
    feats.sort(key=lambda f: int(f['properties']['ac']))
    return {'type': 'FeatureCollection', 'source': 'datameet/maps India_AC (CC BY 2.5 IN)', 'features': feats}


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument('--ac', required=True)
    ac = build_ac(ap.parse_args().ac)
    os.makedirs(os.path.join(ROOT, 'data', 'geo'), exist_ok=True)
    with open(os.path.join(ROOT, 'data/geo/chennai-ac.json'), 'w', encoding='utf-8') as f:
        json.dump(ac, f, ensure_ascii=False, separators=(',', ':'))
    print(f'{len(ac["features"])} constituencies')


if __name__ == '__main__':
    main()
