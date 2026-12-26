import { ArrowUpRight } from 'lucide-react'
import { Reveal } from './ui.jsx'

/**
 * Live client projects, each shown as a browser window holding a screenshot
 * of the real site, with what was built underneath. The whole card links to
 * the live site so a visitor can check the work for themselves.
 */
export default function WorkShowcase({ items }) {
  return (
    <div className={`grid grid-cols-1 gap-8 lg:gap-10 ${items.length > 1 ? 'lg:grid-cols-2' : ''}`}>
      {items.map((p, i) => (
        <Reveal key={p.slug} delay={i * 0.08}>
          <a
            href={p.url}
            target="_blank"
            rel="noopener noreferrer"
            className="group block h-full overflow-hidden rounded-2xl border border-line bg-white transition-all duration-300 hover:-translate-y-1 hover:border-brand-200 hover:shadow-lift"
          >
            {/* browser chrome */}
            <div className="flex items-center gap-3 border-b border-line bg-mist px-4 py-2.5">
              <span className="flex gap-1.5" aria-hidden="true">
                <span className="h-2.5 w-2.5 rounded-full bg-ink-200" />
                <span className="h-2.5 w-2.5 rounded-full bg-ink-200" />
                <span className="h-2.5 w-2.5 rounded-full bg-ink-200" />
              </span>
              <span className="truncate rounded-full bg-white px-3 py-1 text-[0.75rem] text-ink-500">
                {p.domain}
              </span>
            </div>
            <div className="aspect-[1200/758] overflow-hidden bg-mist">
              <img
                src={p.image}
                alt={`Home page of ${p.domain}, built by Darsh Innovations`}
                width={1200}
                height={758}
                loading="lazy"
                className="h-full w-full object-cover object-top transition-transform duration-700 group-hover:scale-[1.03]"
              />
            </div>
            <div className="p-6 sm:p-7">
              <p className="eyebrow">
                {p.title} · {p.place}
              </p>
              <h3 className="mt-3 flex items-start justify-between gap-4 font-display text-[1.35rem] font-bold leading-snug tracking-[-0.015em] text-ink-900">
                {p.client}
                <ArrowUpRight
                  size={20}
                  className="mt-1 shrink-0 text-ink-400 transition-colors group-hover:text-brand-600"
                />
              </h3>
              <p className="mt-3 text-[0.92rem] leading-relaxed text-ink-500">{p.summary}</p>
              <ul className="mt-5 flex flex-wrap gap-2">
                {p.tags.map((t) => (
                  <li key={t} className="rounded-full border border-line px-3 py-1 text-[0.75rem] text-ink-600">
                    {t}
                  </li>
                ))}
              </ul>
              <p className="mt-5 text-[0.85rem] font-semibold text-brand-600">
                Visit the live site <span className="sr-only">(opens in a new tab)</span>
              </p>
            </div>
          </a>
        </Reveal>
      ))}
    </div>
  )
}
