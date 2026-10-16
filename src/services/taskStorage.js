const STORAGE_KEY = 'todo-acessivel.tasks'

export function loadTasks() {
  try {
    const savedTasks = localStorage.getItem(STORAGE_KEY)
    return savedTasks ? JSON.parse(savedTasks) : []
  } catch {
    return []
  }
}

export function saveTasks(tasks) {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(tasks))
  } catch {
    // A lista continua funcionando durante a sessão, mesmo sem armazenamento local.
  }
}
