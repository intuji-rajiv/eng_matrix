# eng_matrix

Engineering competency matrix for Intuji: a static website (plain HTML, CSS and
JavaScript) with no build step, no dependencies and no backend.

## Running it

Open `index.html` in a browser, or serve the folder with any static server:

```sh
python3 -m http.server 8000   # then visit http://localhost:8000/
```

Fonts (Inter, JetBrains Mono) load from Google Fonts, so an internet connection
is needed for the intended typography. The theme choice (dark by default) is
stored in the browser's `localStorage` under `matrix-theme`.

## Pages

| Page | Content | Data file | Script |
| --- | --- | --- | --- |
| `index.html` | Software engineering matrix, 7 levels (SFIA / IEEE aligned) | `data.js` (`LEVELS`, `MATRIX`) | `app.js` |
| `qa.html` | QA Engineering matrix | `qa-data.js` | `track-app.js` |
| `devops.html` | DevOps Engineering matrix, 4 levels | `devops-data.js` | `track-app.js` |
| `people-ops.html` | People Operation matrix | `people-ops-data.js` | `track-app.js` |
| `people-culture.html` | People and Culture matrix | `people-culture-data.js` | `track-app.js` |
| `jd.html` | Job descriptions across all tracks and levels | `jd-data.js` (`JD_DATA`) | `jd-app.js` |

Shared styles are in `styles.css` (all pages) and `jd-styles.css` (navigation
and job-description styles, loaded by every page).

## How the track pages work

`qa.html`, `devops.html`, `people-ops.html` and `people-culture.html` share
`track-app.js`. Each page loads its data file, then sets three globals in an
inline script before `track-app.js` runs:

```js
const TRACK_LEVELS = QA_LEVELS;
const TRACK_MATRIX = QA_MATRIX;
const TRACK_NAME = 'QA Engineering';
```

To add a track: create `<name>-data.js` exporting `*_LEVELS` and `*_MATRIX`,
copy an existing track page, point it at the new data file and globals, and add
a link to the navigation in every page.

## Content

- Edit competencies by changing the `*-data.js` files.
- Edit job descriptions in `jd-data.js` (tracks: backend, frontend, fullstack,
  qa, devops, people-ops, people-culture).
- `resource_materials/` holds source documents (the original matrix CSV, career
  roadmap PDF and plain-text job descriptions). The site does not load them.
