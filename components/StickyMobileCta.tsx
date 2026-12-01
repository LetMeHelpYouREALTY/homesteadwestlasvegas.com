import { PHONE_DISPLAY, PHONE_TEL_HREF } from '@/lib/site-contact'

const CALENDLY_BUYER =
  'https://calendly.com/drjanduffy/buyer-consultation-30-min?utm_source=homesteadwestlasvegas.com&utm_medium=website&utm_content=sticky-mobile'

/**
 * Always-visible mobile engagement bar: call + book consultation.
 * Hidden on md+ so desktop nav / hero CTAs stay primary.
 */
export default function StickyMobileCta() {
  return (
    <div
      className="fixed bottom-0 inset-x-0 z-50 md:hidden border-t border-[#d4af37]/40 bg-[#0f2439]/95 backdrop-blur-sm pb-[env(safe-area-inset-bottom)]"
      role="region"
      aria-label="Quick contact"
    >
      <div className="grid grid-cols-2 gap-2 p-3">
        <a
          href={PHONE_TEL_HREF}
          className="text-center rounded-lg bg-[#d4af37] text-[#1a365d] font-bold py-3 text-sm tracking-wide"
        >
          Call {PHONE_DISPLAY}
        </a>
        <a
          href={CALENDLY_BUYER}
          target="_blank"
          rel="noopener noreferrer"
          className="text-center rounded-lg bg-white text-[#1a365d] font-bold py-3 text-sm tracking-wide"
        >
          Book consultation
          <span className="sr-only"> (opens Calendly in a new tab)</span>
        </a>
      </div>
    </div>
  )
}
