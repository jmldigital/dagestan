import { useEffect, useState } from 'react'
import asia from './media/asia.webp'

function clock(timeZone: string) {
  return new Intl.DateTimeFormat('ru-RU', { hour: '2-digit', minute: '2-digit', timeZone })
}
const makhachkala = clock('Europe/Moscow')
const beijing = clock('Asia/Shanghai')

// The two points are projected onto the same 2800 × 1680 plane as the globe.
export function Globe() {
  const [now, setNow] = useState(Date.now)
  useEffect(() => {
    const timer = setInterval(() => setNow(Date.now()), 10000)
    return () => clearInterval(timer)
  }, [])

  return (
    <div className="globe">
      <img src={asia} alt="" fetchPriority="high" width="2000" height="1200" />
      <svg viewBox="0 0 2800 1680" fill="none" aria-hidden="true">
        <g stroke="var(--aqua)" opacity=".48" strokeWidth="1.7">
          <path d="M1059 677Q455 66 678 885 M1969 888Q2120 105 2586 893 M1059 677Q1584 741 1680 1495" />
          <path
            strokeDasharray="8 12"
            d="M720 1231Q617 526 1059 677 M1969 888Q1512 552 1202 1308 M1969 888Q2265 954 2095 1200"
          />
        </g>
        <path id="flight" d="M1059 677C1230 -96 1852 -68 1969 888" pathLength="100" />
        <use href="#flight" className="signal" />
      </svg>
      <div className="city origin">
        Махачкала <time>{makhachkala.format(now)}</time>
      </div>
      <div className="city destination">
        Пекин <time>{beijing.format(now)}</time>
      </div>
    </div>
  )
}
