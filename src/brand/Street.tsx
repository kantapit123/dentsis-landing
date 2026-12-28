import type { ReactNode } from 'react'

/** The street the page opens and ends on: a row of Thai shophouses at dawn, and the same row at night. */
type Mood = 'dawn' | 'night'

const PALETTE = {
  dawn: {
    far: '#D3C6BD', mid: '#B4B3AD', midWin: '#A5A6A2',
    walls: ['#6F8789', '#978F86', '#7F918A', '#84888A', '#A39789'],
    trim: '#536A6D', win: '#4C6266', glass: '#5C7478', lit: '#FBDCA4', shut: '#8B9A9B', line: '#6B7E80',
    awning: ['#B9785F', '#E9DCCB'], tree: '#4A6763', leaf: '#5F7E77', trunk: '#4B5552', pole: '#46585B', pave: '#9DA5A1',
  },
  night: {
    far: '#0F3439', mid: '#0C2C31', midWin: '#113A3F',
    walls: ['#0B2A2F', '#0E2D30', '#092529', '#0C2B32', '#10302F'],
    trim: '#071D21', win: '#0F363B', glass: '#0F363B', lit: '#3B4A3E', shut: '#0A2428', line: '#071D21',
    awning: ['#17302F', '#10282B'], tree: '#072021', leaf: '#0A2829', trunk: '#051718', pole: '#051A1C', pave: '#0B2629',
  },
}

type Roof = 'flat' | 'step' | 'gable' | 'arch'
type Win = 'pair' | 'wide' | 'louvre' | 'balcony'
type Shop = 'roller' | 'fold' | 'awning'
type House = { w: number; n: number; c: number; roof: Roof; win: Win; shop: Shop; lit?: number; tank?: boolean; ac?: number }

const BASE = 372
const FLOOR = 56
const SHOP = 68

/** Every house differs from its neighbours in width, height, roof, windows and shop front. */
const HOUSES: (House | number)[] = [
  { w: 84, n: 2, c: 1, roof: 'flat', win: 'pair', shop: 'roller', ac: 1 },
  { w: 96, n: 3, c: 0, roof: 'flat', win: 'balcony', shop: 'awning', tank: true },
  26,
  { w: 78, n: 1, c: 4, roof: 'gable', win: 'louvre', shop: 'fold' },
  { w: 78, n: 1, c: 2, roof: 'gable', win: 'louvre', shop: 'fold', lit: 0 },
  { w: 104, n: 2, c: 3, roof: 'arch', win: 'wide', shop: 'roller' },
  { w: 88, n: 3, c: 1, roof: 'flat', win: 'pair', shop: 'awning', tank: true, lit: 3 },
  { w: 88, n: 2, c: 0, roof: 'step', win: 'louvre', shop: 'roller' },
  34,
  { w: 110, n: 2, c: 2, roof: 'flat', win: 'balcony', shop: 'fold', ac: 1 },
  { w: 92, n: 3, c: 4, roof: 'arch', win: 'wide', shop: 'roller', lit: 2 },
  { w: 92, n: 3, c: 3, roof: 'flat', win: 'pair', shop: 'awning', tank: true },
  { w: 80, n: 1, c: 1, roof: 'gable', win: 'louvre', shop: 'fold' },
  30,
  { w: 100, n: 2, c: 0, roof: 'step', win: 'balcony', shop: 'roller', ac: 0 },
  { w: 88, n: 3, c: 2, roof: 'flat', win: 'wide', shop: 'awning' },
  { w: 84, n: 2, c: 4, roof: 'arch', win: 'pair', shop: 'roller' },
]

