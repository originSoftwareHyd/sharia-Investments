import { ArrowUpRight, Mail } from 'lucide-react'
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
        <div className="footer-top">
          <div className="footer-brand">
            <Link className="brand-lockup brand-lockup--footer" to="/">
              <BrandMark footer />
              <span className="brand-wordmark"><strong>{siteData.brand.name}</strong><small>{siteData.brand.descriptor}</small></span>
            </Link>
            <p>Plain-language articles on Islamic finance, Shariah-compliant investing and financial wellbeing.</p>
            <button type="button" className="footer-email" onClick={openContact}><Mail size={16} /> {appConfig.contactEmail}</button>
          </div>

          <div className="footer-col">
            <h3>Explore</h3>
            <Link to="/articles">Articles</Link>
            <Link to="/categories">Categories</Link>
            <Link to="/archives">Archives</Link>
            <Link to="/about">About</Link>
            <Link to="/contact">Contact</Link>
          </div>

          <div className="footer-col">
            <h3>Categories</h3>
            {categories.map((category) => <Link key={category.slug} to={`/category/${category.slug}`}>{category.name}</Link>)}
          </div>

          <div className="footer-col footer-source">
            <span className="eyebrow">Get in touch</span>
            <h3>Have a question?</h3>
            <p>Ask about an article, suggest a topic or send a correction — we read every message.</p>
            <Link className="footer-arrow-link" to="/contact">Contact us <ArrowUpRight size={16} /></Link>
          </div>
        </div>

        <div className="footer-bottom">
          <span>© {new Date().getFullYear()} {siteData.brand.name}</span>
          <p>{siteData.disclaimer}</p>
        </div>
      </div>
    </footer>
  )
}
