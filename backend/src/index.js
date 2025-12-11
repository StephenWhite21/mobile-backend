import express from "express";
import healthRoutes from "./routes/health.js";

const app = express();
const port = process.env.PORT || 5000;

app.use("/health", healthRoutes);

app.listen(port, () =>
  console.log(`Backend running on port ${port}`)
);
