import { ArrowUpRight, BookOpen, Mail } from 'lucide-react'
import { Container } from '../components/common/Container'
import { SectionHeading } from '../components/common/SectionHeading'
import { Button } from '../components/common/Button'
import { appConfig } from '../config/appConfig'
import { articles, archivePeriods, categories } from '../data/content'
import { siteData } from '../data/siteData'
import { useDocumentTitle } from '../hooks/useDocumentTitle'

export function AboutPage() {
  useDocumentTitle('About')
  const authors = new Set(articles.map((a) => a.author)).size || 1
  return (
    <section className="section page-section">
      <Container>
        <div className="about-hero-grid">
          <div>
            <span className="eyebrow">About</span>
            <h1>About Shariah Investments.</h1>
          </div>
          <p>Shariah Investments is an educational publication on Islamic finance, Shariah-compliant investing and financial wellbeing. Its articles explain the principles behind halal investing — such as avoiding riba (interest) and excessive uncertainty — and how investors can apply them in practice.</p>
        </div>

        <div className="fact-grid">
          <div className="fact-card"><span className="eyebrow">01</span><strong>{articles.length}</strong><span>{articles.length === 1 ? 'article' : 'articles'}</span></div>
          <div className="fact-card"><span className="eyebrow">02</span><strong>{categories.length}</strong><span>categories</span></div>
          <div className="fact-card"><span className="eyebrow">03</span><strong>{archivePeriods.length}</strong><span>archive {archivePeriods.length === 1 ? 'month' : 'months'}</span></div>
          <div className="fact-card"><span className="eyebrow">04</span><strong>{authors}</strong><span>{authors === 1 ? 'author' : 'authors'}</span></div>
        </div>

        <div className="about-source-block">
          <div>
            <SectionHeading eyebrow="At a glance" title="What you'll find here" description={siteData.disclaimer} />
          </div>
          <div className="about-source-list">
            <div><BookOpen size={19} /><span>Author</span><strong>{siteData.author.name}</strong></div>
            <div><BookOpen size={19} /><span>Topics</span><strong>{categories.map((c) => c.name).join(' · ')}</strong></div>
            <div><Mail size={19} /><span>Contact</span><strong>{appConfig.contactEmail}</strong></div>
          </div>
        </div>

        <div className="about-actions"><Button to="/articles">Read the articles <ArrowUpRight size={17} /></Button><Button to="/contact" variant="secondary">Contact us <Mail size={16} /></Button></div>
      </Container>
    </section>
  )
}
