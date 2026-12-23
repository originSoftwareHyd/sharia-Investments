// Article bodies are HTML written in the Sapient admin editor (trusted, admin-only input).
export function ArticleContent({ article }) {
  if (article.contentHtml) {
    return <div className="article-content article-content__source" dangerouslySetInnerHTML={{ __html: article.contentHtml }} />
  }

  return (
    <div className="article-content">
      {(article.content || []).map((block, index) => {
        const key = `${block.type}-${index}`
        if (block.type === 'heading') return <h2 key={key}>{block.text}</h2>
        if (block.type === 'subheading') return <h3 key={key}>{block.text}</h3>
        if (block.type === 'paragraph') return <p key={key}>{block.text}</p>
        if (block.type === 'list') return <ul key={key}>{block.items.map((item, itemIndex) => <li key={`${key}-${itemIndex}`}>{item}</li>)}</ul>
        if (block.type === 'quote') return <blockquote key={key}>{block.text}</blockquote>
        if (block.type === 'note') return <aside className="article-note" key={key}>{block.text}</aside>
        return null
      })}
    </div>
  )
}
