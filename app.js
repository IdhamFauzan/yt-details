import express from "express";
import path from "path";
import { fileURLToPath } from "url";
import { videoRoutes } from "./routes/video.js";
import cors from "cors"; // <-- Tambahkan ini

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();
const PORT = process.env.PORT || 4500;

app.use(cors());

// Middleware
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Routes
videoRoutes(app);

// Start server
app.listen(PORT, () => {
  console.log(`✅ API server berjalan di http://localhost:${PORT}`);
});
