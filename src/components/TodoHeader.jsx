export function TodoHeader({ activeCount, totalCount }) {
  return (
    <header className="todo-header">
      <h1 className="todo-title">Справи на день</h1>
      <p className="todo-counter" aria-live="polite">
        Активних: {activeCount} / Всього: {totalCount}
      </p>
    </header>
  );
}
