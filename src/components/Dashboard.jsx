import { useRef, useState } from 'react'
import { TaskFilters } from './TaskFilters.jsx'
import { TaskForm } from './TaskForm.jsx'
import { TaskList } from './TaskList.jsx'

const filters = [
  { id: 'all', label: 'Todas' },
  { id: 'active', label: 'Pendentes' },
  { id: 'completed', label: 'Concluídas' },
]

function PreferencesMenu({ preferences, onChange }) {
  const detailsRef = useRef(null)
  const summaryRef = useRef(null)

  function update(key, value) {
    onChange({ ...preferences, [key]: value })
  }

  return (
    <details
      ref={detailsRef}
      className="preferences-menu"
      onKeyDown={(event) => {
        if (event.key === 'Escape' && detailsRef.current?.open) {
          detailsRef.current.open = false
          summaryRef.current?.focus()
        }
      }}
    >
      <summary ref={summaryRef} aria-label="Abrir preferências de acessibilidade">
        <svg viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M4 7h9m4 0h3M4 17h3m4 0h9M13 4v6M7 14v6" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round"/></svg>
        <span>Acessibilidade</span>
      </summary>
      <div className="preferences-popover" aria-label="Preferências de acessibilidade">
        <h2>Preferências de acessibilidade</h2>
        <fieldset className="preference-fieldset">
          <legend>Tema</legend>
          <div className="theme-options">
            <label><input type="radio" name="theme" value="light" checked={preferences.theme === 'light'} onChange={() => update('theme', 'light')} /><span>Claro</span></label>
            <label><input type="radio" name="theme" value="dark" checked={preferences.theme === 'dark'} onChange={() => update('theme', 'dark')} /><span>Escuro</span></label>
          </div>
        </fieldset>
        <div className="preference-control">
          <label htmlFor="text-size">Zoom do texto</label>
          <select id="text-size" value={preferences.textSize} onChange={(event) => update('textSize', event.target.value)}>
            <option value="100">Padrão (100%)</option>
            <option value="115">Maior (115%)</option>
            <option value="130">Bem maior (130%)</option>
            <option value="150">Ampliado (150%)</option>
            <option value="175">Muito ampliado (175%)</option>
            <option value="200">Máximo (200%)</option>
          </select>
        </div>
        <label className="preference-toggle"><input type="checkbox" checked={preferences.highContrast} onChange={(event) => update('highContrast', event.target.checked)} /><span>Alto contraste</span></label>
        <label className="preference-toggle"><input type="checkbox" checked={preferences.reduceMotion} onChange={(event) => update('reduceMotion', event.target.checked)} /><span>Reduzir animações</span></label>
      </div>
    </details>
  )
}

function formatToday() {
  const formatted = new Intl.DateTimeFormat('pt-BR', {
    weekday: 'long',
    day: '2-digit',
    month: 'long',
  }).format(new Date())
  return formatted.charAt(0).toLocaleUpperCase('pt-BR') + formatted.slice(1)
}

