// Embossed seal: the monogram inside a double ring, like a passbook's bank seal.
export function BrandMark({ footer = false }) {
  return (
    <svg className={`brand-mark ${footer ? 'brand-mark--footer' : ''}`} viewBox="0 0 48 48" aria-hidden="true" focusable="false">
      <circle cx="24" cy="24" r="22.5" fill="none" stroke="currentColor" strokeWidth="1.5" />
      <circle cx="24" cy="24" r="18.5" fill="none" stroke="currentColor" strokeWidth=".75" strokeDasharray="1.2 1.6" />
      <text x="24" y="29.2" textAnchor="middle" fontFamily="Schibsted Grotesk, sans-serif" fontWeight="800" fontSize="15" letterSpacing=".5" fill="currentColor">SI</text>
    </svg>
  )
}
