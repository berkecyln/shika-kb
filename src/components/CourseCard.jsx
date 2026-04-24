import { Link } from 'react-router-dom'

// Tailwind purges dynamic class strings like `bg-${color}` at build time.
// This map keeps all class strings static so nothing gets removed.
const COLOR_CLASSES = {
  'course-adl':    'bg-course-adl',
  'course-automl': 'bg-course-automl',
  'course-cv':     'bg-course-cv',
  'course-dl':     'bg-course-dl',
  'course-ai':     'bg-course-ai',
  'course-ml':     'bg-course-ml',
  'course-rl':     'bg-course-rl',
}

export default function CourseCard({ id, name, color, lectureCount }) {
  const bar = COLOR_CLASSES[color] ?? 'bg-accent'

  return (
    <Link
      to={`/course/${id}`}
      className="group flex items-start gap-3 p-4 rounded-lg border border-border-subtle
                 bg-bg-surface hover:bg-bg-elevated transition-colors"
    >
      {/* Colored left bar */}
      <div className={`w-0.5 self-stretch rounded-full flex-shrink-0 ${bar}`} />

      <div>
        <h3 className="font-medium text-text-primary group-hover:text-accent transition-colors text-sm leading-snug">
          {name}
        </h3>
        {lectureCount != null && (
          <p className="text-text-muted text-xs mt-1">{lectureCount} lectures</p>
        )}
      </div>
    </Link>
  )
}
