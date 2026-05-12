# Dudes — Static Site (GitHub Pages)

## Files
- `index.html` — landing page with team + project category grid
- `about.html` — About the Course
- `mentors.html` — Mentoring team profile cards
- `project-template.html` — Dynamic project shell (reads `?id=`)
- `app.js` — Vanilla JS that loads `content.json`
- `content.json` — Source of truth for all project pages
- `styles.css` — Design system

## Deploy
1. Push the entire folder to a GitHub repo (root, or `/docs`).
2. In repo Settings → Pages, choose the branch + folder.
3. Done.

## Add / update a project
1. Open `content.json`.
2. Add an entry under `"projects"` with a unique `id`.
3. Drop images into an `assets/` folder next to these files (create it).
4. Reference them as `assets/your-image.jpg` in `content.json`.
5. Commit + push.

### Section types supported in `content.json`
- `{ "type": "text", "heading": "...", "body": "..." }`
- `{ "type": "list", "heading": "...", "items": ["a","b"] }`
- `{ "type": "image", "src": "assets/x.jpg", "alt": "...", "caption": "..." }`
- `{ "type": "file", "heading": "...", "src": "assets/x.pdf", "label": "Download" }`

## Local preview
`fetch()` of `content.json` requires an HTTP server. From this folder:
```
python3 -m http.server 8000
```
then open http://localhost:8000