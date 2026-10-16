export function TaskFilters({ filters, activeFilter, onChange }) {
  return (
    <div className="filter-group" role="group" aria-label="Filtrar tarefas">
      {filters.map((filter) => (
        <button
          className="filter-button"
          key={filter.id}
          type="button"
          aria-pressed={activeFilter === filter.id}
          onClick={() => onChange(filter.id)}
        >
          {filter.label}
        </button>
      ))}
    </div>
  )
}
