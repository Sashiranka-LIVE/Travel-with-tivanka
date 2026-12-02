# Travel With Tivanka

Static site — upload this folder as-is (GitHub Pages / any static host). No build step.

## Files
- `index.html` – page shell (header, footer)
- `styles.css` – design (colours at the top: `--gold`, `--bg`)
- `app.js` – home slider, category pages, countdown, gallery, language switch
- `data.js` – categories & photos, festival dates, gallery list, WhatsApp number
- `i18n/en.js`, `he.js`, `zh.js`, `ja.js` – all wording in English, Hebrew, Chinese, Japanese
- `gallery/` – your own photos (`gallery/thumbs/` = small copies)

## Add photos or videos to the Gallery
1. Copy the file into `gallery/` (photos: resize to ~1600px wide first).
2. Open `data.js`, find `const gallery = [` and add a line, e.g.
   `{ src: "gallery/tea-tour.jpg", cat: "tours", caption: "Tea country tour" },`
   `{ src: "gallery/rafting.mp4", poster: "gallery/rafting.jpg", type: "video", cat: "videos", caption: "Rafting day" },`
   Categories: celebrations, welcomes, tours, feedback, videos (filter buttons appear automatically).

## Festival countdown
Next dates are in `data.js` (culture items, `dates: [...]`). Christmas repeats automatically.
Add new dates each year when the government holiday calendar is published.

## Languages
The site picks the visitor's browser language (Hebrew / Chinese / Japanese, otherwise English).
Visitors can switch with the EN · עב · 中文 · 日本語 buttons. Link to a language with `?lang=he`.
