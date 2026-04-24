import { ALL_TAGS } from '../data/courses'
import TagBadge from './TagBadge'

export default function SearchBox({ query, setQuery, activeTag, setActiveTag, inputRef }) {
  return (
    <div className="space-y-3">
      <div className="relative">
        <svg
          className="absolute left-3 top-1/2 -translate-y-1/2 text-text-muted"
          xmlns="http://www.w3.org/2000/svg" width="16" height="16"
          viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"
          strokeLinecap="round" strokeLinejoin="round"
        >
          <circle cx="11" cy="11" r="8"/><path d="m21 21-4.35-4.35"/>
        </svg>
        <input
          ref={inputRef}
          type="text"
          value={query}
          onChange={e => setQuery(e.target.value)}
          placeholder="Search notes by name, tag, or keyword..."
          className="w-full pl-10 pr-10 py-3 rounded-lg border border-border-subtle
                     bg-bg-surface text-text-primary placeholder-text-muted
                     focus:outline-none focus:border-accent transition-colors text-sm"
        />
        {query && (
          <button
            onClick={() => setQuery('')}
            className="absolute right-3 top-1/2 -translate-y-1/2 text-text-muted hover:text-text-secondary transition-colors"
            aria-label="Clear search"
          >
            x
          </button>
        )}
      </div>
      <div className="flex flex-wrap gap-2">
        {ALL_TAGS.map(tag => (
          <TagBadge
            key={tag}
            tag={tag}
            active={activeTag === tag}
            onClick={() => setActiveTag(activeTag === tag ? null : tag)}
          />
        ))}
      </div>
    </div>
  )
}
