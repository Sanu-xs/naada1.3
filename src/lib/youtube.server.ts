import { searchCatalogue, type Track } from "./tracks";

export type SearchResult = {
  tracks: Track[];
  /** True when results came from YouTube, false when only the built-in catalogue was searched. */
  live: boolean;
};

const API = "https://www.googleapis.com/youtube/v3";

function parseIsoDuration(value: string): number {
  const match = /^P(?:(\d+)D)?T?(?:(\d+)H)?(?:(\d+)M)?(?:(\d+)S)?$/.exec(value);
  if (!match) return 0;
  const [, d, h, m, s] = match;
  return Number(d ?? 0) * 86400 + Number(h ?? 0) * 3600 + Number(m ?? 0) * 60 + Number(s ?? 0);
}

function cleanTitle(title: string): string {
  return title
    .replace(/[([](?:[^)\]]*(?:official|video|audio|lyric|m\/v|visuali[sz]er)[^)\]]*)[)\]]/gi, "")
    .replace(/\|\s*(?:official|lyric)[^|]*$/i, "")
    .replace(/\s{2,}/g, " ")
    .trim();
}

type SearchResponse = { items?: { id?: { videoId?: string } }[] };
type VideosResponse = {
  items?: {
    id?: string;
    snippet?: { title?: string; channelTitle?: string };
    contentDetails?: { duration?: string };
  }[];
};

export async function searchTracks(query: string, apiKey: string | undefined): Promise<SearchResult> {
  const fallback: SearchResult = { tracks: searchCatalogue(query), live: false };
  if (!query || !apiKey) return fallback;

  try {
    const search = new URL(`${API}/search`);
    search.search = new URLSearchParams({
      part: "id",
      type: "video",
      videoEmbeddable: "true",
      maxResults: "20",
      regionCode: "LK",
      q: query,
      key: apiKey,
    }).toString();
    const searchRes = await fetch(search);
    if (!searchRes.ok) throw new Error(`search ${searchRes.status}`);
    const ids = (((await searchRes.json()) as SearchResponse).items ?? []).flatMap((item) =>
      item.id?.videoId ? [item.id.videoId] : [],
    );
    if (ids.length === 0) return { tracks: [], live: true };

    const videos = new URL(`${API}/videos`);
    videos.search = new URLSearchParams({
      part: "snippet,contentDetails",
      id: ids.join(","),
      key: apiKey,
    }).toString();
    const videosRes = await fetch(videos);
    if (!videosRes.ok) throw new Error(`videos ${videosRes.status}`);
    const items = ((await videosRes.json()) as VideosResponse).items ?? [];

    const tracks = items.flatMap((item): Track[] => {
      if (!item.id) return [];
      const duration = parseIsoDuration(item.contentDetails?.duration ?? "");
      if (duration === 0) return []; // live streams and premieres have no length
      const raw = item.snippet?.title ?? "Untitled";
      const channel = (item.snippet?.channelTitle ?? "Unknown artist").replace(/VEVO$| - Topic$/, "");
      const dash = raw.indexOf(" - ");
      const title = cleanTitle(dash > 0 ? raw.slice(dash + 3) : raw) || raw;
      const artist = dash > 0 ? raw.slice(0, dash).trim() : channel;
      return [{ id: item.id, title, artist, duration }];
    });
    return { tracks, live: true };
  } catch (error) {
    console.error("YouTube search failed", error);
    return fallback;
  }
}
