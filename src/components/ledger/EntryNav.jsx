import { ArrowLeft, ArrowRight } from 'lucide-react'
import { Link } from 'react-router-dom'
import { neighbours, entryNumber } from '../../utils/entries'
import { EntryLedger } from './EntryLedger'

/** End of an article: the older and newer entries, then more from the same category. */
export function EntryNav({ article, related }) {
  const { older, newer } = neighbours(article)
  return (
    <section className="entry-nav" aria-labelledby="entry-nav-title">
      <div className="container">
        <h2 id="entry-nav-title" className="sr-only">Keep reading</h2>
        {(older || newer) && (
          <div className="entry-nav__turn">
            {older ? (
              <Link to={`/articles/${older.slug}`} className="turn-link" data-track="entry-older">
                <span className="turn-link__dir"><ArrowLeft size={16} aria-hidden="true" /> Older · No. {entryNumber(older)}</span>
                <span className="turn-link__title">{older.title}</span>
              </Link>
            ) : <span />}
            {newer && (
              <Link to={`/articles/${newer.slug}`} className="turn-link turn-link--newer" data-track="entry-newer">
                <span className="turn-link__dir">Newer · No. {entryNumber(newer)} <ArrowRight size={16} aria-hidden="true" /></span>
                <span className="turn-link__title">{newer.title}</span>
              </Link>
            )}
          </div>
        )}
        {related.length > 0 && (
          <div className="entry-nav__more">
            <h3 className="entry-nav__heading">More in {article.category.name}</h3>
            <EntryLedger articles={related} label={`More in ${article.category.name}`} excerpts={false} headingLevel={4} />
          </div>
        )}
      </div>
    </section>
  )
}
