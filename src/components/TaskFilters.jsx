export function TaskFilters({ filters, activeFilter, onChange, counts = {} }) {
  return (
    <div className="filter-group" role="group" aria-label="Filtrar tarefas">
      {filters.map((filter) => (
        <button
          className="filter-button"
          key={filter.id}
          type="button"
          aria-label={counts[filter.id] === undefined ? filter.label : `${filter.label}, ${counts[filter.id]} ${counts[filter.id] === 1 ? 'tarefa' : 'tarefas'}`}
          aria-pressed={activeFilter === filter.id}
          onClick={() => onChange(filter.id)}
        >
          <span>{filter.label}</span>
          {counts[filter.id] !== undefined && <span className="filter-count" aria-hidden="true">{counts[filter.id]}</span>}
        </button>
      ))}
    </div>
  )
}
