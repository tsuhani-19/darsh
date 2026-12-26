import { useEffect, useState } from 'react'
import { Link, NavLink, useLocation } from 'react-router-dom'
import { AnimatePresence, motion } from 'framer-motion'
import { Menu, X, Phone, Mail } from 'lucide-react'
import Logo from './Logo.jsx'
import { site, whatsappLink } from '../siteConfig.js'

const links = [
  { to: '/', label: 'Home' },
  { to: '/about', label: 'About' },
  { to: '/services', label: 'Services' },
  { to: '/websites-for-clinics', label: 'For clinics' },
  { to: '/blog', label: 'Blog' },
  { to: '/contact', label: 'Contact' },
]

/* A clicked link keeps focus, and `:focus-visible` turns the ring back on the
   moment the reader touches the keyboard again — so scrolling with the space
   bar after clicking "Services" drew a red box around it. Taking the default
   off mousedown means a pointer never focuses the link in the first place.
   Tab and Enter are untouched, so keyboard users still get the ring. */
const dropPointerFocus = (e) => e.preventDefault()

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)
  const { pathname } = useLocation()

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 16)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => setOpen(false), [pathname])

  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : ''
    if (open) document.body.dataset.menuOpen = ''
    else delete document.body.dataset.menuOpen
    return () => {
      document.body.style.overflow = ''
      delete document.body.dataset.menuOpen
    }
  }, [open])

  return (
    <>
      <header
        className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${
          scrolled ? 'border-b border-brand-500/20 bg-white/95 shadow-[0_1px_0_rgba(232,22,31,0.06),0_10px_30px_-24px_rgba(232,22,31,0.5)] backdrop-blur-md' : 'border-b border-transparent'
        }`}
      >
        <div className="container-x flex h-[4.75rem] items-center justify-between gap-6">
          <Logo className="h-9 sm:h-10" />

          <nav className="hidden items-center gap-8 md:flex">
            {links.map((l) => (
              <NavLink
                key={l.to}
                to={l.to}
                onMouseDown={dropPointerFocus}
                className="group relative py-1 text-sm font-medium"
              >
                {({ isActive }) => (
                  <>
                    <span className={isActive ? 'text-ink-900' : 'text-ink-500 transition-colors group-hover:text-ink-900'}>
                      {l.label}
                    </span>
                    {/* the rule wipes out from the left rather than fading, and
                        carries the logo's red-into-black sweep */}
                    <span
                      className={`bg-spectrum absolute -bottom-0.5 left-0 h-[2px] rounded-full transition-all duration-300 ${
                        isActive ? 'w-full' : 'w-0 group-hover:w-full'
                      }`}
                    />
                  </>
                )}
              </NavLink>
            ))}
          </nav>

          <div className="flex items-center gap-3">
            <a
              href={whatsappLink}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-dark hidden !px-5 !py-2.5 !text-[0.85rem] sm:inline-flex"
            >
              Start a project
            </a>
            <button
              onClick={() => setOpen((v) => !v)}
              aria-label={open ? 'Close menu' : 'Open menu'}
              aria-expanded={open}
              className="grid h-10 w-10 place-items-center rounded-full border border-line text-ink-800 transition-colors hover:border-brand-300 hover:text-brand-600 md:hidden"
            >
              {open ? <X size={19} /> : <Menu size={19} />}
            </button>
          </div>
        </div>
      </header>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
            className="fixed inset-0 z-40 w-screen max-w-full overflow-y-auto overscroll-contain bg-white pt-[4.5rem] md:hidden"
          >
            {/* `h-full` pinned the panel to the viewport and clipped anything
                past it, so on a short phone the two buttons under the links
                simply were not reachable. Min-height keeps the full-screen
                look; the overflow on the sheet above lets it scroll when the
                contents genuinely do not fit. */}
            <div className="container-x flex min-h-full flex-col pb-10 pt-6">
              {links.map((l, i) => (
                <motion.div
                  key={l.to}
                  initial={{ opacity: 0, y: 16 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.05 * i + 0.06, duration: 0.35 }}
                >
                  <NavLink
                    to={l.to}
                    onMouseDown={dropPointerFocus}
                    className={({ isActive }) =>
                      `flex items-center justify-between border-b border-line py-5 font-display text-2xl font-semibold tracking-tight ${
                        isActive ? 'text-brand-500' : 'text-ink-900'
                      }`
                    }
                  >
                    {l.label}
                    <span className="text-brand-400">→</span>
                  </NavLink>
                </motion.div>
              ))}
              <motion.div
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.3 }}
                className="mt-8 space-y-3"
              >
                <a
                  href={whatsappLink}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-primary w-full"
                >
                  Start a project
                </a>
                {site.phone ? (
                  <a href={site.phoneHref} className="btn-outline w-full">
                    <Phone size={15} /> Call us
                  </a>
                ) : (
                  <a href={`mailto:${site.email}`} className="btn-outline w-full">
                    <Mail size={15} /> Email us
                  </a>
                )}
              </motion.div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}
