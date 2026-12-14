export const STORAGE_KEY = 'todo_app_tasks_v1';

export function generateId() {
  if (typeof crypto !== 'undefined' && typeof crypto.randomUUID === 'function') {
    return crypto.randomUUID();
  }
  return `task_${Date.now()}_${Math.random().toString(36).slice(2, 9)}`;
}

export function isValidTask(item) {
  return (
    item !== null &&
    typeof item === 'object' &&
    typeof item.id === 'string' &&
    item.id.length > 0 &&
    typeof item.text === 'string' &&
    item.text.trim().length > 0 &&
    typeof item.completed === 'boolean'
  );
}

export function loadTasksState() {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (raw === null) {
      return { tasks: [], warning: '' };
    }

    const parsed = JSON.parse(raw);
    if (!Array.isArray(parsed)) {
      return {
        tasks: [],
        warning: 'Пошкоджені дані у localStorage було скинуто.',
      };
    }

    const validTasks = parsed.filter(isValidTask).map((item) => ({
      id: item.id,
      text: item.text.trim(),
      completed: item.completed,
      createdAt: typeof item.createdAt === 'number' ? item.createdAt : Date.now(),
    }));

    return { tasks: validTasks, warning: '' };
  } catch {
    return {
      tasks: [],
      warning: 'Локальне сховище недоступне або містить пошкоджений JSON — дані зберігаються лише в пам’яті.',
    };
  }
}

export function saveTasksState(tasks) {
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(tasks));
    return { ok: true, warning: '' };
  } catch {
    return {
      ok: false,
      warning: 'Не вдалося зберегти зміни у localStorage (сховище недоступне або переповнене).',
    };
  }
}
