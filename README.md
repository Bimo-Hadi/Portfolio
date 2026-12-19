# Bimo Hadi Permana — Portfolio

A bilingual (Indonesian / English) personal portfolio. The main track is **Wet Lab Biology**;
**Programming** is a second, supporting track.

It is plain HTML + CSS + JavaScript, with no build step and no npm.
The layout is a profile sidebar with tabbed pages; all code, design, and assets
were written from scratch.

## Pages

The navigation has seven pages: **About, Portfolio, Experiences, Organizations, Resume, Blog, Contact**.

| Page              | What it shows                                                                                   |
| ----------------- | ----------------------------------------------------------------------------------------------- |
| **About**         | A short introduction, four headline numbers, a "Highlights" list with bold figures, one card per track, and the tools grouped by track |
| **Portfolio**     | A track switch (Wet Lab first, with project counts), categories from the chosen track, and search |
| **Experiences**   | Formal and academic experience in four groups: internship and professional work, research, teaching assistant, and coursework or academic projects. Rotations of an internship show with a photo |
| **Organizations** | Organizations and committees as a timeline, with headline numbers and the awards list           |
| **Resume**        | A print-friendly summary: experience by track (rotations in one line each), organizations, education, awards, certifications, skills, and languages |
| **Blog**          | Short articles in two categories (Molecular Biology, Computational Biology), with a slot for a BlogSpot link |
| **Contact**       | Email, WhatsApp, social links, and a message form                                               |

Experience, skills, tools, and projects each belong to a track (`wetlab` or `programming`), defined once in
`tracks` inside `Folders/js/data.js`. A track can be linked directly: `index.html#portfolio/wetlab`
and `index.html#portfolio/programming`.

## How to run

**Easiest:** open `index.html` in a browser (double-click). Nothing else is needed.

**Or use a local server:**

- Windows: double-click `Folders/start.bat`
- macOS / Linux: run `sh Folders/start.sh`
- Manual, from the repository root: `python3 -m http.server 8080`, then open http://localhost:8080

Google Fonts load from the internet when available. Offline, the site falls back to system fonts.

## Changing the content

All content is in **`Folders/js/data.js`**. Text that is shown to visitors is written in two languages:

```js
title: { id: "Judul Indonesia", en: "English title" }
```

| What you want to change         | Where                                                         |
| ------------------------------- | ------------------------------------------------------------- |
| Name, email, social links       | `data.js` → `profile`                                         |
| Profile photo                   | replace `Folders/assets/img/avatar.png`                       |
| The two tracks and their labels | `data.js` → `tracks`                                          |
| About text, numbers, highlights | `data.js` → `about` (`paragraphs`, `stats`, `highlights`)     |
| Experience                      | `data.js` → `experience` (each entry has `track` and `kind`)  |
| Numbers above the Experiences and Organizations pages | `data.js` → `experienceStats` and `orgStats` |
| Education                       | `data.js` → `education`                                       |
| Organizations and outreach      | `data.js` → `organizations` (same shape as `experience`, without `track`) |
| Awards and certifications       | `data.js` → `awards` and `certifications`                     |
| Languages                       | `data.js` → `languages` (`name` and `level`)                  |
| Skills (chips) and tools        | `data.js` → `skills` and `stack` (both keyed by track id)     |
| Projects                        | `data.js` → `projects` (each project has `track`)             |
| Blog posts                      | `data.js` → `posts` (`category`: `molbio` or `compbio`)       |
| BlogSpot link                   | `data.js` → `blogLink.url` (empty = the button is hidden)     |
| Button and label text           | `Folders/js/i18n.js`                                          |
| Base and accent colors          | top of `Folders/css/style.css`                                |

### Adding a project

```js
{
  id: "my-project",              // unique
  track: "programming",          // "programming" or "wetlab"
  category: "ai",                // groups projects inside the track (see below)
  year: 2026,
  cover: "Folders/assets/img/photos/my-cover.jpg",   // your own photo or figure, or an SVG in img/covers/
  coverAlt:    { id: "...", en: "..." },  // optional: describe the cover when it is a photo or figure
  title:       { id: "...", en: "..." },
  summary:     { id: "...", en: "..." },   // one line, shown on the card
  description: { id: "...", en: "..." },   // shown in the detail window; use "\n\n" to split paragraphs
  highlights: [                  // optional: a few numbers shown as small stat boxes (three fit best)
    { value: { id: "0,85", en: "0.85" }, label: { id: "Akurasi", en: "Accuracy" } }
  ],
  tech: ["Python", "FastAPI"],   // shown as "Technologies" (Programming) or "Methods" (Wet Lab)
  links: {                       // all optional
    repo: "https://github.com/...",            // one button: "View code"
    demo: "https://...",                       // one button: "View demo"
    repos: [                                   // or a list, for projects with several repositories
      { label: "owner/repo-name", url: "https://github.com/owner/repo-name" }
    ]
  },
  gallery: [                     // optional: photos or figures shown under the description
    { src: "Folders/assets/img/photos/my-photo.jpg", w: 1400, h: 788,   // w and h: the file's pixel size
      wide: true,                          // optional: spans the whole row (good for a long chromatogram)
      alt:     { id: "...", en: "..." },   // what the picture shows, for screen readers
      caption: { id: "...", en: "..." } }  // short line shown under the picture
  ]
}
```

