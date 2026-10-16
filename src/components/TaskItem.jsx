export function TaskItem({ task, onToggle, onRemove }) {
  return (
    <li className={`task-item${task.completed ? ' is-completed' : ''}`}>
      <label className="task-label">
        <input
          type="checkbox"
          checked={task.completed}
          onChange={() => onToggle(task.id)}
          aria-label={`${task.completed ? 'Reabrir' : 'Concluir'} tarefa: ${task.title}`}
        />
        <span className="task-title">{task.title}</span>
      </label>
      <button
        className="remove-button"
        type="button"
        onClick={() => onRemove(task.id)}
        aria-label={`Excluir tarefa: ${task.title}`}
      >
        Excluir
      </button>
    </li>
  )
}
