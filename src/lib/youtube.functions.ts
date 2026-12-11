import { z } from "zod";
import { searchTracks } from "./youtube.server";

export const searchSongs = async ({ data }: { data: { q: string } }) => {
  const parsed = z.object({ q: z.string().trim().max(100) }).parse(data);
  const apiKey = import.meta.env.VITE_YOUTUBE_API_KEY;
  return searchTracks(parsed.q, apiKey);
};
