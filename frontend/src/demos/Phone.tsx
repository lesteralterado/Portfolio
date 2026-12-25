import type { ReactNode } from 'react'

export function Phone({ children, label }: { children: ReactNode; label: string }) {
  return (
    <div className="phone" role="group" aria-label={label}>
      <div className="screen">{children}</div>
    </div>
  )
}

export function Sms({ from, children }: { from: string; children: ReactNode }) {
  return (
    <div className="sms">
      <b>{from}</b>
      <p>{children}</p>
    </div>
  )
}
