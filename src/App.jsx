import { useEffect, useState } from 'react'
import { Dashboard } from './components/Dashboard.jsx'
import { LoginScreen } from './components/LoginScreen.jsx'
import { useTasks } from './hooks/useTasks.js'
import './App.css'

const PREFERENCES_KEY = 'todo-acessivel.preferences'

function loadPreferences() {
  const defaults = { theme: 'light', textSize: '100', highContrast: false, reduceMotion: false }
  try {
    const saved = JSON.parse(localStorage.getItem(PREFERENCES_KEY))
    return { ...defaults, ...saved }
  } catch {
    return defaults
  }
}

export default function App() {
  const [isLoggedIn, setIsLoggedIn] = useState(() => {
    const params = new URLSearchParams(window.location.search)
    const isDashboardPath = /^\/dashboard\/?$/.test(window.location.pathname)
    return isDashboardPath || params.get('preview') === 'dashboard'
  })
  const [preferences, setPreferences] = useState(loadPreferences)
  const { tasks, addTask, updateTask, toggleTask, removeTask } = useTasks()

  useEffect(() => {
    const root = document.documentElement
    root.dataset.theme = preferences.theme
    root.dataset.contrast = preferences.highContrast ? 'high' : 'normal'
    root.dataset.motion = preferences.reduceMotion ? 'reduced' : 'full'
    root.dataset.textSize = preferences.textSize
    root.style.setProperty('--font-scale', `${Number(preferences.textSize) / 100}`)
    try {
      localStorage.setItem(PREFERENCES_KEY, JSON.stringify(preferences))
    } catch {
      // As preferências continuam aplicadas durante esta sessão.
    }
  }, [preferences])

  useEffect(() => {
    let tabNavigationPending = false
    let resetTimer

    function handleKeyDown(event) {
      if (event.key !== 'Tab') return
      tabNavigationPending = true
      window.clearTimeout(resetTimer)
      resetTimer = window.setTimeout(() => { tabNavigationPending = false }, 100)
    }

    function handleFocusIn(event) {
      if (!tabNavigationPending || !(event.target instanceof HTMLElement)) return
      tabNavigationPending = false
      window.clearTimeout(resetTimer)
      const focusedElement = event.target

      window.requestAnimationFrame(() => {
        if (!focusedElement.isConnected || document.activeElement !== focusedElement) return
        const bounds = focusedElement.getBoundingClientRect()
        const margin = 16
        const isOutOfView = bounds.top < margin || bounds.bottom > window.innerHeight - margin
        if (!isOutOfView) return

        const systemReducesMotion = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches ?? false
        focusedElement.scrollIntoView({
          block: 'nearest',
          inline: 'nearest',
          behavior: preferences.reduceMotion || systemReducesMotion ? 'auto' : 'smooth',
        })
      })
    }

    document.addEventListener('keydown', handleKeyDown, true)
    document.addEventListener('focusin', handleFocusIn, true)
    return () => {
      window.clearTimeout(resetTimer)
      document.removeEventListener('keydown', handleKeyDown, true)
      document.removeEventListener('focusin', handleFocusIn, true)
    }
  }, [preferences.reduceMotion])

  if (!isLoggedIn) return <LoginScreen onLogin={() => setIsLoggedIn(true)} />

  return (
    <Dashboard
      tasks={tasks}
      onAddTask={addTask}
      onUpdateTask={updateTask}
      onToggleTask={toggleTask}
      onRemoveTask={removeTask}
      preferences={preferences}
      onPreferencesChange={setPreferences}
      onLogout={() => setIsLoggedIn(false)}
    />
  )
}
