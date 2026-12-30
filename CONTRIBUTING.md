# Helping with POTRAN

Thank you. Small fixes are as welcome as big ones.

## Correct a fact in five minutes

You need a free GitHub account and nothing else. Without one, use "Something wrong here?" at the bottom of [potran.org](https://potran.org).

1. Open [`chennai/facts.js`](https://github.com/balash246/potran.org/edit/main/chennai/facts.js). GitHub makes your own copy for you.
2. Find the line. Every ward has its number at the end of its line.
3. Change only the words between the quotes. English comes first, then Tamil. If you can't write one of them, say so and someone will help.
4. Press **Commit changes**, then **Propose changes**. In the box, give the official link and the date you checked it.

A check runs and says if a comma or a quote is missing. For your first pull request, the maintainer has to start it. A person then checks your source.

Everything you write on GitHub is public, with your GitHub name. To keep your email address out of it, turn on "Keep my email addresses private" in your [GitHub email settings](https://github.com/settings/emails).

## Change a screen or the code

1. Say what you have in mind in an issue first if it is big. For something small, go straight to a pull request.
2. Make one change per pull request, starting from `main`.
3. Follow [DESIGN_SYSTEM.md](DESIGN_SYSTEM.md): one job per screen, everyday words, English and Tamil.
4. Add a picture of the screen before and after.
5. Run the checks:

```bash
node scripts/check_facts.mjs
node scripts/check_design.mjs
node scripts/build_site.mjs
```

| What | Where |
|---|---|
| A name, office, helpline, amount, finished work or source | `chennai/facts.js` |
| Words or layout on a screen | `chennai/index.html` |
| Ward borders, street and area names | Made by `scripts/build_chennai_places.py`. Please open an issue |

## What makes a good source

An official page or notice comes first: the Gazette, the Corporation, the Assembly, Parliament or a government department. A news report is second best. Always give the link and the date you checked it. If nobody has published something, we say so. We never guess.

## What we can't take

- Accusations, corruption cases or claims of wrongdoing. A missing figure is a gap in the records and proves nothing.
- Scores, rankings, praise or blame for a person, ward or party
- Personal phone numbers, personal emails, home addresses or voter data
- Copied articles, or data without a licence that allows reuse
- Ready-written RTI requests. The app explains how, and people write their own.

Please keep these out of issues and comments too. We may remove them.

## Who decides

The maintainer, [@balash246](https://github.com/balash246), reviews and merges. If you see something private or harmful in this repository, email fix@potran.org instead of opening an issue.
