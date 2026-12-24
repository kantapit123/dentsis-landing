import { useEffect, useState } from 'react'
import type { Copy, Language } from '../content/copy'
import { Wordmark } from '../brand/Face'
import type { Tone } from './Day'

export default function Header({ language, setLanguage, t, sky }: { language: Language; setLanguage: (l: Language) => void; t: Copy['nav']; sky: Tone }) {
  const [open, setOpen] = useState(false)
  const [solid, setSolid] = useState(false)

  useEffect(() => {
    const read = () => setSolid(window.scrollY > window.innerHeight * 0.75)
    read()
    window.addEventListener('scroll', read, { passive: true })
    return () => window.removeEventListener('scroll', read)
  }, [])

  const links = [
    ['#day', t.day],
    ['#df', t.df],
    ['#ai', t.ai],
    ['#more', t.more],
    ['#pricing', t.pricing],
    ['#faq', t.faq],
  ]
  const paper = open || (solid && !sky)
  const light = paper || sky === 'light' // dark text and logo

  return (
    <header className={`fixed inset-x-0 top-0 z-40 transition-colors duration-300 ${light ? 'text-ink' : 'text-white'} ${paper ? 'bg-white shadow-[0_1px_0_#D5E3E2]' : ''}`} style={{ paddingTop: 'env(safe-area-inset-top, 0px)' }}>
      <div className="wrap flex h-16 items-center justify-between gap-6">
        <a href="#top" aria-label="Dentsis" className={`transition-opacity duration-300 ${solid || open ? '' : 'pointer-events-none opacity-0'}`} tabIndex={solid || open ? 0 : -1}>
          <Wordmark className="h-8 w-auto" onDark={!light} />
        </a>
        <nav className="hidden items-center gap-7 text-[16px] font-medium lg:flex" aria-label="Main">
          {links.map(([href, label]) => (
            <a key={href} href={href} className="underline-offset-8 hover:underline">
              {label}
            </a>
          ))}
        </nav>
        <div className="flex items-center gap-2">
          <button type="button" onClick={() => setLanguage(language === 'th' ? 'en' : 'th')} className="h-11 rounded-full px-3 text-[15px] font-semibold hover:bg-black/5" lang={language === 'th' ? 'en' : 'th'}>
            {language === 'th' ? 'English' : 'ไทย'}
          </button>
          <a href="#contact" className={`btn hidden !h-11 !px-5 !text-[16px] sm:inline-flex ${light ? 'bg-teal text-white hover:bg-teal-deep' : 'bg-white text-teal-deep hover:bg-teal-soft'}`}>
            {t.cta}
          </a>
          <button type="button" className={`h-11 rounded-full border px-4 text-[15px] font-semibold lg:hidden ${light ? 'border-rule' : 'border-white/40'}`} onClick={() => setOpen((v) => !v)} aria-expanded={open} aria-controls="mobile-nav">
            {open ? t.close : t.menu}
          </button>
        </div>
      </div>
      <nav id="mobile-nav" hidden={!open} className="bg-white lg:hidden" aria-label="Mobile">
        <div className="wrap flex flex-col pb-6">
          {[...links, ['#contact', t.cta]].map(([href, label]) => (
            <a key={href} href={href} onClick={() => setOpen(false)} className="border-t border-rule py-3.5 font-display text-[20px] font-semibold">
              {label}
            </a>
          ))}
        </div>
      </nav>
    </header>
  )
}
