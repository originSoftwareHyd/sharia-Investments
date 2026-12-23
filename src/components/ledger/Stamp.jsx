// A rubber stamp in violet ink: categories, the READ mark, page states.
export function Stamp({ children, as: Tag = 'span', tone = 'ink', size = 'sm', tilt = -2, className = '', ...props }) {
  return (
    <Tag className={`stamp stamp--${tone} stamp--${size} ${className}`.trim()} style={{ '--tilt': `${tilt}deg` }} {...props}>
      <span className="stamp__face">{children}</span>
    </Tag>
  )
}
