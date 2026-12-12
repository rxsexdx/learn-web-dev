# Backend 2. Категории услуг API

`python -m pip install -r requirements.txt`
`python -m uvicorn main:app --reload --port 8002`

Документация: http://127.0.0.1:8002/docs
GET /categories возвращает четыре категории с servicesCount. GET /categories/1 возвращает объект категории; неизвестный id даёт 404 с detail "Category not found". Нечисловой id даёт стандартную ошибку параметра 422. Значения количества в этом этапе демонстрационные, как разрешено условием.

Примеры: `curl http://127.0.0.1:8002/categories` и `curl -i http://127.0.0.1:8002/categories/999`.
