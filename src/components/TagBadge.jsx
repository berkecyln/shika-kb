// A pill showing one tag. When onClick is provided it acts as a filter button.

// Lower opacity backgrounds keep tags readable without neon brightness.
// All class strings are static so Tailwind doesn't purge them.
const TAG_COLORS = {
  AdvancedDeepLearning:   'bg-course-adl/10    text-course-adl    border-course-adl/20',
  AutoML:                 'bg-course-automl/10 text-course-automl border-course-automl/20',
  ComputerVision:         'bg-course-cv/10     text-course-cv     border-course-cv/20',
  DeepLearning:           'bg-course-dl/10     text-course-dl     border-course-dl/20',
  ArtificialIntelligence: 'bg-course-ai/10     text-course-ai     border-course-ai/20',
  MachineLearning:        'bg-course-ml/10     text-course-ml     border-course-ml/20',
  ReinforcementLearning:  'bg-course-rl/10     text-course-rl     border-course-rl/20',
}

const DEFAULT_COLOR = 'bg-accent-subtle text-accent border-accent/20'

export default function TagBadge({ tag, active = false, onClick }) {
  const colors    = TAG_COLORS[tag] ?? DEFAULT_COLOR
  const activeRing = active ? 'ring-1 ring-current' : ''

  return (
    <button
      onClick={onClick}
      className={`inline-flex items-center px-2 py-0.5 rounded border text-xs font-medium
                  transition-opacity ${colors} ${activeRing}
                  ${onClick ? 'hover:opacity-70 cursor-pointer' : 'cursor-default'}`}
      disabled={!onClick}
    >
      #{tag}
    </button>
  )
}
