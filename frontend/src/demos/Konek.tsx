import { useState } from 'react'
import { Phone } from './Phone'

export default function Konek() {
  const [open, setOpen] = useState(false)
  return (
    <div className={`konek ${open ? 'open' : ''}`}>
      <Phone label="Phone that reads the card">
        <div className="clock">9:41</div>
        <div className="inbox" aria-live="polite">
          {open
            ? <div className="card profile"><i aria-hidden="true">LR</i><b>Lester Royales</b><p>Software developer, Cebu</p><a className="btn small" href="#contact">Message me</a></div>
            : <p className="quiet">Hold a card near this phone.</p>}
        </div>
      </Phone>
      <button className="nfc" onClick={() => setOpen(!open)} aria-pressed={open}>
        <b>Konek+</b><span>{open ? 'Take the card away' : 'Tap this card on the phone'}</span>
      </button>
    </div>
  )
}
