import dotenv from "dotenv";
dotenv.config();

import express from "express";
import cors from "cors";

import taskRoutes from "./routes/tasks.js";
const app = express();

app.use(express.json());
app.use(cors());
app.use("/api/tasks", taskRoutes);

app.listen(5000, () => {
    console.log("Backend is running on port 5000");
});