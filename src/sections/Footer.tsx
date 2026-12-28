import type { Copy } from '../content/copy'
import { Wordmark } from '../brand/Logo'

/** The clinic day ends here: night, with the moon in the mirror of the d. */
export default function Footer({ t, nav }: { t: Copy['footer']; nav: Copy['nav'] }) {
  const links = [
    ['#day', nav.day],
    ['#df', nav.df],
    ['#ai', nav.ai],
    ['#more', nav.more],
    ['#pricing', nav.pricing],
    ['#faq', nav.faq],
  ]
  return (
    <footer className="relative overflow-hidden bg-teal-night text-teal-soft">
      <div className="stars absolute inset-0" />
      <div className="wrap relative flex flex-col gap-8 pb-12 pt-14 lg:pb-16">
        <nav className="flex flex-wrap gap-x-8 gap-y-1 text-[17px] font-medium text-white" aria-label={t.tagline}>
          {links.map(([href, label]) => (
            <a key={href} href={href} className="min-h-11 content-center underline-offset-8 hover:underline">
              {label}
            </a>
          ))}
        </nav>
        <div className="flex flex-wrap items-center justify-between gap-x-8 gap-y-2 border-t border-white/15 pt-5 text-[16px]">
          <p>{t.tagline}</p>
          <p>{t.rights}</p>
          <a href="#top" className="min-h-11 content-center font-semibold text-white underline underline-offset-4">
            {t.top}
          </a>
        </div>
      </div>
      <div className="relative -mb-[3.4vw] px-[max(12px,2.2vw)]">
        <Wordmark onDark moonlit className="block w-full overflow-visible">
          <path d="M60 16A36 36 0 1 0 86 60 30 30 0 1 1 60 16z" fill="#F3F1E4" />
        </Wordmark>
      </div>
    </footer>
  )
}
