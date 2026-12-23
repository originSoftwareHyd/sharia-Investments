import { Link } from 'react-router-dom'
import { Container } from '../components/common/Container'
import { SectionHeading } from '../components/common/SectionHeading'
import { LoadingState } from '../components/common/LoadingState'
import { ErrorState } from '../components/common/ErrorState'
import { EmptyState } from '../components/common/EmptyState'
import { EntryLedger } from '../components/ledger/EntryLedger'
import { Stamp } from '../components/ledger/Stamp'
import { categories } from '../data/content'
import { withCounts } from '../utils/entries'
import { useArticles } from '../hooks/useArticles'
import { useDocumentTitle } from '../hooks/useDocumentTitle'

export function ArticlesPage() {
  useDocumentTitle('Articles')
  const { articles, status, error, reload } = useArticles()
  const topics = withCounts(categories).filter((category) => category.count > 0)
  return (
    <section className="page">
      <Container>
        <SectionHeading as="h1" title="Articles" description={status === 'success' ? `${articles.length} ${articles.length === 1 ? 'entry' : 'entries'} on Islamic finance, halal investing and financial wellbeing, newest first.` : 'Articles on Islamic finance, halal investing and financial wellbeing.'}>
          {topics.length > 1 && (
            <nav className="topic-filter" aria-label="Filter by topic">
              <span>Filter by topic</span>
              {topics.map((topic) => (
                <Link key={topic.slug} className="stamp-link" to={`/category/${topic.slug}`}><Stamp tilt={0}>{topic.name} · {topic.count}</Stamp></Link>
              ))}
            </nav>
          )}
        </SectionHeading>
        {status === 'loading' && <LoadingState label="Loading articles…" />}
        {status === 'error' && <ErrorState description={error?.message} onRetry={reload} />}
        {status === 'success' && (articles.length ? <EntryLedger articles={articles} label="All articles" headingLevel={2} /> : <EmptyState />)}
      </Container>
    </section>
  )
}
