import { useState } from 'react'
import { Stamp } from './Stamp'

/** A cover image set like the photo pasted into a passbook, stamped across one corner. */
export function CoverPhoto({ article, priority = false }) {
  const [failed, setFailed] = useState(false)
  if (!article.image?.src || failed) return null
  return (
    <figure className="cover-photo">
      <img
        src={article.image.src}
        alt=""
        width="640"
        height="480"
        loading={priority ? 'eager' : 'lazy'}
        decoding="async"
        onError={() => setFailed(true)}
      />
      <Stamp className="cover-photo__stamp" tone="seal" tilt={-8} aria-hidden="true">Shariah Investments</Stamp>
    </figure>
  )
}
