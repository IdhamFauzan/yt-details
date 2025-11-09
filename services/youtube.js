import axios from "axios";
import { extractPlayerResponse } from "../utils/extractor.js";

export class YouTubeService {
  async getVideoDetails(videoId) {
    const url = `https://m.youtube.com/watch?v=${videoId}`;
    const response = await axios.get(url, {
      headers: {
        "User-Agent": "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36",
      },
    });

    const data = extractPlayerResponse(response.data);
    if (!data) throw new Error("Gagal menemukan ytInitialPlayerResponse");

    const info = data.microformat?.playerMicroformatRenderer;
    const details = data.videoDetails;

    if (!info) throw new Error("Data microformat tidak ditemukan");

    return {
      videoId,
      title: details?.title,
      channel: details?.author,
      category: info?.category,
      publishDate: info?.publishDate,
      viewCount: details?.viewCount,
      description: details?.shortDescription || "",
      tags: details?.keywords || [],
    };
  }
}
