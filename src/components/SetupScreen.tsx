import { useState } from 'react'
import type { SalarySettings } from '../lib/calc'
import { calcPerSecond } from '../lib/calc'
import { saveSettings } from '../lib/storage'

interface Props {
  onComplete: () => void
}

export function SetupScreen({ onComplete }: Props) {
  const [form, setForm] = useState<SalarySettings>({
    monthlySalary: 0,
    workStartTime: '09:00',
    workEndTime: '18:00',
    workDaysPerWeek: 5,
  })

  const perSec = form.monthlySalary > 0 ? calcPerSecond(form) : null

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault()
    if (form.monthlySalary <= 0) return
    saveSettings(form)
    onComplete()
  }

  return (
    <div style={{ width: '100%', maxWidth: 400, padding: '32px 24px' }}>
      <h1 style={{ fontSize: 14, color: 'var(--gold)', marginBottom: 32, lineHeight: 2 }}>
        SALARY<br />COUNTER
      </h1>

      <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: 20 }}>
        <label style={{ fontSize: 10, color: 'var(--white)', display: 'flex', flexDirection: 'column', gap: 8 }}>
          월 실수령액 (원)
          <input
            type="number"
            min={0}
            placeholder="3000000"
            value={form.monthlySalary || ''}
            onChange={e => setForm(f => ({ ...f, monthlySalary: Number(e.target.value) }))}
          />
        </label>

        <div style={{ display: 'flex', gap: 12 }}>
          <label style={{ fontSize: 10, color: 'var(--white)', display: 'flex', flexDirection: 'column', gap: 8, flex: 1 }}>
            출근
            <input
              type="time"
              value={form.workStartTime}
              onChange={e => setForm(f => ({ ...f, workStartTime: e.target.value }))}
            />
          </label>
          <label style={{ fontSize: 10, color: 'var(--white)', display: 'flex', flexDirection: 'column', gap: 8, flex: 1 }}>
            퇴근
            <input
              type="time"
              value={form.workEndTime}
              onChange={e => setForm(f => ({ ...f, workEndTime: e.target.value }))}
            />
          </label>
        </div>

        <label style={{ fontSize: 10, color: 'var(--white)', display: 'flex', flexDirection: 'column', gap: 8 }}>
          주 근무일수
          <input
            type="number"
            min={1}
            max={7}
            value={form.workDaysPerWeek}
            onChange={e => setForm(f => ({ ...f, workDaysPerWeek: Number(e.target.value) }))}
          />
        </label>

        {perSec !== null && (
          <p style={{ fontSize: 9, color: 'var(--gold)', textAlign: 'center' }}>
            ₩ {perSec.toFixed(3)} / 초
          </p>
        )}

        <button
          type="submit"
          className="pixel-btn"
          disabled={form.monthlySalary <= 0}
          style={{ marginTop: 8, opacity: form.monthlySalary <= 0 ? 0.4 : 1 }}
        >
          START
        </button>
      </form>
    </div>
  )
}
