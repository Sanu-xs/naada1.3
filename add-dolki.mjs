import fs from "fs";

const DOLKI_QUERIES = [
  "Sinhala dolki nonstop",
  "Dolki baila nonstop 2025 2026",
  "Sinhala dolki party nonstop DJ",
  "Calipso dolki nonstop Sri Lanka",
  "6/8 dolki baila nonstop",
  "Sinhala dolki remix nonstop",
  "Live dolki nonstop Sri Lanka",
  "Baila dolki nonstop collection",
];

const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
const filePath = "./src/lib/tracks.ts";
let original = fs.readFileSync(filePath, "utf8");
let seenIds = new Set([...original.matchAll(/"([a-zA-Z0-9_-]{11})"/g)].map((m) => m[1]));
let added = [];

async function searchYouTube(query) {
  const ytUrl = "https://youtube.com" + "/results?search_query=" + encodeURIComponent(query);
  const res = await fetch(ytUrl, {
    headers: {
      "User-Agent": "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/122.0.0.0 Safari/537.36",
    },
  });
  const html = await res.text();
  const match = html.match(/var ytInitialData = ({.*?});<\/script>/);
  if (!match) return [];
  const data = JSON.parse(match[1]);
  const sections = data?.contents?.twoColumnSearchResultsRenderer?.primaryContents?.sectionListRenderer?.contents || [];

  const results = [];
  for (const sec of sections) {
    const items = sec?.itemSectionRenderer?.contents || [];
    for (const item of items) {
      const v = item.videoRenderer;
      if (!v || !v.videoId || v.videoId.length !== 11) continue;
      const title = v.title?.runs?.[0]?.text || query;
      const artist = v.ownerText?.runs?.[0]?.text || "Dolki DJ";
      const length = v.lengthText?.simpleText || "25:00";
      results.push({ id: v.videoId, title, artist, length });
    }
  }
  return results;
}

for (const q of DOLKI_QUERIES) {
  process.stdout.write(`Searching: ${q}... `);
  try {
    const vids = await searchYouTube(q);
    let count = 0;
    for (const v of vids.slice(0, 12)) {
      if (seenIds.has(v.id)) continue;
      seenIds.add(v.id);
      const cleanTitle = v.title.replace(/"/g, "'").replace(/\|.*/g, "").trim();
      const cleanArtist = v.artist.replace(/"/g, "'").replace("- Topic", "").trim();
      if (!cleanTitle) continue;
      added.push(`  t("${v.id}", "${cleanTitle}", "${cleanArtist}", "${v.length}", "sinhala-dj"),`);
      count++;
    }
    console.log(`✅ +${count} Dolki tracks`);
  } catch (err) {
    console.log("⚠️ Skipped:", err.message);
  }
  await sleep(1200);
}

if (added.length > 0) {
  original = original.replace("// Sinhala rap", `${added.join("\n")}\n\n  // Sinhala rap`);
  fs.writeFileSync(filePath, original, "utf8");
  console.log(`\n🎉 සුපිරි! Dolki Nonstop ${added.length} ක් Sinhala DJ එකට add වුණා!`);
}