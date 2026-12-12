import express from "express";
import { logger } from "./middleware/logger.js";
import { requireKey } from "./middleware/requireKey.js";

const app = express();
const PORT = process.env.PORT || 3000;

app.use(express.json());
app.use(logger);

const todos = [{ id: 1, title: "Learn Express", done: false }];
let nextId = 2;

app.get("/", (req, res) => {
  res.json({ message: "Todo API is running" });
});

app.get("/todos", (req, res) => {
  const { done } = req.query;

  if (done === "true") {
    return res.json(todos.filter((t) => t.done === true));
  }

  if (done === "false") {
    return res.json(todos.filter((t) => t.done === false));
  }

  res.json(todos);
});

app.get("/todos/:id", (req, res) => {
  const id = Number(req.params.id);
  const todo = todos.find((t) => t.id === id);

  if (!todo) {
    return res.status(404).json({ error: "Todo not found" });
  }

  res.json(todo);
});

app.post("/todos", (req, res) => {
  const title = req.body?.title;

  if (!title || typeof title !== "string") {
    return res.status(400).json({ error: "title is required" });
  }

  if (title.length < 3) {
    return res.status(400).json({ error: "title must be at least 3 characters" });
  }

  const todo = { id: nextId++, title, done: false };
  todos.push(todo);
  res.status(201).json(todo);
});

app.patch("/todos/:id", (req, res) => {
  const id = Number(req.params.id);
  const todo = todos.find((t) => t.id === id);

  if (!todo) {
    return res.status(404).json({ error: "Todo not found" });
  }

  const { title, done } = req.body ?? {};

  if (title !== undefined) {
    if (!title || typeof title !== "string") {
      return res.status(400).json({ error: "title is required" });
    }
    if (title.length < 3) {
      return res.status(400).json({ error: "title must be at least 3 characters" });
    }
  }

  if (done !== undefined && typeof done !== "boolean") {
    return res.status(400).json({ error: "done must be true or false" });
  }

  if (title !== undefined) todo.title = title;
  if (done !== undefined) todo.done = done;

  res.json(todo);
});

app.delete("/todos/:id", requireKey, (req, res) => {
  const id = Number(req.params.id);
  const index = todos.findIndex((t) => t.id === id);

  if (index === -1) {
    return res.status(404).json({ error: "Todo not found" });
  }

  todos.splice(index, 1);
  res.status(204).end();
});

app.listen(PORT, (error) => {
  if (error) {
    throw error;
  }
  console.log(`Server listening on port ${PORT}`);
});
