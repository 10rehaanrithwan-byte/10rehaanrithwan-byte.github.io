# Rehaan Rithwan - personal portfolio

Bilingual (English / Deutsch) AI-themed portfolio built with plain HTML, CSS and vanilla JavaScript. No frameworks, no CDN, no analytics, no cookies.

## Files
- `index.html`, `education.html`, `internships.html`, `work.html`, `bucket-list.html` - page shells
- `data.js` - **all editable content** (every text is `T("English", "Deutsch")`)
- `script.js`, `styles.css` - rendering, language switch, theme, interactions, print layout
- `assets/` - local SVG illustrations and favicon; `og-image.png` (root) is the LinkedIn social preview

## Run locally
Double-click `index.html`, or run `python3 -m http.server` and open http://localhost:8000.

## Update content
1. Open `data.js`. Change the English and German strings inside `T("...", "...")`.
2. Email: set `contact.email` to show an address (left empty on purpose).
3. Goals (text, time labels, focus tags) are under `direction`; the bucket list is under `bucket`.
4. Items marked `REVIEW` are proposed wording to confirm.
5. Commit and push; GitHub Pages republishes automatically.

## Privacy
No phone number, address, date of birth, matriculation number, transcript or CV is included. Bucket-list ticks are stored only in the visitor's own browser (localStorage).
