import { describe, it, expect } from 'vitest'
import { calcPerSecond, calcTodayEarned } from './calc'

const baseSettings = {
  monthlySalary: 3_000_000,
  workStartTime: '09:00',
  workEndTime: '18:00',
  workDaysPerWeek: 5,
}

describe('calcPerSecond', () => {
  it('월 실수령액 300만원, 9시간 근무, 주5일 → 초당 약 4.274원', () => {
    // 36,000,000 / (5 * 52 * 9 * 3600) = 36,000,000 / 8,424,000
    expect(calcPerSecond(baseSettings)).toBeCloseTo(4.274, 2)
  })

  it('근무 시간이 짧을수록 초당 수입이 높다', () => {
    const short = { ...baseSettings, workEndTime: '13:00' } // 4시간
    expect(calcPerSecond(short)).toBeGreaterThan(calcPerSecond(baseSettings))
  })
})

describe('calcTodayEarned', () => {
  it('근무 시작 전이면 0', () => {
    const earned = calcTodayEarned(baseSettings, 0 * 3600)
    expect(earned).toBe(0)
  })

  it('근무 시작 1시간 후 → 초당수입 * 3600', () => {
    const perSec = calcPerSecond(baseSettings)
    const earned = calcTodayEarned(baseSettings, 10 * 3600) // 10:00
    expect(earned).toBeCloseTo(perSec * 3600, 0)
  })

  it('근무 종료 후에는 하루 전체 수입으로 고정', () => {
    const perSec = calcPerSecond(baseSettings)
    const fullDay = perSec * 9 * 3600
    const earned = calcTodayEarned(baseSettings, 20 * 3600) // 20:00 (종료 후)
    expect(earned).toBeCloseTo(fullDay, 0)
  })
})
