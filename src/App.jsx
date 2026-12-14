import { useMemo, useState } from 'react';
import { TodoFilters } from './components/TodoFilters';
import { TodoFooter } from './components/TodoFooter';
import { TodoForm } from './components/TodoForm';
import { TodoHeader } from './components/TodoHeader';
import { TodoList } from './components/TodoList';
import { generateId, loadTasksState, saveTasksState } from './utils/storage';

export function App() {
  const [initialState] = useState(() => loadTasksState());
  const [tasks, setTasks] = useState(initialState.tasks);
  const [filter, setFilter] = useState('all');
  const [storageWarning, setStorageWarning] = useState(initialState.warning);

  const applyTasksUpdate = (nextTasks) => {
    setTasks(nextTasks);
    const { warning } = saveTasksState(nextTasks);
    setStorageWarning(warning);
  };

  const activeCount = useMemo(
    () => tasks.filter((task) => !task.completed).length,
    [tasks]
  );

  const completedCount = tasks.length - activeCount;

  const filteredTasks = useMemo(() => {
    if (filter === 'active') {
      return tasks.filter((task) => !task.completed);
    }
    if (filter === 'completed') {
      return tasks.filter((task) => task.completed);
    }
    return tasks;
  }, [tasks, filter]);

  const handleAddTask = (text) => {
    const newTask = {
      id: generateId(),
      text,
      completed: false,
      createdAt: Date.now(),
    };
    applyTasksUpdate([newTask, ...tasks]);
    if (filter === 'completed') {
      setFilter('all');
    }
  };

  const handleToggleTask = (id) => {
    applyTasksUpdate(
      tasks.map((task) =>
        task.id === id ? { ...task, completed: !task.completed } : task
      )
    );
  };

  const handleDeleteTask = (id) => {
    applyTasksUpdate(tasks.filter((task) => task.id !== id));
  };

  const handleClearCompleted = () => {
    applyTasksUpdate(tasks.filter((task) => !task.completed));
  };

  return (
    <div className="app-shell">
      <main className="todo-card">
        <TodoHeader activeCount={activeCount} totalCount={tasks.length} />
        <TodoForm onAddTask={handleAddTask} />
        <TodoFilters activeFilter={filter} onChangeFilter={setFilter} />
        <TodoList
          tasks={filteredTasks}
          totalCount={tasks.length}
          filter={filter}
          onToggle={handleToggleTask}
          onDelete={handleDeleteTask}
        />
        <TodoFooter
          completedCount={completedCount}
          storageWarning={storageWarning}
          onClearCompleted={handleClearCompleted}
        />
      </main>
    </div>
  );
}

export default App;
