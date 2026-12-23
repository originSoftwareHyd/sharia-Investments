import { useEffect, useState } from 'react'
import { Link, NavLink, useLocation } from 'react-router-dom'
import { Menu, Search, X } from 'lucide-react'
import { MobileMenu } from './MobileMenu'
import { BrandMark } from './BrandMark'
import { siteData } from '../../data/siteData'

export function Header() {
  const [open, setOpen] = useState(false)
  const { pathname } = useLocation()

  useEffect(() => setOpen(false), [pathname])
  useEffect(() => {
    document.body.classList.toggle('no-scroll', open)
    return () => document.body.classList.remove('no-scroll')
  }, [open])

  return (
    <>
      <a className="skip-link" href="#main">Skip to content</a>
      <header className="masthead">
        <div className="container masthead__inner">
          <Link className="brand-lockup" to="/" aria-label="Shariah Investments home">
            <BrandMark />
            <span className="brand-wordmark">
              <strong>{siteData.brand.name}</strong>
              <small>{siteData.brand.descriptor}</small>
            </span>
          </Link>

          <nav className="masthead__nav" aria-label="Primary">
            {siteData.navigation.map((item) => (
              <NavLink key={item.to} to={item.to} end={item.to === '/'} className={({ isActive }) => isActive ? 'active' : undefined}>
                {item.label}
              </NavLink>
            ))}
          </nav>

          <div className="masthead__actions">
            <Link className="icon-button" to="/search" aria-label="Search articles"><Search size={18} aria-hidden="true" /></Link>
            <button className="icon-button masthead__toggle" type="button" onClick={() => setOpen((value) => !value)} aria-expanded={open} aria-controls="mobile-navigation" aria-label={open ? 'Close menu' : 'Open menu'}>
              {open ? <X size={20} aria-hidden="true" /> : <Menu size={20} aria-hidden="true" />}
            </button>
          </div>
        </div>
      </header>
      <div id="mobile-navigation"><MobileMenu open={open} onClose={() => setOpen(false)} /></div>
    </>
  )
}
