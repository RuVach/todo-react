export function TodoFooter({ completedCount, storageWarning, onClearCompleted }) {
  return (
    <footer className="todo-footer">
      <p
        className={`storage-status${storageWarning ? ' is-warning' : ''}`}
        role={storageWarning ? 'status' : undefined}
      >
        {storageWarning || 'Збереження: локально в браузері (localStorage)'}
      </p>
      <button
        type="button"
        className="btn btn-secondary"
        disabled={completedCount === 0}
        onClick={onClearCompleted}
      >
        Очистити виконані
      </button>
    </footer>
  );
}
