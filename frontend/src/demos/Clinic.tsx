import { useState } from 'react'
import { Phone, Sms } from './Phone'

const times = ['9:00 AM', '10:30 AM', '2:00 PM']
type Step = 'pick' | 'booked' | 'confirmed' | 'here'
const status = { pick: 'Not booked', booked: 'Reminder sent', confirmed: 'Confirmed', here: 'Checked in' }

/** A made-up pattern that only looks like a QR code. */
const cells = Array.from({ length: 121 }, (_, i) => {
  const x = i % 11, y = Math.floor(i / 11)
  const corner = (cx: number, cy: number) => x >= cx && x < cx + 3 && y >= cy && y < cy + 3
  if (corner(0, 0) || corner(8, 0) || corner(0, 8)) return !((x === 1 || x === 9) && (y === 1 || y === 9))
  return (x * 7 + y * 5 + x * y) % 3 === 0
})

export default function Clinic() {
  const [step, setStep] = useState<Step>('pick')
  const [time, setTime] = useState('')
  const rows = [
    ['8:30 AM', 'Carlo', 'Checkup', 'Checked in'],
    [time || '—', 'You', 'Cleaning', status[step]],
    ['3:30 PM', 'Bea', 'Braces', 'Confirmed'],
  ]
  return (
    <div className="clinic">
      <div className="desk">
        <h3>Front desk, tomorrow</h3>
        <table>
          <thead><tr><th>Time</th><th>Patient</th><th>Visit</th><th>Status</th></tr></thead>
          <tbody aria-live="polite">
            {rows.map(r => <tr key={r[1]} className={r[1] === 'You' ? 'you' : ''}>{r.map((c, i) => <td key={i}>{i === 3 ? <span key={c} className={`tag s-${c.split(' ')[0].toLowerCase()}`}>{c}</span> : c}</td>)}</tr>)}
          </tbody>
        </table>
        <p className="hint">
          {step === 'pick' && 'Pick a time on the phone. The desk updates by itself.'}
          {step === 'booked' && 'A reminder went out. Nobody at the desk had to type it.'}
          {step === 'confirmed' && 'The clinic knows you are coming. Now scan in.'}
          {step === 'here' && 'Your record opens at the desk. No forms to fill in again.'}
        </p>
        {step === 'here' && <button className="textlink" onClick={() => { setStep('pick'); setTime('') }}>Start again</button>}
      </div>
      <Phone label="Patient's phone">
        <div className="clock">{step === 'pick' ? '6:12' : step === 'here' ? time.replace(/ .M/, '') : '6:13'}</div>
        <div aria-live="polite" className="inbox" key={step}>
          {step === 'pick' && <div className="card"><b>Book a cleaning</b><p>Tomorrow at</p>{times.map(t => <button key={t} className="btn small" onClick={() => { setTime(t); setStep('booked') }}>{t}</button>)}</div>}
          {step === 'booked' && <><Sms from="Ngiti Dental">Hi! Your cleaning is <mark>tomorrow at {time}</mark>. Can you make it?</Sms><button className="btn small" onClick={() => setStep('confirmed')}>Yes, confirm</button></>}
          {step === 'confirmed' && <div className="card"><b>Your check-in code</b><svg viewBox="-1 -1 13 13" role="img" aria-label="Sample check-in code"><rect x="-1" y="-1" width="13" height="13" fill="#fff" />{cells.map((on, i) => on && <rect key={i} x={i % 11} y={Math.floor(i / 11)} width="1.02" height="1.02" fill="#14163a" />)}</svg><button className="btn small" onClick={() => setStep('here')}>Scan at the desk</button></div>}
          {step === 'here' && <div className="card done"><b>You're checked in</b><p>Please take a seat. We'll call you soon.</p></div>}
        </div>
      </Phone>
    </div>
  )
}
