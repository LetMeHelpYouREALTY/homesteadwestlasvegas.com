'use client'

import type { ReactNode } from 'react'

type CalendlyEvent = 'buyer-consultation-30-min' | 'listing-consultation'

type CalendlyLinkProps = {
  /** Buyer-angle default for this site; use listing-consultation on seller paths. */
  event?: CalendlyEvent
  utmContent?: string
  className?: string
  children?: ReactNode
}

const DOMAIN = 'homesteadwestlasvegas.com'

function buildCalendlyUrl(event: CalendlyEvent, utmContent: string): string {
  const params = new URLSearchParams({
    utm_source: DOMAIN,
    utm_medium: 'website',
    utm_content: utmContent,
  })
  return `https://calendly.com/drjanduffy/${event}?${params.toString()}`
}

/**
 * Plain Calendly link (preferred over embeds when CSP may block frames).
 * Nav / footer / mobile default to the buyer consultation event.
 */
export default function CalendlyLink({
  event = 'buyer-consultation-30-min',
  utmContent = 'sitewide',
  className = 'inline-block bg-blue-600 hover:bg-blue-700 text-white px-6 py-3 rounded-lg font-semibold transition-colors duration-75 will-change-[background-color]',
  children = 'Have a Question? Talk to a New Construction Homes Specialist',
}: CalendlyLinkProps) {
  const href = buildCalendlyUrl(event, utmContent)

  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className={className}
    >
      {children}
      <span className="sr-only"> (opens Calendly in a new tab)</span>
    </a>
  )
}
