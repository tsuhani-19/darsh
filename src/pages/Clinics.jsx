import { ArrowRight, Check, Languages, MapPin, MessageCircle, Phone, Search, Star } from 'lucide-react'

import PageTransition from '../components/PageTransition.jsx'
import PageHero from '../components/PageHero.jsx'
import WorkShowcase from '../components/WorkShowcase.jsx'
import Testimonials from '../components/Testimonials.jsx'
import { Reveal, SectionHeading } from '../components/ui.jsx'
import { projects, testimonials } from '../data.js'
import { img } from '../images.js'
import { site } from '../siteConfig.js'

/* ---------------------------------------------------------------------------
   The clinic package. Change the price or the list here and the whole page
   follows.
--------------------------------------------------------------------------- */
const PRICE = '₹12,999'
const DAYS = 14

const included = [
  '5-page website: home, about the doctor, treatments, gallery, contact',
  'WhatsApp “Book appointment” button on every page',
  'Click-to-call, clinic timings and Google Maps directions',
  'Rates and services page in Marathi, Hindi and English',
  'Google Business Profile set up or cleaned up',
  'Basic SEO for searches like “dentist in Virar”',
  'Domain and hosting for the first year',
  'You own the website, the domain and every account',
]

const problems = [
  {
    icon: Search,
    t: 'Patients search before they call',
    d: 'Most new patients look up “doctor near me” on Google. A clinic with no website, or one that is slow on a phone, loses them to the clinic above it.',
  },
  {
    icon: MessageCircle,
    t: 'Booking should take one tap',
    d: 'Patients would rather send a WhatsApp message than wait on hold. The site puts that button on every screen, with a message already typed.',
  },
  {
    icon: Star,
    t: 'Trust is built before the visit',
    d: 'Your qualifications, treatments, timings and clinic photos in one place answer the questions patients ask before they choose a doctor.',
  },
]

const steps = [
  { t: 'Day 1–2', d: 'A 20-minute call about your clinic, treatments and timings. You send photos and your logo if you have one.' },
  { t: 'Day 3–7', d: 'We design and build the site. You get a private link to see it on your own phone while it is being made.' },
  { t: 'Day 8–12', d: 'Your changes, the rates page in three languages, and your Google Business Profile.' },
  { t: `Day ${DAYS}`, d: 'The site goes live on your domain. We show you how to update timings and rates yourself.' },
]

const clinicWhatsapp = `https://wa.me/${site.whatsapp}?text=${encodeURIComponent(
  'Hi Darsh Innovations, I run a clinic and would like to know more about the clinic website package.',
)}`

