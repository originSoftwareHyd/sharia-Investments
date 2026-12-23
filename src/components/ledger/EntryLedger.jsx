import { Link } from 'react-router-dom'
import { formatDate } from '../../utils/formatDate'
import { entryNumber } from '../../utils/entries'
import { useReadEntries } from '../../hooks/useReadEntries'
import { Stamp } from './Stamp'

const minutes = (readingTime = '') => readingTime.replace(/\s*read$/i, '')

/** Articles as passbook entries: number, date, particulars, reading time. */
export function EntryLedger({ articles, label = 'Articles', excerpts = true, headingLevel = 3 }) {
  const read = useReadEntries()
  const Title = `h${headingLevel}`
  return (
    <div className="ledger">
      <div className="ledger__head" aria-hidden="true">
        <span>No.</span><span>Date</span><span>Particulars</span><span>Reading</span>
      </div>
      <ol className="ledger__rows" aria-label={label}>
        {articles.map((article) => (
          <li key={article.id} className="ledger-row">
            <span className="ledger-row__no"><span className="sr-only">Entry </span>{entryNumber(article)}</span>
            <time className="ledger-row__date" dateTime={article.date}>{formatDate(article.date)}</time>
            <div className="ledger-row__particulars">
              <Title className="ledger-row__title">
                <Link to={`/articles/${article.slug}`} data-track="ledger-entry">{article.title}</Link>
              </Title>
              {excerpts && <p className="ledger-row__excerpt">{article.excerpt}</p>}
              <div className="ledger-row__marks">
                <Link className="stamp-link" to={`/category/${article.category.slug}`}>
                  <Stamp>{article.category.name}</Stamp>
                </Link>
                {read.has(article.slug) && (
                  <Stamp tone="read" tilt={4} aria-label="You have read this article">Read</Stamp>
                )}
              </div>
            </div>
            <span className="ledger-row__time">{minutes(article.readingTime)}</span>
          </li>
        ))}
      </ol>
    </div>
  )
}
