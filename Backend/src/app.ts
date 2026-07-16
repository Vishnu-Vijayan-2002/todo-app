import express from "express";
import cors from "cors";

import todoRoutes from "./routes/todo.routes";
import { errorHandler } from "./middleware/error.middleware";

const app = express();

app.use(cors());
app.use(express.json());

app.get("/", (_req, res) => {
  res.json({
    success: true,
    message: "Todo Backend Running 🚀",
  });
});

app.use("/api/todos", todoRoutes);

app.use(errorHandler);

export default app;