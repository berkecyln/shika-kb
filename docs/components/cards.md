# Cards

## NoteCard (`src/components/NoteCard.jsx`)

Displays a note in the home grid. Data comes from `notes-index.json` (slug, tags, 150-char preview).
Clicking the card navigates to `/note/:slug`. Clicking a tag calls `onTagClick` — handled by `Home.jsx` to set the active tag filter.

## CourseCard (`src/components/CourseCard.jsx`)

Displays a course in the home grid. The thin colored left bar uses the course's accent color.
Dynamic class names are not used — a static `COLOR_CLASSES` lookup object maps color keys to full Tailwind strings so nothing gets purged at build time.

## TagBadge (`src/components/TagBadge.jsx`)

A colored pill for a single tag. Renders as a `<button>` when `onClick` is provided (acts as filter), or a disabled button styled as a badge when not.
Same static lookup pattern as CourseCard — `TAG_COLORS` maps tag strings to full class strings.
