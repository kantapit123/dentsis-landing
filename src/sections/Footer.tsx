import type { Copy } from '../content/copy'
import { Wordmark } from '../brand/Face'

export default function Footer({ t }: { t: Copy['footer'] }) {
  return (
    <footer className="overflow-hidden bg-teal-night text-teal-soft">
      <div className="wrap flex flex-wrap items-center justify-between gap-x-8 gap-y-2 py-10 text-[16px]">
        <p>{t.tagline}</p>
        <p>{t.rights}</p>
        <a href="#top" className="min-h-11 content-center font-semibold text-white underline underline-offset-4">
          {t.top}
        </a>
      </div>
      <div className="-mb-[3.4vw] px-[max(12px,2.2vw)]">
        <Wordmark onDark className="block w-full" />
      </div>
    </footer>
  )
}
