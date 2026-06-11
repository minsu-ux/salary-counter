import { useEffect, useRef } from 'react'

interface Props {
  trigger: number  // 값이 바뀔 때마다 파티클 생성
}

export function CoinParticles({ trigger }: Props) {
  const containerRef = useRef<HTMLDivElement>(null)
  const counterRef = useRef(0)

  useEffect(() => {
    if (!containerRef.current || trigger === 0) return

    const x = Math.random() * window.innerWidth
    const y = window.innerHeight * 0.4 + Math.random() * 100

    const el = document.createElement('div')
    el.className = 'particle'
    el.textContent = '₩'
    el.style.left = `${x}px`
    el.style.top = `${y}px`
    containerRef.current.appendChild(el)

    const timer = setTimeout(() => el.remove(), 1000)
    return () => clearTimeout(timer)
  }, [trigger])

  return <div ref={containerRef} style={{ position: 'fixed', inset: 0, pointerEvents: 'none' }} />
}
