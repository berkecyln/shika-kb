import { Link } from 'react-router-dom'
import TagBadge from './TagBadge'

// Card shown in the note grid on the home page.
// slug: note filename without .md
// tags: array of tag strings
// preview: first 150 chars of content text

export default function NoteCard({ slug, tags, preview, onTagClick }) {
  return (
    <Link
      to={`/note/${encodeURIComponent(slug)}`}
      className="group block p-4 rounded-lg border border-border-subtle bg-bg-surface
                 hover:border-accent/40 hover:bg-bg-elevated transition-colors"
    >
      {/* Note title */}
      <h3 className="font-medium text-text-primary group-hover:text-accent transition-colors mb-2 line-clamp-1">
        {slug}
      </h3>

      {/* Tags */}
      {tags.length > 0 && (
        <div className="flex flex-wrap gap-1 mb-2">
          {tags.map(tag => (
            <TagBadge
              key={tag}
              tag={tag}
              onClick={onTagClick ? (e) => { e.preventDefault(); onTagClick(tag) } : undefined}
            />
          ))}
        </div>
      )}

      {/* Preview text */}
      {preview && (
        <p className="text-text-muted text-xs line-clamp-2 leading-relaxed">
          {preview}
        </p>
      )}
    </Link>
  )
}
