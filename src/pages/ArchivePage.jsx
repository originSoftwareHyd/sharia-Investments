import { ArrowLeft } from 'lucide-react'
import { Link, useParams } from 'react-router-dom'
import { Container } from '../components/common/Container'
import { SectionHeading } from '../components/common/SectionHeading'
import { EmptyState } from '../components/common/EmptyState'
import { ErrorState } from '../components/common/ErrorState'
import { LoadingState } from '../components/common/LoadingState'
import { EntryLedger } from '../components/ledger/EntryLedger'
import { useArticles } from '../hooks/useArticles'
import { archiveLabel } from '../utils/formatDate'
import { useDocumentTitle } from '../hooks/useDocumentTitle'

export function ArchivePage() {
  const { year, month } = useParams()
  const numericMonth = Number(month)
  const numericYear = Number(year)
  const valid = Number.isInteger(numericYear) && Number.isInteger(numericMonth) && numericMonth >= 1 && numericMonth <= 12
  useDocumentTitle(valid ? archiveLabel(numericYear, numericMonth) : 'Archive')
  const { articles, status, error, reload } = useArticles({ archive: valid ? { year: numericYear, month: numericMonth } : undefined })
  if (!valid) return <section className="page"><Container><ErrorState title="Invalid archive" description="The archive address is not valid." /></Container></section>
  return (
    <section className="page">
      <Container>
        <Link className="back-link" to="/archives"><ArrowLeft size={16} aria-hidden="true" /> All months</Link>
        <SectionHeading as="h1" title={archiveLabel(numericYear, numericMonth)} description={status === 'success' ? `${articles.length} ${articles.length === 1 ? 'entry' : 'entries'} published this month.` : ''} />
        {status === 'loading' && <LoadingState />}
        {status === 'error' && <ErrorState description={error?.message} onRetry={reload} />}
        {status === 'success' && (articles.length ? <EntryLedger articles={articles} label={archiveLabel(numericYear, numericMonth)} headingLevel={2} /> : <EmptyState title="No articles this month" />)}
      </Container>
    </section>
  )
}