/** x, width, height above the ground */
const FAR = [
  [-10, 60, 190], [62, 44, 250], [118, 70, 206], [204, 38, 286], [250, 64, 226], [330, 46, 178], [560, 54, 214], [622, 40, 292], [676, 76, 232],
  [770, 48, 262], [834, 66, 200], [920, 42, 304], [972, 72, 244], [1062, 50, 216], [1124, 84, 276], [1226, 44, 232], [1290, 60, 300], [1364, 52, 214], [1430, 78, 256], [1530, 60, 220],
]
const MID = [[-20, 120, 150], [116, 92, 176], [226, 110, 138], [352, 84, 160], [452, 104, 130], [574, 128, 168], [724, 96, 146], [836, 118, 182], [972, 88, 150], [1076, 126, 172], [1218, 100, 142], [1334, 116, 178], [1466, 130, 154]]
const TREES: [number, number][] = [[20, 0.95], [228, 0.72], [770, 0.8], [1184, 0.86], [1548, 1.05]]
const POLES = [196, 744, 1168, 1590]

function Shophouse({ x, h, p }: { x: number; h: House; p: (typeof PALETTE)['dawn'] }) {
  const { w, n } = h
  const top = BASE - SHOP - n * FLOOR - 12
  const wall = p.walls[h.c]
  const floors = Array.from({ length: n }, (_, f) => top + 14 + f * FLOOR)
  let k = 0
  const pane = (px: number, py: number, pw: number, ph: number): ReactNode => <rect key={`${px}-${py}`} x={px} y={py} width={pw} height={ph} fill={k++ === h.lit ? p.lit : p.win} />
  return (
    <g>
      {h.tank && (
        <>
          <rect x={x + w * 0.6} y={top - 26} width="22" height="21" rx="4" fill={p.trim} />
          <path d={`M${x + w * 0.6 + 4} ${top - 6}v6M${x + w * 0.6 + 18} ${top - 6}v6`} stroke={p.trim} strokeWidth="2.5" />
        </>
      )}
      {h.roof === 'gable' && <path d={`M${x - 5} ${top + 2}L${x + w / 2} ${top - 24}L${x + w + 5} ${top + 2}z`} fill={p.trim} />}
      {h.roof === 'arch' && <path d={`M${x + w * 0.24} ${top}a${w * 0.26} 17 0 0 1 ${w * 0.52} 0z`} fill={wall} />}
      {h.roof === 'step' && <path d={`M${x + w * 0.28} ${top}v-13h${w * 0.44}v13z`} fill={wall} />}
      <rect x={x} y={top} width={w + 0.6} height={BASE - top} fill={wall} />
      {h.roof !== 'gable' && <rect x={x - 2} y={top} width={w + 4} height="5" fill={p.trim} />}
      {floors.map((y) => {
        if (h.win === 'wide')
          return (
            <g key={y}>
              {pane(x + 11, y, w - 22, 28)}
              <path d={`M${x + w / 3 + 3} ${y}v28M${x + (w * 2) / 3 - 3} ${y}v28`} stroke={wall} strokeWidth="2.5" />
              <rect x={x + 7} y={y + 31} width={w - 14} height="4" fill={p.trim} />
            </g>
          )
        if (h.win === 'balcony')
          return (
            <g key={y}>
              {pane(x + 14, y - 1, w * 0.34, 36)}
              {pane(x + w - 14 - w * 0.26, y + 3, w * 0.26, 22)}
              <path d={`M${x + 5} ${y + 24}h${w - 10}M${x + 5} ${y + 37}h${w - 10}${Array.from({ length: Math.floor((w - 10) / 7) + 1 }, (_, i) => `M${x + 5 + i * 7} ${y + 24}v13`).join('')}`} stroke={p.trim} strokeWidth="1.8" fill="none" />
            </g>
          )
        const pw = (w - 34) / 2
        return (
          <g key={y}>
            {[x + 12, x + 22 + pw].map((px) => (
              <g key={px}>
                {pane(px, y, pw, 30)}
                {h.win === 'louvre' ? (
                  <path d={`M${px} ${y + 6}h${pw}M${px} ${y + 12}h${pw}M${px} ${y + 18}h${pw}M${px} ${y + 24}h${pw}`} stroke={wall} strokeWidth="1.6" />
                ) : (
                  <path d={`M${px + pw / 2} ${y}v30`} stroke={wall} strokeWidth="2" />
                )}
                <rect x={px - 3} y={y + 32} width={pw + 6} height="3.5" fill={p.trim} />
              </g>
            ))}
          </g>
        )
      })}
      {h.ac !== undefined && floors[h.ac] && <rect x={x + w - 24} y={floors[h.ac] + 38} width="19" height="12" rx="2" fill={p.shut} />}
      <rect x={x + 7} y={BASE - SHOP + 8} width={w - 14} height={SHOP - 8} fill={h.shop === 'fold' ? p.trim : p.shut} />
      {h.shop === 'fold' ? (
        <path d={Array.from({ length: 5 }, (_, i) => `M${x + 7 + ((i + 1) * (w - 14)) / 6} ${BASE - SHOP + 8}v${SHOP - 8}`).join('')} stroke={wall} strokeWidth="2.5" />
      ) : (
        <path d={Array.from({ length: 7 }, (_, i) => `M${x + 7} ${BASE - SHOP + 15 + i * 7.5}h${w - 14}`).join('')} stroke={p.line} strokeWidth="1.2" />
      )}
      {h.shop === 'awning' &&
        Array.from({ length: 8 }, (_, i) => {
          const a = (w - 2) / 8
          return <path key={i} d={`M${x + 5 + i * (a - 0.9)} ${BASE - SHOP + 2}h${a - 0.9}l${(i - 3) * 0.9} 17h${-a + 0.2}z`} fill={p.awning[i % 2]} />
        })}
    </g>
  )
}

