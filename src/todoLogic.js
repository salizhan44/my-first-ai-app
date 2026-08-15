/**
 * Модуль с логикой работы со списком задач.
 * Здесь нет вывода в консоль — только данные и операции над ними.
 */

let nextId = 1;

/** @type {{ id: number, text: string, completed: boolean }[]} */
const todos = [];

/**
 * Добавляет новую задачу.
 * @param {string} text — текст задачи
 * @returns {{ id: number, text: string, completed: boolean }}
 */
function addTodo(text) {
  const trimmed = text.trim();

  if (!trimmed) {
    throw new Error('Текст задачи не может быть пустым.');
  }

  const todo = {
    id: nextId++,
    text: trimmed,
    completed: false,
  };

  todos.push(todo);
  return todo;
}

/**
 * Возвращает копию списка всех задач.
 * @returns {{ id: number, text: string, completed: boolean }[]}
 */
function getAllTodos() {
  return todos.map((todo) => ({ ...todo }));
}

/**
 * Находит задачу по id.
 * @param {number} id
 * @returns {{ id: number, text: string, completed: boolean } | undefined}
 */
function findTodoById(id) {
  return todos.find((todo) => todo.id === id);
}

/**
 * Отмечает задачу выполненной или возвращает в активные.
 * @param {number} id
 * @returns {{ id: number, text: string, completed: boolean }}
 */
function toggleTodo(id) {
  const todo = findTodoById(id);

  if (!todo) {
    throw new Error(`Задача с номером ${id} не найдена.`);
  }

  todo.completed = !todo.completed;
  return { ...todo };
}

/**
 * Удаляет задачу по id.
 * @param {number} id
 * @returns {{ id: number, text: string, completed: boolean }}
 */
function deleteTodo(id) {
  const index = todos.findIndex((todo) => todo.id === id);

  if (index === -1) {
    throw new Error(`Задача с номером ${id} не найдена.`);
  }

  const [removed] = todos.splice(index, 1);
  return { ...removed };
}

/**
 * Удаляет все выполненные задачи.
 * @returns {number} количество удалённых задач
 */
function clearCompleted() {
  const before = todos.length;
  const active = todos.filter((todo) => !todo.completed);
  todos.length = 0;
  todos.push(...active);
  return before - todos.length;
}

module.exports = {
  addTodo,
  getAllTodos,
  findTodoById,
  toggleTodo,
  deleteTodo,
  clearCompleted,
};
