/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  // Theme switching is handled by the .light class on <html>
  // Dark is the default — no 'dark' class needed
  darkMode: 'class',
  theme: {
    extend: {
      colors: {
        // ─── Backgrounds ────────────────────────────────────────────────────
        // Change values in src/theme/colors.css, NOT here
        'bg-base':     'rgb(var(--color-bg-base)     / <alpha-value>)',
        'bg-surface':  'rgb(var(--color-bg-surface)  / <alpha-value>)',
        'bg-elevated': 'rgb(var(--color-bg-elevated) / <alpha-value>)',
        'border-subtle': 'rgb(var(--color-border)    / <alpha-value>)',

        // ─── Text ────────────────────────────────────────────────────────────
        'text-primary':   'rgb(var(--color-text-primary)   / <alpha-value>)',
        'text-secondary': 'rgb(var(--color-text-secondary) / <alpha-value>)',
        'text-muted':     'rgb(var(--color-text-muted)     / <alpha-value>)',

        // ─── Accent ──────────────────────────────────────────────────────────
        'accent':        'rgb(var(--color-accent)        / <alpha-value>)',
        'accent-hover':  'rgb(var(--color-accent-hover)  / <alpha-value>)',
        'accent-subtle': 'rgb(var(--color-accent-subtle) / <alpha-value>)',

        // ─── Course colors — one per course ──────────────────────────────────
        'course-adl':    'rgb(var(--color-course-adl)    / <alpha-value>)',
        'course-automl': 'rgb(var(--color-course-automl) / <alpha-value>)',
        'course-cv':     'rgb(var(--color-course-cv)     / <alpha-value>)',
        'course-dl':     'rgb(var(--color-course-dl)     / <alpha-value>)',
        'course-ai':     'rgb(var(--color-course-ai)     / <alpha-value>)',
        'course-ml':     'rgb(var(--color-course-ml)     / <alpha-value>)',
        'course-rl':     'rgb(var(--color-course-rl)     / <alpha-value>)',
      },
      // Prose (markdown content) uses the same semantic colors
      typography: ({ theme }) => ({
        DEFAULT: {
          css: {
            '--tw-prose-body':        theme('colors.text-primary'),
            '--tw-prose-headings':    theme('colors.text-primary'),
            '--tw-prose-lead':        theme('colors.text-secondary'),
            '--tw-prose-links':       theme('colors.accent'),
            '--tw-prose-bold':        theme('colors.text-primary'),
            '--tw-prose-counters':    theme('colors.text-secondary'),
            '--tw-prose-bullets':     theme('colors.text-secondary'),
            '--tw-prose-hr':          theme('colors.border-subtle'),
            '--tw-prose-quotes':      theme('colors.text-secondary'),
            '--tw-prose-quote-borders': theme('colors.border-subtle'),
            '--tw-prose-captions':    theme('colors.text-muted'),
            '--tw-prose-code':        theme('colors.accent'),
            '--tw-prose-pre-code':    theme('colors.text-primary'),
            '--tw-prose-pre-bg':      theme('colors.bg-elevated'),
            '--tw-prose-th-borders':  theme('colors.border-subtle'),
            '--tw-prose-td-borders':  theme('colors.border-subtle'),
          },
        },
      }),
    },
  },
  plugins: [require('@tailwindcss/typography')],
}
