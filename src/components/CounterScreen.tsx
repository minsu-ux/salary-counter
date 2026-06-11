import { useEffect, useRef, useState, useCallback } from 'react'
import type { SalarySettings } from '../lib/calc'
import { calcTodayEarned } from '../lib/calc'
import { CoinParticles } from './CoinParticles'

interface Props {
  settings: SalarySettings
  onOpenSettings: () => void
}

export function CounterScreen({ settings, onOpenSettings }: Props) {
  const [earned, setEarned] = useState(() => calcTodayEarned(settings))
  const [bouncing, setBouncing] = useState(false)
  const [particleTrigger, setParticleTrigger] = useState(0)
  const prevEarnedRef = useRef(earned)
  const intervalRef = useRef<ReturnType<typeof setInterval> | null>(null)

  const tick = useCallback(() => {
    const next = calcTodayEarned(settings)
    setEarned(next)

    if (Math.floor(next) > Math.floor(prevEarnedRef.current)) {
      setBouncing(true)
      setParticleTrigger(t => t + 1)
      setTimeout(() => setBouncing(false), 150)
    }
    prevEarnedRef.current = next
  }, [settings])

  useEffect(() => {
    intervalRef.current = setInterval(tick, 100)
    return () => {
      if (intervalRef.current) clearInterval(intervalRef.current)
    }
  }, [tick])

  const formatted = earned.toLocaleString('ko-KR', {
    maximumFractionDigits: 0,
  })

  return (
    <div style={{
      width: '100%',
      minHeight: '100vh',
      display: 'flex',
      flexDirection: 'column',
      alignItems: 'center',
      justifyContent: 'center',
    }}>
      <button className="settings-btn" onClick={onOpenSettings} aria-label="설정">⚙</button>

      <p style={{ fontSize: 10, color: 'var(--gray)', marginBottom: 20, letterSpacing: 2 }}>
        TODAY EARNED
      </p>

      <p
        className={bouncing ? 'bounce' : ''}
        style={{
          fontSize: 'clamp(28px, 8vw, 56px)',
          color: 'var(--gold)',
          textShadow: '0 0 20px rgba(255,215,0,0.4)',
          letterSpacing: '-1px',
          lineHeight: 1.2,
        }}
      >
        ₩ {formatted}
      </p>

      <CoinParticles trigger={particleTrigger} />
    </div>
  )
}
