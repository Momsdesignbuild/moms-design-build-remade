'use client'

import { useState } from 'react'
import LightboxGallery, { type GalleryImage } from './LightboxGallery'

/**
 * Interior / Exterior switch for finished-photo galleries (Summer, 12/18).
 * Each group is a label + its photos from Sanity (description images that
 * share a galleryGroup). Buttons switch which group shows; each group renders
 * as the standard TA-DA masonry (2 columns, same lightbox).
 */
export default function GalleryToggle({
  groups,
  title,
}: {
  groups: Array<{ label: string; images: GalleryImage[] }>
  title: string
}) {
  const [active, setActive] = useState(0)
  const total = groups.reduce((n, g) => n + g.images.length, 0)
  const offset = groups.slice(0, active).reduce((n, g) => n + g.images.length, 0)

  return (
    <div className="my-10">
      <div role="tablist" className="flex flex-col sm:flex-row justify-center items-stretch gap-3 max-w-4xl mx-auto mb-10 px-4 md:px-0">
        {groups.map((g, i) => (
          <button
            key={i}
            type="button"
            role="tab"
            aria-selected={active === i}
            onClick={() => setActive(i)}
            className={`flex-1 border border-ink px-6 py-4 text-[20px] font-[400] tracking-[0.2em] uppercase leading-snug transition-colors duration-300 ${
              active === i ? 'bg-ink text-white' : 'bg-white text-ink hover:bg-ink/5'
            }`}
          >
            {g.label}
          </button>
        ))}
      </div>
      <div role="tabpanel">
        <LightboxGallery
          key={active}
          images={groups[active].images}
          title={title}
          offset={offset}
          total={total}
        />
      </div>
    </div>
  )
}
