/**
 * Модуль консольного интерфейса.
 * Отвечает за вывод на экран и ввод пользователя.
 * Логика задач находится в todoLogic.js.
 */

const readline = require('readline');
const todoLogic = require('./todoLogic');

const MENU = `
=== Список задач (Todo) ===
1 — Показать все задачи
2 — Добавить задачу
3 — Отметить задачу выполненной / вернуть в активные
4 — Удалить задачу
5 — Удалить все выполненные
0 — Выход
`;

/**
 * Печатает список задач в консоль.
 * @param {{ id: number, text: string, completed: boolean }[]} todos
 */
function printTodos(todos) {
  if (todos.length === 0) {
    console.log('\nСписок пуст. Добавьте первую задачу (пункт 2).\n');
    return;
  }

  console.log('\nВаши задачи:');
  todos.forEach((todo) => {
    const status = todo.completed ? '[x]' : '[ ]';
    console.log(`  ${todo.id}. ${status} ${todo.text}`);
  });
  console.log('');
}

/**
 * Запрашивает одну строку у пользователя.
 * @param {readline.Interface} rl
 * @param {string} question
 * @returns {Promise<string>}
 */
function ask(rl, question) {
  return new Promise((resolve) => {
    rl.question(question, (answer) => resolve(answer.trim()));
  });
}

/**
 * Запускает интерактивное меню.
 */
async function start() {
  const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout,
  });

  console.log('Добро пожаловать в приложение-заметки!');
  console.log('Управление через меню в консоли.\n');

  let running = true;

  while (running) {
    console.log(MENU);
    const choice = await ask(rl, 'Выберите пункт меню: ');

    try {
      switch (choice) {
        case '1': {
          printTodos(todoLogic.getAllTodos());
          break;
        }

        case '2': {
          const text = await ask(rl, 'Введите текст задачи: ');
          const todo = todoLogic.addTodo(text);
          console.log(`\nЗадача добавлена: #${todo.id} — "${todo.text}"\n`);
          break;
        }

        case '3': {
          printTodos(todoLogic.getAllTodos());
          const idStr = await ask(rl, 'Введите номер задачи для переключения статуса: ');
          const id = Number(idStr);

          if (Number.isNaN(id)) {
            console.log('\nОшибка: введите число — номер задачи.\n');
            break;
          }

          const todo = todoLogic.toggleTodo(id);
          const status = todo.completed ? 'выполнена' : 'снова активна';
          console.log(`\nЗадача #${todo.id} теперь ${status}.\n`);
          break;
        }

        case '4': {
          printTodos(todoLogic.getAllTodos());
          const idStr = await ask(rl, 'Введите номер задачи для удаления: ');
          const id = Number(idStr);

          if (Number.isNaN(id)) {
            console.log('\nОшибка: введите число — номер задачи.\n');
            break;
          }

          const removed = todoLogic.deleteTodo(id);
          console.log(`\nЗадача удалена: #${removed.id} — "${removed.text}"\n`);
          break;
        }

        case '5': {
          const count = todoLogic.clearCompleted();
          console.log(`\nУдалено выполненных задач: ${count}\n`);
          break;
        }

        case '0': {
          running = false;
          console.log('\nДо свидания!\n');
          break;
        }

        default: {
          console.log('\nНеизвестный пункт. Выберите число от 0 до 5.\n');
        }
      }
    } catch (error) {
      console.log(`\nОшибка: ${error.message}\n`);
    }
  }

  rl.close();
}

module.exports = {
  printTodos,
  start,
};
