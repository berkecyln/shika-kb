import fs from 'fs'
import path from 'path'
import { createWriteStream } from 'fs'
import archiver from 'archiver'

// Obsidian vault path
const VAULT_ROOT = path.resolve('vault')

const VAULT_REPO = path.join(VAULT_ROOT, 'Repo')

const OUT_NOTES  = path.resolve('public/notes')
const OUT_ATTACH = path.resolve('public/attachments')
const OUT_INDEX  = path.resolve('public/notes-index.json')
const OUT_NAVS   = path.resolve('public/course-navs.json')
const OUT_ZIP    = path.resolve('public/shika-notes.zip')

// Must stay in sync with src/data/courses.js
const COURSE_NAV_FILES = [
  { id: 'adl',    file: 'Advanced DL/00-Advanced DL Navigation.md' },
  { id: 'automl', file: 'AutoML/00-AutoML Navigation.md' },
  { id: 'cv',     file: 'Computer Vision/00-CV Navigation.md' },
  { id: 'dl',     file: 'Foundations of DL/00-DL Navigation.md' },
  { id: 'ai',     file: 'Introduction to AI/00-AI Navigation.md' },
  { id: 'ml',     file: 'Machine Learning/00-ML Navigation.md' },
  { id: 'rl',     file: 'Reinforcement Learning/00-RL Navigation.md' },
]

// Exclude 01-Tasks, 02-Questions files and the empty Untitled scaffold
function isContentNote(filename) {
  return /\.md$/i.test(filename) && !/^0[12]-/i.test(filename) && filename !== 'Untitled.md'
}

// --- Copy notes & attachments ---
console.log('Copying notes...')
fs.rmSync(OUT_NOTES,  { recursive: true, force: true })
fs.rmSync(OUT_ATTACH, { recursive: true, force: true })
fs.mkdirSync(OUT_NOTES,  { recursive: true })
fs.mkdirSync(OUT_ATTACH, { recursive: true })

for (const entry of fs.readdirSync(VAULT_REPO, { withFileTypes: true })) {
  if (!entry.isFile() || !isContentNote(entry.name)) continue
  fs.copyFileSync(path.join(VAULT_REPO, entry.name), path.join(OUT_NOTES, entry.name))
}
for (const entry of fs.readdirSync(path.join(VAULT_REPO, 'Attachments'), { withFileTypes: true })) {
  if (entry.isFile()) fs.copyFileSync(path.join(VAULT_REPO, 'Attachments', entry.name), path.join(OUT_ATTACH, entry.name))
}
console.log('  ✓ notes and attachments copied')

// --- Build search index (notes-index.json) ---
// Each entry: { slug, tags, preview } consumed by src/utils/noteIndex.js
function extractTags(line) {
  return line.match(/#(\w+)/g)?.map(t => t.slice(1)) ?? []
}

function extractPreview(lines) {
  for (const line of lines) {
    const text = line
      .replace(/!\[\[.*?\]\]/g, '')
      .replace(/\[\[([^\]|]+)(?:\|[^\]]+)?\]\]/g, '$1')
      .replace(/^#{1,6}\s+/, '')
      .replace(/\*\*|__|\*|_|`/g, '')
      .replace(/\$\$[\s\S]*?\$\$/g, '')
      .replace(/\$[^$]+\$/g, '')
      .trim()
    if (text.length > 20) return text.slice(0, 150)
  }
  return ''
}

console.log('Building search index...')
const index = fs.readdirSync(OUT_NOTES)
  .filter(f => f.endsWith('.md'))
  .map(filename => {
    const lines = fs.readFileSync(path.join(OUT_NOTES, filename), 'utf-8').split('\n')
    return {
      slug:    filename.replace(/\.md$/, ''),
      tags:    extractTags(lines[0] ?? ''),
      preview: extractPreview(lines.slice(1)),
    }
  })
fs.writeFileSync(OUT_INDEX, JSON.stringify(index, null, 2))
console.log(`  ✓ ${index.length} notes indexed`)

// --- Parse course nav files (course-navs.json) ---
// Reads each 00-Navigation.md and extracts lecture sections + wikilinks.
// Output shape: { [courseId]: Array<{ title, notes: Array<{ slug, comment }> }> }
function parseNavFile(filePath) {
  if (!fs.existsSync(filePath)) return []
  const lines = fs.readFileSync(filePath, 'utf-8').split('\n')
  const lectures = []
  let current = null

  for (const line of lines) {
    const heading = line.match(/^#{2,3}\s+(.+)/)
    if (heading) {
      if (current) lectures.push(current)
      current = { title: heading[1].trim(), notes: [] }
      continue
    }
    const link = line.match(/^[-*]\s+\[\[([^\]|]+)(?:\|[^\]]+)?\]\](.*)/)
    if (link && current) {
      current.notes.push({ slug: link[1].trim(), comment: link[2]?.trim() ?? '' })
    }
  }
  if (current) lectures.push(current)
  return lectures.filter(l => l.notes.length > 0)
}

console.log('Parsing course navigation...')
const courseNavs = {}
for (const { id, file } of COURSE_NAV_FILES) {
  courseNavs[id] = parseNavFile(path.join(VAULT_ROOT, file))
  console.log(`  ✓ ${id}: ${courseNavs[id].length} lectures`)
}
fs.writeFileSync(OUT_NAVS, JSON.stringify(courseNavs, null, 2))

// --- Create download zip ---
console.log('Creating zip...')
const archive = archiver('zip', { zlib: { level: 6 } })
archive.pipe(createWriteStream(OUT_ZIP))
archive.on('error', err => { throw err })
archive.on('close', () => console.log(`  ✓ zip: ${(archive.pointer() / 1024 / 1024).toFixed(1)} MB`))
archive.directory(VAULT_ROOT, 'shika-notes', (entry) => {
  const parts = entry.name.split('/')
  const name = parts[parts.length - 1]
  if (parts.includes('Master Project')) return false
  if (name.endsWith('.canvas')) return false
  if (name === 'Weekly To-Do.md') return false
  if (!parts.includes('Repo') && parts.length > 1 && !/^00-/i.test(name)) return false
  return entry
})
archive.finalize()
