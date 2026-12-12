# Backend 4. Pydantic и POST /services

`python -m pip install -r requirements.txt`
`python -m uvicorn main:app --reload --port 8004`

Документация и интерактивная проверка: http://127.0.0.1:8004/docs

Пример корректного тела POST /services:
```json
{"categoryId":3,"title":"Наращивание ресниц","desc":"Огромные ресницы уже через 30 минут","duration":30,"price":1500.00}
```
Результат 201, объект с id; GET /services позволяет проверить сохранение. Категория 3 существует сразу после запуска. Данные хранятся в SQLite-файле salon.db и сохраняются при перезапуске. servicesCount вычисляется по БД.

Pydantic-модель ServiceCreate: title/desc очищаются от внешних пробелов и имеют длину 1–100; duration — целое 30–180; price — конечное положительное денежное значение, до двух знаков после запятой; categoryId — положительный целый id. Ошибочные типы, пустые строки, duration=0 и отрицательная цена дают 422 до обращения к БД. Несуществующая категория — 404, новая строка не создаётся. GET /masters и API категорий предыдущих этапов сохранены.

Структура: main.py — запуск; salon4/database.py — соединение; models.py — ORM; schemas.py — Pydantic; api.py — маршруты. Путь БД переопределяется SALON4_DATABASE_URL. Отдельный экземпляр factory create_app применяется в тестах для изоляции данных.
