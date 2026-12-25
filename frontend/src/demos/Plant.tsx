import { useEffect, useRef, useState } from 'react'
import { Phone, Sms } from './Phone'

const MIN = 50, MAX = 75, GOAL = 62, DRY = 38
type Step = 'fine' | 'drying' | 'dry' | 'watering'
/** Demo rule: the pump raises soil moisture by 2 points a minute. */
const minutesFor = (soil: number) => Math.ceil((GOAL - soil) / 2)

export default function Plant() {
  const [soil, setSoil] = useState(GOAL)
  const [step, setStep] = useState<Step>('fine')
  const [fil, setFil] = useState(false)
  const [watered, setWatered] = useState(false)
  const frame = useRef(0)
  useEffect(() => () => cancelAnimationFrame(frame.current), [])

  function run(to: number, ms: number, during: Step, after: Step) {
    setStep(during)
    const from = soil, start = performance.now()
    const time = matchMedia('(prefers-reduced-motion: reduce)').matches ? 1 : ms
    const tick = (now: number) => {
      const t = Math.min(1, Math.max(0, (now - start) / time))
      setSoil(from + (to - from) * t)
      if (t < 1) frame.current = requestAnimationFrame(tick)
      else setStep(after)
    }
    frame.current = requestAnimationFrame(tick)
  }

  const level = Math.round(soil)
  const need = minutesFor(DRY)
  const left = Math.max(0, Math.ceil((GOAL - soil) / 2))
  const droop = Math.min(1, Math.max(0, (GOAL - soil) / (GOAL - DRY)))
  const alerted = step === 'dry' || step === 'watering'
  const status = step === 'watering' ? `Watering, ${left} min left` : level < MIN ? 'Too dry' : 'Just right'

  return (
    <div className="plant">
      <svg viewBox="0 0 560 470" role="img" aria-label={`Tomato plant. Soil moisture ${level} percent. ${status}.`}>
        <rect width="560" height="470" fill="#ffc21a" />
        <circle cx="96" cy="92" r="50" fill="#fff" />
        <path d="M0 250 Q140 190 290 236 T560 214 V300 H0Z" fill="#f0a500" />
        <rect y="286" width="560" height="184" fill="#a8683a" />
        <rect className="wet" y="286" width="560" height="184" fill="#4a2412" style={{ opacity: soil / 85 }} />
        {[[60, 340], [150, 420], [420, 350], [505, 430], [350, 440], [96, 392]].map(([x, y]) => <ellipse key={x} cx={x} cy={y} rx="11" ry="6" fill="#c98a55" />)}
        <path d="M250 288 q-10 44 -52 64 M250 288 q0 60 6 100 M250 288 q14 46 56 58" stroke="#f0d3a8" strokeWidth="5" fill="none" strokeLinecap="round" />
        <path d="M40 262 V290 M140 262 V290" stroke="#14163a" strokeWidth="7" />
        <path d="M0 262 H222" stroke="#1b3cc9" strokeWidth="15" />
        <path d="M214 262 v12" stroke="#1b3cc9" strokeWidth="17" />
        {step === 'watering' && [0, 1, 2].map(i => <path key={i} className="drop" style={{ animationDelay: `${i * 0.22}s` }} d="M214 278 q-9 14 0 18 q9 -4 0 -18" fill="#1b3cc9" />)}
        <g className="stem" style={{ transform: `rotate(${droop * 9}deg)` }}>
          <path d="M250 290 C246 220 254 150 250 74" stroke="#17733a" strokeWidth="11" fill="none" strokeLinecap="round" />
          {[[250, 232, -1], [250, 196, 1], [251, 152, -1], [251, 118, 1], [250, 80, -1]].map(([x, y, side]) => (
            <g key={y} transform={`translate(${x} ${y}) scale(${side} 1)`}>
              <g className="leaf" style={{ transform: `rotate(${droop * 52}deg)` }}>
                <path d="M0 0 C20 -44 72 -52 104 -26 C84 8 34 18 0 0" fill={droop > 0.6 ? '#7d9a35' : '#1f9149'} />
                <path d="M4 -2 Q50 -22 94 -24" stroke="#17733a" strokeWidth="3" fill="none" />
              </g>
            </g>
          ))}
          {[[222, 176], [288, 216], [216, 252]].map(([x, y]) => <g key={x}><circle cx={x} cy={y} r="20" fill="#d92b18" /><path d={`M${x - 9} ${y - 17} l9 6 l9 -6`} stroke="#17733a" strokeWidth="5" fill="none" /></g>)}
        </g>
        <g transform="translate(30 300)">
          <rect width="126" height="60" rx="8" fill="#fff" />
          <text x="13" y="21" fontSize="14" fontWeight="600" fill="#14163a">Soil moisture</text>
          <text x="13" y="49" fontSize="27" className="num" fill={level < MIN ? '#b81f0e' : '#14163a'}>{level}%</text>
        </g>
      </svg>

      <Phone label="Farmer's phone">
        <div className="clock">{alerted ? '7:00' : '6:30'}</div>
        <div aria-live="polite" className="inbox">
          {alerted ? (
            <Sms from="Smart Plant Care">
              {fil
                ? <>Diligan ang kamatis <mark>ngayong 5:00 PM</mark>, sa loob ng <mark>{need} minuto</mark>. Basa ng lupa: {DRY}% (target {MIN}–{MAX}%).</>
                : <>Water your tomatoes <mark>today at 5:00 PM</mark> for <mark>{need} minutes</mark>. Soil moisture is {DRY}% (target {MIN}–{MAX}%).</>}
            </Sms>
          ) : <p className="quiet">{watered ? 'All good. The soil has enough water.' : 'No alerts. The soil has enough water.'}</p>}
        </div>
        <button className="lang" onClick={() => setFil(!fil)}>{fil ? 'Read in English' : 'Basahin sa Filipino'}</button>
      </Phone>

      <div className="controls">
        {step === 'dry' || step === 'watering'
          ? <button className="btn mango" disabled={step === 'watering'} onClick={() => { setWatered(true); run(GOAL, 3200, 'watering', 'fine') }}>{step === 'watering' ? status : `Water for ${need} minutes`}</button>
          : <button className="btn mango" disabled={step === 'drying'} onClick={() => run(DRY, 1800, 'drying', 'dry')}>{step === 'drying' ? 'Drying out…' : 'Skip two dry days'}</button>}
        <span>{status}</span>
      </div>
    </div>
  )
}
