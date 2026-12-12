# Todo API

A small JSON API for managing todos, built with Express 5. Todos are kept in memory, so they reset when the server restarts.

## Requirements

- Node.js 18 or newer

## Getting started

```bash
git clone https://github.com/Zikra-S/Todo-API.git
cd Todo-API
npm install
npm run dev
```

The server runs on `http://localhost:3000`. Set the `PORT` environment variable to use a different port.

## Endpoints

| Method | Path               | Description                                  | Success |
| ------ | ------------------ | -------------------------------------------- | ------- |
| GET    | `/`                | Check that the API is running                | 200     |
| GET    | `/todos`           | List all todos                               | 200     |
| GET    | `/todos?done=true` | List finished todos (`false` for unfinished) | 200     |
| GET    | `/todos/:id`       | Get one todo                                 | 200     |
| POST   | `/todos`           | Create a todo                                | 201     |
| PATCH  | `/todos/:id`       | Update `title` and/or `done`                 | 200     |
| DELETE | `/todos/:id`       | Delete a todo (requires API key)             | 204     |
| GET    | `/boom`            | Trigger a test error                         | 500     |

A todo looks like this:

```json
{ "id": 1, "title": "Learn Express", "done": false }
```

## Examples

Create a todo (the title needs at least 3 characters):

```bash
curl -X POST localhost:3000/todos \
  -H "Content-Type: application/json" \
  -d '{"title":"Build an API"}'
```

Mark it as done:

```bash
curl -X PATCH localhost:3000/todos/2 \
  -H "Content-Type: application/json" \
  -d '{"done":true}'
```

Delete it:

```bash
curl -i -X DELETE localhost:3000/todos/2 -H "x-api-key: secret"
```

The key `secret` is hard-coded for practice only.

## Errors

Errors are returned as JSON:

```json
{ "error": "Todo not found" }
```

## Project structure

```
src/
├── app.js              App setup, 404 and error handling
├── middleware/
│   ├── logger.js       Logs method, URL, status and duration
│   └── requireKey.js   Protects the delete route
└── routes/
    └── todos.js        Todo routes and data
```
