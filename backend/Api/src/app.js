import express from "express";
import serviceRoutes from "./routes/serviceDetail.routes.js";

const app = express();
app.use(express.json());

app.use("/api", serviceRoutes);

export default app;