export function Dashboard({ tasks, onAddTask, onUpdateTask, onToggleTask, onRemoveTask, preferences, onPreferencesChange, onLogout }) {
  const [activeFilter, setActiveFilter] = useState('all')
  const [sortOrder, setSortOrder] = useState('dueDate')
  const [isAdding, setIsAdding] = useState(false)
  const [announcement, setAnnouncement] = useState('')
  const newTaskButtonRef = useRef(null)
  const completedCount = tasks.filter((task) => task.completed).length
  const pendingCount = tasks.length - completedCount
  const sortedTasks = [...tasks].sort((first, second) => {
    if (sortOrder === 'recent') return 0
    if (!first.dueDate && !second.dueDate) return 0
    if (!first.dueDate) return 1
    if (!second.dueDate) return -1
    return first.dueDate.localeCompare(second.dueDate)
  })
  const visibleTasks = sortedTasks.filter((task) => {
    if (activeFilter === 'active') return !task.completed
    if (activeFilter === 'completed') return task.completed
    return true
  })
  const progress = tasks.length ? Math.round((completedCount / tasks.length) * 100) : 0

  function handleAddTask(task) {
    onAddTask(task)
    setIsAdding(false)
    setAnnouncement(`Tarefa adicionada: ${task.title}.`)
    newTaskButtonRef.current?.focus()
  }

  function handleEditTask(taskId, updatedTask) {
    onUpdateTask(taskId, updatedTask)
    setAnnouncement(`Tarefa atualizada: ${updatedTask.title}.`)
  }

  function cancelAddTask() {
    setIsAdding(false)
    newTaskButtonRef.current?.focus()
  }

  return (
    <div className="dashboard-page">
      <a className="skip-link" href="#main-content">Pular para o conteúdo principal</a>
      <header className="site-header">
        <div className="site-header-inner">
          <a className="dashboard-brand" href="#main-content" aria-label="Task Acessível, início">
            <span className="dashboard-brand-mark" aria-hidden="true"><svg viewBox="0 0 24 24" fill="none"><path d="m7 12.5 3.2 3.2L17.5 8" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/></svg></span>
            <span>Task<strong>Acessível</strong></span>
          </a>
          <nav className="header-actions" aria-label="Ações da conta">
            <PreferencesMenu preferences={preferences} onChange={onPreferencesChange} />
            <span className="account-label">Sua conta</span>
            <button className="logout-button" type="button" onClick={onLogout}>Sair</button>
          </nav>
        </div>
      </header>

      <main className="dashboard-layout" id="main-content" tabIndex="-1">
        <aside className="dashboard-sidebar" aria-label="Resumo do seu espaço de estudos">
          <section className="welcome-section" aria-labelledby="welcome-heading">
            <p className="section-label">SEU ESPAÇO DE ESTUDOS</p>
            <h1 id="welcome-heading">Olá, estudante.</h1>
            <p>Um passo de cada vez. Você está no caminho certo.</p>
          </section>

          <section className="progress-card" id="progress-card" aria-labelledby="progress-heading">
            <div className="progress-card-heading">
              <h2 id="progress-heading">Seu progresso</h2>
              <strong>{completedCount} de {tasks.length}</strong>
            </div>
            {tasks.length > 0 ? (
              <div className="progress-track" role="progressbar" aria-label="Tarefas concluídas" aria-valuemin="0" aria-valuemax={tasks.length} aria-valuenow={completedCount} aria-valuetext={`${completedCount} de ${tasks.length} tarefas concluídas`}>
                <span style={{ width: `${progress}%` }} />
              </div>
            ) : <div className="progress-track progress-track-empty" aria-hidden="true" />}
            <p>{tasks.length ? `${progress}% das tarefas concluídas` : 'Suas tarefas concluídas aparecerão aqui.'}</p>
          </section>

          <nav className="sidebar-nav" aria-label="Navegação do espaço">
            <a href="#task-list" aria-current="location">
              <svg viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M9 6h11M9 12h11M9 18h11M4 6h.01M4 12h.01M4 18h.01" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/></svg>
              <span>Minhas tarefas</span><strong>{tasks.length}</strong>
            </a>
          </nav>

          <section className="accessibility-tip" aria-labelledby="tip-heading">
            <h2 id="tip-heading"><span aria-hidden="true">✦</span> Dica de acessibilidade</h2>
            <p>Use Tab/Shift+Tab para avançar ou voltar. Em Claro/Escuro, use as setas; Enter ou Espaço ativa controles.</p>
          </section>
        </aside>

        <section className="tasks-section" id="task-list" aria-labelledby="tasks-heading">
          <div className="tasks-heading-row">
            <div>
              <p className="section-label">{formatToday()}</p>
              <h2 id="tasks-heading">Minhas tarefas</h2>
              <p className="tasks-intro">Organize seu dia e mantenha o foco no que importa.</p>
            </div>
            <button ref={newTaskButtonRef} className="primary-button new-task-button" type="button" aria-expanded={isAdding} aria-controls="task-composer" onClick={() => setIsAdding((open) => !open)}>
              <svg viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M12 5v14M5 12h14" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/></svg>
              <span>{isAdding ? 'Fechar formulário' : 'Nova tarefa'}</span>
            </button>
          </div>

          <div className="task-composer-region" id="task-composer" hidden={!isAdding}>
            {isAdding && <TaskForm onSave={handleAddTask} onCancel={cancelAddTask} />}
          </div>

          <div className="tasks-toolbar">
            <TaskFilters filters={filters} activeFilter={activeFilter} onChange={setActiveFilter} counts={{ all: tasks.length, active: pendingCount, completed: completedCount }} />
            <div className="sort-control">
              <label htmlFor="task-sort">Ordenar por</label>
              <select id="task-sort" value={sortOrder} onChange={(event) => setSortOrder(event.target.value)}>
                <option value="dueDate">Prazo</option>
                <option value="recent">Mais recentes</option>
              </select>
            </div>
          </div>

          <TaskList tasks={visibleTasks} activeFilter={activeFilter} onToggle={onToggleTask} onEdit={handleEditTask} onRemove={(taskId) => {
            const task = tasks.find((item) => item.id === taskId)
            onRemoveTask(taskId)
            if (task) setAnnouncement(`Tarefa excluída: ${task.title}.`)
          }} />

          <p className="storage-note">Sua lista fica salva neste navegador.</p>
          <p className="visually-hidden" role="status" aria-live="polite">{announcement}</p>
          <p className="keyboard-note"><svg viewBox="0 0 24 24" fill="none" aria-hidden="true"><rect x="3" y="5" width="18" height="14" rx="1.5" stroke="currentColor" strokeWidth="1.6"/><path d="M7 9h1m3 0h1m3 0h1M7 13h1m3 0h1m3 0h1M7 16h1m3 0h1m3 0h1" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round"/></svg><span><kbd>Tab</kbd>/<kbd>Shift+Tab</kbd> avança ou volta; nos temas, use as setas; <kbd>Enter</kbd>/<kbd>Espaço</kbd> ativa.</span></p>
        </section>
      </main>
    </div>
  )
}
