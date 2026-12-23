import { ArrowRight, Search } from 'lucide-react'
import { Link } from 'react-router-dom'
import { Container } from '../components/common/Container'
import { Button } from '../components/common/Button'
import { SectionHeading } from '../components/common/SectionHeading'
import { LoadingState } from '../components/common/LoadingState'
import { ErrorState } from '../components/common/ErrorState'
import { OpenedEntry } from '../components/ledger/OpenedEntry'
import { EntryLedger } from '../components/ledger/EntryLedger'
import { CategoryIndex } from '../components/ledger/CategoryIndex'
import { categories } from '../data/content'
import { siteData } from '../data/siteData'
import { withCounts } from '../utils/entries'
import { useArticles } from '../hooks/useArticles'
import { useDocumentTitle } from '../hooks/useDocumentTitle'

export function Home() {
  useDocumentTitle('Halal Investing Education')
  const { articles, status, error, reload } = useArticles()
  const [latest, ...earlier] = articles
  const topics = withCounts(categories).filter((category) => category.count > 0)

  return (
    <>
      <section className="front">
        <Container className="front__grid">
          <div className="front__intro">
            <h1>Understand halal investing before you invest.</h1>
            <p className="front__lede">
              Plain-language articles on Islamic finance, Shariah-compliant investing and financial wellbeing — written
              by {siteData.author.name} for investors in India.
            </p>
            <div className="front__actions">
              <Button to="/articles" data-track="home-browse-articles">Browse {articles.length ? `all ${articles.length}` : 'the'} articles <ArrowRight size={16} aria-hidden="true" /></Button>
              <Button to="/search" variant="quiet" data-track="home-search"><Search size={16} aria-hidden="true" /> Search a topic</Button>
            </div>
          </div>
          {status === 'loading' && <LoadingState label="Opening the latest entry…" />}
          {status === 'error' && <ErrorState description={error?.message} onRetry={reload} />}
          {status === 'success' && latest && <OpenedEntry article={latest} />}
        </Container>
      </section>

      {status === 'success' && earlier.length > 0 && (
        <section className="section">
          <Container>
            <div className="section-row">
              <SectionHeading title="Earlier entries" description="Newest first. Every article is numbered in the order it was published." />
              <Link className="text-link" to="/articles" data-track="home-all-entries">All entries <ArrowRight size={16} aria-hidden="true" /></Link>
            </div>
            <EntryLedger articles={earlier.slice(0, 6)} label="Earlier entries" />
          </Container>
        </section>
      )}

      <section className="section section--deep">
        <Container className="split">
          <SectionHeading title="Browse by topic" description="From the foundations of Islamic finance to screening stocks, gold and purification." />
          <CategoryIndex categories={topics} />
        </Container>
      </section>
    </>
  )
}
