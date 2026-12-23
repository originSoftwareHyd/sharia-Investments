import { useSearchParams } from 'react-router-dom'
import { Container } from '../components/common/Container'
import { SectionHeading } from '../components/common/SectionHeading'
import { SearchBar } from '../components/search/SearchBar'
import { SearchResults } from '../components/search/SearchResults'
import { LoadingState } from '../components/common/LoadingState'
import { ErrorState } from '../components/common/ErrorState'
import { CategoryIndex } from '../components/ledger/CategoryIndex'
import { categories } from '../data/content'
import { withCounts } from '../utils/entries'
import { useSearch } from '../hooks/useSearch'
import { useDocumentTitle } from '../hooks/useDocumentTitle'

export function SearchPage() {
  const [params, setParams] = useSearchParams()
  const query = params.get('q') || ''
  useDocumentTitle(query ? `Search: ${query}` : 'Search')
  const { results, status, error, reload } = useSearch(query)
  const setQuery = (next) => {
    const value = next.trimStart()
    if (value) setParams({ q: value }, { replace: true })
    else setParams({}, { replace: true })
  }
  return (
    <section className="page">
      <Container>
        <SectionHeading as="h1" title="Search the articles" description="Searches titles, topics, summaries and the full text of every article." />
        <SearchBar value={query} onChange={setQuery} onClear={() => setParams({})} autoFocus />
        <p className="search-count" aria-live="polite">
          {query && status === 'success' ? `${results.length} ${results.length === 1 ? 'entry matches' : 'entries match'} “${query}”` : ''}
        </p>
        {status === 'loading' && <LoadingState label="Searching…" />}
        {status === 'error' && <ErrorState title="Search failed" description={error?.message || 'Please try again.'} onRetry={reload} />}
        {status !== 'loading' && status !== 'error' && <SearchResults results={results} query={query} />}
        {!query && (
          <div className="also">
            <h2 className="also__title">Or browse a topic</h2>
            <CategoryIndex categories={withCounts(categories)} descriptions={false} />
          </div>
        )}
      </Container>
    </section>
  )
}
