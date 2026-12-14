import { useRef, useState } from 'react';

export function TodoForm({ onAddTask }) {
  const [text, setText] = useState('');
  const inputRef = useRef(null);

  const handleSubmit = (event) => {
    event.preventDefault();
    const trimmed = text.trim();
    if (!trimmed) {
      setText('');
      inputRef.current?.focus();
      return;
    }

    onAddTask(trimmed);
    setText('');
    inputRef.current?.focus();
  };

  return (
    <form className="todo-form" onSubmit={handleSubmit}>
      <input
        ref={inputRef}
        type="text"
        className="todo-input"
        value={text}
        onChange={(e) => setText(e.target.value)}
        placeholder="Що потрібно зробити?"
        aria-label="Нова задача"
        maxLength={500}
      />
      <button type="submit" className="btn btn-primary">
        Додати
      </button>
    </form>
  );
}
