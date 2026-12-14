import { FILTERS } from '../constants/filters';

export function TodoFilters({ activeFilter, onChangeFilter }) {
  return (
    <div className="todo-filters" role="group" aria-label="Фільтрація задач">
      {FILTERS.map((filter) => (
        <button
          key={filter.id}
          type="button"
          className="filter-btn"
          aria-pressed={activeFilter === filter.id}
          onClick={() => onChangeFilter(filter.id)}
        >
          {filter.label}
        </button>
      ))}
    </div>
  );
}
