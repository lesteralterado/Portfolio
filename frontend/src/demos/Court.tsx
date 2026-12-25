import { useState } from 'react'

const hours = ['4 PM', '5 PM', '6 PM', '7 PM', '8 PM']
const taken = new Set(['1-6 PM', '1-7 PM', '2-5 PM', '3-6 PM', '3-8 PM', '4-4 PM', '4-7 PM'])

export default function Court() {
  const [pick, setPick] = useState('')
  const [booked, setBooked] = useState(false)
  const [court, hour] = pick.split('-')
  return (
    <div className="court">
      <div className="grid" role="group" aria-label="Open court times tonight">
        <span />{hours.map(h => <b key={h}>{h}</b>)}
        {['1', '2', '3', '4'].map(c => [
          <b key={c}>Court {c}</b>,
          ...hours.map(h => {
            const id = `${c}-${h}`, off = taken.has(id)
            return <button key={id} disabled={off} aria-pressed={pick === id} aria-label={`Court ${c}, ${h}${off ? ', taken' : ''}`} onClick={() => { setPick(id); setBooked(false) }} />
          }),
        ])}
      </div>
      <div className="slip" aria-live="polite">
        {!pick && <p>Tap an open square to choose a court.</p>}
        {pick && !booked && <><p><b>Court {court}, {hour}</b></p><button className="btn small" onClick={() => setBooked(true)}>Book it</button></>}
        {booked && <p><b>Court {court} is yours at {hour}.</b> Pay at the venue.</p>}
      </div>
    </div>
  )
}
