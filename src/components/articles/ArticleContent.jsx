import { useMemo } from 'react'

const toSlug = (text) => text.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '')
const toText = (html) =>
  html
    .replace(/<[^>]+>/g, '')
    .replace(/&amp;/g, '&')
    .replace(/&#8217;|&rsquo;/g, '’')
    .replace(/&nbsp;/g, ' ')
    .replace(/^[^\p{L}\p{N}]+/u, '')
    .trim()

/** Adds ids to the article's h2/h3 headings and returns a contents outline. */
export function useArticleOutline(html = '') {
  return useMemo(() => {
    const headings = []
    const used = new Set()
    const withIds = html.replace(/<h([23])([^>]*)>([\s\S]*?)<\/h\1>/gi, (match, level, attrs, inner) => {
      const text = toText(inner)
      if (!text) return match
      let id = toSlug(text) || `section-${headings.length + 1}`
      while (used.has(id)) id += '-2'
      used.add(id)
      headings.push({ id, text, level: Number(level) })
      return `<h${level}${attrs.replace(/\sid="[^"]*"/, '')} id="${id}">${inner}</h${level}>`
    })
    const majors = headings.filter((item) => item.level === 2)
    return { html: withIds, outline: majors.length >= 2 ? majors : headings.slice(0, 10) }
  }, [html])
}

// Article bodies are HTML written in the Sapient admin editor (trusted, admin-only input).
export function ArticleContent({ html, article }) {
  const body = html ?? article?.contentHtml
  if (body) return <div className="prose" dangerouslySetInnerHTML={{ __html: body }} />

  return (
    <div className="prose">
      {(article?.content || []).map((block, index) => {
        const key = `${block.type}-${index}`
        if (block.type === 'heading') return <h2 key={key}>{block.text}</h2>
        if (block.type === 'subheading') return <h3 key={key}>{block.text}</h3>
        if (block.type === 'paragraph') return <p key={key}>{block.text}</p>
        if (block.type === 'list') return <ul key={key}>{block.items.map((item, itemIndex) => <li key={`${key}-${itemIndex}`}>{item}</li>)}</ul>
        if (block.type === 'quote') return <blockquote key={key}>{block.text}</blockquote>
        if (block.type === 'note') return <aside className="prose-note" key={key}>{block.text}</aside>
        return null
      })}
    </div>
  )
}
