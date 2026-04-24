# Color System

## How it works

All colors are defined as CSS custom properties in `src/theme/colors.css`.
`tailwind.config.js` maps those variables to Tailwind class names.
Components use only the Tailwind semantic names — never raw hex values.

This means changing a color requires editing exactly one line in `colors.css`.
Adding a complete light theme requires only the `.light {}` block — no component changes.

## Semantic slots

| Tailwind name    | CSS variable            | Role                          |
|------------------|-------------------------|-------------------------------|
| `bg-base`        | `--color-bg-base`       | Page background               |
| `bg-surface`     | `--color-bg-surface`    | Cards, panels                 |
| `bg-elevated`    | `--color-bg-elevated`   | Code blocks, modals           |
| `border-subtle`  | `--color-border`        | All borders and dividers      |
| `text-primary`   | `--color-text-primary`  | Headings and body text        |
| `text-secondary` | `--color-text-secondary`| Subtitles, meta info          |
| `text-muted`     | `--color-text-muted`    | Placeholders, disabled        |
| `accent`         | `--color-accent`        | Links, active states, buttons |
| `accent-hover`   | `--color-accent-hover`  | Hover state on accent         |
| `accent-subtle`  | `--color-accent-subtle` | Tag pill backgrounds          |

## Course colors

Each course has one color used for its card bar, lecture bullets, and tag pills.

| Tailwind name    | Course              |
|------------------|---------------------|
| `course-adl`     | Advanced DL         |
| `course-automl`  | AutoML              |
| `course-cv`      | Computer Vision     |
| `course-dl`      | Foundations of DL   |
| `course-ai`      | Introduction to AI  |
| `course-ml`      | Machine Learning    |
| `course-rl`      | Reinforcement Learning |

## Adding a light theme

1. Uncomment the `.light {}` block in `src/theme/colors.css`
2. Fill in light values for each variable
3. Toggle the `light` class on `<html>` (e.g. from a button in `Layout.jsx`)

## Important constraint

Tailwind purges class names it cannot statically detect. Any component that maps a color dynamically (e.g. course cards, tag pills) must use a lookup object with full static class strings. See `src/components/CourseCard.jsx` and `TagBadge.jsx`.