export function Street({ mood }: { mood: Mood }) {
  const p = PALETTE[mood]
  let x = -12
  const wire = (dy: number, sag: number) => {
    const pts = [-160, ...POLES]
    return pts.slice(1).map((q, i) => `M${pts[i]} ${dy}Q${(pts[i] + q) / 2} ${dy + sag} ${q} ${dy}`).join('')
  }
  return (
    <svg viewBox="0 0 1600 372" preserveAspectRatio="xMidYMax slice" className="absolute inset-0 h-full w-full overflow-visible" aria-hidden="true">
      <g fill={p.far}>
        {FAR.map(([fx, w, h]) => (
          <path key={fx} d={`M${fx} ${BASE}v${-h}h${w}v${h}z${h > 270 ? `M${fx + w / 2 - 1.2} ${BASE - h}v-24h2.4v24z` : ''}`} />
        ))}
      </g>
      {MID.map(([mx, w, h]) => (
        <g key={mx}>
          <rect x={mx} y={BASE - h} width={w} height={h} fill={p.mid} />
          <path d={[0, 1, 2].map((f) => `M${mx + 10} ${BASE - h + 20 + f * 26}h${w - 20}`).join('')} stroke={p.midWin} strokeWidth="11" strokeDasharray="14 9" />
        </g>
      ))}
      <path d={wire(96, 40) + wire(103, 46) + wire(128, 34)} fill="none" stroke={p.pole} strokeWidth="1.5" />
      {HOUSES.map((h, i) => {
        if (typeof h === 'number') {
          x += h
          return null
        }
        const at = x
        x += h.w
        return <Shophouse key={i} x={at} h={h} p={p} />
      })}
      {POLES.map((q) => (
        <path key={q} d={`M${q - 2.5} ${BASE}V84h5V${BASE}zM${q - 24} 94h48v4h-48z`} fill={p.pole} />
      ))}
      {TREES.map(([tx, s]) => (
        <g key={tx} transform={`translate(${tx} ${BASE}) scale(${s})`}>
          <path d="M-4 0C-2 -26 -3 -44 -10 -62L-5 -64C-1 -56 1 -50 1 -46C3 -54 8 -62 14 -68L18 -65C8 -50 4 -30 5 0z" fill={p.trunk} />
          <path d="M-44 -66c-14-4-16-22-3-28c-4-16 12-26 24-20c4-14 26-18 34-5c13-7 28 3 25 17c14 3 17 20 5 27c-5 11-20 12-27 5c-8 8-22 7-28 0c-8 8-23 9-30 4z" fill={p.tree} />
          <path d="M-36 -92c4-12 16-15 24-9c6-12 22-12 27-2c-9-2-15 1-18 7c-8-5-16-3-20 3c-5-3-10-2-13 1z" fill={p.leaf} />
        </g>
      ))}
      <rect x="-20" y={BASE - 5} width="1640" height="6" fill={p.pave} />
    </svg>
  )
}

