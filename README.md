# ToSpec: Exam Photo & Signature Formatter

**Every Indian government exam portal (SSC, IBPS, UPSC…) rejects uploads unless the photo and signature match an exact pixel size, DPI and file-size range, and every exam uses different numbers.** Candidates usually end up on ad-heavy resizer sites, uploading their photo to some unknown server, and still get "file size must be 20–50 KB" errors.

ToSpec does it in one step. Pick your exam preset (taken from the official notification PDFs), crop, and download a JPEG that passes the portal's checks. It comes in two forms:

- **`docs/`**: a zero-install browser tool, served by GitHub Pages. The image never leaves your device.
- **`api/`**: a FastAPI service with the same logic, plus **batch processing** (many photos → one zip) that a browser-only version can't do.

![ToSpec: preset picker, crop frame and compliance checks](docs/screenshot.png)

**Stack:** FastAPI · Pillow · SQLAlchemy + asyncpg · PostgreSQL · Docker Compose · vanilla JS + Canvas API

## Browser extension (`extension/`)

ToSpec Vault keeps your links and documents on your device and attaches them to
job and exam forms, resized to each field's limits. It reuses the web app's
engine and presets. See [extension/README.md](extension/README.md) for how to
load it, what each permission is for, and the Aadhaar, PAN and bank rules.

## Web app (`docs/`)

- `docs/index.html` holds the whole app: markup, styles and script, with no
  framework and no build step. The image engine sits in its own
  `<script id="engine">` block, so the tests can load exactly the code the
  page runs.
- `docs/presets.json` holds every preset: sizes, plain-language rules and
  explainers in English and Hindi, rejection reasons, the official source URL
  (with page number), `verified` and `verified_on`. Change values there, and
  only after reading the official notice.
- **Minimum KB is always reached.** If a small image is still under the
  minimum at quality 1.0, the file is padded with JPEG comment (COM) segments
  placed after the JFIF header. The pixels do not change. The target is the
  minimum + 1 KB, or the middle of the range when it is narrow.
- **KB means both 1000 and 1024 bytes, safely.** Portals differ, so the
  output is at least `minKb × 1024` bytes and, when the range allows, at most
  `maxKb × 1000` bytes, which passes either reading.
- A file that is still too big at the lowest quality is never downloaded.
  The user gets a pixel size that was tested to fit.
- Optional CDN scripts, both loaded with SRI hashes and only when needed:
  JSZip 3.10.2 (IBPS set ZIP) and heic2any 0.0.4 (iPhone photos).

### Offline, pages and analytics

- `docs/sw.js` caches the app, presets, icons, the exam pages and JSZip, so
  the tool works with no internet after the first visit. The HEIC converter
  (1.3 MB) is cached the first time someone uses it. Bump `VERSION` in
  `sw.js` whenever you change cached files. Service workers need HTTPS or
  `localhost`, so offline mode does not work over a plain `http://` LAN
  address.
- Exam pages (`docs/<slug>/index.html`), `sitemap.xml` and `robots.txt` are
  generated from `presets.json` by `node tools/make-pages.mjs`. Run it after
  editing presets and commit the output. Nothing needs it at runtime.
- GitHub Pages serves this site under `/ToSpec/`, and crawlers only read
  `robots.txt` at a domain root, so submit `sitemap.xml` in Google Search
  Console instead (or move to a custom domain).
- Analytics: set `GOATCOUNTER_CODE` near the top of the app script in
  `docs/index.html` to your GoatCounter site code. Until then nothing is
  loaded. Only download events are sent (`export-ibps-sign`, `check-pass`,
  `check-fail`, `zip-ibps-set` and so on). Page views are switched off with
  `no_onload`, GoatCounter sets no cookies, and no image data is ever sent.

### Tests

Serve the repo root and open the test page:

```bash
python -m http.server 8080
# then open http://localhost:8080/tests/size.test.html
```

## Highlights

- **Hits the KB range automatically:** walks a fixed JPEG quality ladder (95 → 8) and picks the best result inside `[min_kb, max_kb]`, with a defined fallback when the range can't be reached.
- **Real DPI metadata:** the server writes a genuine JFIF resolution tag with Pillow. The browser version has to patch it, because Canvas `toBlob()` can't set DPI.
- **Presets in Postgres:** seeded from `db/init.sql` and identical to the browser tool's presets, so both versions give the same output.
- **Nothing is stored:** uploads are processed in memory and discarded. No image bytes ever touch disk or the database.
- **Abuse limits:** per-IP rate limiting on resize endpoints, plus max file size and max batch count, all configurable.

## What's in here

- `api/` — FastAPI app (Pillow for resize/compress, SQLAlchemy + asyncpg for
  the presets table)
- `db/init.sql` — creates and seeds the `presets` table on first Postgres
  startup
- `docs/` — the web app and the single source for it (GitHub Pages serves
  this folder). `frontend/` was a copy and has been removed
- `tests/size.test.html` — browser tests for the size, padding, DPI and
  checker logic
- `docker-compose.yml` — `api` + `db` services

## Logic parity with the client-side tool

- **Crop**: center-crop/cover-fit to the target aspect ratio (equivalent to
  the HTML's `renderTo()` cover-fit draw with no pan/zoom, since there's no
  interactive frame server-side), then resized to exact `width_px × height_px`.
