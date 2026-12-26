import { Quote } from 'lucide-react'
import { Reveal, SectionHeading } from './ui.jsx'

/**
 * Client testimonials. Only real words from real clients, given with their
 * permission, go in `testimonials` (src/data.js). While that list is empty
 * the section renders nothing, so the page never shows a placeholder quote.
 */
/* "Dr. Navinkumar S. Mishra" -> "NM": first and last name, title dropped. */
function initials(name) {
  const words = name.replace(/^(Dr|Mr|Mrs|Ms)\.?\s+/i, '').split(/\s+/).filter(Boolean)
  return ((words[0]?.[0] ?? '') + (words.length > 1 ? words[words.length - 1][0] : '')).toUpperCase()
}

export default function Testimonials({ items, eyebrow = 'What clients say', lines = ['In their', 'own words.'], className = '' }) {
  if (!items?.length) return null

  return (
    <section className={`py-20 sm:py-28 ${className}`}>
      <div className="container-x">
        <SectionHeading eyebrow={eyebrow} lines={lines} className="mb-12" />
        <div className={`grid grid-cols-1 gap-6 ${items.length > 1 ? 'lg:grid-cols-2' : 'max-w-3xl'}`}>
          {items.map((t, i) => (
            <Reveal key={t.name} delay={i * 0.08}>
              <figure className="card flex h-full flex-col !p-7 sm:!p-9">
                <Quote size={28} className="text-brand-500" aria-hidden="true" />
                <blockquote className="mt-5 flex-1 font-display text-[1.15rem] leading-relaxed text-ink-800 sm:text-[1.25rem]">
                  “{t.quote}”
                </blockquote>
                <figcaption className="mt-7 flex items-center gap-4 border-t border-line pt-5">
                  <span
                    aria-hidden="true"
                    className="grid h-11 w-11 shrink-0 place-items-center rounded-full bg-brand-50 text-[0.85rem] font-bold text-brand-700"
                  >
                    {t.initials ?? initials(t.name)}
                  </span>
                  <span>
                    <span className="block text-[0.95rem] font-semibold text-ink-900">{t.name}</span>
                    <span className="block text-[0.82rem] text-ink-500">
                      {t.role}
                      {t.company ? `, ${t.company}` : ''}
                    </span>
                    {t.url && (
                      <a
                        href={t.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="mt-0.5 inline-block text-[0.8rem] font-medium text-brand-600 hover:underline"
                      >
                        {t.url.replace(/^https?:\/\/(www\.)?/, '').replace(/\/$/, '')}
                      </a>
                    )}
                  </span>
                </figcaption>
              </figure>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
