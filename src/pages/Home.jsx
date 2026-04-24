import { useState, useEffect, useRef, useCallback } from 'react'
import { useSearchParams } from 'react-router-dom'
import { COURSES } from '../data/courses'
import { getNoteIndex, filterNotes } from '../utils/noteIndex'
import CourseCard from '../components/CourseCard'
import NoteCard from '../components/NoteCard'
import SearchBox from '../components/SearchBox'

const PAGE_SIZE = 24

export default function Home() {
  const [searchParams, setSearchParams] = useSearchParams()
  const [index, setIndex]               = useState([])
  const [courseNavs, setCourseNavs]     = useState({})
  const [visibleCount, setVisibleCount] = useState(PAGE_SIZE)
  const searchRef = useRef(null)
  const resetPage = useCallback(() => setVisibleCount(PAGE_SIZE), [])

  const query     = searchParams.get('q')   ?? ''
  const activeTag = searchParams.get('tag') ?? null
  const setQuery     = (q) => setSearchParams(p => { q ? p.set('q', q) : p.delete('q'); return p }, { replace: true })
  const setActiveTag = (t) => setSearchParams(p => { t ? p.set('tag', t) : p.delete('tag'); return p }, { replace: true })

  useEffect(() => {
    Promise.all([getNoteIndex(), fetch('/course-navs.json').then(r => r.json())])
      .then(([idx, navs]) => { setIndex(idx); setCourseNavs(navs) })
  }, [])

  useEffect(() => {
    if (searchParams.get('focus') === 'search') searchRef.current?.focus()
  }, [searchParams])

  const filtered = filterNotes(index, query, activeTag)
  const visible  = filtered.slice(0, visibleCount)
  const hasMore  = visibleCount < filtered.length
  const lectureCounts = Object.fromEntries(COURSES.map(c => [c.id, courseNavs[c.id]?.length ?? null]))

  return (
    <div className="space-y-16">

      {}
      <section className="pt-8 pb-4">
        <h1 className="text-4xl font-bold text-text-primary mb-3">
          AI Master Knowledge Base
        </h1>
        <p className="text-text-secondary text-lg max-w-2xxl leading-relaxed">
          Hi, I am Berke, a Master's student in AI at the University of Freiburg. <br />
          These notes cover everything I studied across 7 courses. <br />
          I used obsidian to take these notes, you can download vault folder from the top right corner. <br />
          If you have suggestions or see critical errors in notes, please let me know{' '}
          <a
            href="mailto:berkeceylan12@hotmail.com"
            className="text-text-primary underline underline-offset-4 hover:text-accent transition-colors"
          >
            berkeceylan12@hotmail.com
          </a>
        </p>
        <div className="flex gap-6 mt-6 text-sm text-text-muted">
          <span><strong className="text-text-primary">205</strong> notes</span>
          <span><strong className="text-text-primary">7</strong> courses</span>
          <span><strong className="text-text-primary">400+</strong> diagrams</span>
        </div>
      </section>

      <section>
        <h2 className="text-text-secondary text-xs font-semibold uppercase tracking-wider mb-4">
          Courses
        </h2>
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-3">
          {COURSES.map(course => (
            <CourseCard key={course.id} {...course} lectureCount={lectureCounts[course.id]} />
          ))}
        </div>
      </section>

      <section>
        <h2 className="text-text-secondary text-xs font-semibold uppercase tracking-wider mb-4">
          Browse all notes
        </h2>
        <SearchBox
          query={query}
          setQuery={(q) => { setQuery(q); resetPage() }}
          activeTag={activeTag}
          setActiveTag={(t) => { setActiveTag(t); resetPage() }}
          inputRef={searchRef}
        />
      </section>

      <section>
        <p className="text-text-muted text-xs mb-4">
          {filtered.length === index.length
            ? `All ${index.length} notes`
            : `${filtered.length} of ${index.length} notes`}
        </p>
        {filtered.length === 0 ? (
          <p className="text-text-muted text-sm py-8 text-center">No notes match your search.</p>
        ) : (
          <>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
              {visible.map(note => (
                <NoteCard
                  key={note.slug}
                  {...note}
                  onTagClick={(tag) => { setActiveTag(tag); resetPage() }}
                />
              ))}
            </div>
            {hasMore && (
              <div className="mt-6 text-center">
                <button
                  onClick={() => setVisibleCount(v => v + PAGE_SIZE)}
                  className="px-5 py-2 rounded-lg border border-border-subtle text-text-secondary
                             hover:border-accent/40 hover:text-text-primary transition-colors text-sm"
                >
                  Load more ({filtered.length - visibleCount} remaining)
                </button>
              </div>
            )}
          </>
        )}
      </section>

    </div>
  )
}
