import { useState, useEffect } from 'react'
import { useParams, Link } from 'react-router-dom'
import { COURSE_BY_ID } from '../data/courses'

// Static map so Tailwind does not purge these class strings at build time
const DOT_COLORS = {
  'course-adl':    'bg-course-adl',
  'course-automl': 'bg-course-automl',
  'course-cv':     'bg-course-cv',
  'course-dl':     'bg-course-dl',
  'course-ai':     'bg-course-ai',
  'course-ml':     'bg-course-ml',
  'course-rl':     'bg-course-rl',
}

export default function Course() {
  const { id }                    = useParams()
  const course                    = COURSE_BY_ID[id]
  const [lectures, setLectures]   = useState([])
  const [openIndex, setOpenIndex] = useState(0)

  useEffect(() => {
    fetch('/course-navs.json')
      .then(r => r.json())
      .then(data => setLectures(data[id] ?? []))
  }, [id])

  if (!course) {
    return (
      <div className="text-center py-24">
        <p className="text-text-muted mb-4">Course not found.</p>
        <Link to="/" className="text-accent hover:underline text-sm">Home</Link>
      </div>
    )
  }

  const totalNotes = lectures.reduce((sum, l) => sum + l.notes.length, 0)
  const dotClass   = DOT_COLORS[course.color] ?? 'bg-accent'

  return (
    <div className="max-w-2xl mx-auto">
      <Link to="/" className="text-text-muted hover:text-text-secondary text-sm transition-colors block mb-6">
        Home
      </Link>

      <header className="mb-8">
        <div className={`w-2 h-2 rounded-full ${dotClass} mb-3`} />
        <h1 className="text-2xl font-bold text-text-primary">{course.name}</h1>
        <p className="text-text-muted text-sm mt-1">
          {lectures.length} lectures · {totalNotes} notes
        </p>
      </header>

      <div className="space-y-2">
        {lectures.map((lecture, i) => (
          <div key={i} className="rounded-lg border border-border-subtle overflow-hidden">
            <button
              onClick={() => setOpenIndex(openIndex === i ? -1 : i)}
              className="w-full flex items-center justify-between px-4 py-3
                         bg-bg-surface hover:bg-bg-elevated transition-colors text-left"
            >
              <span className="font-medium text-text-primary text-sm">{lecture.title}</span>
              <div className="flex items-center gap-3">
                <span className="text-text-muted text-xs">{lecture.notes.length} notes</span>
                <svg
                  className={`text-text-muted transition-transform ${openIndex === i ? 'rotate-180' : ''}`}
                  xmlns="http://www.w3.org/2000/svg" width="14" height="14"
                  viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"
                  strokeLinecap="round" strokeLinejoin="round"
                >
                  <polyline points="6 9 12 15 18 9"/>
                </svg>
              </div>
            </button>
            {openIndex === i && (
              <ul className="px-4 py-2 bg-bg-base border-t border-border-subtle space-y-0.5">
                {lecture.notes.map(({ slug, comment }) => (
                  <li key={slug}>
                    <Link
                      to={`/note/${encodeURIComponent(slug)}`}
                      className="flex items-start gap-2 py-1.5 text-sm text-text-secondary hover:text-accent transition-colors"
                    >
                      <span className={`mt-1.5 w-1.5 h-1.5 rounded-full ${dotClass} flex-shrink-0`} />
                      <span>
                        {slug}
                        {comment && <span className="text-text-muted ml-2 text-xs">{comment}</span>}
                      </span>
                    </Link>
                  </li>
                ))}
              </ul>
            )}
          </div>
        ))}
      </div>
    </div>
  )
}
