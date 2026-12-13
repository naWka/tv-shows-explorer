---
paths:
  - "**/*.tsx"
  - "**/*.css"
  - "src/**/*.ts"
---
# Platform — web

Simple Architecture on a React web site. Loaded with the site's code and styles; the core is in `sa-*.md`.

- **Outside `ui-kit/` JSX uses only layout tags:** `div`, `section`, `header`, `main`, `nav`,
  `article`, `ul`, `li`, and `label` as a field wrapper. Everything else goes through atoms
  (`sa-view.md`).
- **The platform's global objects on the web: `window`, `document`, `navigator`, `localStorage`.** Code
  that touches them lives in `libs` (`sa-libs.md`). The exception is the entry point: it takes the
  page's root element to mount the app.
- **The value out of an event in ui-kit:** `(e) => onChange(e.target.value)`.
- **Styles live next to the component; colors and fonts come from tokens.** *Why:* the palette changes
  in one file.
