'use client'

import { useRef, useState, type KeyboardEvent } from 'react'
import Link from 'next/link'
import { AnimatePresence, motion } from 'framer-motion'
import LightboxGallery, { type GalleryImage } from './LightboxGallery'

/**
 * Interior / Exterior slider for finished-photo galleries (Summer, 12/18).
 * Each group is a label + its photos from Sanity (description images that
 * follow its section header). A label like "The Exterior: Backyard & Poolhouse"
 * splits at the colon: the short name rides in the sliding pill, the rest
 * fades in underneath as the room list. Inside each side, its own parts in
 * Sanity order: a "Before" set as an even 2-up grid (every photo horizontal),
 * then the TA-DA! divider and the finished photos as the standard masonry,
 * and a closing "Designed by <name> of <firm>" line credits that side: the
 * name links to the designer's team page, the firm links home.
 */
function splitLabel(label: string) {
  const at = label.indexOf(':')
  const head = at > 0 ? label.slice(0, at).trim() : label.trim()
  const detail = at > 0 ? label.slice(at + 1).trim() : ''
  // "The Exterior" → "Exterior": the pill stays short enough for one line on a phone
  return { name: head.replace(/^the\s+/i, ''), detail }
}

export default function GalleryToggle({
  groups,
  title,
  designerSlugs = {},
}: {
  groups: Array<{ label: string; parts: Array<{ label?: string; images: GalleryImage[] }> }>
  title: string
  /** designer name → /team/<slug>/ (same map as the page-level credit) */
  designerSlugs?: Record<string, string>
}) {
  const [active, setActive] = useState(0)
  const tabs = useRef<Array<HTMLButtonElement | null>>([])
  const n = groups.length
  const count = (g: (typeof groups)[number]) => g.parts.reduce((s, p) => s + p.images.length, 0)
  const total = groups.reduce((sum, g) => sum + count(g), 0)
  const offset = groups.slice(0, active).reduce((sum, g) => sum + count(g), 0)
  const TADA = /^ta[\s-]?da/i
  // "Designed by Heather Sweeney of Mom's Design Build" → lead, name, joiner, firm
  const CREDIT = /^(designed by\s+)(.+?)(\s+of\s+)(.+)$/i
  const linkCls = 'text-brand underline decoration-brand/30 underline-offset-4 hover:decoration-brand transition-colors' // ui-label: CSS classes, not words
  const parts = groups.map((g) => splitLabel(g.label))

  const go = (i: number) => {
    const next = (i + n) % n
    setActive(next)
    tabs.current[next]?.focus()
  }
  const onKey = (e: KeyboardEvent) => {
    if (e.key === 'ArrowRight') { e.preventDefault(); go(active + 1) }
    if (e.key === 'ArrowLeft') { e.preventDefault(); go(active - 1) }
  }

  return (
    <div className="my-12">
      <div className="flex flex-col items-center px-4 md:px-0">
        <div
          role="tablist"
          aria-label={title}
          onKeyDown={onKey}
          className="relative grid w-full max-w-[520px] rounded-full border border-ink/10 bg-[#f7f4ef] p-1.5"
          style={{ gridTemplateColumns: `repeat(${n}, minmax(0, 1fr))` }}
        >
          {/* the sliding pill: one segment wide, glides under the chosen name */}
          <motion.span
            aria-hidden="true"
            className="absolute top-1.5 bottom-1.5 left-1.5 rounded-full bg-ink shadow-[0_8px_20px_-10px_rgba(0,0,0,0.55)]"
            style={{ width: `calc((100% - 0.75rem) / ${n})` }}
            initial={false}
            animate={{ x: `${active * 100}%` }}
            transition={{ type: 'spring', stiffness: 320, damping: 32 }}
          />
          {groups.map((g, i) => (
            <button
              key={i}
              ref={(el) => { tabs.current[i] = el }}
              type="button"
              role="tab"
              id={`gt-tab-${i}`}
              aria-selected={active === i}
              aria-controls="gt-panel"
              aria-label={g.label}
              tabIndex={active === i ? 0 : -1}
              onClick={() => setActive(i)}
              className={`relative z-10 rounded-full px-4 py-3 text-[20px] font-[400] uppercase tracking-[0.24em] whitespace-nowrap transition-colors duration-500 focus:outline-none focus-visible:ring-2 focus-visible:ring-ink/30 ${
                active === i ? 'text-white' : 'text-ink/50 hover:text-ink'
              }`}
            >
              {parts[i].name}
            </button>
          ))}
        </div>

        {/* what's in this set — fades in as the pill lands */}
        <div className="mt-5 min-h-[32px] max-w-[640px] text-center">
          <AnimatePresence mode="wait" initial={false}>
            {parts[active].detail && (
              <motion.p
                key={active}
                initial={{ opacity: 0, y: 6 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -6 }}
                transition={{ duration: 0.35, ease: 'easeOut' }}
                className="text-[20px] font-[300] tracking-[0.16em] uppercase text-brand-mid leading-relaxed"
              >
                {parts[active].detail}
              </motion.p>
            )}
          </AnimatePresence>
        </div>
      </div>

      <AnimatePresence mode="wait" initial={false}>
        <motion.div
          key={active}
          id="gt-panel"
          role="tabpanel"
          aria-labelledby={`gt-tab-${active}`}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.4, ease: 'easeOut' }}
          className="mt-6"
        >
          {groups[active].parts.map((part, pi) => {
            const before = groups[active].parts.slice(0, pi).reduce((s, p) => s + p.images.length, 0)
            const tada = TADA.test(part.label ?? '')
            const credit = !part.images.length ? (part.label ?? '').match(CREDIT) : null
            if (credit) {
              const [, lead, name, joiner, firm] = credit
              const slug = designerSlugs[name.trim()]
              return (
                <p key={pi} className="mt-12 text-center text-[20px] font-[300] tracking-[0.22em] uppercase text-brand-mid">
                  {lead}
                  {slug ? <Link href={`/team/${slug}/`} className={linkCls}>{name}</Link> : name}
                  {joiner}
                  <Link href="/" className={linkCls}>{firm}</Link>
                </p>
              )
            }
            return (
              <div key={pi} className={pi ? 'mt-14' : ''}>
                {part.label && (tada ? (
                  <div className="mb-10 flex items-center justify-center gap-6">
                    <div className="h-px flex-1 bg-ink/10" />
                    <p className="text-[24px] md:text-[30px] font-[300] tracking-[0.4em] uppercase text-ink">
                      {part.label}
                    </p>
                    <div className="h-px flex-1 bg-ink/10" />
                  </div>
                ) : (
                  <p className="mb-6 text-center text-[20px] font-[400] tracking-[0.28em] uppercase text-ink">
                    {part.label}
                  </p>
                ))}
                {part.images.length > 0 && (
                  <div className={tada ? '' : 'max-w-4xl mx-auto'}>
                    <LightboxGallery
                      rise
                      compact={!tada}
                      images={part.images}
                      title={title}
                      offset={offset + before}
                      total={total}
                    />
                  </div>
                )}
              </div>
            )
          })}
        </motion.div>
      </AnimatePresence>
    </div>
  )
}
