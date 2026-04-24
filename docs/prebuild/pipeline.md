# Prebuild Pipeline

**File:** `scripts/prebuild.js`

Runs automatically before `npm run dev` and `npm run build` via npm's `pre*` hook convention.
Reads from the vault and writes static assets into `public/` for Vite to serve.

## Steps and outputs

### 1. Copy notes → `public/notes/`

Reads every `.md` file from `vault/Repo/` and copies it flat into `public/notes/`.

Excluded:
- Files prefixed `01-` or `02-` (task and question files)
- `Untitled.md` (empty scaffold)

### 2. Copy attachments → `public/attachments/`

Copies every file from `vault/Repo/Attachments/` flat into `public/attachments/`.
Images referenced as `![[Attachments/image.png]]` in notes are served from here.

### 3. Build search index → `public/notes-index.json`

For each note, extracts:
- `slug` — filename without `.md`
- `tags` — parsed from the first line (`#Tag1 #Tag2` Obsidian format)
- `preview` — first 150 chars of real content (markdown syntax, math, wikilinks stripped)

This file is fetched once at runtime by `src/utils/noteIndex.js` and cached in module scope.

### 4. Parse course navigation → `public/course-navs.json`

Reads each `00-Navigation.md` from the course subfolders and parses it into:

```json
{
  "adl": [
    { "title": "Lecture 1", "notes": [{ "slug": "Deep Learning", "comment": "" }] }
  ]
}
```

Parsing rules:
- `## Heading` or `### Heading` lines become lecture sections
- `- [[Note Name]]` lines become note entries
- Inline text after the wikilink is stored as `comment`
- Sections with no notes are dropped

### 5. Create download zip → `public/shika-notes.zip`

Bundles the entire `vault/Repo/` directory (notes + attachments) into a zip under a `shika-notes/` folder. Users can open it directly in Obsidian.

## Vault path resolution

```js
const VAULT_ROOT = fs.existsSync('./vault') ? './vault' : '/absolute/fallback'
```

If a `vault/` directory exists at the project root it is used (Vercel / production).
Otherwise falls back to the absolute local path. See `docs/deployment.md`.
