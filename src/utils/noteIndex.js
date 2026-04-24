// Fetches notes-index.json once and caches it in module scope.
// Each entry: { slug: string, tags: string[], preview: string }

let cache = null

export async function getNoteIndex() {
  if (cache) return cache
  cache = await fetch('/notes-index.json').then(r => r.json())
  return cache
}

// Filters notes by free-text query (AND logic across all terms) and/or active tag.
export function filterNotes(index, query, activeTag) {
  let results = activeTag ? index.filter(n => n.tags.includes(activeTag)) : index
  if (!query.trim()) return results
  const terms = query.toLowerCase().split(/\s+/).filter(Boolean)
  return results.filter(n => {
    const hay = `${n.slug} ${n.tags.join(' ')} ${n.preview}`.toLowerCase()
    return terms.every(t => hay.includes(t))
  })
}
