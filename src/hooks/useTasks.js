import { useEffect, useState } from 'react'
import { loadTasks, saveTasks } from '../services/taskStorage.js'

export function useTasks() {
  const [tasks, setTasks] = useState(loadTasks)

  useEffect(() => {
    saveTasks(tasks)
  }, [tasks])

  function addTask(taskDetails) {
    const details = typeof taskDetails === 'string' ? { title: taskDetails } : taskDetails
    const newTask = {
      id: globalThis.crypto?.randomUUID?.() ?? `${Date.now()}-${Math.random()}`,
      title: details.title.trim(),
      description: details.description?.trim() ?? '',
      category: details.category || 'Estudos',
      dueDate: details.dueDate || '',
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

  function updateTask(taskId, taskDetails) {
    const updatedDetails = {
      title: taskDetails.title.trim(),
      description: taskDetails.description.trim(),
      category: taskDetails.category || 'Estudos',
      dueDate: taskDetails.dueDate || '',
    }

    if (!updatedDetails.title || !updatedDetails.description || !updatedDetails.dueDate) return

    setTasks((currentTasks) =>
      currentTasks.map((task) =>
        task.id === taskId ? { ...task, ...updatedDetails } : task,
      ),
    )
  }

  function removeTask(taskId) {
    setTasks((currentTasks) => currentTasks.filter((task) => task.id !== taskId))
  }

  return { tasks, addTask, updateTask, toggleTask, removeTask }
}
