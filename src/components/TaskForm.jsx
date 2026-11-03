import { useEffect, useId, useRef, useState } from 'react'

export function TaskForm({ initialTask, onSave, onCancel, heading = 'Adicionar uma tarefa', submitLabel = 'Adicionar tarefa' }) {
  const headingId = useId()
  const titleId = useId()
  const descriptionId = useId()
  const categoryId = useId()
  const dateId = useId()
  const descriptionHintId = useId()
  const titleRef = useRef(null)
  const descriptionRef = useRef(null)
  const [title, setTitle] = useState(initialTask?.title ?? '')
  const [description, setDescription] = useState(initialTask?.description ?? '')

  useEffect(() => {
    titleRef.current?.focus()
  }, [])

  function handleSubmit(event) {
    event.preventDefault()
    const form = new FormData(event.currentTarget)
    const cleanTitle = title.trim()
    const cleanDescription = description.trim()
    if (!cleanTitle || !cleanDescription) {
      const invalidField = cleanTitle ? descriptionRef.current : titleRef.current
      invalidField?.setCustomValidity(cleanTitle ? 'Informe uma descrição para a tarefa.' : 'Informe o nome da tarefa.')
      invalidField?.reportValidity()
      return
    }
    onSave({
      title: cleanTitle,
      description: cleanDescription,
      category: form.get('category'),
      dueDate: form.get('dueDate'),
    })
  }

  return (
    <form className="task-form" onSubmit={handleSubmit} aria-labelledby={headingId}>
      <h3 id={headingId}>{heading}</h3>
      <div className="task-form-fields">
        <div className="field-group task-title-field">
          <label htmlFor={titleId}>Nome da tarefa <span aria-hidden="true">(obrigatório)</span></label>
          <input
            ref={titleRef}
            id={titleId}
            name="title"
            type="text"
            value={title}
            onChange={(event) => { setTitle(event.target.value); event.target.setCustomValidity('') }}
            placeholder="Ex.: revisar o conteúdo da aula"
            maxLength={120}
            required
          />
        </div>
        <div className="field-group task-description-field">
          <label htmlFor={descriptionId}>Descrição <span aria-hidden="true">(obrigatória)</span></label>
          <textarea
            ref={descriptionRef}
            id={descriptionId}
            name="description"
            value={description}
            onChange={(event) => { setDescription(event.target.value); event.target.setCustomValidity('') }}
            placeholder="Explique o que precisa ser feito"
            aria-describedby={descriptionHintId}
            maxLength={500}
            required
            rows={3}
          />
          <span className="field-hint" id={descriptionHintId}>Até 500 caracteres.</span>
        </div>
        <div className="field-group">
          <label htmlFor={categoryId}>Categoria</label>
          <select id={categoryId} name="category" defaultValue={initialTask?.category ?? 'Estudos'}>
            <option>Estudos</option>
            <option>Trabalho</option>
            <option>Pessoal</option>
            <option>Outra</option>
          </select>
        </div>
        <div className="field-group">
          <label htmlFor={dateId}>Data de entrega <span aria-hidden="true">(obrigatória)</span></label>
          <input id={dateId} name="dueDate" type="date" defaultValue={initialTask?.dueDate ?? ''} required />
        </div>
      </div>
      <div className="task-form-actions">
        <button className="secondary-button" type="button" onClick={onCancel}>Cancelar</button>
        <button className="primary-button" type="submit">{submitLabel}</button>
      </div>
    </form>
  )
}
