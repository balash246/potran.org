# Chennai: the easy version

A picture-first app in Tamil and English. Tap a problem, see which office fixes it, then call or write one short question at a time. It also shows your councillor, MLA and MP with their yearly funds, and the official route for reporting a bribe.

The app is `index.html`, with no build step. Edit it directly. The facts (names, offices, numbers, budget, finished work, sources) are in `facts.js`, so a correction never touches the program. The ward finder is in `find.js`, and its street list, `places.js`, loads only when someone looks for their area. To try it, run `python3 -m http.server 8000` in the repository root and open http://localhost:8000/chennai/.

People start here: the root `index.html` opens this app. `../lookup.html` only forwards old street-search links here.

The Leaders tab took over from the old street search on 30 December 2026. It shows your three leaders, with more on each behind a tap. `#wards`, `#zone-13` and `#ward-174` open all wards, one zone and one ward. Looking at a ward never changes the one a visitor chose as theirs. Keep these addresses working: people share them.

## Rules for changes

- Test every screen against this: someone who isn't technical can use it quickly. One job per screen, everyday words, detail behind a tap.
- Every fact needs a source and a date. Leave out what you can't source.
- No corruption cases, names of accused people, or case totals. No claims from social media.
- Official contacts only. Letters must not accuse anyone.
- Sizes and colours are tokens at the top of the CSS. Don't add one-off values.
- After a visual change, paste `design-check.js` into the browser console on each screen. An empty list means it passes.

## Finding a ward

- People can use their location, or type a street, an area or a ward number, in English or Tamil. Nobody has to know their ward number. Where a place is in more than one ward, the app asks which is nearest and names smaller places in each.
- Ward shapes are the Corporation's current ward map, from its [ward map page](https://chennaicorporation.gov.in/gcc/delimited_ward/). We spot-checked them against street names in the 2018 gazette notice on the same page, and the ward numbers line up. Part of that PDF has unreadable text, so not every ward was compared.
- The Corporation's councillor list still has area names from before the wards were redrawn. It calls ward 176 Besant Nagar, but the ward is in Velachery. Don't use those names. Ours are in `data/chennai-ward-areas.json`, picked from places on the map.
- `places.js`, the ward names in `facts.js` and the ones in `data/chennai.json` are made by `scripts/build_chennai_places.py`. Its header says what to download. Street and area names are © OpenStreetMap contributors (Open Database Licence), so keep the credit.
- Assembly seat borders are approximate. The app fills the seat only when the ward or street is clearly inside one, and otherwise asks for the seat on the voter ID.
- The location is used on the device and not sent anywhere by this app.
- The street in a letter offers matching streets as people type. Plain junk, such as `asdfgh`, is stopped there, in the description and in the name. A street we don't know gets a spelling check with a button to continue, because our list is not complete.
- The wards are due to be redrawn before the next Corporation election. Run the script again then.

## Corrections from visitors

- "Something wrong here?" at the bottom of each screen opens two short questions and then a ready email. Nothing is sent until the visitor sends it from their own email app, and nothing is published.
- `TELL` in `facts.js` sets where it goes. `mail` is the public address, fix@potran.org. `edit` is the GitHub edit page. If both are empty, the link is hidden.
- Check every correction against an official record before changing a fact. Never paste a visitor's email or name into the repository.

## Good to know

- A first visit opens in English. The last choice is remembered.
- The name is POTRAN, with "Political Transparency" under it. On Tamil screens the line is in Tamil. The Tamil spelling of POTRAN is not settled, so please don't guess it. The browser storage keys still start with `yaarporuppu`. They keep only the chosen area and language.
- Colours come from Kanchipuram silk: peacock green with a lotus-pink edge. Keep clear of party colours.
- The question helper and the RTI guide live on the Help tab only. Don't add an "Ask a question" button to each topic.
- There is no login, so there is no saved list of complaints. There is no read-aloud button either. Only the chosen area and language stay in the visitor's browser. Nothing is sent to a server.
- The Done tab shows finished work, so this is not only a complaint tool. Use only official records that say the work is finished. Show what was promised or what it cost. Name no leader or party, and give no score. Sources: the Corporation's Action Taken Report on its 2025-26 budget promises, and the works marked completed on the MP fund site. "30 of 62" is our own count of the promises the report marks as finished.
- RTI is a guide. The app explains what a request needs, and the person writes it. Never add ready-written RTI text.
- Fonts come from `../fonts/`, so a visitor's browser never contacts Google. A copy of this page shown on its own, without that folder, falls back to the device's fonts.
- Ward phone numbers and emails follow the Corporation's numbering. They were checked against its [council address list](https://chennaicorporation.gov.in/gcc/council/council-address/) on 27 December 2026: all 194 filled wards match.
