import { Link } from 'react-router-dom'
import { Container } from '../components/common/Container'
import { SectionHeading } from '../components/common/SectionHeading'
import { EntryLedger } from '../components/ledger/EntryLedger'
import { archivePeriods, articles } from '../data/content'
import { useDocumentTitle } from '../hooks/useDocumentTitle'

export function ArchivesPage() {
  useDocumentTitle('Archives')
  return (
    <section className="page">
      <Container>
        <SectionHeading as="h1" title="Archives" description="Every article by the month it was published, newest first." />
        <div className="archive-months">
          {archivePeriods.map((period) => {
            const prefix = `${period.year}-${String(period.month).padStart(2, '0')}`
            const items = articles.filter((article) => article.date.startsWith(prefix))
            return (
              <section key={prefix} className="archive-month" aria-labelledby={`month-${prefix}`}>
                <h2 id={`month-${prefix}`} className="archive-month__title">
                  <Link to={`/archives/${period.year}/${period.month}`}>{period.label}</Link>
                  <span>{period.count} {period.count === 1 ? 'entry' : 'entries'}</span>
                </h2>
                <EntryLedger articles={items} label={period.label} excerpts={false} />
              </section>
            )
          })}
        </div>
      </Container>
    </section>
  )
}
