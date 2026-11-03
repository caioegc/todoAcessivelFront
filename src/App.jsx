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
  const [isLoggedIn, setIsLoggedIn] = useState(false)
  const [preferences, setPreferences] = useState(loadPreferences)
  const { tasks, addTask, updateTask, toggleTask, removeTask } = useTasks()

  useEffect(() => {
    const root = document.documentElement
    root.dataset.theme = preferences.theme
    root.dataset.contrast = preferences.highContrast ? 'high' : 'normal'
    root.dataset.motion = preferences.reduceMotion ? 'reduced' : 'full'
    root.style.setProperty('--font-scale', `${Number(preferences.textSize) / 100}`)
    try {
      localStorage.setItem(PREFERENCES_KEY, JSON.stringify(preferences))
    } catch {
      // As preferências continuam aplicadas durante esta sessão.
    }
  }, [preferences])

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
