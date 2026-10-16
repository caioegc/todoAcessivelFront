import { useEffect, useState } from 'react'
import { loadTasks, saveTasks } from '../services/taskStorage.js'

export function useTasks() {
  const [tasks, setTasks] = useState(loadTasks)

  useEffect(() => {
    saveTasks(tasks)
  }, [tasks])

  function addTask(title) {
    const newTask = {
      id: globalThis.crypto?.randomUUID?.() ?? `${Date.now()}-${Math.random()}`,
      title: title.trim(),
      completed: false,
    }

    if (newTask.title) {
      setTasks((currentTasks) => [newTask, ...currentTasks])
    }
  }

  function toggleTask(taskId) {
    setTasks((currentTasks) =>
      currentTasks.map((task) =>
        task.id === taskId ? { ...task, completed: !task.completed } : task,
      ),
    )
  }

  function removeTask(taskId) {
    setTasks((currentTasks) => currentTasks.filter((task) => task.id !== taskId))
  }

  return { tasks, addTask, toggleTask, removeTask }
}
