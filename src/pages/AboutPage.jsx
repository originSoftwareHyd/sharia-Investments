import { ArrowRight, Mail } from 'lucide-react'
import { Container } from '../components/common/Container'
import { Button } from '../components/common/Button'
import { appConfig } from '../config/appConfig'
import { articles, categories } from '../data/content'
import { siteData } from '../data/siteData'
import { firstEntryDate } from '../utils/entries'
import { archiveLabel } from '../utils/formatDate'
import { useDocumentTitle } from '../hooks/useDocumentTitle'

export function AboutPage() {
  useDocumentTitle('About')
  const since = firstEntryDate ? archiveLabel(...firstEntryDate.split('-').slice(0, 2).map(Number)) : null
  return (
    <section className="page">
      <Container className="about">
        <div className="about__intro">
          <h1>About Shariah Investments</h1>
          <p className="about__lede">
            Shariah Investments is an educational publication on Islamic finance, Shariah-compliant investing and financial
            wellbeing. Its articles explain the principles behind halal investing — such as avoiding riba (interest) and
            excessive uncertainty — and how investors can apply them in practice.
          </p>
          <p>{siteData.disclaimer}</p>
          <div className="about__actions">
            <Button to="/articles" data-track="about-articles">Read the articles <ArrowRight size={16} aria-hidden="true" /></Button>
            <Button to="/contact" variant="quiet" data-track="about-contact"><Mail size={16} aria-hidden="true" /> Contact</Button>
          </div>
        </div>

        <section className="particulars" aria-labelledby="particulars-title">
          <h2 id="particulars-title">Particulars</h2>
          <dl>
            <div><dt>Publication</dt><dd>{siteData.brand.name}</dd></div>
            <div><dt>Author</dt><dd>{siteData.author.name}</dd></div>
            <div><dt>Entries</dt><dd>{articles.length} articles{since ? `, published since ${since}` : ''}</dd></div>
            <div><dt>Topics</dt><dd>{categories.map((category) => category.name).join(' · ')}</dd></div>
            <div><dt>Contact</dt><dd><a href={`mailto:${appConfig.contactEmail}`}>{appConfig.contactEmail}</a></dd></div>
          </dl>
        </section>
      </Container>
    </section>
  )
}
