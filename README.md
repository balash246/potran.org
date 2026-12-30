# POTRAN: Political Transparency

POTRAN is for anybody who wants politics to be more transparent. It shows who is responsible for what, what public money they have, and what got done.

We start with Chennai, at **[potran.org](https://potran.org)**, in English and Tamil. We want to grow to more cities, and **we need your help**.

It is not a government website, and it supports no party.

![The first screen, a problem page and the correction page](.github/screens.png)

## Help shape it

You don't need to be a programmer.

| You want to | Do this |
|---|---|
| Fix a wrong name, number or link | [Edit the facts file](https://github.com/balash246/potran.org/edit/main/chennai/facts.js) and give an official source. [How to, in five minutes](CONTRIBUTING.md#correct-a-fact-in-five-minutes) |
| Improve the Tamil | The same file, or [open an issue](https://github.com/balash246/potran.org/issues/new/choose). No native speaker has checked it all yet, so this helps a lot |
| Suggest a simpler screen | [Open an issue](https://github.com/balash246/potran.org/issues/new/choose) with a picture or a few words |
| Bring POTRAN to your city | [Open an issue](https://github.com/balash246/potran.org/issues/new/choose) and tell us which city, and which official records you know of |
| Change the code | Read [CONTRIBUTING.md](CONTRIBUTING.md), then open a pull request |
| Report a mistake without GitHub | Email fix@potran.org |

Three rules matter most: every fact needs an official source, nothing accuses or praises a person or party, and every screen stays simple enough for anybody to use.

## Run it

There is nothing to install. It is plain HTML and JavaScript.

```bash
python3 -m http.server 8000
```

Then open http://localhost:8000.

## Where things are

| File | What it is |
|---|---|
| `chennai/facts.js` | Every name, office, number, amount and source |
| `chennai/index.html` | The app. See its [notes](chennai/README.md) |
| `chennai/find.js`, `chennai/places.js` | Finds a ward from a street, an area or a location |
| `corrections.html`, `privacy.html` | The two other pages |
| `DESIGN_SYSTEM.md` | Colours, sizes and rules for screens |
| `scripts/` | Checks, the site build, and the ward list builder |

A merged change is not live straight away. The maintainer publishes it to potran.org.

## Licence

The code and our own text are under the [MIT licence](LICENSE). These parts have their own terms:

- Street and area names in `chennai/places.js`: © [OpenStreetMap contributors](https://www.openstreetmap.org/copyright), Open Database Licence.
- Assembly seat borders in `data/geo/`: [datameet/maps](https://github.com/datameet/maps), CC BY 2.5 India. They are approximate.
- Ward shapes: the Greater Chennai Corporation's [ward map](https://chennaicorporation.gov.in/gcc/delimited_ward/).
- Fonts in `fonts/`: SIL Open Font License 1.1, with a licence file beside each.
