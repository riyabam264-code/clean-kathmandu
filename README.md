# Clean Kathmandu — SDG Local Impact Site

**Subject:** Web Technology (BIT60124)  
**Assignment:** Assignment 1 — SDG Local Impact Site  
**SDG:** Goal 11 — Sustainable Cities and Communities (Target 11.6)  
**Topic:** Waste collection, recycling and reuse in Kathmandu  
**Local emphasis:** Pepsicola and eastern Kathmandu

## What this website does

Clean Kathmandu is a small directory to help residents find waste collection, recycling and reuse options. It includes a special local contact section for people around Pepsicola. Some entries are from nearby Kathmandu Valley municipalities because recycling and collection services do not always stop at one municipal boundary.

The public-source records are a starting research list, not a finished student survey. Check the `sources.md` file. The student must call, visit, ask or measure and update the source/date information before claiming that the records were personally collected.

## Features

- Semantic HTML structure: header, nav, main, sections, articles and footer.
- Responsive layout using CSS Grid, Flexbox, CSS variables and media queries.
- Loads `data.json` with `fetch()` and renders one article per record.
- Search by provider name, area, municipality, category or service description.
- Category filter works together with the search.
- Sorts by a numeric field (public listing review count) in both directions. The count is a directory statistic, not a service-quality score.
- Summary panel uses `reduce()` and updates when the visible records change.
- Favourites saved in `localStorage` using event delegation.
- Accessible report form with JavaScript validation and field-level error messages.
- New records are stored in `localStorage` and appear without reloading.
- CSS bar chart of current visible records by category.
- Friendly messages for no matches and fetch failures.

## Files

- `index.html` — page structure
- `style.css` — design and responsive layout
- `script.js` — search, filter, sort, summary, favourites, form and chart
- `data.json` — 15 public-source starting records
- `sources.md` — public sources and personal fieldwork checklist
- `NETWORK.md` — template for live DevTools and DNS analysis
- `AI_LOG.md` — honest AI-use log draft; edit it to reflect your actual work
- `images/clean-city.svg` — original local illustration

## Run locally

`fetch()` will not work reliably by double-clicking `index.html`. Open the project folder in VS Code and use Live Server, or run:

```bash
python -m http.server 5500
```

Then open `http://localhost:5500`.

## Data you must personally verify

The current 15 records were gathered from public organization pages and public business listings on 20 December 2026. They have not all been called or visited. The assignment expects the student to collect and source at least 15 real records. Before submission:

1. Contact or visit each provider you plan to keep.
2. Confirm service area, pickup/drop-off options, material types, days/hours and fees.
3. Measure distances from one fixed Pepsicola reference point if using distance in your analysis.
4. Record the real date and method in `sources.md`.
5. Correct or remove stale entries in `data.json`.
6. Make sure at least 15 records remain and each has at least five fields, including a number and a category.

Do not claim an online listing was personally verified if you did not call or visit.

## GitHub and GitHub Pages

The teacher specifies a public repository named `sdg-local-impact`. Upload these project files to the repository root, use meaningful commits as you work, and publish from **Settings → Pages → Deploy from a branch → main → /(root)**. Do not invent commit dates or networking screenshots.

Expected Pages address format:

`https://YOUR-USERNAME.github.io/sdg-local-impact/`

## Before submitting

- [ ] 15+ records personally checked and documented in `sources.md`.
- [ ] `data.json` loads with `fetch()` on Live Server and GitHub Pages.
- [ ] Search, category filter and sort work together.
- [ ] Summary changes when the visible list changes.
- [ ] Favourites and added records remain after refresh.
- [ ] Form validation shows messages next to invalid fields.
- [ ] Test at 360 px and 1280 px and using keyboard only.
- [ ] Run Lighthouse and save your real report as `lighthouse.png` (Accessibility score 90+).
- [ ] Complete `NETWORK.md` with actual screenshots and `nslookup` output.
- [ ] Edit `AI_LOG.md` honestly.
- [ ] Make 12+ meaningful commits over 5+ different days as the assignment requests.
- [ ] Practise explaining and changing your code for the viva.


## Website owner
Riya Kumari Bam
