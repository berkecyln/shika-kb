# Search

**Files:** `src/components/SearchBox.jsx`, `src/utils/noteIndex.js`, `src/pages/Home.jsx`

## Data flow

1. On mount, `Home.jsx` fetches `notes-index.json` (generated at prebuild) and caches it via `getNoteIndex()`.
2. `query` and `activeTag` are stored in URL search params (`?q=&tag=`) so searches are shareable and survive page refresh.
3. On every keystroke or tag click, `filterNotes(index, query, activeTag)` is called synchronously — no debounce needed since filtering 205 in-memory objects is instant.
4. Results are paginated: 24 shown initially, "Load more" appends 24 more. Pagination resets when query or tag changes.

## Filter logic

`filterNotes` splits the query on whitespace and applies AND logic — all terms must appear somewhere in `slug + tags + preview`. Tag pill filtering is exact-match and applied first.

## Tag pills in NoteCard

Clicking a tag in a note card calls `onTagClick(tag)` which sets `activeTag` in `Home.jsx`. This lets users drill down from a note card without going through the SearchBox.
