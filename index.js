/**
 * Точка входа в приложение.
 * Запускает консольный интерфейс.
 */

const { start } = require('./src/consoleUI');

start().catch((error) => {
  console.error('Не удалось запустить приложение:', error.message);
  process.exit(1);
});
