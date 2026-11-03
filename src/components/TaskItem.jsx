import { useEffect, useRef, useState } from 'react'
import { TaskForm } from './TaskForm.jsx'

function formatDueDate(value) {
  if (!value) return null
  const [year, month, day] = value.split('-').map(Number)
  return new Intl.DateTimeFormat('pt-BR', { day: '2-digit', month: '2-digit' }).format(new Date(year, month - 1, day))
}

export function TaskItem({ task, onToggle, onRemove, onEdit }) {
  const [isEditing, setIsEditing] = useState(false)
  const editButtonRef = useRef(null)
  const shouldRestoreFocus = useRef(false)
  const dueDate = formatDueDate(task.dueDate)

  useEffect(() => {
    if (shouldRestoreFocus.current) {
      shouldRestoreFocus.current = false
      editButtonRef.current?.focus()
    }
  }, [isEditing])

  function closeEditor() {
    shouldRestoreFocus.current = true
    setIsEditing(false)
  }

  if (isEditing) {
    return (
      <li className="task-item task-item-editing">
        <TaskForm
          key={task.id}
          initialTask={task}
          heading={`Editar tarefa: ${task.title}`}
          submitLabel="Salvar alterações"
          onSave={(updatedTask) => { onEdit(task.id, updatedTask); closeEditor() }}
          onCancel={closeEditor}
        />
      </li>
    )
  }

  return (
    <li className={`task-item${task.completed ? ' is-completed' : ''}`}>
      <div className="task-item-main">
        <label className="task-label">
          <input
            type="checkbox"
            checked={task.completed}
            onChange={() => onToggle(task.id)}
            aria-label={`${task.completed ? 'Reabrir' : 'Concluir'} tarefa: ${task.title}`}
          />
          <span className="task-card-content">
            <span className="task-meta">
              <span className="task-category">{task.category || 'Estudos'}</span>
              {dueDate && <time className="task-due-date" dateTime={task.dueDate}>{dueDate}</time>}
              {!dueDate && <span className="task-no-date">Sem prazo</span>}
            </span>
            <span className="task-title">{task.title}</span>
          </span>
        </label>
        {task.description && <p className="task-description">{task.description}</p>}
      </div>
      <div className="task-actions" role="group" aria-label={`Ações para a tarefa: ${task.title}`}>
        <button className="edit-button" ref={editButtonRef} type="button" onClick={() => setIsEditing(true)} aria-label={`Editar tarefa: ${task.title}`}>Editar</button>
        <button className="remove-button" type="button" onClick={() => onRemove(task.id)} aria-label={`Excluir tarefa: ${task.title}`}>
          <svg viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M4 7h16M9 7V4h6v3m3 0-.8 13H6.8L6 7m4 4v5m4-5v5" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round"/></svg>
          <span className="visually-hidden">Excluir</span>
        </button>
      </div>
    </li>
  )
}
