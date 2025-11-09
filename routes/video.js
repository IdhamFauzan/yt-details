import { YouTubeService } from "../services/youtube.js";

const youtubeService = new YouTubeService();

export const videoRoutes = (app) => {
  app.get("/api/video", async (req, res) => {
    try {
      const input = req.query.id;
      if (!input) {
        return res.status(400).json({ error: "Parameter id wajib diisi" });
      }

      const match = input.match(/(?:v=|\/)([a-zA-Z0-9_-]{11})/);
      if (!match) {
        return res.status(400).json({ error: "URL atau ID video tidak valid" });
      }

      const videoId = match[1];
      const result = await youtubeService.getVideoDetails(videoId);
      res.json(result);
    } catch (error) {
      console.error("❌ Error:", error.message);
      res.status(500).json({ error: error.message || "Gagal mengambil data dari YouTube" });
    }
  });
};
