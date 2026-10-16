import { useState } from 'react'
import { TaskFilters } from './components/TaskFilters.jsx'
import { TaskForm } from './components/TaskForm.jsx'
import { TaskList } from './components/TaskList.jsx'
import { useTasks } from './hooks/useTasks.js'
import './App.css'

const filters = [
  { id: 'all', label: 'Todas' },
  { id: 'active', label: 'Pendentes' },
  { id: 'completed', label: 'Concluídas' },
]

export default function App() {
  const { tasks, addTask, toggleTask, removeTask } = useTasks()
  const [activeFilter, setActiveFilter] = useState('all')
  const completedCount = tasks.filter((task) => task.completed).length
  const pendingCount = tasks.length - completedCount
  const visibleTasks = tasks.filter((task) => {
    if (activeFilter === 'active') return !task.completed
    if (activeFilter === 'completed') return task.completed
    return true
  })

  return (
    <main className="page-shell">
      <header className="intro">
        <p className="eyebrow">TODO ACESSÍVEL</p>
        <h1>Um passo de cada vez.</h1>
        <p className="intro-copy">
          Organize suas tarefas com calma. O que importa agora é o próximo passo.
        </p>
      </header>

      <section className="task-panel" aria-labelledby="tasks-heading">
        <div className="panel-heading">
          <div>
            <p className="section-label">SUA LISTA</p>
            <h2 id="tasks-heading">
              {pendingCount === 1 ? '1 tarefa pendente' : `${pendingCount} tarefas pendentes`}
            </h2>
          </div>
          <p className="progress-count" aria-label={`${completedCount} de ${tasks.length} tarefas concluídas`}>
            <span>{completedCount}</span>
            <span className="progress-divider" aria-hidden="true">/</span>
            <span>{tasks.length}</span>
          </p>
        </div>

        <TaskForm onAdd={addTask} />

        <div className="list-toolbar">
          <h3>Tarefas</h3>
          <TaskFilters filters={filters} activeFilter={activeFilter} onChange={setActiveFilter} />
        </div>

        <TaskList
          tasks={visibleTasks}
          activeFilter={activeFilter}
          onToggle={toggleTask}
          onRemove={removeTask}
        />

        <p className="storage-note">Sua lista fica salva neste navegador.</p>
      </section>

      <footer className="page-footer">Feito para ajudar, um passo de cada vez.</footer>
    </main>
  )
}
