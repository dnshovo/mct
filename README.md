# DIU MCT Department Website Redesign

A static, bilingual (English & বাংলা) student redesign of the **Daffodil International University — Department of Multimedia & Creative Technology (MCT)** website, built with **Astro**, vanilla CSS, and lightweight vanilla JavaScript.

> **Student Redesign Notice:** This project is an academic redesign built from verified DIU MCT references. It is not the official university website; external actions (admissions, notices, portals) link directly to official DIU destinations.

---

## Setup & Commands

Requires **Node.js LTS** and **npm**.

```bash
npm install
npm run dev       # Start local dev server
npm run build     # Build static site into dist/
npm run preview   # Preview the production dist/ build
```

## Netlify Deployment

A [`netlify.toml`](./netlify.toml) configuration is included:

- **Build command:** `npm run build`
- **Publish directory:** `dist`
- **Root redirect:** `/` redirects to `/en/` (with static fallback HTML at `dist/index.html`)

---

## Content & Asset Management

All structured content lives in editable JSON files under `src/data/`:

| File | Purpose |
|---|---|
| `src/data/notices.json` | Dated notices (`date`, `term`, `category`, `title`, `summary`, `sourceUrl`) |
| `src/data/news.json` | Verified department news stories sorted newest first |
| `src/data/events.json` | Verified events classified at build time using `Asia/Dhaka` |
| `src/data/faculty.json` | Department Head & faculty directory entries and portrait paths |
| `src/data/labs.json` | Seven MCT labs and studio facilities with locations & image paths |
| `src/data/resources.json` | Official student portals, schedules, guidebooks, and career links |
| `src/data/site.json` | Bilingual UI copy, navigation labels, and official DIU URLs |

### Adding a Notice, News Item, or Event

1. Open `src/data/notices.json`, `src/data/news.json`, or `src/data/events.json`.
2. Add a new object with a unique `id`, ISO date (`YYYY-MM-DD` in `Asia/Dhaka`), bilingual `{ "en": "...", "bn": "..." }` fields, and an official `sourceUrl`.
3. Run `npm run build` to regenerate all static `/en/` and `/bn/` pages.

### Brand Mark & Favicon

- The site uses a shared [BrandMark.astro](src/components/BrandMark.astro) component across the header, mobile drawer, and footer, displaying [public/images/mct-logo.webp](public/images/mct-logo.webp) alongside the `DIU · MCT` label and full department name.
- [public/favicon.svg](public/favicon.svg) provides the browser tab icon.
- **To update the logo later:** replace `public/images/mct-logo.webp` (or update the `<img class="brand-logo">` source in `src/components/BrandMark.astro`) while keeping square dimensions and clear contrast on both light and dark themes.

### Photos, Credits & Fonts

- Department photos and faculty portraits are stored locally in `public/images/` (copied from `mct-assets/`).
- Original source URLs are recorded in `c:\Users\madcat\Downloads\MCT_Photo_Kit\mct-assets\sources.tsv` and credited in page captions.
- Subsetted WOFF2 fonts (`Inter` 400/600/700 and `Noto Sans Bengali` 400/600) are hosted locally in `public/fonts/`.

### Adding Translations

UI labels and navigation strings are in `src/data/site.json` under `"en"` and `"bn"`. Page-level bilingual copy lives in `src/pages/[lang]/` and helper functions in `src/lib/i18n.ts`.

---

## Items Requiring Official Confirmation Before Public Release

1. **Current curriculum & fee schedule:** Confirm current intake semester count, major names, course grid, and total fees (BDT 744,150 / 12 semesters are source-dated references).
2. **Department office contact:** Verify archived `mctoffice@daffodilvarsity.edu.bd` and `01847140056` and room number (`Room 1009, AB-4`) before publishing as primary contact details.
3. **Lab details:**
   - Verify whether `3D Animation Lab 2` shares `Room 1018` with `3D Animation Lab 1`.
   - Collect a dedicated photo for `Visual Arts and Communication Lab`.
   - Collect an approved description for `Film Studio / Media Lab`.
4. **Faculty ranks:** Confirm current academic ranks for all faculty members from the live DIU faculty directory.
5. **DIU branding & student showcase:** Obtain the approved DIU logo asset and collect credited student project work before enabling an optional Student Showcase section.
6. **Third-party event listings:** Unverified third-party listings (e.g., `MCT Fusion 2026`) are intentionally excluded until confirmed by the department.
