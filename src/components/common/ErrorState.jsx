import { Stamp } from '../ledger/Stamp'

export function ErrorState({ title = 'Something went wrong', description = 'Please try again.', onRetry }) {
  return (
    <div className="state-panel state-panel--error" role="alert">
      <Stamp tone="error" size="md" tilt={-3}>Not processed</Stamp>
      <h3>{title}</h3>
      <p>{description}</p>
      {onRetry && <button type="button" className="button button--quiet" onClick={onRetry}>Try again</button>}
    </div>
  )
}
