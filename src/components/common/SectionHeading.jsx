// Headings carry their own weight — no eyebrow labels. `eyebrow` is accepted and ignored for older callers.
export function SectionHeading({ title, description, as: Tag = 'h2', id, children }) {
  return (
    <div className="section-heading">
      <Tag id={id}>{title}</Tag>
      {description && <p>{description}</p>}
      {children}
    </div>
  )
}
