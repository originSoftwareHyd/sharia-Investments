import { useEffect, useRef } from 'react'
import { NavLink } from 'react-router-dom'
import { siteData } from '../../data/siteData'

export function MobileMenu({ open, onClose }) {
  const firstLinkRef = useRef(null)
  useEffect(() => {
    if (!open) return undefined
    const onKeyDown = (event) => { if (event.key === 'Escape') onClose() }
    document.addEventListener('keydown', onKeyDown)
    window.requestAnimationFrame(() => firstLinkRef.current?.focus())
    return () => document.removeEventListener('keydown', onKeyDown)
  }, [open, onClose])

  if (!open) return null
  return (
    <div className="mobile-menu" role="dialog" aria-modal="true" aria-label="Menu">
      <nav className="container mobile-menu__nav" aria-label="Mobile primary">
        {[...siteData.navigation, { label: 'Search', to: '/search' }].map((item, index) => (
          <NavLink key={item.to} ref={index === 0 ? firstLinkRef : undefined} to={item.to} end={item.to === '/'} onClick={onClose}>
            {item.label}
          </NavLink>
        ))}
      </nav>
    </div>
  )
}
