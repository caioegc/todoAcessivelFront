import { TaskItem } from './TaskItem.jsx'

const emptyMessages = {
  all: 'Sua lista está vazia. Adicione uma tarefa para começar.',
  active: 'Você não tem tarefas pendentes.',
  completed: 'Nenhuma tarefa concluída por enquanto.',
}

export function TaskList({ tasks, activeFilter, onToggle, onRemove, onEdit }) {
  if (tasks.length === 0) {
    return <p className="empty-state" role="status">{emptyMessages[activeFilter]}</p>
  }

  return (
    <ul className="task-list" aria-label="Lista de tarefas">
      {tasks.map((task) => (
        <TaskItem key={task.id} task={task} onToggle={onToggle} onRemove={onRemove} onEdit={onEdit} />
      ))}
    </ul>
  )
}
