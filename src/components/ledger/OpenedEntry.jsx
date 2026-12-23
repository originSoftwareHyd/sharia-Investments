import { ArrowRight } from 'lucide-react'
import { Link } from 'react-router-dom'
import { formatDate } from '../../utils/formatDate'
import { entryNumber } from '../../utils/entries'
import { Stamp } from './Stamp'
import { CoverPhoto } from './CoverPhoto'

/** The newest entry, opened on its own ruled sheet. */
export function OpenedEntry({ article }) {
  return (
    <article className="opened-entry">
      <div className="opened-entry__strip">
        <span>Latest entry</span>
        <span>No. {entryNumber(article)}</span>
        <time dateTime={article.date}>{formatDate(article.date)}</time>
      </div>
      <div className={`opened-entry__body ${article.image?.src ? 'opened-entry__body--photo' : ''}`}>
        <div>
          <h2 className="opened-entry__title"><Link to={`/articles/${article.slug}`} data-track="latest-entry">{article.title}</Link></h2>
          <p className="opened-entry__excerpt">{article.excerpt}</p>
          <div className="opened-entry__meta">
            <span>By {article.author} · {article.readingTime}</span>
            <Link className="stamp-link" to={`/category/${article.category.slug}`}><Stamp size="md">{article.category.name}</Stamp></Link>
          </div>
          <Link className="text-link" to={`/articles/${article.slug}`} data-track="latest-entry-read">Read the entry <ArrowRight size={16} aria-hidden="true" /></Link>
        </div>
        {article.image?.src && <CoverPhoto article={article} />}
      </div>
    </article>
  )
}
