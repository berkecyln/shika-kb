# NoteViewer

**File:** `src/components/NoteViewer.jsx`

Renders a raw Obsidian `.md` string into HTML. Used by `Note.jsx`.

## Plugin chain

```
remarkGfm        → tables, strikethrough, task lists
remarkMath       → marks $...$ and $$...$$ nodes for KaTeX
remarkObsidian   → transforms [[wikilinks]] and ![[embeds]] into HTML nodes
                   (see docs/components/obsidian-parser.md)

rehypeSlug       → adds id="" to every heading — required for ?section= scrolling
rehypeKatex      → renders math nodes to KaTeX HTML
rehypeRaw        → allows the raw HTML strings from remarkObsidian to pass through
```

Order matters: `rehypeSlug` must run before `rehypeRaw`, and `remarkObsidian` must run after `remarkMath` to avoid conflicting on `$` characters.

## Styling

All markdown styles use Tailwind's `prose` class from `@tailwindcss/typography`.
Colors are overridden inline using the semantic color names so they respect the theme.
KaTeX output is styled via the `.katex` selector also in the class list.

## First-line stripping

The first line of every note is the Obsidian tag line (`#Tag1 #Tag2`).
`NoteViewer` strips it before rendering — tags are displayed separately by `Note.jsx` via `TagBadge`.
