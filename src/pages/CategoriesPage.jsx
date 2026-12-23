import { ArrowRight } from 'lucide-react'
import { Link } from 'react-router-dom'
import { Container } from '../components/common/Container'
import { SectionHeading } from '../components/common/SectionHeading'
import { CategoryIndex } from '../components/ledger/CategoryIndex'
import { categories } from '../data/content'
import { withCounts } from '../utils/entries'
import { useDocumentTitle } from '../hooks/useDocumentTitle'

export function CategoriesPage() {
  useDocumentTitle('Categories')
  return (
    <section className="page">
      <Container className="narrow">
        <SectionHeading as="h1" title="Categories" description="Every topic, with the number of articles filed under it.">
          <Link className="text-link" to="/archives">Browse by date instead <ArrowRight size={16} aria-hidden="true" /></Link>
        </SectionHeading>
        <CategoryIndex categories={withCounts(categories)} />
      </Container>
    </section>
  )
}