export default function Clinics() {
  const clinicWork = projects.filter((p) => p.slug === 'rishabh-homeopathy')

  return (
    <PageTransition>
      <PageHero
        eyebrow="Websites for clinics"
        lines={['A clinic website', 'patients can book', 'from in one tap.']}
        subtitle={`For doctors, dentists, physiotherapists and homoeopaths in Vasai–Virar, Nalasopara and Mumbai. WhatsApp booking, your Google listing and a three-language rates page, live in ${DAYS} days for ${PRICE}.`}
        chips={['WhatsApp booking', 'Google listing', 'Marathi · Hindi · English', `${DAYS} days`]}
        actions={
          <>
            <a href={clinicWhatsapp} target="_blank" rel="noopener noreferrer" className="btn-spectrum">
              Ask on WhatsApp <ArrowRight size={15} />
            </a>
            <a href={site.phoneHref} className="btn-outline">
              <Phone size={15} /> {site.phone}
            </a>
          </>
        }
        art={
          <div className="overflow-hidden rounded-2xl border border-line bg-white shadow-lift">
            <img
              src={img.workRishabh}
              alt="A clinic website built by Darsh Innovations"
              width={1200}
              height={758}
              className="h-full w-full object-cover object-top"
            />
          </div>
        }
      />

      {/* ------------------------------ why ------------------------------ */}
      <section className="py-20 sm:py-24">
        <div className="container-x">
          <SectionHeading eyebrow="Why it matters" lines={['Your next patient is', 'searching on a phone.']} className="mb-12" />
          <div className="grid gap-6 md:grid-cols-3">
            {problems.map((p, i) => (
              <Reveal key={p.t} delay={i * 0.06}>
                <div className="card h-full">
                  <p.icon size={22} className="text-brand-600" />
                  <h3 className="mt-4 text-[1.05rem] font-semibold text-ink-900">{p.t}</h3>
                  <p className="mt-2 text-[0.9rem] leading-relaxed text-ink-500">{p.d}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ----------------------------- package ----------------------------- */}
      <section id="package" className="scroll-mt-24 border-t border-line bg-mist py-20 sm:py-24">
        <div className="container-x grid grid-cols-1 gap-10 lg:grid-cols-[0.9fr_1.1fr] lg:items-start lg:gap-16">
          <div>
            <SectionHeading
              eyebrow="The package"
              lines={['One price.', 'Everything included.']}
              subtitle="No hourly billing and no surprise charges. Half to start, half before the site goes live."
            />
          </div>
          <Reveal delay={0.1}>
            <div className="rounded-3xl border border-line bg-white p-7 shadow-soft sm:p-9">
              <p className="eyebrow">Clinic website package</p>
              <p className="mt-4 flex items-baseline gap-3">
                <span className="font-display text-[2.8rem] font-bold leading-none tracking-[-0.03em] text-ink-900">
                  {PRICE}
                </span>
                <span className="text-[0.9rem] text-ink-500">one time · live in {DAYS} days</span>
              </p>
              <ul className="mt-7 space-y-3">
                {included.map((t) => (
                  <li key={t} className="flex items-start gap-3 text-[0.93rem] text-ink-700">
                    <Check size={17} className="mt-0.5 shrink-0 text-brand-600" /> {t}
                  </li>
                ))}
              </ul>
              <a
                href={clinicWhatsapp}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-spectrum mt-8 w-full"
              >
                Start with a free 20-minute call <ArrowRight size={15} />
              </a>
              <p className="mt-4 text-center text-[0.8rem] text-ink-400">
                Optional later: online booking form, monthly updates, Instagram posts, Google Ads.
              </p>
            </div>
          </Reveal>
        </div>
      </section>

      {/* ---------------------------- rates page ---------------------------- */}
      <section className="py-20 sm:py-24">
        <div className="container-x grid grid-cols-1 gap-10 lg:grid-cols-2 lg:items-center lg:gap-16">
          <Reveal>
            <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-brand-50">
              <Languages size={26} className="text-brand-600" />
            </div>
            <h2 className="mt-6 font-display text-[1.9rem] font-bold leading-[1.15] tracking-[-0.02em] text-ink-900 sm:text-[2.3rem]">
              A rates page in Marathi, Hindi and English.
            </h2>
            <p className="lede mt-5">
              The Maharashtra Clinical Establishments (Registration and Regulation) Bill, 2026 was
              passed by the Legislative Assembly on 16 December 2026. As reported, once it comes
              into force, clinics will need to display their rates in Marathi, Hindi and English
              and publish them online.
            </p>
            <p className="lede mt-4">
              Every clinic site we build includes a rates and services page in all three
              languages that you can update yourself, and a matching printable rate card for your
              reception.
            </p>
            <p className="mt-5 text-[0.8rem] leading-relaxed text-ink-400">
              We build websites; we are not legal advisers. For registration and the final rules,
              check with your local registering authority or medical association.
            </p>
          </Reveal>
          <Reveal delay={0.1}>
            <div className="rounded-2xl border border-line bg-white p-6 shadow-soft sm:p-8">
              <p className="text-[0.75rem] font-semibold uppercase tracking-[0.14em] text-ink-400">
                Example · Rates and services
              </p>
              <div className="mt-5 overflow-x-auto">
                <table className="w-full text-left text-[0.8rem] sm:text-[0.86rem]">
                  <thead>
                    <tr className="border-b border-line text-[0.72rem] uppercase tracking-wide text-ink-400">
                      <th className="pb-3 pr-3 font-semibold">English</th>
                      <th className="pb-3 pr-3 font-semibold">मराठी</th>
                      <th className="pb-3 pr-3 font-semibold">हिंदी</th>
                      <th className="pb-3 text-right font-semibold">Fee</th>
                    </tr>
                  </thead>
                  <tbody className="text-ink-700">
                    {[
                      ['Consultation', 'सल्लामसलत', 'परामर्श'],
                      ['Follow-up visit', 'पुन्हा तपासणी', 'दोबारा जाँच'],
                      ['Dressing', 'ड्रेसिंग', 'ड्रेसिंग'],
                      ['Medical certificate', 'वैद्यकीय प्रमाणपत्र', 'चिकित्सा प्रमाणपत्र'],
                    ].map(([en, mr, hi]) => (
                      <tr key={en} className="border-b border-line/70 last:border-0">
                        <td className="py-3 pr-3">{en}</td>
                        <td className="py-3 pr-3 text-ink-500">{mr}</td>
                        <td className="py-3 pr-3 text-ink-500">{hi}</td>
                        <td className="py-3 text-right font-semibold text-ink-900">₹___</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
              <p className="mt-4 text-[0.78rem] text-ink-400">
                Your own services and fees go here, in all three languages.
              </p>
            </div>
          </Reveal>
        </div>
      </section>

      {/* ------------------------------ proof ------------------------------ */}
      <section className="border-t border-line bg-mist py-20 sm:py-24">
        <div className="container-x">
          <SectionHeading
            eyebrow="Clinic work"
            lines={['A doctor, three clinics,', 'one website.']}
            subtitle="Built for a homoeopathy consultant in Nalasopara East. Open it on your phone and try the booking buttons."
            className="mb-12"
          />
          <div className="max-w-3xl">
            <WorkShowcase items={clinicWork} />
          </div>
        </div>
      </section>

      <Testimonials
        items={testimonials.filter((t) => t.project === 'rishabh-homeopathy')}
        eyebrow="From the doctor"
        lines={['What Dr. Mishra', 'says about it.']}
      />

      {/* ------------------------------ steps ------------------------------ */}
      <section className="py-20 sm:py-24">
        <div className="container-x">
          <SectionHeading eyebrow="How it works" lines={[`Live in ${DAYS} days.`]} className="mb-12" />
          <ol className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
            {steps.map((s, i) => (
              <Reveal key={s.t} delay={i * 0.06}>
                <li className="h-full border-t-2 border-brand-500 pt-5">
                  <p className="font-display text-[1.15rem] font-bold text-ink-900">{s.t}</p>
                  <p className="mt-2 text-[0.9rem] leading-relaxed text-ink-500">{s.d}</p>
                </li>
              </Reveal>
            ))}
          </ol>
        </div>
      </section>

      {/* ------------------------------- CTA ------------------------------- */}
      <section className="pb-24">
        <div className="container-x">
          <Reveal>
            <div className="rounded-3xl bg-ink-900 px-7 py-14 text-center sm:px-14 sm:py-16">
              <h2 className="font-display text-[1.9rem] font-bold leading-[1.15] tracking-[-0.02em] text-white sm:text-[2.4rem]">
                Want to see how your clinic’s site could look?
              </h2>
              <p className="mx-auto mt-4 max-w-xl text-ink-300">
                Send us your clinic’s name on WhatsApp. We will look at your current Google
                listing and reply with three things we would fix, free.
              </p>
              <div className="mt-8 flex flex-wrap justify-center gap-3">
                <a href={clinicWhatsapp} target="_blank" rel="noopener noreferrer" className="btn-light">
                  <MessageCircle size={16} /> Message on WhatsApp
                </a>
                <a href={site.phoneHref} className="btn border border-white/20 text-white hover:bg-white/10">
                  <Phone size={15} /> Call {site.phone}
                </a>
              </div>
              <p className="mt-6 flex items-center justify-center gap-2 text-[0.8rem] text-ink-400">
                <MapPin size={14} /> Vasai · Virar · Nalasopara · Mumbai
              </p>
            </div>
          </Reveal>
        </div>
      </section>
    </PageTransition>
  )
}