/** The clinic, larger than its neighbours: the one place on the street with the lights on. */
export function ClinicFront({ mood, sign, className = '' }: { mood: Mood; sign: string; className?: string }) {
  const night = mood === 'night'
  const c = night
    ? { wall: '#123E42', trim: '#0A2A2E', win: '#1A4C51', lit: '#F2CF8E', room: '#F7D79A', deep: '#E3B873', floor: '#C79C5B', ink: '#4A3D28', skin: '#C98F63', coat: '#0E6A6B', steel: '#FFF3D6', sign: '#0E7F80', plant: '#3C6B4A' }
    : { wall: '#F0E6D8', trim: '#B7A999', win: '#8FA5A6', lit: '#FFDf9F', room: '#FFE9C2', deep: '#F4D29B', floor: '#D9B780', ink: '#5B4D3C', skin: '#D59C70', coat: '#0A6E70', steel: '#FFFFFF', sign: '#0A6E70', plant: '#557F5D' }
  return (
    <svg viewBox="0 0 380 300" className={className} role="img" aria-label={sign}>
      <rect x="20" y="0" width="340" height="300" fill={c.wall} />
      <rect x="14" y="0" width="352" height="8" fill={c.trim} />
      {/* upstairs */}
      {[0, 1].map((f) => (
        <g key={f}>
          {[0, 1, 2, 3].map((i) => {
            const on = (f === 0 && i === 2) || (!night && f === 1 && i === 0)
            return (
              <g key={i}>
                <rect x={40 + i * 78} y={24 + f * 62} width="62" height="36" fill={on ? c.lit : c.win} />
                <path d={`M${71 + i * 78} ${24 + f * 62}v36`} stroke={c.wall} strokeWidth="3" />
              </g>
            )
          })}
          <rect x="32" y={64 + f * 62} width="316" height="5" fill={c.trim} />
        </g>
      ))}
      <rect x="318" y="70" width="28" height="15" rx="2" fill={c.trim} />
      {/* sign */}
      <rect x="28" y="146" width="324" height="36" fill={c.sign} />
      <text x="190" y="171" textAnchor="middle" fill="#fff" fontSize="21" fontWeight="700" style={{ fontFamily: 'Outfit, Anuphan, sans-serif' }}>
        {sign}
      </text>
      {/* the lit room */}
      <rect x="34" y="188" width="312" height="112" fill={c.room} />
      <rect x="34" y="280" width="312" height="20" fill={c.floor} />
      {/* certificates on the wall */}
      <path d="M150 204h16v12h-16zM172 204h16v12h-16z" fill={c.steel} stroke={c.deep} strokeWidth="1.5" />
      {/* front desk: someone at the computer */}
      <circle cx="84" cy="227" r="10" fill={c.skin} />
      <path d="M73 229c-3-17 24-19 22-1c-3-6-9-8-13-8c-4 0-7 3-9 9z" fill={c.ink} />
      <path d="M64 266c0-18 8-26 20-26s20 8 20 26z" fill={c.coat} />
      <path d="M79 240l5 7l5-7z" fill={c.skin} />
      <rect x="46" y="256" width="104" height="44" rx="2" fill={c.ink} />
      <rect x="46" y="256" width="104" height="5" fill={c.deep} />
      <path d="M112 232h30v20h-30zM124 252h6v5h-6z" fill={c.ink} />
      <path d="M115 235h24v14h-24z" fill={c.steel} />
      <path d="M117 238h6v4h-6zM125 238h6v7h-6zM133 240h5v5h-5z" fill={c.coat} />
      {/* dental chair with its lamp and tray */}
      <path d="M236 188v14l30 12" fill="none" stroke={c.ink} strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M259 209l17 7l-3 7l-17-7z" fill={c.steel} stroke={c.ink} strokeWidth="1.5" />
      <path d="M222 238c3-6 10-6 13-1l17 24h44c8 0 8 11 0 11h-50c-4 0-7-2-9-5l-15-22c-1-2-1-5 0-7z" fill={c.coat} />
      <path d="M258 272h16v18h-16zM246 290h40v5h-40z" fill={c.ink} />
      <path d="M300 246h24v4h-24zM310 250h4v45h-4z" fill={c.ink} />
      <path d="M303 240l3 6M311 238v8M319 240l-2 6" stroke={c.ink} strokeWidth="2" strokeLinecap="round" />
      {/* plant */}
      <path d="M185 295l-2-15h20l-2 15z" fill={c.ink} />
      <path d="M193 281c-12-8-13-22-8-30c6 6 8 13 8 20c1-10 4-20 12-24c4 12 1 26-12 34z" fill={c.plant} />
      {/* glass doors */}
      <path d="M34 188h312v112h-6V194H40v106h-6zM160 194h5v106h-5zM212 194h5v106h-5z" fill={c.trim} />
      <path d="M66 194l-20 60v-60zM300 194l-34 100h12l34-100z" fill="#fff" opacity=".16" />
    </svg>
  )
}

