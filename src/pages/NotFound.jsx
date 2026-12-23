import { ArrowRight } from 'lucide-react'
import { Link } from 'react-router-dom'
import { Container } from '../components/common/Container'
import { Stamp } from '../components/ledger/Stamp'
import { useDocumentTitle } from '../hooks/useDocumentTitle'

export function NotFound() {
  useDocumentTitle('Page not found')
  return (
    <section className="page">
      <Container>
        <div className="not-found">
          <Stamp tone="error" size="lg" tilt={-6} className="stamp--land">Entry not found · 404</Stamp>
          <h1>This page isn’t in the ledger.</h1>
          <p>The address may be mistyped, or the article may have moved. Older WordPress links redirect automatically.</p>
          <div className="not-found__actions">
            <Link to="/articles" className="button" data-track="404-articles">All articles <ArrowRight size={16} aria-hidden="true" /></Link>
            <Link to="/search" className="button button--quiet" data-track="404-search">Search</Link>
            <Link to="/" className="text-link">Home</Link>
          </div>
        </div>
      </Container>
    </section>
  )
}
