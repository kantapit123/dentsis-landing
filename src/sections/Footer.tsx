import type { Copy } from '../content/copy'
import { company } from '../content/company'
import { Wordmark } from '../brand/Logo'

export default function Footer({ t, nav }: { t: Copy['footer']; nav: Copy['nav'] }) {
  const links = [
    ['#day', nav.day],
    ['#df', nav.df],
    ['#ai', nav.ai],
    ['#more', nav.more],
    ['#pricing', nav.pricing],
    ['#faq', nav.faq],
  ]
  const reach = [
    company.phone && [`tel:${company.phone.replace(/[^+\d]/g, '')}`, company.phone],
    company.line && [company.lineUrl || undefined, `LINE ${company.line}`],
    company.email && [`mailto:${company.email}`, company.email],
    company.privacyUrl && [company.privacyUrl, t.privacy],
  ].filter(Boolean) as [string | undefined, string][]
  const link = 'min-h-11 content-center underline-offset-8 hover:underline'
  return (
    <footer className="border-t-[14px] border-[#0A2125] bg-teal-night text-[16px] text-teal-soft">
      <div className="wrap grid gap-x-16 gap-y-8 pb-10 pt-12 lg:grid-cols-[minmax(0,1fr)_auto]">
        <div>
          <Wordmark onDark className="h-9 w-auto" />
          <p className="mt-4">{company.legalName || t.tagline}</p>
          {company.address && <p className="max-w-[30rem]">{company.address}</p>}
        </div>
        <div className="flex flex-col gap-3 font-medium text-white">
          <nav className="flex flex-wrap gap-x-7" aria-label={t.tagline}>
            {links.map(([href, label]) => (
              <a key={href} href={href} className={link}>
                {label}
              </a>
            ))}
          </nav>
          {reach.length > 0 && (
            <div className="flex flex-wrap gap-x-7">
              {reach.map(([href, label]) => (
                <a key={label} href={href} className={link}>
                  {label}
                </a>
              ))}
            </div>
          )}
        </div>
        <div className="flex flex-wrap items-center justify-between gap-x-8 border-t border-white/15 pt-4 lg:col-span-2">
          <p>{t.rights}</p>
          <a href="#top" className="min-h-11 content-center font-semibold text-white underline underline-offset-4">
            {t.top}
          </a>
        </div>
      </div>
    </footer>
  )
}
