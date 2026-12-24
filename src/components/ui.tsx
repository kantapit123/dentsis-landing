import type { ReactNode } from 'react'

/**
 * Dentsis wordmark: the "d" with a smile (same drawing as dentsis-web components/brand/Brand.tsx).
 * Yellow is only ever the eyes. `onDark` is the white version for dark backgrounds.
 */
export function Logo({ className = 'h-8', onDark = false }: { className?: string; onDark?: boolean }) {
  return (
    <svg viewBox="0 -79 332 81" className={className} aria-hidden="true">
      <g transform="translate(-7.2 -80.6) scale(0.896)">
        <path fill={onDark ? '#fff' : '#0A6E70'} d="M69 13a9.5 9.5 0 0 1 19 0V81a9 9 0 0 1-9 9H41a33 33 0 1 1 28-50.5z" />
        <circle cx="28.5" cy="49" r="7.5" fill="#FFB92E" />
        <circle cx="53.5" cy="49" r="7.5" fill="#FFB92E" />
        <path fill={onDark ? '#0A6E70' : '#fff'} d="M26 61H56a4 4 0 0 1 4 4V65A19 16 0 0 1 22 65V65a4 4 0 0 1 4-4z" />
      </g>
      {/* "entsis" in Outfit Bold, outlined */}
      <path fill={onDark ? '#fff' : '#07393B'} transform="translate(76.3 0)" d="M29.4 1.1Q21.5 1.1 15.4 -2.2Q9.2 -5.4 5.7 -11.2Q2.2 -17 2.2 -24.3Q2.2 -31.6 5.7 -37.4Q9.1 -43.1 15 -46.4Q20.9 -49.7 28.3 -49.7Q35.5 -49.7 41 -46.6Q46.5 -43.5 49.7 -38Q52.8 -32.5 52.8 -25.4Q52.8 -24.1 52.7 -22.7Q52.5 -21.2 52.1 -19.3L10.2 -19.2V-29.7L45.6 -29.8L39 -25.4Q38.9 -29.6 37.7 -32.4Q36.5 -35.1 34.1 -36.5Q31.8 -38 28.4 -38Q24.8 -38 22.1 -36.4Q19.5 -34.7 18.1 -31.7Q16.6 -28.7 16.6 -24.4Q16.6 -20.1 18.2 -17.1Q19.7 -14 22.6 -12.4Q25.4 -10.7 29.3 -10.7Q32.9 -10.7 35.8 -12Q38.7 -13.2 40.9 -15.7L49.3 -7.3Q45.7 -3.1 40.6 -1Q35.5 1.1 29.4 1.1ZM89.3 0V-27.7Q89.3 -31.5 87 -33.9Q84.6 -36.2 81 -36.2Q78.5 -36.2 76.6 -35.2Q74.7 -34.1 73.6 -32.2Q72.5 -30.2 72.5 -27.7L66.6 -30.6Q66.6 -36.3 69.1 -40.6Q71.6 -44.9 76.1 -47.2Q80.5 -49.6 86.1 -49.6Q91.5 -49.6 95.7 -47Q99.8 -44.5 102.2 -40.3Q104.6 -36.1 104.6 -31.1V0ZM57.2 0V-48.6H72.5V0ZM117.7 0V-68.7H133V0ZM106.7 -35.6V-48.6H144V-35.6ZM166.9 1.2Q162.6 1.2 158.5 0.1Q154.3 -1 150.8 -3.1Q147.2 -5.1 144.7 -7.8L153.4 -16.6Q155.8 -14 159.1 -12.6Q162.4 -11.1 166.3 -11.1Q169 -11.1 170.4 -11.9Q171.9 -12.7 171.9 -14.1Q171.9 -15.9 170.2 -16.9Q168.4 -17.8 165.7 -18.6Q163 -19.3 160 -20.2Q157 -21.1 154.3 -22.7Q151.6 -24.3 149.9 -27.1Q148.2 -30 148.2 -34.4Q148.2 -39.1 150.6 -42.5Q153 -46 157.4 -48Q161.8 -50 167.7 -50Q173.9 -50 179.2 -47.9Q184.4 -45.7 187.7 -41.5L179 -32.7Q176.7 -35.4 173.9 -36.5Q171 -37.6 168.3 -37.6Q165.7 -37.6 164.4 -36.9Q163.1 -36.1 163.1 -34.7Q163.1 -33.2 164.8 -32.3Q166.5 -31.4 169.2 -30.7Q171.9 -30 174.9 -29Q177.9 -28 180.6 -26.3Q183.3 -24.6 185 -21.8Q186.7 -18.9 186.7 -14.3Q186.7 -7.2 181.4 -3Q176 1.2 166.9 1.2ZM192 0V-48.6H207.3V0ZM199.7 -55.3Q196.1 -55.3 193.8 -57.8Q191.4 -60.2 191.4 -63.7Q191.4 -67.3 193.8 -69.7Q196.1 -72.1 199.7 -72.1Q203.3 -72.1 205.6 -69.7Q207.9 -67.3 207.9 -63.7Q207.9 -60.2 205.6 -57.8Q203.3 -55.3 199.7 -55.3ZM232.8 1.2Q228.5 1.2 224.4 0.1Q220.2 -1 216.7 -3.1Q213.1 -5.1 210.6 -7.8L219.3 -16.6Q221.7 -14 225 -12.6Q228.3 -11.1 232.2 -11.1Q234.9 -11.1 236.4 -11.9Q237.8 -12.7 237.8 -14.1Q237.8 -15.9 236.1 -16.9Q234.3 -17.8 231.6 -18.6Q228.9 -19.3 225.9 -20.2Q222.9 -21.1 220.2 -22.7Q217.5 -24.3 215.8 -27.1Q214.1 -30 214.1 -34.4Q214.1 -39.1 216.5 -42.5Q218.9 -46 223.3 -48Q227.7 -50 233.6 -50Q239.8 -50 245.1 -47.9Q250.3 -45.7 253.6 -41.5L244.9 -32.7Q242.6 -35.4 239.8 -36.5Q236.9 -37.6 234.2 -37.6Q231.6 -37.6 230.3 -36.9Q229 -36.1 229 -34.7Q229 -33.2 230.7 -32.3Q232.4 -31.4 235.1 -30.7Q237.8 -30 240.8 -29Q243.8 -28 246.5 -26.3Q249.2 -24.6 250.9 -21.8Q252.6 -18.9 252.6 -14.3Q252.6 -7.2 247.3 -3Q241.9 1.2 232.8 1.2Z" />
    </svg>
  )
}

export function Check({ className = 'h-4 w-4' }: { className?: string }) {
  return (
    <svg viewBox="0 0 16 16" className={className} aria-hidden="true">
      <path d="M3.5 8.5l3 3 6-7" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  )
}

export function Arrow({ className = 'h-4 w-4' }: { className?: string }) {
  return (
    <svg viewBox="0 0 16 16" className={className} aria-hidden="true">
      <path d="M3 8h10M9 4l4 4-4 4" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  )
}

export function SectionHead({ eyebrow, title, lede, dark = false }: { eyebrow: string; title: string; lede?: ReactNode; dark?: boolean }) {
  return (
    <div className="flex flex-col gap-4">
      <p className={`eyebrow ${dark ? '!text-mint' : ''}`}>{eyebrow}</p>
      <h2 className={`h2 ${dark ? '!text-white' : ''}`}>{title}</h2>
      {lede && <p className={`lede ${dark ? '!text-[#A9C0CC]' : ''}`}>{lede}</p>}
    </div>
  )
}

