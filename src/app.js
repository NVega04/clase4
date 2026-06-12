import express from "express";
import loggerMiddleware from "./middlewares/logger.middleware.js";
import estudiantesRouter from "./routes/estudiantes.routes.js";

const app = express();

app.use(express.json());
app.use(loggerMiddleware);

app.get("/", (req, res) => {
  res.json({ mensaje: "Get - Post" });
});

app.use("/", estudiantesRouter);

const PORT = 3000;

app.listen(PORT, () => {
  console.log(`API INICIADA ${PORT}`);
});
