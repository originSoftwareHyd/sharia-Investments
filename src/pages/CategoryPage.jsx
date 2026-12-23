import { ArrowLeft } from 'lucide-react'
import { Link, useParams } from 'react-router-dom'
import { useEffect, useState } from 'react'
import { Container } from '../components/common/Container'
import { SectionHeading } from '../components/common/SectionHeading'
import { EmptyState } from '../components/common/EmptyState'
import { ErrorState } from '../components/common/ErrorState'
import { LoadingState } from '../components/common/LoadingState'
import { EntryLedger } from '../components/ledger/EntryLedger'
import { CategoryIndex } from '../components/ledger/CategoryIndex'
import { categories } from '../data/content'
import { withCounts } from '../utils/entries'
import { useArticles } from '../hooks/useArticles'
import { categoryService } from '../services/categoryService'
import { useDocumentTitle } from '../hooks/useDocumentTitle'

export function CategoryPage() {
  const { slug } = useParams()
  const [category, setCategory] = useState(undefined)
  useEffect(() => {
    let active = true
    setCategory(undefined)
    categoryService.getBySlug(slug).then((result) => { if (active) setCategory(result) }).catch(() => { if (active) setCategory(null) })
    return () => { active = false }
  }, [slug])
  useDocumentTitle(category?.name || 'Category')
  const { articles, status, error, reload } = useArticles({ categorySlug: slug })
  const others = withCounts(categories).filter((item) => item.slug !== slug && item.count > 0)

  if (category === undefined) return <section className="page"><Container><LoadingState label="Loading category…" /></Container></section>
  if (!category) return <section className="page"><Container><ErrorState title="Category not found" description="This category does not exist. Browse all categories instead." /></Container></section>

  return (
    <section className="page">
      <Container>
        <Link className="back-link" to="/categories"><ArrowLeft size={16} aria-hidden="true" /> All categories</Link>
        <SectionHeading
          as="h1"
          title={category.name}
          description={[category.description, status === 'success' ? `${articles.length} ${articles.length === 1 ? 'entry' : 'entries'}.` : ''].filter(Boolean).join(' ')}
        />
        {status === 'loading' && <LoadingState />}
        {status === 'error' && <ErrorState description={error?.message} onRetry={reload} />}
        {status === 'success' && (articles.length
          ? <EntryLedger articles={articles} label={`${category.name} articles`} headingLevel={2} />
          : <EmptyState title="Nothing filed here yet" description="New articles on this topic will appear here as soon as they are published." />)}
        {others.length > 0 && (
          <div className="also">
            <h2 className="also__title">Other topics</h2>
            <CategoryIndex categories={others} descriptions={false} />
          </div>
        )}
      </Container>
    </section>
  )
}
