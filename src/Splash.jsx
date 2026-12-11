import { useEffect, useState } from 'react'
import { company } from './content.js'

const SHOW_MS = 1900
const FADE_MS = 600
const KEY = 'techlify-splash-seen'

// Shown once per browser session; click or press a key to skip.
function alreadySeen() {
  try { return sessionStorage.getItem(KEY) === '1' } catch { return false }
}

export default function Splash() {
  const [phase, setPhase] = useState(() => (alreadySeen() ? 'gone' : 'show'))

  useEffect(() => {
    if (phase === 'gone') return
    document.documentElement.style.overflow = 'hidden'
    return () => { document.documentElement.style.overflow = '' }
  }, [phase])

  useEffect(() => {
    if (phase === 'show') {
      const timer = setTimeout(() => setPhase('leave'), SHOW_MS)
      return () => clearTimeout(timer)
    }
    if (phase === 'leave') {
      try { sessionStorage.setItem(KEY, '1') } catch { /* private mode: splash just shows again next visit */ }
      const timer = setTimeout(() => setPhase('gone'), FADE_MS)
      return () => clearTimeout(timer)
    }
  }, [phase])

  useEffect(() => {
    if (phase !== 'show') return
    const skip = () => setPhase('leave')
    window.addEventListener('keydown', skip)
    return () => window.removeEventListener('keydown', skip)
  }, [phase])

  if (phase === 'gone') return null

  return (
    <div
      className={`splash${phase === 'leave' ? ' leave' : ''}`}
      onClick={() => setPhase('leave')}
      role="status"
      aria-label={`Loading ${company.name}`}
    >
      <div className="splash-inner">
        <div className="splash-mark">
          <span className="ring" />
          <img src="./logo-mark.png" alt="" width="96" height="96" />
        </div>
        <p className="splash-name" aria-hidden="true">
          {company.name.split('').map((ch, i) => (
            <span key={i} style={{ animationDelay: `${0.5 + i * 0.04}s` }}>{ch === ' ' ? ' ' : ch}</span>
          ))}
        </p>
        <p className="splash-tag">Software · Digital products · Consulting</p>
        <div className="splash-bar"><i style={{ animationDuration: `${SHOW_MS - 200}ms` }} /></div>
      </div>
    </div>
  )
}
