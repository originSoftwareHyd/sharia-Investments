import { Check, Copy, Facebook, Linkedin, MessageCircle } from 'lucide-react'
import { useState } from 'react'

export function ShareArticle({ title }) {
  const [copied, setCopied] = useState(false)
  const shareUrl = typeof window !== 'undefined' ? window.location.href : ''
  const whatsappText = encodeURIComponent(`${title} ${shareUrl}`)

  async function copyLink() {
    try {
      await navigator.clipboard.writeText(shareUrl)
      setCopied(true)
      window.setTimeout(() => setCopied(false), 1800)
    } catch {
      setCopied(false)
    }
  }

  return (
    <div className="share">
      <span className="share__label">Share this entry</span>
      <div className="share__buttons">
        <a className="share-button" href={`https://wa.me/?text=${whatsappText}`} target="_blank" rel="noreferrer" aria-label={`Share ${title} on WhatsApp`} data-track="share-whatsapp"><MessageCircle size={17} aria-hidden="true" /></a>
        <a className="share-button" href={`https://www.linkedin.com/sharing/share-offsite/?url=${encodeURIComponent(shareUrl)}`} target="_blank" rel="noreferrer" aria-label={`Share ${title} on LinkedIn`} data-track="share-linkedin"><Linkedin size={17} aria-hidden="true" /></a>
        <a className="share-button" href={`https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(shareUrl)}`} target="_blank" rel="noreferrer" aria-label={`Share ${title} on Facebook`} data-track="share-facebook"><Facebook size={17} aria-hidden="true" /></a>
        <button type="button" className="share-button" onClick={copyLink} aria-label="Copy article link" data-track="share-copy">{copied ? <Check size={17} aria-hidden="true" /> : <Copy size={17} aria-hidden="true" />}</button>
      </div>
      <span className="share__status" role="status">{copied ? 'Link copied' : ''}</span>
    </div>
  )
}
