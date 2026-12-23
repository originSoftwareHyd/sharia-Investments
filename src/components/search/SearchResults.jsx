import { EntryLedger } from '../ledger/EntryLedger'
import { EmptyState } from '../common/EmptyState'

export function SearchResults({ results, query }) {
  if (!query) return null
  if (!results.length) {
    return <EmptyState title={`Nothing matches “${query}”`} description="Try a broader word, such as gold, stocks, riba or wellbeing — or browse by category." />
  }
  return <EntryLedger articles={results} label={`Search results for ${query}`} />
}
