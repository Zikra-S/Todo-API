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

app.listen(PORT, (error) => {
  if (error) {
    throw error;
  }
  console.log(`Server listening on port ${PORT}`);
});