- **Compression**: the exact same quality ladder as `exportImage()`
  (`95, 90, 85, 80, 75, 70, 65, 60, 50, 40, 30, 20, 12, 8`), same
  best-in-range → closest-below-max → last fallback order.
- **DPI**: embedded via Pillow's `img.save(..., dpi=(dpi, dpi))`, which writes
  a genuine resolution tag. No byte-patching hack needed — that was only
  required in the browser because Canvas's `toBlob()` doesn't expose a way to
  set the JFIF DPI field.
- **Presets**: identical id/label/px/dpi/cm/KB values to the `PRESETS` object
  in the HTML, seeded into Postgres from `db/init.sql`.

## Running it

```bash
cp .env.example .env
docker compose up --build
```

- API: http://localhost:8000
- Interactive docs: http://localhost:8000/docs
- Postgres: localhost:5432 (creds from `.env`)

No image bytes are ever written to disk or the database — uploads are read
into memory, processed, returned in the response, and discarded.

## Endpoints

| Method | Path            | Description                                             |
|--------|-----------------|----------------------------------------------------------|
| GET    | `/presets`      | List all presets                                          |
| POST   | `/presets`      | Add a custom preset (no auth — see note below)             |
| POST   | `/resize`       | Resize+compress one image, returns the JPEG               |
| POST   | `/resize/batch` | Resize+compress multiple images, returns a zip            |
| GET    | `/health`       | Liveness check                                             |

`/resize` and `/resize/batch` are rate-limited to `RATE_LIMIT_RESIZE`
(default 20/minute per IP, configurable in `.env`).

### `POST /resize`

Multipart form. Either pass `preset_id`, or all five raw fields
(`width_px`, `height_px`, `dpi`, `min_kb`, `max_kb`).

```bash
# Using a preset
curl -X POST http://localhost:8000/resize \
  -F "file=@photo.jpg" \
  -F "preset_id=ssc_photo" \
  -o resized.jpg

# Using a raw spec
curl -X POST http://localhost:8000/resize \
  -F "file=@photo.jpg" \
  -F "width_px=413" -F "height_px=531" -F "dpi=300" \
  -F "min_kb=20" -F "max_kb=50" \
  -o resized.jpg
```

The response body is the JPEG. Metadata comes back in headers:
`X-Result-Kb`, `X-In-Range`, `X-Width-Px`, `X-Height-Px`, `X-Dpi`,
`X-Message` (the last explains what happened if the target range couldn't
be reached).

### `POST /resize/batch`

Same spec rules, but takes multiple `files` and returns a zip. The zip also
contains `manifest.json` with per-file results (since headers don't carry
per-file info once everything's bundled into one zip response).

```bash
curl -X POST http://localhost:8000/resize/batch \
  -F "files=@photo1.jpg" \
  -F "files=@photo2.jpg" \
  -F "preset_id=ibps_photo" \
  -o batch.zip
```

Limits (configurable in `.env`): `MAX_FILE_SIZE_MB` per file (default 15MB),
`MAX_BATCH_FILES` per batch request (default 30).

### `POST /presets`

No auth — stubbed for now per current project scope. Don't expose this
deployment publicly as-is if you add this endpoint to a real environment;
revisit auth before that happens.

```bash
curl -X POST http://localhost:8000/presets \
  -H "Content-Type: application/json" \
  -d '{
    "id": "custom_photo",
    "category": "Custom",
    "label": "My State PSC Photo",
    "width_px": 200, "height_px": 230, "dpi": 200,
    "cm_width": 3.5, "cm_height": 4.5,
    "min_kb": 20, "max_kb": 50
  }'
```

## Wiring the web app to this API

`docs/index.html` currently does everything client-side and never makes
a network call. To point it at this API instead of (or alongside) its local
Canvas logic, the only place to touch is the `exportImage()` function and the
`generateBtn` click handler — replace the local canvas encode with a
`fetch()` call, e.g.:

```js
async function exportImageViaApi(file, spec) {
  const form = new FormData();
  form.append('file', file);
  form.append('width_px', spec.w);
  form.append('height_px', spec.h);
  form.append('dpi', spec.dpi);
  form.append('min_kb', spec.minKb);
  form.append('max_kb', spec.maxKb);

  const res = await fetch('http://localhost:8000/resize', { method: 'POST', body: form });
  if (!res.ok) throw new Error(await res.text());

  return {
    blob: await res.blob(),
    kb: Number(res.headers.get('X-Result-Kb')),
    inRange: res.headers.get('X-In-Range') === 'true',
    patched: true, // DPI is always genuinely embedded server-side
  };
}
```

Since the HTML is opened via `file://` (or a local dev server), CORS is
already configured to allow `null` and common `localhost` origins — see
`CORS_ORIGINS` in `.env`. If you serve the HTML from a different origin,
add it to that list and restart the `api` service.

## Environment variables

See `.env.example`. Copy it to `.env` before running `docker compose up` —
compose reads `.env` automatically for variable substitution, and the `api`
service also loads it directly via `env_file`.

## Local development without Docker

```bash
cd api
pip install -r requirements.txt
# point DATABASE_URL at a Postgres instance with db/init.sql applied
uvicorn app.main:app --reload
```
