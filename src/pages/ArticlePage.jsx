import { Link, useParams } from 'react-router-dom'
import { useEffect, useState } from 'react'
import { Container } from '../components/common/Container'
import { ArticleMeta } from '../components/articles/ArticleMeta'
import { ArticleContent, useArticleOutline } from '../components/articles/ArticleContent'
import { ShareArticle } from '../components/articles/ShareArticle'
import { ErrorState } from '../components/common/ErrorState'
import { LoadingState } from '../components/common/LoadingState'
import { Stamp } from '../components/ledger/Stamp'
import { CoverPhoto } from '../components/ledger/CoverPhoto'
import { EntryNav } from '../components/ledger/EntryNav'
import { articleService } from '../services/articleService'
import { entryNumber } from '../utils/entries'
import { markEntryRead } from '../hooks/useReadEntries'
import { useDocumentTitle } from '../hooks/useDocumentTitle'

function Contents({ outline }) {
  if (outline.length < 2) return null
  return (
    <nav className="contents" aria-label="In this article">
      <span className="contents__label">In this article</span>
      <ol>
        {outline.map((item) => (
          <li key={item.id} className={item.level === 3 ? 'contents__sub' : undefined}><a href={`#${item.id}`}>{item.text}</a></li>
        ))}
      </ol>
    </nav>
  )
}

export function ArticlePage() {
  const { slug } = useParams()
  const [article, setArticle] = useState(undefined)
  const [articleError, setArticleError] = useState('')
  const [related, setRelated] = useState([])
  const [retry, setRetry] = useState(0)
  useDocumentTitle(article?.title || 'Article')
  const { html, outline } = useArticleOutline(article?.contentHtml || '')

  useEffect(() => {
    let active = true
    setArticle(undefined)
    setArticleError('')
    setRelated([])
    articleService.getBySlug(slug).then((next) => {
      if (!active) return
      setArticle(next || null)
      if (next) markEntryRead(next.slug)
      if (!next?.relatedArticleIds?.length) return
      Promise.all(next.relatedArticleIds.map((id) => articleService.getById(id)))
        .then((items) => { if (active) setRelated(items.filter((item) => item && !item.isDraft && item.id !== next.id).slice(0, 3)) })
        .catch(() => {})
    }).catch((error) => {
      if (active) {
        setArticleError(error.message)
        setArticle(null)
      }
    })
    return () => { active = false }
  }, [slug, retry])

  if (article === undefined) return <section className="page"><Container><LoadingState label="Opening article…" /></Container></section>
  if (!article) return <section className="page"><Container><ErrorState title={articleError ? 'Article could not be loaded' : 'Article not found'} description={articleError || 'It may have been unpublished, or the address may be wrong.'} onRetry={() => setRetry((attempt) => attempt + 1)} /></Container></section>

  const hasPhoto = Boolean(article.image?.src)

  return (
    <>
      <article className="entry">
        <header className="entry-head">
          <Container>
            <nav className="breadcrumbs" aria-label="Breadcrumb">
              <Link to="/articles">Articles</Link>
              <span aria-hidden="true">/</span>
              <Link to={`/category/${article.category.slug}`}>{article.category.name}</Link>
            </nav>
            <div className={`entry-head__grid ${hasPhoto ? 'entry-head__grid--photo' : ''}`}>
              <div>
                <h1>{article.title}</h1>
                <p className="entry-head__standfirst">{article.excerpt}</p>
                <div className="entry-line-row">
                  <ArticleMeta article={article} />
                  <Link className="stamp-link entry-line__filed" to={`/category/${article.category.slug}`} aria-label={`Filed under ${article.category.name}`}>
                    <Stamp size="md" className="stamp--land">{article.category.name}</Stamp>
                  </Link>
                </div>
              </div>
              {hasPhoto && <CoverPhoto article={article} priority />}
            </div>
          </Container>
        </header>

        <Container className="entry-body">
          <aside className="entry-aside">
            <Contents outline={outline} />
            <ShareArticle title={article.title} />
          </aside>
          <div className="entry-sheet">
            {outline.length >= 2 && (
              <details className="contents-mobile">
                <summary>In this article</summary>
                <Contents outline={outline} />
              </details>
            )}
            <ArticleContent html={html} article={article} />
            <footer className="entry-end">
              <Stamp tone="seal" size="md" tilt={-4}>End of entry No. {entryNumber(article)}</Stamp>
              <p>{`Questions about this article? `}<Link to="/contact" data-track="article-ask">Write to us</Link>.</p>
              <div className="entry-end__share"><ShareArticle title={article.title} /></div>
            </footer>
          </div>
        </Container>
      </article>
      <EntryNav article={article} related={related} />
    </>
  )
}
