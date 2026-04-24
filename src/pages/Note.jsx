import { useState, useEffect } from 'react'
import { useParams, useSearchParams, Link } from 'react-router-dom'
import NoteViewer from '../components/NoteViewer'
import TagBadge from '../components/TagBadge'

// Fetches a note from public/notes/ and renders it.
// ?section=heading-slug scrolls to that heading after render.
export default function Note() {
  const { slug }           = useParams()
  const [searchParams]     = useSearchParams()
  const decodedSlug        = decodeURIComponent(slug)
  const [content, setContent] = useState(null)
  const [tags, setTags]    = useState([])
  const [error, setError]  = useState(false)

  useEffect(() => {
    setContent(null)
    setError(false)
    fetch(`/notes/${encodeURIComponent(decodedSlug)}.md`)
      .then(res => { if (!res.ok) throw new Error(); return res.text() })
      .then(text => {
        setTags(text.split('\n')[0]?.match(/#(\w+)/g)?.map(t => t.slice(1)) ?? [])
        setContent(text)
      })
      .catch(() => setError(true))
  }, [decodedSlug])

  useEffect(() => {
    const section = searchParams.get('section')
    if (!section || !content) return
    const timer = setTimeout(() => {
      const el = document.getElementById(section)
      if (el) {
        window.scrollTo({ top: el.getBoundingClientRect().top + window.scrollY - 72, behavior: 'smooth' })
        el.classList.add('scroll-target-highlight')
        setTimeout(() => el.classList.remove('scroll-target-highlight'), 1800)
      }
    }, 120)
    return () => clearTimeout(timer)
  }, [content, searchParams])

  if (!content && !error) {
    return (
      <div className="flex justify-center py-24">
        <div className="w-5 h-5 rounded-full border-2 border-accent border-t-transparent animate-spin" />
      </div>
    )
  }

  if (error) {
    return (
      <div className="text-center py-24">
        <p className="text-text-muted mb-4">Note not found: <code className="text-accent">{decodedSlug}</code></p>
        <Link to="/" className="text-accent hover:underline text-sm">Back to home</Link>
      </div>
    )
  }

  return (
    <article>
      <div className="mb-6">
        <Link to="/" className="text-text-muted hover:text-text-secondary text-sm transition-colors">
          All notes
        </Link>
      </div>
      <header className="mb-8 pb-6 border-b border-border-subtle">
        <h1 className="text-2xl font-bold text-text-primary mb-3">{decodedSlug}</h1>
        {tags.length > 0 && (
          <div className="flex flex-wrap gap-2">
            {tags.map(tag => (
              <TagBadge key={tag} tag={tag} onClick={() => { window.location.hash = `#/?tag=${tag}` }} />
            ))}
          </div>
        )}
      </header>
      <NoteViewer content={content} />
    </article>
  )
}
