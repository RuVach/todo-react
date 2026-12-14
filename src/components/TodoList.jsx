import { TodoItem } from './TodoItem';

function getEmptyMessage(totalCount, filter) {
  if (totalCount === 0) {
    return 'Список задач порожній. Додайте першу задачу вище.';
  }
  if (filter === 'active') {
    return 'Усі задачі виконано — активних задач немає.';
  }
  if (filter === 'completed') {
    return 'Поки що немає виконаних задач.';
  }
  return 'Задач не знайдено.';
}

export function TodoList({ tasks, totalCount, filter, onToggle, onDelete }) {
  if (tasks.length === 0) {
    return (
      <p className="empty-state" aria-live="polite">
        {getEmptyMessage(totalCount, filter)}
      </p>
    );
  }

  return (
    <ul className="todo-list">
      {tasks.map((task) => (
        <TodoItem
          key={task.id}
          task={task}
          onToggle={onToggle}
          onDelete={onDelete}
        />
      ))}
    </ul>
  );
}
