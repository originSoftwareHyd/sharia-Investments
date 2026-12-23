import { formatDate } from '../../utils/formatDate'
import { entryNumber } from '../../utils/entries'

/** The entry line printed above an article: number, date, author, reading time. */
export function ArticleMeta({ article }) {
  return (
    <dl className="entry-line">
      <div><dt>Entry</dt><dd>No. {entryNumber(article)}</dd></div>
      <div><dt>Published</dt><dd><time dateTime={article.date}>{formatDate(article.date)}</time></dd></div>
      <div><dt>By</dt><dd>{article.author}</dd></div>
      <div><dt>Reading</dt><dd>{article.readingTime}</dd></div>
    </dl>
  )
}
