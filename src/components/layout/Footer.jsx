import { ArrowRight, Mail } from 'lucide-react'
import { Link } from 'react-router-dom'
import { appConfig } from '../../config/appConfig'
import { categories } from '../../data/content'
import { siteData } from '../../data/siteData'
import { useGmail } from '../../hooks/useGmail'
import { BrandMark } from './BrandMark'

export function Footer() {
  const openContact = useGmail()
  return (
    <footer className="site-footer">
      <div className="container">
        <div className="footer-ask">
          <div>
            <h2>Have a question about halal investing?</h2>
            <p>Ask about an article, suggest a topic or send a correction — every message is read.</p>
          </div>
          <div className="footer-ask__actions">
            <Link className="button button--light" to="/contact" data-track="footer-contact">Write to us <ArrowRight size={16} aria-hidden="true" /></Link>
            <button type="button" className="footer-email" onClick={openContact} data-track="footer-email"><Mail size={16} aria-hidden="true" /> {appConfig.contactEmail}</button>
          </div>
        </div>

        <div className="footer-grid">
          <div className="footer-brand">
            <Link className="brand-lockup" to="/" aria-label="Shariah Investments home">
              <BrandMark footer />
              <span className="brand-wordmark"><strong>{siteData.brand.name}</strong><small>{siteData.brand.descriptor}</small></span>
            </Link>
          </div>
          <nav className="footer-col" aria-label="Footer">
            <h3>Read</h3>
            <Link to="/articles">Articles</Link>
            <Link to="/categories">Categories</Link>
            <Link to="/archives">Archives</Link>
            <Link to="/search">Search</Link>
          </nav>
          <nav className="footer-col" aria-label="Categories">
            <h3>Topics</h3>
            {categories.map((category) => <Link key={category.slug} to={`/category/${category.slug}`}>{category.name}</Link>)}
          </nav>
          <nav className="footer-col" aria-label="About">
            <h3>Publication</h3>
            <Link to="/about">About</Link>
            <Link to="/contact">Contact</Link>
          </nav>
        </div>

        <div className="footer-bottom">
          <span>© {new Date().getFullYear()} {siteData.brand.name}</span>
          <p>{siteData.disclaimer}</p>
        </div>
      </div>
    </footer>
  )
}
