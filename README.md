# Shika

A knowledge base for my AI/ML master's notes from the University of Freiburg. 205 notes across 7 courses, rendered from an Obsidian vault.

**Live:** [shika.vercel.app](https://shika.vercel.app) _(update once deployed)_

## Stack

React + Vite, Tailwind CSS, react-markdown with KaTeX for math, custom Obsidian wikilink parser.

## Local setup

1. Clone the repo
2. Place your Obsidian vault at `./vault` (or symlink it)
3. Run the prebuild to generate notes and search index:
   ```
   npm run prebuild
   ```
4. Start the dev server:
   ```
   npm run dev
   ```

## Deployment

Build command: `vite build` — output goes to `dist/`. The generated `public/` files are committed to the repo so Vercel doesn't need vault access.

See `docs/deployment.md` for details.
