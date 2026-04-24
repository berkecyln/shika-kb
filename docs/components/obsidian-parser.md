# Obsidian Parser

**File:** `src/utils/parseObsidian.js`

A custom remark plugin that transforms Obsidian syntax not covered by standard markdown.

## Patterns handled

| Input | Output |
|-------|--------|
| `[[Note]]` | Link to `/note/Note` |
| `[[Note\|Alias]]` | Link with custom label |
| `[[Note#Heading]]` | Link to note + `?section=heading-slug` scroll |
| `[[Note#Heading\|Alias]]` | Same with alias |
| `[[#Heading]]` | Scroll within current page (`?section=...` only, no navigation) |
| `[[Note#^blockId]]` | Link to note only — block refs have no scroll target |
| `![[image.png]]` or `![[Attachments/image.png]]` | `<img src="/attachments/image.png">` |
| `![[video.mp4]]` | `<video>` element |

## How heading scroll works

`[[Note#Deep Ensemble]]` becomes `href="#/note/Note?section=deep-ensemble"`.

`slugifyHeading()` in the parser generates the same id format that `rehype-slug` puts on rendered headings — lowercase, strip non-word characters, replace spaces with hyphens. When `Note.jsx` detects a `?section=` param it calls `document.getElementById(section)` after render and scrolls to it.

Block references (`#^id`) are ignored for scrolling because they reference arbitrary positions with no predictable DOM id.

## Why `?section=` instead of a URL hash

HashRouter already uses `#` for routing (`/#/note/Slug`). A second `#` in the URL is not valid. Using a query param avoids the conflict while keeping everything client-side.
