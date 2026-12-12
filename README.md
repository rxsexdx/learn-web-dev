# Основы web-разработки — практические работы

Учебный проект записи в салон «ЛИНИЯ» и практические работы курса ННГУ.

## Frontend

- [1. HTML и CSS](frontend-1-practice/)
- [2. JavaScript](frontend-2-practice/)
- [3. React](frontend-3-practice/)
- [4. React и асинхронный API](frontend-4-practice/)

Команды запуска приведены в README каждого этапа. Для React: `npm install`, затем `npm run dev`. Требуется Node.js 22.12 или новее. Сервер и конфигурация четвёртого этапа сохранены из заготовки курса.

## Backend

- [1. Класс записи и бизнес-правила](backend-1-practice/)
- [2. API категорий](backend-2-practice/)
- [3. SQLite и SQLAlchemy](backend-3-practice/)
- [4. Pydantic и создание услуг](backend-4-practice/)

Требуется Python 3.12 или новее. Порядок запуска и зависимости указаны внутри папок.

## Тестирование

В [testing](testing/) находятся четыре Word-документа, матрица покрытия и фактические результаты проверок. Объект QA — исходное приложение ÉLAIRE из `frontend-4-complete`; оно отличается от самостоятельных реализаций ЛИНИЯ в этом репозитории.

## Прототип

[Открыть интерактивный прототип в режиме Present](https://www.figma.com/proto/YnN9Wc9jWR7xOeVOhMSWOv?node-id=5-2&page-id=0%3A1&starting-point-node-id=5%3A2&scaling=min-zoom&content-scaling=fixed). Доступ: Anyone / can view.

[Редактируемые макеты в Figma](https://www.figma.com/design/YnN9Wc9jWR7xOeVOhMSWOv).

## Проверки

Для собственных решений пройдены 28 проверок Python, 5 проверок работы с датами и 4 проверки API-клиента. Обе React-сборки и линтеры завершились без ошибок. Автоматические проверки находятся в [tests](tests/).

Исходная заготовка курса: [tensor-school/learn-web-dev](https://github.com/tensor-school/learn-web-dev), commit `77573f078e57dcb5dd4ab92fcc1e6a2bd09d2b89`.
