// Course definitions. color must match a course-* key in tailwind.config.js.
// color: must match a course-* key in tailwind.config.js (which reads from colors.css).

export const COURSES = [
  {
    id: 'adl',
    name: 'Advanced Deep Learning',
    shortName: 'Adv. DL',
    navFile: 'Advanced DL/00-Advanced DL Navigation.md',
    tag: 'AdvancedDeepLearning',
    color: 'course-adl',
  },
  {
    id: 'automl',
    name: 'AutoML',
    shortName: 'AutoML',
    navFile: 'AutoML/00-AutoML Navigation.md',
    tag: 'AutoML',
    color: 'course-automl',
  },
  {
    id: 'cv',
    name: 'Computer Vision',
    shortName: 'Comp. Vision',
    navFile: 'Computer Vision/00-CV Navigation.md',
    tag: 'ComputerVision',
    color: 'course-cv',
  },
  {
    id: 'dl',
    name: 'Foundations of Deep Learning',
    shortName: 'Foundations DL',
    navFile: 'Foundations of DL/00-DL Navigation.md',
    tag: 'DeepLearning',
    color: 'course-dl',
  },
  {
    id: 'ai',
    name: 'Introduction to AI',
    shortName: 'Intro AI',
    navFile: 'Introduction to AI/00-AI Navigation.md',
    tag: 'ArtificialIntelligence',
    color: 'course-ai',
  },
  {
    id: 'ml',
    name: 'Machine Learning',
    shortName: 'Machine Learning',
    navFile: 'Machine Learning/00-ML Navigation.md',
    tag: 'MachineLearning',
    color: 'course-ml',
  },
  {
    id: 'rl',
    name: 'Reinforcement Learning',
    shortName: 'Reinforcement Learning',
    navFile: 'Reinforcement Learning/00-RL Navigation.md',
    tag: 'ReinforcementLearning',
    color: 'course-rl',
  },
]

// Lookup map by id for O(1) access in components
export const COURSE_BY_ID = Object.fromEntries(COURSES.map(c => [c.id, c]))

// All tag strings used across courses
export const ALL_TAGS = COURSES.map(c => c.tag)
