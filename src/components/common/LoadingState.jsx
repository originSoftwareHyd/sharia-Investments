export function LoadingState({ label = 'Loading…' }) {
  return <div className="state-panel state-panel--loading" aria-live="polite"><span className="spinner" aria-hidden="true" />{label}</div>
}
