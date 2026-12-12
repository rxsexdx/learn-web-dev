# Backend 3. Мастера в SQLite

Установка: `python -m pip install -r requirements.txt`
Запуск: `python -m uvicorn main:app --reload --port 8003`

При первом запуске создаётся SQLite-файл salon.db с таблицей masters и двумя записями: Анна/Парикмахер, Мария/Визажист. Данные не теряются при перезапуске. Схема создаётся через SQLAlchemy 2.0; Alembic не нужен для выполнения указанного задания с новой таблицей.

- GET /masters — все мастера.
- GET /masters?specialization=Парикмахер — точный фильтр специализации.
- GET /masters/1 — мастер по id; GET /masters/999 — 404.
- API категорий предыдущего этапа сохранено.

Swagger: http://127.0.0.1:8003/docs. Для отдельной БД можно задать SALON3_DATABASE_URL, например sqlite:///test.db.
