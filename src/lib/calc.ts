export interface SalarySettings {
  monthlySalary: number
  workStartTime: string  // "HH:MM"
  workEndTime: string    // "HH:MM"
  workDaysPerWeek: number
}

function parseTimeToSeconds(time: string): number {
  const [h, m] = time.split(':').map(Number)
  return h * 3600 + m * 60
}

export function calcPerSecond(settings: SalarySettings): number {
  const startSec = parseTimeToSeconds(settings.workStartTime)
  const endSec = parseTimeToSeconds(settings.workEndTime)
  const workSecondsPerDay = endSec - startSec
  const workSecondsPerYear = settings.workDaysPerWeek * 52 * workSecondsPerDay
  return (settings.monthlySalary * 12) / workSecondsPerYear
}

// nowSeconds: 오늘 00:00 기준 경과 초 (테스트 주입용, 기본값은 현재 시각)
export function calcTodayEarned(
  settings: SalarySettings,
  nowSeconds?: number
): number {
  const now = nowSeconds ?? (() => {
    const d = new Date()
    return d.getHours() * 3600 + d.getMinutes() * 60 + d.getSeconds() + d.getMilliseconds() / 1000
  })()

  const startSec = parseTimeToSeconds(settings.workStartTime)
  const endSec = parseTimeToSeconds(settings.workEndTime)

  if (now < startSec) return 0
  const elapsed = Math.min(now, endSec) - startSec
  return elapsed * calcPerSecond(settings)
}
