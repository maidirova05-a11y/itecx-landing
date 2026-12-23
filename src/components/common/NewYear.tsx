import { useEffect, useRef, useState, type CSSProperties } from 'react'
import { useContent } from '../../i18n'
import { garland, newYear, readSnow, saveSnow, startLights, startSnow } from '../../lib/newyear'
import './NewYear.css'

/** Год поздравления или null вне сезона. Разметка запекается при сборке, поэтому
 * дату смотрим только в браузере, после гидратации. */
function useNewYear() {
  const [year, setYear] = useState<number | null>(null)
  useEffect(() => setYear(newYear()), [])
  return year
}

const LIGHTS = garland('#46546b', ['#ff4a57', '#8fc1ff', '#ffd98a'])

/** Гирлянда по верхнему краю шапки. */
export function Garland() {
  const year = useNewYear()
  useEffect(() => (year ? startLights() : undefined), [year])
  if (!year) return null
  return (
    <div className="ny-garland" aria-hidden="true">
      {LIGHTS.map((backgroundImage, i) => (
        <i key={i} style={{ backgroundImage }} />
      ))}
    </div>
  )
}

/** Снежные шапки на логотипе X (viewBox тот же, что у .hero-x). */
export function SnowCaps() {
  if (!useNewYear()) return null
  return (
    <svg viewBox="0 0 420 520" className="ny-caps" aria-hidden="true">
      <path d="M8 44Q10 26 30 28Q44 14 64 22Q84 10 100 24Q124 22 127 44Q128 58 118 56Q110 54 106 64Q100 76 92 64Q86 54 74 60Q62 70 54 60Q46 52 38 66Q30 76 26 60Q6 60 8 44Z" />
      <path d="M412 44Q410 26 390 28Q376 14 356 22Q336 10 320 24Q296 22 293 44Q292 58 302 56Q312 54 316 70Q322 80 328 64Q334 54 346 60Q358 68 366 60Q374 54 382 62Q390 70 394 58Q414 60 412 44Z" />
    </svg>
  )
}

/** Ели по дуге планеты: угол от верхней точки, высота в px. wide — только на широком экране. */
const FIRS: { a: number; h: number; wide?: boolean; lit?: boolean }[] = [
  { a: -31, h: 74, wide: true }, { a: -28.5, h: 52, wide: true }, { a: -23.5, h: 40 }, { a: -21, h: 66 }, { a: -18.5, h: 46 },
  { a: -13, h: 44, wide: true }, { a: -11.2, h: 70, wide: true }, { a: -9.6, h: 38, wide: true },
  { a: 9.4, h: 40, wide: true }, { a: 11.6, h: 92, wide: true, lit: true }, { a: 13.8, h: 50, wide: true },
  { a: 18, h: 42 }, { a: 20.4, h: 76, lit: true }, { a: 23, h: 48 }, { a: 27, h: 60, wide: true }, { a: 29.4, h: 40, wide: true },
]
const TIERS = [[42, 92, 34], [20, 64, 26], [0, 40, 18]]
const BULBS = [[4, 22], [-6, 34], [9, 38], [1, 50], [15, 60], [-12, 61], [5, 72], [20, 86], [-4, 85], [-22, 87]]
const BULB_COLORS = ['#ff4a57', '#ffd98a', '#8fc1ff']

export function PlanetWinter() {
  if (!useNewYear()) return null
  return (
    <>
      <div className="ny-frost" />
      {FIRS.map(({ a, h, wide, lit }) => (
        <div key={a} className={wide ? 'ny-fir wide' : 'ny-fir'} style={{ '--a': `${a}deg`, '--h': `${h}px` } as CSSProperties}>
          <svg viewBox="-40 0 80 100">
            {TIERS.map(([t, b, w]) => {
              const k = t + (b - t) * 0.65
              return (
                <g key={t}>
                  <path fill={lit ? '#1d4f63' : '#132f4c'} d={`M0 ${t}Q${w * 0.3} ${k} ${w} ${b}Q0 ${b + 7} ${-w} ${b}Q${-w * 0.3} ${k} 0 ${t}Z`} />
                  <path fill="#dcebff" opacity={lit ? 0.85 : 0.6} d={`M0 ${t}Q${-w * 0.3} ${k} ${-w} ${b}Q${-w * 0.62} ${b + 2} ${-w * 0.5} ${b - 5}Q${-w * 0.3} ${b - 2} ${-w * 0.22} ${b - 12}Q0 ${k - 6} 0 ${t}Z`} />
                </g>
              )
            })}
            {lit && BULBS.map(([x, y], i) => <circle key={y} className="ny-light" cx={x} cy={y} r="2.4" fill={BULB_COLORS[i % 3]} />)}
            {lit && <path fill="#ffd98a" transform="translate(0 -2) scale(.55)" d="M0-17 4.6-5.6 16.8-5 7.4 2.8 10.4 14.6 0 8-10.4 14.6-7.4 2.8-16.8-5-4.6-5.6Z" />}
          </svg>
        </div>
      ))}
    </>
  )
}

/** Снежинки ITECX: с буквой X на концах лучей и «атом» из трёх орбит. */
const SNOW = {
  color: '#e6f0ff',
  density: 12000,
  shapes: [
    { arm: 'M0 0V-6.2M-1.9-9.8 1.9-6M1.9-9.8-1.9-6', n: 6 },
    { arm: 'M0-10C3.4-10 3.4 10 0 10C-3.4 10-3.4-10 0-10M0-1.4A1.4 1.4 0 0 1 0 1.4', n: 3 },
  ],
  colors: ['#eaf3ff', '#8fc1ff', '#eaf3ff', '#8fc1ff', '#ff4a57'],
}

/** Снегопад за логотипом и планетой, поздравление под горизонтом и выключатель снега. */
export function SnowSky({ on }: { on: boolean }) {
  const year = useNewYear()
  const sky = useRef<HTMLDivElement>(null)
  const active = Boolean(year) && on
  useEffect(() => (active && sky.current ? startSnow(sky.current, SNOW) : undefined), [active])
  return active ? <div ref={sky} className="ny-snow" aria-hidden="true" /> : null
}

export function useSnow() {
  const [snow, setSnow] = useState(true)
  useEffect(() => setSnow(readSnow()), [])
  return [snow, (on: boolean) => { saveSnow(on); setSnow(on) }] as const
}

export function Greeting({ snow, onSnow }: { snow: boolean; onSnow: (on: boolean) => void }) {
  const t = useContent().ui
  const year = useNewYear()
  if (!year) return null
  const label = snow ? t.snowOff : t.snowOn
  return (
    <p className="ny-greeting">
      <span>{t.newYear.replace('{year}', String(year))}</span>
      <button type="button" className="press" aria-label={label} title={label} data-on={snow} onClick={() => onSnow(!snow)}>
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <path d="M12 2v20M3.3 7l17.4 10M20.7 7 3.3 17M9 3.5l3 3 3-3M9 20.5l3-3 3 3M3.2 10.6l4.1-1.1-1.1-4.1M20.8 13.4l-4.1 1.1 1.1 4.1M20.8 10.6l-4.1-1.1 1.1-4.1M3.2 13.4l4.1 1.1-1.1 4.1" />
        </svg>
      </button>
    </p>
  )
}
