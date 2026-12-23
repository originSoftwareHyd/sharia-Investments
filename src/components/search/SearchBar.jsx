import { Search, X } from 'lucide-react'

export function SearchBar({ value, onChange, onClear, autoFocus = false }) {
  return (
    <div className="search-field">
      <Search size={22} aria-hidden="true" />
      <input type="search" value={value} onChange={(event) => onChange(event.target.value)} placeholder="Gold, riba, stock screening…" aria-label="Search articles" autoFocus={autoFocus} />
      {value && <button type="button" className="icon-button icon-button--quiet" onClick={onClear} aria-label="Clear search"><X size={18} aria-hidden="true" /></button>}
    </div>
  )
}
