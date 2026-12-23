import { Stamp } from '../ledger/Stamp'

export function EmptyState({ title = 'No entries yet', description = 'Nothing has been published here yet.' }) {
  return (
    <div className="state-panel">
      <Stamp tone="muted" size="md" tilt={-3}>No entries</Stamp>
      <h3>{title}</h3>
      <p>{description}</p>
    </div>
  )
}
