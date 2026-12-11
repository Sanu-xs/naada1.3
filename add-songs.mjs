import fs from "fs";

const SONG_QUERIES = [
  // Sinhala Hits & Popular Artists
  { q: "Sinhala top hits 2025 2026 official", cat: "sinhala-hits" },
  { q: "New sinhala songs 2025 2026", cat: "sinhala-hits" },
  { q: "Sinhala viral songs Sri Lanka", cat: "sinhala-hits" },
  { q: "Ridma Weerawardena songs", cat: "sinhala-hits" },
  { q: "Kasun Kalhara best songs", cat: "sinhala-hits" },
  { q: "Chamara Weerasinghe best songs", cat: "sinhala-hits" },
  { q: "Shihan Mihiranga best songs", cat: "sinhala-hits" },
  { q: "Sanuka Wickramasinghe songs", cat: "sinhala-hits" },
  { q: "Dinesh Gamage songs", cat: "sinhala-hits" },
  { q: "Yasas Medagedara songs", cat: "sinhala-hits" },
  { q: "Bathiya Santhush best songs", cat: "sinhala-hits" },
  { q: "Centigradz best songs", cat: "sinhala-hits" },
  { q: "Umaria Sinhawansa songs", cat: "sinhala-hits" },
  { q: "Yohani songs", cat: "sinhala-hits" },
  { q: "Anushka Udana songs", cat: "sinhala-hits" },
  { q: "Piyath Rajapakse songs", cat: "sinhala-hits" },
  { q: "Supun Perera songs", cat: "sinhala-hits" },
  { q: "DILU Beats songs", cat: "sinhala-hits" },
  { q: "Suneera Sumanga songs", cat: "sinhala-hits" },
  { q: "Rookantha Gunathilake best songs", cat: "sinhala-hits" },
  { q: "Nanda Malini best songs", cat: "sinhala-hits" },
  { q: "W D Amaradeva best songs", cat: "sinhala-hits" },
  { q: "Gunadasa Kapuge best songs", cat: "sinhala-hits" },
  { q: "H R Jothipala best songs", cat: "sinhala-hits" },
  { q: "Clarence Wijewardena best songs", cat: "sinhala-hits" },
  { q: "Milton Mallawarachchi best songs", cat: "sinhala-hits" },
  { q: "T M Jayaratne best songs", cat: "sinhala-hits" },
  { q: "Sunil Edirisinghe best songs", cat: "sinhala-hits" },
  { q: "Victor Rathnayake best songs", cat: "sinhala-hits" },
  { q: "Amarasiri Peiris best songs", cat: "sinhala-hits" },
  { q: "Bachi Susan songs", cat: "sinhala-hits" },
  { q: "Romesh Sugathapala songs", cat: "sinhala-hits" },
  { q: "Athula Adikari songs", cat: "sinhala-hits" },
  { q: "Nadeemal Perera songs", cat: "sinhala-hits" },
  { q: "Kanchana Anuradhi songs", cat: "sinhala-hits" },
  { q: "Raini Charuka songs", cat: "sinhala-hits" },
  { q: "Mihindu Ariyaratne songs", cat: "sinhala-hits" },
  { q: "Lahiru Perera songs", cat: "sinhala-hits" },
  { q: "Chinthy sinhala songs", cat: "sinhala-hits" },
  { q: "Daddy band sinhala songs", cat: "sinhala-hits" },

  // Sinhala Rap
  { q: "Sinhala rap trending Sri Lanka", cat: "sinhala-rap" },
  { q: "Smokio sinhala rap songs", cat: "sinhala-rap" },
  { q: "Ravi Jay sinhala rap", cat: "sinhala-rap" },
  { q: "Costa sinhala rap", cat: "sinhala-rap" },
  { q: "Shan Putha songs", cat: "sinhala-rap" },
  { q: "Drill Team Sri Lanka rap", cat: "sinhala-rap" },
  { q: "Iraj sinhala rap", cat: "sinhala-rap" },
  { q: "Big Doggy sinhala rap", cat: "sinhala-rap" },
  { q: "Dilo sinhala rap", cat: "sinhala-rap" },
  { q: "Fill T sinhala rap", cat: "sinhala-rap" },
  { q: "Master D sinhala rap", cat: "sinhala-rap" },
  { q: "Kaizer Kaiz sinhala rap", cat: "sinhala-rap" },

  // Sinhala DJ
  { q: "Sinhala baila nonstop DJ remix", cat: "sinhala-dj" },
  { q: "6/8 sinhala party dance remix", cat: "sinhala-dj" },
  { q: "Papare baila remix Sri Lanka", cat: "sinhala-dj" },
  { q: "Sinhala reggae remix nonstop", cat: "sinhala-dj" },
  { q: "Sinhala calypso baila nonstop", cat: "sinhala-dj" },
  { q: "Sinhala EDM club remix", cat: "sinhala-dj" },
];

