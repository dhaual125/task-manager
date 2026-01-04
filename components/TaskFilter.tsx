import { FilterType } from '../pages/index'

interface TaskFilterProps {
  filter: FilterType
  onFilterChange: (filter: FilterType) => void
  activeCount: number
  totalCount: number
}

export default function TaskFilter({ filter, onFilterChange, activeCount, totalCount }: TaskFilterProps) {
  return (
    <div className="task-filter">
      <div className="filter-buttons">
        <button 
          className={filter === 'all' ? 'active' : ''}
          onClick={() => onFilterChange('all')}
        >
          All ({totalCount})
        </button>
        <button 
          className={filter === 'active' ? 'active' : ''}
          onClick={() => onFilterChange('active')}
        >
          Active ({activeCount})
        </button>
        <button 
          className={filter === 'completed' ? 'active' : ''}
          onClick={() => onFilterChange('completed')}
        >
          Completed ({totalCount - activeCount})
        </button>
      </div>
    </div>
  )
}