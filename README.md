# oliverdearmas.github.io

A static portfolio built with plain HTML, CSS, and JavaScript. No build step or framework is required.

## File structure

- `index.html`, `projects.html`, `finalproject.html`, `notebook.html`, and `contact.html` are the main pages.
- `projects/lasercut.html` documents the laser-cut chair project.
- `rocket/` contains the L1 Rocket step pages.
- `css/style.css` contains shared layout, responsive rules, and site colors.
- `js/script.js` controls the mobile navigation.
- `js/entries.js` stores notebook entries; `js/notebook.js` renders them.
- `assets/images/optimized/` contains images used by the pages.
- `_original-assets/images/` retains source images that have optimized versions. Pages do not reference this archive; default GitHub Pages/Jekyll processing omits underscore-prefixed paths.
- `assets/pdf/` contains the resume.
- `404.html`, `robots.txt`, and `sitemap.xml` support site navigation and indexing.

## Add a notebook entry

1. Add the finished image files, if any, to `assets/images/optimized/notebook/` as WebP. Keep each image at or below about twice its rendered width; do not enlarge smaller images.
2. Add an object to the `ENTRIES` array in `js/entries.js`. Use an ISO date (`YYYY-MM-DD`), a title, and the entry text. Separate paragraphs with a blank line; start list items with `- `.
3. For each image, add an object to the entry's `images` array with its `src` and a descriptive `alt`.
4. Optional `video`, `link`, and `linkText` fields add a related video or document link. Set `draft: true` to keep an entry hidden until it is ready to publish.

The notebook updates when the page loads; no build command is needed.

## Run locally

Open PowerShell in the repository root and start Python's built-in static server:

```powershell
python -m http.server 8000
```

Then open `http://localhost:8000/` in a browser. Stop the server with `Ctrl+C`.
