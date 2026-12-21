# Travel Agency APP

Учебный проект, демонстрирующий взаимодействие web-приложения и БД PostgreSQL с использованием ORM Sequelize. Проект реализует базу данных туристического агентства и REST API для управления турами, клиентами, сотрудниками, заказами и туроператорами.

## Название и описание проекта

**Travel Agency APP** — backend-приложение для туристического агентства. Оно позволяет:
- вести каталог туров (название, страна, туроператор, цена, длительность);
- хранить информацию о клиентах и сотрудниках;
- оформлять заказы и связывать их с турами;
- управлять справочником стран и туроператоров.

Проект решает задачу централизованного учёта туров, клиентов и заказов и может служить основой для CRM туристического агентства.

## Инструкции по установке

Требования: Node.js 20+, Docker и Docker Compose.

1. Клонируйте репозиторий:
```bash
git clone https://github.com/ВАШ-ЛОГИН/tour-agency-app.git
cd tour-agency-app
```
2. Установите зависимости:
```bash
npm install
```
3. Настройте переменные окружения (скопируйте `.env.sample` в `.env` и укажите параметры подключения к PostgreSQL):
```bash
cp .env.sample .env
```
4. Запустите приложение через Docker Compose:
```bash
docker compose up -d --build
```
Приложение будет доступно по адресу `http://localhost:6868`.

## Использование

После запуска доступны эндпоинты:

| Метод | URL | Описание |
|---|---|---|
| GET | `/api/tours` | список туров |
| POST | `/api/tours` | создать тур |
| GET | `/api/tours/:id` | тур по id |
| GET | `/api/clients` | список клиентов |
| POST | `/api/clients` | создать клиента |
| GET | `/api/clients/:id` | клиент по id |
| GET | `/api/countries` | список стран |
| POST | `/api/countries` | создать страну |
| GET | `/api/employees` | список сотрудников |
| POST | `/api/employees` | создать сотрудника |
| GET | `/api/orders` | список заказов |
| POST | `/api/orders` | создать заказ |
| GET | `/api/order-tours` | список связей заказ–тур |
| POST | `/api/order-tours` | создать связь |
| GET | `/api/order-tours/:orderNumber/:tourCode` | связь по составному ключу |
| PUT | `/api/order-tours/:orderNumber/:tourCode` | обновить связь |
| DELETE | `/api/order-tours/:orderNumber/:tourCode` | удалить связь |
| GET | `/api/tour-operator` | список туроператоров |
| POST | `/api/tour-operator` | создать туроператора |

Интерактивная документация API (Swagger UI): `http://localhost:8080/api-docs`

Пример запроса на создание тура:
```bash
curl -X POST http://localhost:6868/api/tours \
  -H "Content-Type: application/json" \
  -d '{
    "title": "Экскурсия по Золотому кольцу",
    "countryId": 1,
    "operatorId": 1,
    "price": 25000,
    "durationDays": 5,
    "description": "Пятидневный тур по древним городам"
  }'
```


## Документация

- Swagger UI: `http://localhost:6868/api-docs` (после запуска)

### Схема базы данных
<img width="662" height="812" alt="схема_бд" src="https://github.com/user-attachments/assets/d4a6bb9e-9120-4a46-ba8c-3f892c700752" />

## Контактная информация

- Автор: Каджаметова Ниаль
- Email: nial.kadzhametova@mail.ru

## Благодарности

- [Express](https://expressjs.com/)
- [Sequelize](https://sequelize.org/)
- [PostgreSQL](https://www.postgresql.org/)
- [Swagger UI Express](https://www.npmjs.com/package/swagger-ui-express)
- [Swagger JSDoc](https://www.npmjs.com/package/swagger-jsdoc)
