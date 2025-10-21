import express from "express";
import cors from "cors";
import path from "path";
import { config } from "dotenv";
import { createServer } from "./src/config/server";
import uploadRoutes from "./src/routes/upload.routes";

config();
const app = express();

app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// ✅ SIN /bucket porque cPanel ya lo agrega externamente
app.use("/api/v1/upload", uploadRoutes);

// ✅ Archivos estáticos
const FILES_PATH = path.join(process.env.HOME || "", "storage/uploads");
app.use("/api/v1/files", express.static(FILES_PATH));

// ✅ Ruta de salud (prueba)
app.get("/health", (_, res) => res.json({ status: "ok" }));

const PORT = process.env.PORT || 3000;
createServer(app, PORT);
