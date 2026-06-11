import type { SalarySettings } from './calc'

const KEY = 'salary-settings'

export function loadSettings(): SalarySettings | null {
  try {
    const raw = localStorage.getItem(KEY)
    if (!raw) return null
    return JSON.parse(raw) as SalarySettings
  } catch {
    return null
  }
}

export function saveSettings(settings: SalarySettings): void {
  localStorage.setItem(KEY, JSON.stringify(settings))
}

export function clearSettings(): void {
  localStorage.removeItem(KEY)
}