const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
const filePath = "./src/lib/tracks.ts";
let original = fs.readFileSync(filePath, "utf8");
let seenIds = new Set([...original.matchAll(/"([a-zA-Z0-9_-]{11})"/g)].map((m) => m[1]));
let added = [];

async function searchYouTube(query) {
  const ytUrl = "https://youtube.com" + "/results?search_query=" + encodeURIComponent(query);
  for (let attempt = 1; attempt <= 3; attempt++) {
    try {
      const res = await fetch(ytUrl, {
        headers: {
          "User-Agent": "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/122.0.0.0 Safari/537.36",
          "Accept-Language": "en-US,en;q=0.9",
        },
      });
      const html = await res.text();
      const match = html.match(/var ytInitialData = ({.*?});<\/script>/);
      if (!match) return [];
      const data = JSON.parse(match[1]);

      const sections =
        data?.contents?.twoColumnSearchResultsRenderer?.primaryContents?.sectionListRenderer?.contents || [];

      const results = [];
      for (const sec of sections) {
        const items = sec?.itemSectionRenderer?.contents || [];
        for (const item of items) {
          const v = item.videoRenderer;
          if (!v || !v.videoId || v.videoId.length !== 11) continue;
          const title = v.title?.runs?.[0]?.text || query;
          const artist = v.ownerText?.runs?.[0]?.text || "Sri Lanka";
          const length = v.lengthText?.simpleText || "3:45";
          results.push({ id: v.videoId, title, artist, length });
        }
      }
      return results;
    } catch (err) {
      if (attempt === 3) throw err;
      await sleep(2000 * attempt);
    }
  }
  return [];
}

for (const item of SONG_QUERIES) {
  process.stdout.write(`Searching: ${item.q}... `);
  try {
    const vids = await searchYouTube(item.q);
    let count = 0;
    for (const v of vids.slice(0, 18)) {
      if (seenIds.has(v.id)) continue;
      seenIds.add(v.id);
      const cleanTitle = v.title
        .replace(/"/g, "'")
        .replace(/\(Official.*?\)|\[Official.*?\]|\|.*/gi, "")
        .trim();
      const cleanArtist = v.artist.replace(/"/g, "'").replace("- Topic", "").trim();
      if (!cleanTitle) continue;
      added.push(`  t("${v.id}", "${cleanTitle}", "${cleanArtist}", "${v.length}", "${item.cat}"),`);
      count++;
    }
    console.log(`✅ +${count} (Total: ${added.length})`);
  } catch (err) {
    console.log("⚠️ Skipped:", err.message);
  }
  // 1.2 second pause so YouTube doesn't block requests
  await sleep(1200);
}

if (added.length > 0) {
  original = original.replace("// English trending", `${added.join("\n")}\n\n  // English trending`);
  fs.writeFileSync(filePath, original, "utf8");
  console.log(`\n🎉 සුපිරි! අලුත් සිංදු ${added.length} ක් tracks.ts එකට එකතු වුණා!`);
}