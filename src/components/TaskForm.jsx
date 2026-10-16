import { useId, useState } from 'react'

export function TaskForm({ onAdd }) {
  const inputId = useId()
  const [title, setTitle] = useState('')

  function handleSubmit(event) {
    event.preventDefault()
    const cleanTitle = title.trim()
    if (!cleanTitle) return
    onAdd(cleanTitle)
    setTitle('')
  }

  return (
    <form className="task-form" onSubmit={handleSubmit}>
      <label htmlFor={inputId}>Adicionar uma tarefa</label>
      <div className="form-controls">
        <input
          id={inputId}
          type="text"
          value={title}
          onChange={(event) => setTitle(event.target.value)}
          placeholder="Ex.: revisar o conteúdo da aula"
          maxLength={120}
          required
        />
        <button className="add-button" type="submit">Adicionar</button>
      </div>
    </form>
  )
}
