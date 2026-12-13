# L8_NodeBase — лабораторная работа Node.js

## Запуск
- `npm start` — development (nodemon).
- `npm run build` — production.
- `npm run deploy` — domain.
- `npm run bcrypt` — демонстрация хеширования 13 тестовых строк.
- `npm run fs:test` — тестирование файловой системы.
- `npm run use` — загрузка пользователей JSONPlaceholder и создание `users/names.txt`, `users/emails.txt`.

## Структура
- `os/` — сведения об ОС и проверка режима доступа.
- `files/` — синхронные и асинхронные функции `fs` без Streams.
- `modules/` — сортировка строк и загрузчик данных.
- `fileSystem/` — альтернативная точка импорта модуля файловой системы.
- `bcrypt/` — демонстрация bcryptjs.

Функция `clearProjectSync/Async` удаляет пользовательские элементы в корне проекта,
оставляя защищённые файлы и папки. Не запускайте её без необходимости: сначала
проверьте список через `getAllFilesSync/Async`.