**Categories.** The category chips in the Portfolio page come from the projects of the chosen
track. A new category needs a label in both languages in `Folders/js/i18n.js`, under
`portfolio.<category>` (for example `portfolio.ai`). The categories in use are `ai`, `data`,
`bioinfo`, and `web` for Programming, and `qc`, `cell`, `molecular`, and `bioprocess` for Wet Lab.

**Experience.** Add an entry to `experience` with `track`, `kind`, `period`, `title`, `org`, `points`, and
optional `tags`. `kind` is one of `work`, `research`, `teaching`, or `coursework`; it decides the group on
the Experiences page. The entry also appears in the matching timeline on the Resume page.

An internship with several placements can add `rotations: [{ name, brief, photo, points }]`. The
Experiences page shows every rotation in full with its `photo` (`{ src, w, h, alt }`); the Resume shows
only the one-line `brief`. Figures that are estimates from routine frequencies are marked with "≈".

`points` is a list of bullet points, each written as `{ id: "...", en: "..." }`. Wrap the numbers and
results you want to stand out in double asterisks and they are shown in bold, for example
`"Akurasi **0,846** pada **117** gambar uji"`. `organizations` and `education` entries use the same
`points` field. An entry with a single paragraph `text: { id, en }` instead of `points` still works.
Keep the figures to what your CV or other records can back up, since the bold parts are what a reader
notices first.

**Optional Resume blocks.** `organizations`, `awards`, `certifications`, and `languages` are each
hidden when their list is empty (`[]`), so you can remove a block by emptying it.
Certificate ID numbers are intentionally not shown on the site.

### Cover images

The Programming covers are SVG illustrations in `Folders/assets/img/covers/`, made at 1600 × 1000.
The Wet Lab covers are real photos and figures in `Folders/assets/img/photos/`. You can replace any
cover with a photo or screenshot (JPG, PNG, or WebP) and update the project's `cover` path.

Cards and the detail window both show the cover at 16:10 and crop with `object-fit: cover`. For a
photo or figure, crop or pad it to 16:10 yourself (for example 1200 × 750), so the important part
is not cut off. A cover that is not an SVG can be clicked in the detail window to open the larger
view, so give it a `coverAlt` that says what it shows.

### Photos and the gallery

Real photos live in `Folders/assets/img/photos/`. A project with a `gallery` shows its pictures in a
"Gallery" block in the detail window, and a click opens a larger view (Esc, a click, or the close
button returns to the project). Before adding a photo:

- Resize it to about 1400 px on the long edge and save it as JPG (around 100 KB), so the page stays light.
- Remove the metadata (EXIF can contain the location and the device). Exporting from an editor with
  "strip metadata" on, or re-saving the image in Pillow without passing `exif`, does this.
- Blur anything readable that should not be public, such as sample or lot codes, names on badges, and
  faces. Say so in the caption (for example "labels blurred").
- Write the `alt` and `caption` from what is visible in the picture, in both languages.
- For a graph, gel, or chromatogram, check the axis labels and units before using it, and say in the
  text where the data came from (your own run, data shared by the lab assistants, or trial data).
  Only publish data you are allowed to share.

### Contact form

By default the form opens the email app with a ready-to-send message (`mailto:`).
To send messages from the website, sign up for a form service such as Formspree and put its URL in
`contact.endpoint` in `data.js`.

## Features

- Light and dark theme (follows the system and remembers the choice) and 4 accent colors
- Two languages, Indonesian and English, switched with one click
- Content centralized in `data.js`, so the HTML does not need editing
- Typing effect for roles and animated statistics counters
- Portfolio with track switch, category filter, search, and a project detail window
- Blog with topic filter, search, and an article reader
- Contact form with validation, a copy-email button, and a WhatsApp link
- Print / save as PDF button for the resume, with its own print layout
- Accessibility: skip-to-content link, visible keyboard focus, ARIA, and `prefers-reduced-motion`
- Hash-based routing, so any page or track can be shared as a link
- No dependencies; all images are local files, so it works offline

## Structure

```
Portfolio/
├─ index.html
├─ Folders/
│  ├─ css/style.css
│  ├─ js/
│  │  ├─ data.js        ← content (edit here)
│  │  ├─ i18n.js        ← interface text
│  │  └─ app.js         ← logic
│  ├─ assets/
│  │  ├─ favicon.png, apple-touch-icon.png
│  │  └─ img/           ← avatar.png, blog-*.jpg, covers/*.svg (Programming), photos/* (Wet Lab covers and gallery)
│  └─ start.bat / start.sh
└─ LICENSE
```

## Notes

- The five blog posts are short write-ups built from the facts in `data.js`. Read them and adjust the
  wording to your own voice before publishing.
- `testimonials` is empty, and the testimonials block on the About page is hidden while it is.
  Add real quotes there if you have permission to publish them.
- For free hosting, upload the repository to GitHub Pages, Netlify, or Cloudflare Pages.

## Credits and references

The layout of this site — the profile sidebar with tabbed pages — follows the
pattern popularised by the **vCard** personal portfolio template. The markup,
styles, and scripts here were written from scratch; nothing was copied from it.

Fonts are loaded from Google Fonts. Icons are a hand-built SVG sprite in
`index.html`. Photographs and figures are the author's own.

These credits are kept here rather than in the site footer, so the site itself
stays focused on the work.
