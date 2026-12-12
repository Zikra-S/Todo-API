import express from "express";
import { logger } from "./middleware/logger.js";
import { router as todosRouter } from "./routes/todos.js";

const app = express();
const PORT = process.env.PORT || 3000;

app.use(express.json());
app.use(logger);

app.get("/", (req, res) => {
  res.json({ message: "Todo API is running" });
});

app.use("/todos", todosRouter);

app.get("/boom", (req, res) => {
  throw new Error("Something broke");
});

app.use((req, res) => {
  res.status(404).json({ error: "Not found" });
});

app.use((err, req, res, next) => {
  console.error(err);
  res.status(err.status || 500).json({ error: err.message });
});

app.listen(PORT, (error) => {
  if (error) {
    throw error;
  }
  console.log(`Server listening on port ${PORT}`);
});
