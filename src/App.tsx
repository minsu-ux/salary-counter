import { useState } from 'react'
import { loadSettings, clearSettings } from './lib/storage'
import type { SalarySettings } from './lib/calc'
import { SetupScreen } from './components/SetupScreen'
import { CounterScreen } from './components/CounterScreen'

export default function App() {
  const [settings, setSettings] = useState<SalarySettings | null>(() => loadSettings())

  function handleSetupComplete() {
    setSettings(loadSettings())
  }

  function handleOpenSettings() {
    clearSettings()
    setSettings(null)
  }

  if (!settings) {
    return <SetupScreen onComplete={handleSetupComplete} />
  }

  return <CounterScreen settings={settings} onOpenSettings={handleOpenSettings} />
}