/** A rooftop billboard on its steel frame. */
export function Billboard({ mood, children, className = '' }: { mood: Mood; children: ReactNode; className?: string }) {
  const steel = mood === 'night' ? '#071F23' : '#46585B'
  return (
    <div className={className}>
      <div className="relative z-10 rounded-[10px] p-[7px]" style={{ background: steel, boxShadow: mood === 'night' ? '0 0 90px -10px rgba(255,214,146,.28)' : '0 34px 60px -30px rgba(38,58,62,.55)' }}>
        {children}
      </div>
      <svg viewBox="0 0 600 40" preserveAspectRatio="none" className="mx-auto block h-[clamp(20px,4.4svh,40px)] w-[72%]" aria-hidden="true">
        <path d="M20 0V40M160 0V40M300 0V40M440 0V40M580 0V40M20 40L160 0L300 40L440 0L580 40M20 0L160 40L300 0L440 40L580 0" fill="none" stroke={steel} strokeWidth="4" vectorEffect="non-scaling-stroke" />
      </svg>
    </div>
  )
}

/** Hand-placed so they never sit under text: x and y in percent, size in px. `wide` ones only show on large screens. */
const STARS: [number, number, number, boolean?][] = [
  [4, 3.5, 2], [13, 6, 1.4], [22, 2.4, 1.6], [31, 5.2, 1.3], [39, 3, 2.1], [48, 6.4, 1.5], [57, 2.2, 1.3], [66, 5, 1.8], [77, 3.1, 1.4], [86, 6.1, 2], [95, 2.8, 1.5],
  [46, 12, 1.4, true], [50, 21, 2, true], [47, 33, 1.3, true], [96, 14, 1.8, true], [98, 27, 1.3, true], [94, 38, 1.5, true], [51, 44, 1.4, true], [2, 17, 1.6, true], [3.4, 34, 1.3, true],
]
export function Stars({ className = '' }: { className?: string }) {
  return (
    <div className={`pointer-events-none absolute inset-0 ${className}`} aria-hidden="true">
      {STARS.map(([x, y, s, wide]) => (
        <span key={`${x}-${y}`} className={`absolute rounded-full bg-white ${wide ? 'hidden lg:block' : ''}`} style={{ left: `${x}%`, top: `${y}%`, width: s, height: s, opacity: 0.35 + s / 4 }} />
      ))}
    </div>
  )
}
