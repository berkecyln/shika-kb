import ReactMarkdown from 'react-markdown'
import remarkGfm from 'remark-gfm'
import remarkMath from 'remark-math'
import rehypeKatex from 'rehype-katex'
import rehypeRaw from 'rehype-raw'
import rehypeSlug from 'rehype-slug'   // adds id="" to headings, required for ?section= scroll
import 'katex/dist/katex.min.css'

import { remarkObsidian } from '../utils/parseObsidian'

// Renders a full Obsidian markdown note with:
//  - GFM (tables, strikethrough, task lists)
//  - KaTeX math ($inline$ and $$block$$)
//  - Obsidian wikilinks and image embeds
//  - rehype-raw so our wikilink plugin's <a> and <img> HTML nodes render

export default function NoteViewer({ content }) {
  // Strip the first line (Obsidian tags line like "#DeepLearning #ML")
  // Tags are shown separately via TagBadge on the Note page
  const body = content.replace(/^#\w.*\n?/, '')

  return (
    <div className="prose prose-sm max-w-none
                    [&>*]:text-text-primary
                    prose-headings:text-text-primary
                    prose-a:text-accent prose-a:no-underline hover:prose-a:underline
                    prose-strong:text-text-primary
                    prose-code:text-accent prose-code:bg-bg-elevated prose-code:px-1 prose-code:rounded
                    prose-pre:bg-bg-elevated prose-pre:border prose-pre:border-border-subtle
                    prose-blockquote:border-border-subtle prose-blockquote:text-text-secondary
                    prose-hr:border-border-subtle
                    prose-table:border-border-subtle
                    prose-th:text-text-secondary prose-th:font-medium
                    prose-td:text-text-primary
                    prose-img:rounded-lg prose-img:border prose-img:border-border-subtle
                    [&_.katex]:text-text-primary
                    [&_.katex-display]:overflow-x-auto">
      <ReactMarkdown
        remarkPlugins={[remarkGfm, remarkMath, remarkObsidian]}
        // rehypeSlug must run before rehypeRaw so heading ids are set before raw HTML is parsed
        rehypePlugins={[rehypeSlug, rehypeKatex, rehypeRaw]}
      >
        {body}
      </ReactMarkdown>
    </div>
  )
}
