export type Category = "sinhala-hits" | "sinhala-dj" | "sinhala-rap" | "english";

export type Track = {
  /** YouTube video id; also the playback source. */
  id: string;
  title: string;
  artist: string;
  /** Length in seconds; 0 when unknown. */
  duration: number;
  category?: Category;
  lyrics?: string;
};

export const CATEGORIES: { id: Category; label: string }[] = [
  { id: "sinhala-hits", label: "Sinhala Hits" },
  { id: "sinhala-dj", label: "Sinhala DJ" },
  { id: "sinhala-rap", label: "Sinhala Rap" },
  { id: "english", label: "English Trending" },
];

export function isCategory(value: unknown): value is Category {
  return CATEGORIES.some((c) => c.id === value);
}

const t = (
  id: string,
  title: string,
  artist: string,
  length: string,
  category: Category,
  lyrics?: string,
): Track => {
  const duration = length
    .split(":")
    .reduce((total, part) => total * 60 + Number(part), 0);
  return { id, title, artist, duration, category, lyrics };
};

export const TRACKS: Track[] = [
  // Sinhala hits (ඔයාට ඕනි සිංදුවකට category එකට පස්සේ කොමාවක් දාලා `...` ඇතුළේ lyrics දාන්න)
  t("gHwX3ujcVas", "Komaliya", "Prageeth Perera", "2:46", "sinhala-hits", `
පා සැරින් සැරේ මා ලගින් තියාලා ඉගි බිගි පෑවා
ලා රෝස තොලේ මා ගිමන් නිවූ රස මනබන්දන ශ්රීලා

තරු පොට්ටු අහසෙ කඩා ලා
සරසන්නෙ වරලෙ ගසා ලා
සුර අංගනාව වගේ නේ ඔයා
තනි පිච්ච මලම නෙලා ලා
හිත ගත්තෙ සෙනෙහ පතා ලා
ගියෙ වන්දනාවෙ වගේ නිවේ මා

පලදලා මුතු සිනා තව ලගට එන්න මා
ඔබ දිහා හිත ගියා මනමාල කොමළියා
පලදලා මුතු සිනා තව ලගට එන්න මා
ඔබ දිහා හිත ගියා කොමළියා

රන් බන්දන් සාරියේ කැන්දම් මල් මාලියේ
එක්කන් යන්නම් මල් පාරේ
යන්තම් වත් නෑර මේ අල්ලන් අත් ආදරේ
දෙන්නම් ඉන්නම් පණ වාගේ

තරු පොට්ටු අහසෙ කඩා ලා
සරසන්නෙ වරලෙ ගසා ලා
සුර අංගනාව වගේ නේ ඔයා
තනි පිච්ච මලම නෙලා ලා
හිත ගත්තෙ සෙනෙහ පතා ලා
ගියෙ වන්දනාවෙ වගේ නිවේ මා

පලදලා මුතු සිනා තව ලගට එන්න මා
ඔබ දිහා හිත ගියා මනමාල කොමළියා
පලදලා මුතු සිනා තව ලගට එන්න මා
ඔබ දිහා හිත ගියා කොමළියා

ඒ කොමළ කෝමළි ගානට රාගිනි
ඇවිත් මගෙ ලග දැවටුනා කොනේ
සිහියෙන් විකල් වගෙ සිතු දෙවල් හිතේ
නූල් බෝලෙ වගෙ පැටලුනා මොලේ

අපායෙන් ආවත් මන් බය නන් නෑ නෝනේ
ගෞමටයි ඔයා හැඩ සුදු බෝලේ
කසායටත් තිත තියන්නම් මන් නෝනේ
කසාදයක් කරගන්නයි දැන් නන් ඕනේ

මගෙ සුදු කොමළ කොමළි පා
ආදරය උබටමයි අම්ම පා
කොළ කෑලි ඔරුව කෙරුවා පා
වැඩපන් හැඩට තියලා පා

පලදලා මුතු සිනා තව ලගට එන්න මා
ඔබ දිහා හිත ගියා මනමාල කොමළියා
පලදලා මුතු සිනා තව ලගට එන්න මා
ඔබ දිහා හිත ගියා කොමළියා
`),
  t("2euX0MvU-Wo", "Mata Aye Ona", "Raveen Tharuka & Yasas Medagedara", "4:02", "sinhala-hits", `
ආ... ආආ... ආආආආ... ආආ
ඕ ඕ ඕඕඕ

මුදා ඊයේ වූ සෑමදේ
හදා ආයේ මේ ආදරේ
එදා වාගේ මාගේ අතේ
වෙලී එනවාදෝ
ඉඩෝකාලේ හීනේක සේ
ගෙවී යාවී ස්නේහේ ගඟේ
සිනා වාරේ ආයේම ඒ
වෙලී එනවාදෝ

මේ තුන් යාමේ හෘදේ මා සසලෝනා
මා සන්තානේ දෑතේ ගෑවීලා
මේ සංකාවේ ලෝකේ මා අවුලෝනා
මා දැවුනාවේ ප්රේමේ නෑවීලා

මට ආයෙ ඕනා
නුඹ ගාව ඉන්නෝනා
කාලේ තැවුල් ප්රේමේ නමින්
ආයේ නොවේ කියා
මට ආයෙ නුඹ ඕනා
නුඹ ගාව ඉන්නෝනා
සැතපී ළඟින් සුසුමේ දුරින්
දෑසේ පියන් පියා

ඕඕ... ඕඕඕ
ඕඕ... ඕඕඕ
ඕඕ... ඕඕඕ... ඕඕඕඕඕ

සේදිලා යාවි වෙරළේ ලියූ සාත්රා
ඒ වගේ සේදී මැකී යනවා දුකේ මාත්රා
වේලිලා යාවී කඳුළින් ලියූ පිරූ නේත්රා
ආයේ පාවේවි හිතේ දියඹේ සිනා යාත්රා
මගෙ හදවතේ වේදනා මකා
නුඹගේ ළමැදේ මා නිදනවා ආලෙන් නිවාරලා

මේ තුන් යාමේ හෘදේ මා සසලෝනා
මා සන්තානේ දෑතේ ගෑවීලා
මේ සංකාවේ ලෝකේ මා අවුලෝනා
මා දැවුනාවේ ප්රේමේ නෑවීලා

මට ආයෙ ඕනා
නුඹ ගාව ඉන්නෝනා
කාලේ තැවුල් ප්රේමේ නමින්
ආයේ නොවේ කියා
මට ආයෙ නුඹ ඕනා
නුඹ ගාව ඉන්නෝනා
සැතපී ළඟින් සුසුමේ දුරින්
දෑසේ පියන් පියා

ඕඕ... ඕඕඕ
ඕඕ... ඕඕඕ
ඕඕ... ඕඕඕ... ඕඕඕඕඕ
ඕඕ... ඕඕඕ
ඕඕ... ඕඕඕ
ඕඕ... ඕඕඕ... ඕඕඕඕඕ
`),
  t("LhtMcJpTN_M", "Api Aye Hamunowena", "Aditya Narayan x Sanka Dineth", "4:10", "sinhala-hits"),
  t("2yGMZAgqrVM", "Api Aye Hamuwela", "Uvindu Ayshcharya ft. DILU Beats", "5:15", "sinhala-hits", `
අඳුරුයි මගේ දැන් හිතම තාම
ඉවසන්න තිබුනා නුඹට මාව
නුහුරුයි වගේ දැන් හැමදාම
පාළුයි අනේ නුඹ නෑ මං ගාව
නුඹ නොමැතිව හිඳින්න
මට බෑ නුඹෙ මතකෙන් මිදෙන්න
ආදරෙ තව දැනෙන්න
තව පාරක් මගෙ හිත හදන්න
නුඹ නොමැතිව හිඳින්න
මට බෑ නුඹෙ මතකෙන් මිදෙන්න
ආදරෙ තව දැනෙන්න
තව පාරක් මගෙ හිත හදන්න
අපි ආයෙ හමුවෙලා මෙදා
හිත මාගෙ රිදෙව්වා
නුඹ මාගෙ බව කියා එදා
නොකියාම හැඟෙව්වා
පැතු හීන සුන් වෙලා මෙදා
නුඹ ගාව විඳෙව්වා
නොදොඩාම ඇස් දිහා බලා
නුඹ මාව හැඬෙව්වා

හීනෙන් හිත ඇහැරලා
නුඹ කොයිදැයි සොයනවා
මම තවමත් මග බලා ඉන්නවා
කඳුලක රස මව මවා
තරු නෙතු මට ඉඟි කලා
තනි වෙන්නම් නුඹ නිසානෙ වේදනා
දුරකට පා වෙලා ගියා
මම තව හේතු දුන් නිසා
අපි හමුවෙන්නෙ නෑ කියා හැඟෙනවා
නුඹ මට අයිති නෑ කියා
මගෙ හිත තාම අහනවා
යළි එන්නෙ නැතිදෝ මා සොයා

අපි ආයෙ හමුවෙලා මෙදා
හිත මාගෙ රිදෙව්වා
නුඹ මාගෙ බව කියා එදා
නොකියාම හැඟෙව්වා
පැතු හීන සුන් වෙලා මෙදා
නුඹ ගාව විඳෙව්වා
නොදොඩාම ඇස් දිහා බලා
නුඹ මාව හැඬෙව්වා
අපි ආයෙ හමුවෙලා මෙදා
හිත මාගෙ රිදෙව්වා
නුඹ මාගෙ බව කියා එදා
නොකියාම හැඟෙව්වා
පැතු හීන සුන් වෙලා මෙදා
නුඹ ගාව විඳෙව්වා
නොදොඩාම ඇස් දිහා බලා
නුඹ මාව හැඬෙව්වා
`),
  t("ArkDQvI_OPE", "Doni", "Wasthi ft. Chamath Sangeeth", "2:38", "sinhala-hits", `
ආයේ ආයේ දෑස මානේ ලංවී හාදු ඕනා
ආනේ හානේ ඇයිද නාවේ මාගේ දෝණි ඕනා

ඇයි තරහා දිවුරා කියන්න ආවේ
දැනෙනා ඉටි රූපේ වෙයි මාගේ
මගෙ අම්මා කවදාදෝ රං වෙන්නේ
මගෙ දෝණිට මා වශී වෙලා

ආයේ ආයේ දෑස මානේ ලංවී හාදු ඕනා
ආනේ හානේ ඇයිද නාවේ මාගේ දෝණි ඕනා

සෙනෙහස ගං දිය යයි දැන් දෙගොඩම තලා
හද පතුලෙන් ආලය උතුරයි දැන් ගලා
අහසේ පෑයුව පුන් සඳ අස්සෙන් බලා
දෝණි මමයි ගමේ සද්දන්තම ඇතා
මගෙ නම යනවා හොඳටම කෙරෙනවා සැරටම සෙට්ලූ
පැල බෙදනවා නහුතෙට ගමකට නෑ ඉස්පාසූ
මල පනිනවා හොඳටම මට නම් ඉවසන්නම් සුදූ
දැන් බැක් ගිය උඩ බලපන් දැන් අඩේ අම්මට හුඩු

ඇයි තරහා දිවුරා කියන්න ආවේ....

ආයේ ආයේ දෑස මානේ ලංවී හාදු ඕනා
ආනේ හානේ ඇයිද නාවේ මාගේ දෝණි ඕනා
`),
  t("bnIgkFPGsu0", "Bowitiya Mal", "Ravi Jay ft. Nipuni Sharada", "4:29", "sinhala-hits"),
  t("V_V6jyJ9RZ0", "Magema Radha", "Imesh Sandeepa", "4:05", "sinhala-hits"),
  t("W-ZYJkNO_Bs", "Adare Wediwela", "Piyath Rajapakse", "3:42", "sinhala-hits"),
  t("hr_iTH7uNzs", "Game Wedha", "WePlus & Piyath Rajapakse", "3:51", "sinhala-hits"),
  t("H2w_5SI9Awg", "Noyanu Hitha Ma", "Uvindu Ayshcharya ft. DILU Beats", "4:28", "sinhala-hits", `
ආදරය පාන මා සඳේ
නුඹට හිත තාම ආදරේ
දෑත බැඳෙනා තරම් මගේ
නැද්ද හිත තාම තේරුනේ

මං ආසම නුඹ ගාවම තනිවෙන්න නිසා
මං ආවම නුඹ මා ලඟ හිනැහෙන්නෙ බලා

නොයනු හිත මා නොයනු හිත මා
හිතට එන නුඹෙ උණුහුම හොයනා
නොයනු හිත මා නොයනු හැරදා
හිඳිනු හැකිවේද හිත කීවා

නොයනු හිත මා තම්දන තානා
තම්දන තානා තම්දන තානා
තම්දන තානා තම්දන තානා
තම්දන තානා තම්දන තානා
තම්දන තානා

මං නාවොතින් නුඹේ හිතට
ලං වෙන්න තව හිතක් ඇතිද
මං ආදරෙන් තැනූ නුඹම
මට නැද්ද ආදරේ
හින්දාද මා දවා
වින්දාද ජීවිතේ
මං තාම මාරුතේ
තව ඉන්න මා ලයේ

මං ආසම නුඹ ගාවම තනිවෙන්න නිසා
මං ආවම නුඹ මා ලඟ හිනැහෙන්නෙ බලා

නොයනු හිත මා නොයනු හිත මා
හිතට එන නුඹෙ උණුහුම හොයනා
නොයනු හිත මා නොයනු හැරදා
හිඳිනු හැකිවේද හිත කීවා

නොයනු හිත මා නොයනු හැරදා
හිඳිනු හැකිවේද හිත කීවා
නොයනු හිත මා නොයනු හැරදා
හිඳිනු හැකිවේද හිත කීවා
නොයනු හිත මා නොයනු
`),
  t("hoh0TQfBtrk", "Pemaka Chaya", "Venuja Jayasinghe", "3:58", "sinhala-hits", `
මුණගැහුනු හිතක්ද අවාරේ
මම ගියපු දුරක් අඩමානේ

තරු අතර සදක් නුඹවාගේ
පායලා

හිත එකග නොවූ තැන් ගානේ
අපි අපගෙ බවක් හැගුනාවේ

තනි හිතක හොරෙන් බැදුනා මේ
හීනෙමා

මවද්දි ඈ පෙමක චායා
රැදෙන්නෙ මා ලොවක මායා

නුරාග දෑස ඉගි පානා
මාත් නුබේ කියා

සිහින් තුඩින් අදින සේයා
දරන්නදෝ නොමැති සීමා

මටත් නොවේ පෙමක ආශා
නුඹෙන් දුරස් වෙලා

රෑක නිදි වරණා නෙතු
ගේන ඒ සිනහා

මේ හිතම හඩවා
හිමි ආදරේ සගවා

ආයෙමත් හැරිලා
නුඹ ඒද හිත කියනා

පාළුවෙන් බැදි කාලේ
මතක නෑ තවත් මැකිලා

දුර ඈත යන සද රෑක
අහසක ආයෙමත් දිලෙනා

නුඹ නේන තරුවක ආදරේ
දැවි දැවී තැවෙනා

මවද්දි ඈ පෙමක චායා
රැදෙන්නෙ මා ලොවක මායා

නුරාග දෑස ඉගි පානා
මාත් නුබේ කියා

සිහින් තුඩින් අදින සේයා
දරන්නදෝ නොමැති සීමා

මටත් නොවේ පෙමක ආශා
නුඹෙන් දුරස් වෙලා

ඉතින් සදේ සසර පීරා
යලිත් මගේ පෙමම වීලා

මටත් මෙසේ මතක දීලා
නොයන් වසන් වෙලා

නෙතින් ගලයි කදුලු රූරා
රැයක් ගෙවෙයි නොනිමි හෝරා

හිතක් හීදී සෙනෙහේ පාලා
නුබෙන් පෙමක් පතා
`),
  t("kibBo8XC_KU", "Numba Tharam", "Suneera Sumanga", "4:47", "sinhala-hits"),
  t("UdSbbjyWJRA", "Numba Ona", "SANTHUR", "4:03", "sinhala-hits"),
  t("exOfeLnbfSM", "Indura Pawasannam", "Supun Perera & Hirushi", "4:30", "sinhala-hits"),

  // Sinhala DJ
  t("w9NYD6vEUgs", "Selawena Manasa (Remix)", "Spade Squad · EvO Beats", "4:33", "sinhala-dj"),
  t("8z4_omUR7t4", "Latha Latha (Choka Dance Remix)", "DJ SMPTH", "4:33", "sinhala-dj"),
  t("iQod_uvewIM", "6/8 Party Dance Nonstop", "DJ MIHIYA", "15:36", "sinhala-dj"),
  t("BAnN_juUdDo", "Ultimate Party Dance Mix", "DJ MIHIYA", "17:53", "sinhala-dj"),
  t("AMfY0FyohY8", "6/8 Audio Jukebox", "Desawana Remix", "28:39", "sinhala-dj"),
  t("zs0ItO1-0oo", "Sinhala Hiphop Mixtape: Golden Oldies #1", "DJ THEV", "25:25", "sinhala-dj"),
  t("_OK2jwwzA1M", "Manoparakata Remix Collection", "Nimzara", "28:49", "sinhala-dj"),
  t("oWP4CIvytnc", "Sinhala Party Remix Nonstop", "Manuka Music", "10:44", "sinhala-dj"),
  t("VEq4dbhZcaE", "1 Hour Trending Sinhala Remix Collection", "ANJ BEATZ", "1:12:16", "sinhala-dj"),

    t("cC4Mzegh-0U", "Bongo Nonstop", "Numbare - නම්බරේ", "16.59", "sinhala-dj"),
  t("8EvEJkNLBgw", "Bongo Nonstop", "Numbare - නම්බරේ", "29.21", "sinhala-dj"),
  t("QODCnj0FLWw", "Bongo Nonstop", "Numbare - නම්බරේ", "2.18.53", "sinhala-dj"),
  t("MgPuYK6aiSg", "හිත ඇදිල යන රිද්මෙට  තබ්ලා ඩොල්කි ගී පෙළහර", "Rhythm of Mila", "32.45", "sinhala-dj"),
  t("iOViSxRhSmI", "මූඩ් Fix කරන්න මරු Bongo Nonstop Mix සින්දු Part 01", "Numbare - නම්බරේ", "1.01.58", "sinhala-dj"),
  t("SryIx2u-p4o", "Dholki Sajjaya - 100k Viral Sinhala Golden Hit Al Dholki Cover", "THARU OFFICIAL MUSIC", "1.03.05", "sinhala-dj"),
  t("RhwTMls5hRw", "Bongo Nonstop", "Numbare - නම්බරේ", "13.22", "sinhala-dj"),
  t("7PqPDoE1EHI", "Bongo Nonstop", "Numbare - නම්බරේ", "23.32", "sinhala-dj"),
  t("d9dht2zUigE", "33 Min Best Sinhala Song Dolki Cover", "SAHO BEATS", "33.25", "sinhala-dj"),
  t("3i5CCV6zrOQ", "ඩොල්කි රහට අහන්න", "mal yahana", "1.03.16", "sinhala-dj"),
  t("nNzxgfCbBKo", "Bongo Nonstop", "Numbare - නම්බරේ", "13.57", "sinhala-dj"),
  t("jjHBzjZruFo", "🔥 සැපට වදින ඩොල්කි නම්බර් ටිකක් 🥁", "AVIXRU", "12.40", "sinhala-dj"),
  t("5FQWb99DqZY", "🔥 2026 සීතල දෙසැම්බරේ ❄️ වයිරල්ම ඩොල්කි Nonstop", "Thumry Music", "19.51", "sinhala-dj"),
  t("QG82f4_LLZM", "සිංහල සින්දු 12ක් එක දිගට   Nonstop Tabla Dolki EDM Dance Remix   Milan Vibes", "MOON LIGHT (The Light of Silent Love)", "46.37", "sinhala-dj"),
  t("WvlwXGr0WCw", "Dholki Sajjaya - Sinhala Golden Hit AI Dholki Cover", "SAHO BEATS", "22.41", "sinhala-dj"),
  t("Pz5w-PU6md4", "🔥  පට්ට සුපිරි Nonstop! 🥁⚡", "Dholki Ruwa", "19.29", "sinhala-dj"),
  t("gTOPC2IYahY", "Final Chill Dholki Sinhala Song Collection - Relaxing Cover Mix", "SAHO BEATS", "11.29", "sinhala-dj"),
  t("C6WmVkrQC9M", "ඩොල්කි බජව්ව VOL.01 🔥", "AVIXRU", "10.51", "sinhala-dj"),
  t("BAyH0SNxvzQ", "🔥 මෙන්න සුපිරි නම්බර් ටිකක් එක පෙලට", "Dholki Ruwa", "16.52", "sinhala-dj"),
  t("oASzyq8uGQE", "සැලෙන ලෙලෙන දලුව විලස", "Baila Sami", "4.40", "sinhala-dj"),
  t("LxmgG1nkiHo", "බයිලා", "3Sixty", "10.57", "sinhala-dj"),
  t("jTCqfV3zrLA", "ඩොල්කි රහට  6-8 Dj Nonstop", "Sulaga music", "11.48", "sinhala-dj"),
  t("n9faYmVCSdc", "30 Min Best Sinhala Dholki Song Collection - Non-Stop Mix", "SAHO BEATS", "29.57", "sinhala-dj"),
  t("4pCxbJzr4Q0", "Top 6 Sinhala Dholki Hits - Non-Stop Remix Mix", "SAHO BEATS", "18.32", "sinhala-dj"),
  t("c4UK0SLVdXA", "Viral Sinhala Dholki Non-Stop Mix 2026 - Best Party Hits", "SAHO BEATS", "19.50", "sinhala-dj"),
  t("ZrZgRVfbpmI", "2023 Old Hits Sinhala Song Dj Nonstop (පරණ සිංදු ඩොල්කි තාලෙට) Dj Kavindu Remix", "Dj Kavindu Remix", "6.39", "sinhala-dj"),
  t("Mp9IW8huZRI", "Dolki Sajjaya Vol 02 - Sinhala Golden Hit AI Dholki Cover", "SAHO BEATS", "15.40", "sinhala-dj"),
  t("PpN5sMxSYZ4", "අම්මෝ මේකනම් සුපිරියක්", "C & S AI MUSIC", "9.05", "sinhala-dj"),
  t("qyF67ODcMYE", "Calypso Sri Lanka Nonstop Vol 01", "Ceylon melody", "28.36", "sinhala-dj"),
  t("GVRpNgknpho", "Sinhala song ❤️", "Free Life Music 🧢", "7.09", "sinhala-dj"),
  t("U0AT_TP4hRY", "sri lanka hit song// ඩොල්කි සැපට නටන්න පට්ටම සින්දු  #2021# (dolki song cover)", "SH Liyanage Competitor", "10.59", "sinhala-dj"),
  t("fRulAIz4YFA", "2026 Dolki Nonstop #srilanka #Dolki #videyo", "Music 🎶 Maha Gedra", "9.46", "sinhala-dj"),
  t("W1-XS8HRix0", "Chill Dolki Nonstop", "Dexy", "13.00", "sinhala-dj"),
  t("sTqDrvUyqec", "serious nonstop", "SL Bus Official", "7.50", "sinhala-dj"),
  t("Hbqz4lknQB4", "අඩිය ගහලා නටන්න", "SL cover Studio", "1.26.17", "sinhala-dj"),
  t("kHa3lVw6aHs", "අඩියක් ගහලා සෙට් වෙලා නටන්න", "SL cover Studio", "1.00.35", "sinhala-dj"),
  t("6XTKcZp9oWc", "'6/8 Beat එක – Fast Sinhala Songs වලට Perfect Beat!", "Light Beat", "2.30", "sinhala-dj"),
  t("xFlPTdJtX0o", "අඩියක් ගහලා නටන්න", "SL cover Studio", "1.09.57", "sinhala-dj"),
  t("uo_J7YTavJU", "පරන නම්බර් ඩොල්කි රහට අහමු", "SAHO BEATS", "17.40", "sinhala-dj"),
  t("YWHwRwvQXI0", "6/8 BAILA 🔥Sinhala Old Hits Baila Remix", "DJ  ROSHAN", "43.53", "sinhala-dj"),
  t("DtSTQx5erzo", "6/8 Baila, Hindi & Sinhala DJ Session 🔥", "DJ YASIRU", "12.42", "sinhala-dj"),
  t("rgJqYN5okA8", "Best Sinhala Dholki Non-Stop Mix 2026", "SAHO BEATS", "19.56", "sinhala-dj"),
  t("OEOIVbz7ygk", "Sinhala Old Hit Chill Dholki AI Cover Collection", "SAHO BEATS", "15.06", "sinhala-dj"),
  t("8YBkcY1Ous4", "ඩොල්කි සින්දු ඒක පෙළට - Dolki වීමුගේ ඩොල්කි රහට 🔥/ Sarasi Miusic Bands 0777355491- 0761549487☎️📞", "NK SOUND", "19.59", "sinhala-dj"),
  t("KDANWdxfdyg", "රෑනේ ඉගිලෙන්න ඕනේ", "Sri Hada Video", "3.53", "sinhala-dj"),
  t("zGiyNmUjKn8", "Viral Dholki Best වැදිලා ඉන්න වෙලාවට සෙට් වෙන එවා", "THARU OFFICIAL MUSIC", "1.23.47", "sinhala-dj"),
  t("cGpy35Pu68M", "Chill Dolki Nonstop", "Siriya Beats", "12.40", "sinhala-dj"),
  t("sOhPU7r352k", "ජෝතිගේ මුතු මාල ගෙලේ නොන්ස්ටොප්", "Rhythm of Mila", "41.13", "sinhala-dj"),
  t("D0NHlcZ4l6E", "Jothi Nonstop", "Rhythm of Mila", "41.23", "sinhala-dj"),

  // Sinhala rap
  t("ZL-RLA6YRDU", "Andakare Man", "Dilo", "3:10", "sinhala-rap", `
අන්ධකාරේ මං ගෙවේ කාලේ දැන් හිතින් තැවෙයි මා
තාමත් පාරෙ මං ඉතින් ආලේ දැන් පස්සෙ තබා මා
මං යන්නම් කවුරුත් නැති ලෝකේ
ඇවිදා මම හතිදා පමා වෙලාදෝ
නැත සතුටක් දිවි කතරේ කොතැන හෝ

ලෙසේ ගෙවෙයි දැන් ජීවිතේ
උදව් කරා මං කාටත් ඒ කෙසේ
හලන්නේ මීවිතේ එපා වෙලා මං ආතතියෙන් දැන්
මට මම විතරයිනෙ හැගෙන්නේ තාමත්
අන්ධකාරේ මං
අන්ධකාරේ මං

කාවත් සම්බන්ධ කරගත්තේ නෑ
ළඟ හිටි අය වෙනස් වෙද්දී
මං පාඩුවෙ කැපුනෙ
යාලුවෙක් වත් නැත ළඟ
රඟපාල යන්න ගියා ගානට
ඔළු අතගාලා බං
අතගාලා බං

විසකුරු ජීවිතෙන් හෙමීට වෙන්නම් ඈත් මං
ප්රශ්න තිබ්බත් අඩියට මම පාගා
කාගේවත් ළඟ දැන් කලේ නෑ කන් පාත් මං
ළඟ හිටි අය ගියා හිත පාරා

මනුස්සකම දැන් තියාගන්න රස්නෙට
විසදුම් ලැබෙයි මේ නිසැකව ප්රශ්ණෙට
දිනෙක ඔබද මමද මේ පොලොවට
පස් වෙලා යයි ඩෝ

අන්ධකාරේ මං ගෙවේ කාලේ දැන් හිතින් තැවෙයි මා
තාමත් පාරෙ මං ඉතින් ආලේ දැන් පස්සෙ තබා මා
මං යන්නම් කවුරුත් නැති ලෝකේ
ඇවිදා මම හතිදා පමා වෙලාදෝ
නැත සතුටක් දිවි කතරේ කොතැන හෝ

එක තැනක අගය අඩුනම් ආයෙම පැමිණ
සතුටක් තිබෙන තැනක විදපන් ජීවිතේ සැරට
කලකිරිලනම් අවසානේ නිහඬව විද
දරා ගනින් බ්රෝ
දරා ගනින් බ්රෝ
වෙනස් වෙන මිනිස්සු එක පාරක් හිනැස්සුවත්
ගණන් ගන්නෙප කවදත් විසයි හොඳ මූණ පෙන්නා
කරයි නොහොබිනා දේවල් වැඩි පාරක් ළඟ හිටි
යාළුවො දැන් කෝ
යාළුවො දැන් කෝ

මලක් අරගෙන යද්දී මං පාරේ
විසටමයි ඇදුනේ තාලෙන්
පිට පිට ආවත් ප්රශ්න දැන් මටම හද ගාවම ගෙවෙන තාලෙ
එක එක ආවත් මම විශ්වාස කළා දැන් කාවත්
දුන්නා පාවා මාව කාලා ඔළු පාගා
තව පිස්සෙක් කලේ මං

මතක් වෙයි ඒ කාලේ උන සිද්දි
ආතතියෙන් මම ඇන්දෙ රූප බිත්ති වල
මගේ විත්ති බලන්න කවුරුත් එද්දි
දොර වැහුවා මම ඩෝ

අන්ධකාරේ මං ගෙවේ කාලේ දැන් හිතින් තැවෙයි මා
තාමත් පාරෙ මං ඉතින් ආලේ දැන් පස්සෙ තබා මා
මං යන්නම් කවුරුත් නැති ලෝකේ
ඇවිදා මම හතිදා පමා වෙලාදෝ
නැත සතුටක් දිවි කතරේ කොතැන හෝ
`),
  t("LFttJXxhgVk", "Ape Hadhakam", "Uzi Senadeera", "6:28", "sinhala-rap", `
අපි ගෙවන ජීවිතේ වාඩුවක්
උඹ ගඟක් නම් මම වුණා පාරුවක්
අපෙ පෙම දන්නෙ අපි විතරයි
අවසානෙදි නැති වුණා දෙන්නගෙ යාළුකම්
උඹෙ බොරු අහලම මට මාර ෆන්
තව තව හිත හොඳටම පාරපන්
මට ඇති දැන් උඹෙ බොරු නාඩගම්
අපි මෙතනින් නවත්තමු අපෙ හාදකම්
හැමදාම ප්රශ්ණ
හැමදාම රණ්ඩු
උඹෙ සිතුවිලි මගෙ හිතත් එක්ක මුරණ්ඩු
මතකයි අතින් අල්ලන් මට දුන්නා පොරොන්දු
හොයනවා තාමත් දෙන්නා කොතනද වැරැද්දු
පළමුපාර මම දුන්නා සමාව
දෙවෙනිපාර අඳුර ගත්තෙ මම කෙනාව
මම කැමති නෑ වෙන්න කලින් හිටිය සතාම
ලබන භවේ හරි වරෙන් මං විතරක් පතාන
මං අහන්නෙ උඹෙනුයි කැඩපත
මතක අතරෙ දුවන්නෙ ඇගෙ සළුපට
උඹ විතරමයි හිටියෙ මගෙ තනියට
අද මගෙ තනියට මම තනියම
කාලයක් මගෙ හිතේ උඩින් හිටියෙ නුඹයි
සුදු දෝණි එන්න ළඟට, ගස්සල පද්දල කොණ්ඩෙ ටේල් පෝනි
පස්සෙ, පස්සෙ එන්න ගත්තෙ නැතුව කරේ ගෝනි
උඹෙ වචන සැරයි කඩුවක් වගෙ හීනි
අපි ගෙවන ජීවිතේ වාඩුවක්
උඹ ගඟක් නම් මම වුණා පාරුවක්
අපෙ පෙම දන්නෙ අපි විතරයි
අවසානෙදි නැති වුණා දෙන්නගෙ යාළුකම්
උඹෙ බොරු අහලම මට මාර ෆන්
තව තව හිත හොඳටම පාරපන්
මට ඇති දැන් උඹෙ බොරු නාඩගම්
අපි මෙතනින් නවත්තමු අපෙ හාදකම්
මගෙ යහනෙ තනිව මම පාළු මකනවා
උඹත් එක්ක දහස් ගනන් කාමෙ යදිනවා
මතක අමතක වෙන්න මම මල අදිනවා
උඹ නැති ලෝකෙ සතුටින් මම විඳිනවා
මට හිමි නෑ ඔයාගේ බොරු ආදරේ
සතුට චිතකෙ දවලා, අළු කඳුළු ගඟේ පා කරේ
මම නැවියෙක් නැව මුහුදු බත් වුණ
තනිකම දරන් පීනුවෙ මම ජීවිත සාගරේ
මට ඕන් නෑ කවදාවත් ඔයා නිසා අඬන්න
වැලපෙන්න, මැලවෙන්න, කඳුලෙම තනිවෙන්න
කැමතියි වැටුණ තැන ඉඳන් ආයෙ නැගිටින්න
අඳුරු අතීතෙ මතක හිස් අහසෙ පා කරන්න
කාලකණ්ණිකම රජ වුණා
කටෙ දුම දාගෙන මැලවුණා
බොරු මූණ දාගෙන, කරබාගෙන, සමාජෙට මම හිනා වුණා
හිත ඇතුලෙන් තව ඇවිලුණා
හද පතුලේ දුක ලියවුණා
මගෙ හීන දෝතට අරගෙන දුක අළුයට මම වැලලුවා
මට ඕන මගෙ හිනාව
හොයන්නෙ පරණ මාව
මම කවදක හරි නවතින්නෙ මං පැතුව හීනෙ ගාව
කඳුළු ඉපදුණා මන්දාව
සතුට කෙලවරකට යාව
අපි අපි ගැන තනිවම හොයමු
අවසන් අපෙ කතාව
හන්තාන හීනයක මං තනි වුණා
අද මං ගාව සතුටින්ම මං හිනහුණා
මං තාම මගෙ ලෝකෙ මං හොයනවා
ඒ හීන මං ඉදිරියේ මියැදුණා
අපි ගෙවන ජීවිතේ වාඩුවක්
උඹ ගඟක් නම් මම වුණා පාරුවක්
අපෙ පෙම දන්නෙ අපි විතරයි
අවසානෙදි නැති වුණා දෙන්නගෙ යාළුකම්
උඹෙ බොරු අහලම මට මාර ෆන්
තව තව හිත හොඳටම පාරපන්
මට ඇති දැන් උඹෙ බොරු නාඩගම්
අපි මෙතනින් නවත්තමු අපෙ හාදකම්
`),
  t("SFUUnfn8_qI", "Periyamulla", "Big Doggy ft. Costa & Shan Putha", "4:50", "sinhala-rap"),
  t("9pmjTLTL4sc", "Kamini", "Smokio ft. Ramesses Reezy & Teezee", "4:40", "sinhala-rap", `
සරාගියි දෙනෙත් බර වූ, නොහඳුනන මින්දද රූ උන්මාදිනී
සල්ලාල රජුන් පවා, ඇගේ නෙතු හමුවුණු දා මුලාවිණි
පිරුණු වදන් මතකින්, නැගෙයි ඒ දෙතොල් අතරින් නුරා ගිනි
නොසන්සිඳෙනා පවසින් සිටියි මා දෙපා අසල දණින් කාමිණී
සරාගියි දෙනෙත් බර වූ, නොහඳුනන මින්දද රූ උන්මාදිනී
සල්ලාල රජුන් පවා, ඇගේ නෙතු හමුවුණු දා මුලාවිණි
පිරුණු වදන් මතකින්, නැගෙයි ඒ දෙතොල් අතරින් නුරා ගිනි
නොසන්සිඳෙනා පවසින් සිටියි මා දෙපා අසල දණින් කාමිණී
හඳ නෑ, කළුවරයි රාත්රිය
ඈ මගේ ළඟින් ඉඳන් නිවනවා මගෙ කාන්සිය
ගෙවෙනවා විනාඩියෙන් විනාඩිය
කතාවේ තව කොටසක් නිමා විය
දෙවියෝ ඇති තරම් කල් අරන් අඹන්න ඇගේ රූපේ
ඇඳුනොත් හිතේ එක් වරක් මැකෙන්නෑ පින්තූරේ
කවදාවත් අහන්නෑ මගෙන් "ඇයි පමා වූයේ?"
මං පමා කල තරමට ආසාව වැඩියි මූණේ
ඈ මන්දෝදරී, මං රාවණා
ඈ කාමිණී, මමයි වත්ස්යායණ
වෙනසක් නෑ මධ්යම රාත්රී, මධ්යහන
මේ හෝරාවයි සංවාස අධ්යාපන
කාලගුණේ සීතලයි, අපි දෙන්නයි මීදුමයි
එක පාර ඇවිත් ගිම්හානෙයි ශීත සෘතුවයි
උෂ්ණත්වමාපකේ අංශක බිංදුවයි
රතු වෙලා වගෙයි ඈ පුපුරන්න මිනිත්තුවයි
තව මදියි ඇගේ කාමුක දෑස් අයදී
ඈ ළඟදි රති මාර දූත් පරදියි
ඈ කොඳුරයි මගේ කණට, උරහිසට බර වී
"මා සනසන්න හැකි නුඹට ප..ම..ණී.."
සරාගියි දෙනෙත් බර වූ, නොහඳුනන මින්දද රූ උන්මාදිනී
සල්ලාල රජුන් පවා, ඇගේ නෙතු හමුවුණු දා මුලාවිණි
පිරුණු වදන් මතකින්, නැගෙයි ඒ දෙතොල් අතරින් නුරා ගිනි
නොසන්සිඳෙනා පවසින් සිටියි මා දෙපා අසල දණින් කාමිණී
සරාගියි දෙනෙත් බර වූ, නොහඳුනන මින්දද රූ උන්මාදිනී
සල්ලාල රජුන් පවා, ඇගේ නෙතු හමුවුණු දා මුලාවිණි
පිරුණු වදන් මතකින්, නැගෙයි ඒ දෙතොල් අතරින් නුරා ගිනි
නොසන්සිඳෙනා පවසින් සිටියි මා දෙපා අසල දණින් කාමිණී
ඈ හිස් අවකාශයක් වූ නිසල රැයකි
දිව්යාංගනාවක් ඈ සුරලොවින් පැමිණි
මා ලෝ අන්ධකාරේ, ඒ ආලෝකෙන් යයි නැතිවී
මන් මත් කරයි ඈ මා තුරුලට දැවටී
අවුලයි මා සිත ඇගෙ කොඳුරන මුවඟින්
ආශා දහසක් වපුරයි ඇගේ සුවඳින්
සම කරන්නද නුඹේ දෙනෙත් මම කුමකින්?
එනු මැන තුරුලට, ඉන්න එපා දුරකින්
පුරඟනී, ඈ මා ගාව දැවටී
මා යහනේ වැතිරී, නිරුවතින් හැඩ වී
මුමුණාවී මතකින්, "මමයි නුඹේ රැජිණී"
"රජුනී, නුඹ කැමති දේ කළ මැනවී"
තෙත් කරන්නම් මං නුඹ වැස්සක් වගේ
මතු කරයි නුඹ නොදැකපු පැත්තක් මගේ
රාගය ඇත ආලය නැතත් හදේ
ආත්මයන් ගැටී නොතේරෙයි ඇත්තක්ද මේ
සරාගියි දෙනෙත් බර වූ, නොහඳුනන මින්දද රූ උන්මාදිනී
සල්ලාල රජුන් පවා, ඇගේ නෙතු හමුවුණු දා මුලාවිණි
පිරුණු වදන් මතකින්, නැගෙයි ඒ දෙතොල් අතරින් නුරා ගිනි
නොසන්සිඳෙනා පවසින් සිටියි මා දෙපා අසල දණින් කාමිණී
සරාගියි දෙනෙත් බර වූ, නොහඳුනන මින්දද රූ උන්මාදිනී
සල්ලාල රජුන් පවා, ඇගේ නෙතු හමුවුණු දා මුලාවිණි
පිරුණු වදන් මතකින්, නැගෙයි ඒ දෙතොල් අතරින් නුරා ගිනි
නොසන්සිඳෙනා පවසින් සිටියි මා දෙපා අසල දණින් කාමිණී
හිස් අවකාශයෙන් මතුවෙන්න සැණින්
ඇස්බැන්දුමක් වගේ මට හිතාගන්න බැරි
ඒ කාමිණී මං ළඟ වැටී දණින්
එළිවෙනකන් යාඥා කරලා රතු වෙලා ඇගේ දණිස්
`),
  t("3FZCNWaaZlc", "Mudukkuwen Eliyata", "Iraj ft. Smokio", "3:59", "sinhala-rap", `
අනූහතරේ අගදි ඉපදුනේ මම කොලඹ
ඒදා ඉදන්ම තිබුනේ දෙපතුල ගැවිලා පොලව
හැන්ගිලා තිබ්බ හැම දේම හදවත අස්සේ කොනක
කරපු කියපු ගලපලා එලිසම ලිවුවා මම පොතක
මොකක්ද හැදෙන ගහ පෙන්නන්නේ මුලින් දල්ලයි
ඉන්නේ දුවලා මං හුග දුරක් දැන් නම් මාව අල්ලයි
මලවනි මටම බනිස් කලගුන පස්සෙන් පන්නයි
අපේ නයි අපිවම කයි තේරෙනකොට කල් යයි
තාමත් මතකයි මට දකපු හීන පොඩි කාලේ
බෙල්ලේ දාගෙන මගේ කැරකෙන දිලිසෙන මාලේ
රස්තියාදු තාලේ විභාගෙ ගේ ලිවුවා පාරේ
සමත් උනා සමජෙ ඉහලින්ම කෙටි කාලෙන්
දැන් නම් මැරුනත් මං අකාලේ දුකක් නම් නෑ මේ හිතේ
පසු තැවිල්ලක් නැහැ වින්ද හින්දා ජිවිතේ
තියෙවි මගෙ නමත් උඩින් හෙල රැප් පොතේ
ලියේවි එල කොල්ලේක් රන් අකුරින් සොහොන් කොතේ

එලියට එලියට කවදද මගේ හීන යන්නේ මුඩුක්කුවෙන් එලියට
ඇහෙන් නැද්ද දෙවියන්ට කවදද මාව ගන්නේ මේ මුඩුක්කුවෙන් එලියට
එලියට එලියට කවදද මගේ හීන යන්නේ මුඩුක්කුවෙන් එලියට
ඇහෙන් නැද්ද දෙවියන්ට කවදද මාව ගන්නේ මේ මුඩුක්කුවෙන් එලියට

කියලා දෙන්නම් අද මුල ඉදන් පේලියට අලුවලින් යට තිබ්බ ගින්න ගන්නම් එලියට
දන්නේ නැති ලපයි සිපයි වහලා ඉන්න සද්ද ඔලුවට වදින උන්ඩ වගේ වචන සටපට
වැදුනොතින් කුඩු පට්ටම් ඔලු කට්ට
කාට කාටත් කියවෙයි අඩෝ මේක පට්ට
ගලපන්න වදන් කට වෙනකන් මොට්ට
කලබල උනත් පිස්සෝ කලබල නෑ Doctor
මේ බෙහෙත් කොල්ලන්ට හංදි ගානේ බහින
ඕනේ නෑ දකින ලෙඩ්ඩු කෙල්ලෝ වගේ නහින
අනුන්ට කහින, පිටි පස්සෙන් අනින, බනින
දෙන්නම් මම බෙහෙත් කාගෙත් කාගෙත් උණ බහින්න
විශ්වාස කරන්න පුලුවන් කාවද
කැපිලි කෙටිලි ගැරහිලි වලින් පිරිල තිරිලා මාවත
මට වැරදුන ගමන් දැනගත්ත කවුද එන්නේ මගේ ගාවට
තිබ්බා කොලේ අතේ කවුරු කවුරුත් පස්සේ ඉන්නේ අරගෙන පාවඩ
වෙලාවට කලාවට ඇදිලා එයි ලතාවට
දැම්මට මරිසි අහුවෙන් නැ මම සුරංගනා කතාවට
සිහසුනක් ඔටුන්නක් එක අසිපතක් එපා මට
බලපන් වල කැපුව උන් හෙට ඉදියි මගේ දෙපා යට

එලියට එලියට කවදද මගේ හීන යන්නේ මුඩුක්කුවෙන් එලියට
ඇහෙන් නැද්ද දෙවියන්ට කවදද මාව ගන්නේ මේ මුඩුක්කුවෙන් එලියට
එලියට එලියට කවදද මගේ හීන යන්නේ මුඩුක්කුවෙන් එලියට
ඇහෙන් නැද්ද දෙවියන්ට කවදද මාව ගන්නේ මේ මුඩුක්කුවෙන් එලියට

කැපුවත් කට කියෙවෙන බොරු මේවා ඇත්ත සිද්දි
උස්සුවා මම රැප් මිම්ම උබලා බලන් ඉද්දි
මම ඉන්නේ සැපේ ලොකේ කැර කෙද්දි
බොලා පදිරි මම මුඩුක්කුවෙන් එලියට එද්දි
කතා කරන්න කාගෙන්වත් අවසර එපා මට
වැටක් බැන්දත් තදට නවත්වන්න බෑ මගේ කට
උඩටම ගියත් වැටුනත් යට අඩියට
වෙනස් වෙන්නෑ අච්චුව බලා ගනින් හරියට
ඉලක්කන් දෙක හෙට පත්තරේ බලපන්
අකුරු හතර ලග තොපිලා දන ගහපන්
සැර වදන් වලින් දෙන ඔවදන් අහපන්
කියපන් ඇත්ත බොරු පිටවෙන හිල වහපන්
කවුරු බොරු මුන දැම්මත් දන්නවා මං ඇත්ත
මෙහෙ ඉන්නේ චංඩි පිලියන්දල මගේ පැත්ත
පිලිකන්නේ නමය දොරකඩ කැත්ත
ලියවන්නම් මං උබලගේ අන්තිම කැමැත්ත
වැරැද්ද තමයි ඇත්ත බල්ලන්ට දැමිම
පිටිපස්සේන් ඇනීම, නැති තැන කැපීම
කරන ලාමක ලපටි නිවටුන් වැනසීම
එදාට තමයි ලැබෙන්නේ මට සැනසීම නිග

එලියට එලියට කවදද මගේ හීන යන්නේ මුඩුක්කුවෙන් එලියට
ඇහෙන් නැද්ද දෙවියන්ට කවදද මාව ගන්නේ මේ මුඩුක්කුවෙන් එලියට
එලියට එලියට කවදද මගේ හීන යන්නේ මුඩුක්කුවෙන් එලියට
ඇහෙන් නැද්ද දෙවියන්ට කවදද මාව ගන්නේ මේ මුඩුක්කුවෙන් එලියට
`),
  t("QIUu0qeHY1w", "Kuddah", "Smokio", "3:26", "sinhala-rap", `
Wassup
Grrrrh

ලබ්බේ තොයිලෙ පොල් මුඩ්ඩා
ඌ දන්නේ පොඩ්ඩයි කියයි ගැන කුඩ්ඩක්
මුන් දන්නවා මගෙ නෑ බදන් කන පුරුද්දක්
ඒ වුනත් ඒ හුත්තා කියනවා ගැන මුද්දක්
මොන හුත්තක්ද?
සුන්නද්ධුලියි "සුන්නා" කරනවා සුන්නත්
චුට්ටක් පූදියි, ඌත් කපෝතියි පුතා
ඌ දෙයි ළතෝනි කල්ලතෝනි kuththa (බල්ලා)
දේවදත්ත claiming ඌ ලු බුද්ධා!
මං දෙන ඇත්ත වදන් කටු ඇනී
කණ් දෙකෙන් තාම බේරෙයි වගේ පැණී
මගේ සිංදු විචාරය කරන්න කලින් zany
පොත් අරන් කියවපන් සාමාන්ය දැනීම්
උඹේ කතාවලින් පේන්නේ මම ඉද්දි ඩුබායි
සමහරෙකුට වගේ උඹටත් ගොඩක් දුකායි
ඊරිසියාකම උඹේ චරිතෙට බොකයි
ටෞකයි මම උඹට දෙන්නේ එක ටොක්කයි
මං ඇත්ත කිව්වම රිදුනා ද සුද්දා?
දවස් තුනක් මං ගැනම හිතුවද සුද්දා?
උඹ දන්න Smoka මම වැළලුවා පසුත් දා
උඹ මාව අවුස්සා පසු තැවෙයි පසුදා ම
උඹේ කැරිකම උඹේ හෑලි කියා දේවි
මගේ පිරිමිකම මගේ ගෑණි කියා දේවි
උඹේ වදන් ඇහිලා මොන ගෑණිත් ගියා වේලි
මගේ වදන් ඇහිලා උඹේ ගෑණිත් හිනා වේවි
පිස්සුද හුත්තෝ! උඹේ තත්වෙට එන්න කවුද කලේ උත්සාහ?
මං ඔන්නම් තියන්නම් උඹව දැන් ඉන්න තැනින් උඩට උස්සා!
අතන මෙතන විවේචනේ කරන උඹ නම් නපුංසා
මං කුඩ්ඩා ලෝක වටේ දුවන්න පුළුවන් උඹවත් උස්සන්

මං කුඩ්ඩා
(ඉපදෙද්දි දුප්පත් දැන් ඉන්නේ වගේ සුද්දා)
උන් මට කියන්නේ කුඩ්ඩා
(පටන් ගත්තා යුද්ධ - සෙල්ලම කරනවා සුද්ද)
ලක්ෂ ගණන් හම්බ කරන කුඩ්ඩා
(අලුත් අවුරුද්ද - Smoka වෙලා රුද්ර)
ලංකාවම හොල්ලපු කුඩ්ඩා
(උඹේ ඔය මුද්ද - තියා ගනින් හුත්ත!)

සෙල්ලම කුඩු කරනවා අද කුඩ්ඩා
වදනයි දැම්මේ zany දැවෙනවා දුම් දාන්
දැක්කම පේනවා කකියනවා කුහක කමෙන් කුක්කා
ඕක තමයි මටත් ගන්න ඕන වුනේ උලුප්පා
ඕහොම තමයි අනිත් උන්වත් දාන්නේ මං පුලුස්සා
මිනිස්සු තමයි මාව තිබ්බේ උස්සා
උන්ට දෝදු නෑ උන් දන්නවා කවුද සුදුස්සා
උඹේ මුණෙන් පේනවා උඹට නෑ මාව රුස්සන්නේ
උඔ "වදන් වැඩ්ඩෙක්", ඒත් ගතිගුණ පුස්සක්නේ!
උඹ දන්නේ වත් නෑ කවුද කියලා smoka
එක වචනයක්වත් කතා කරලා නෑ කොහොමත්
ළගින් ගියා වගේ නම් මතකයි එක මොහොතක්
එහෙම උඹ මගෙ ගැන කියවන්නේ කොහොමද
උඹ උඹේ යාඵවෝ ගැනත් බොරු කිව්වේ ඔහොමද
උඹේ වටේ යාළුවෝ රැදෙන්නේ නැත්තේ ඕකද
Smoka ට trackද? track තමයි bipolar
ගන්නම ආස ඒ තමයි හුකෝලා
උඹ ඔය "බැල්ලි" කියන එකා මගේ මල්ලි
ඌට වදන් දැම්මොත් මටත් නෑ පන්සල් පල්ලි
අපි ගේම ගහනවා අපි හොයනවා සල්ලි
තොපි වගේ ඉන්නේ නෑ හුත්තෝ ගෙදරට ගල් වි
පුබුදු! ඇයි කැරි පුරැදු?
උඹ මුදු සුමුදු පැටියෙක් "මට පුතු වූ"
උඹේ වදන් හොදයි හැබැයි ගදයි වගේ සුදුළුණු
උකුස්සෙක්ට සුපිරි ගොදුරක් "පොර කුකුල්ලු"
ගෙවන්න ණය නෑ කාටවත් මට වාරිකව
ස්වයංක්රීයව සල්ලි එනවා ගිණුම් වලට මාසිකව
හුත්තෝ මම Rapper ලංකාවේ "මිල අධිකම"
ගෑණුන් ගෙන් යැපෙනවා කීම උඹේ මොලේ මදිකම
උඹේ තියෙන කැත කෑලි මට කරකෝලා
එව්වත් ඒවා ආපිට යැවෙනවා හරෝලා
මං ඇත්තෙන් ඉන්නේ බය නෑ Aura වගේ Aurora
ඒකයි බොසා හිනා වෙලා ඉන්නේ අවුලෝලා

මං කුඩ්ඩා
(ඉපදෙද්දි දුප්පත් - දැන් ඉන්නේ වගේ සුද්දා)
උන් මට කියන්නේ කුඩ්ඩා
(අලුත් අවුරුද්ද - Smoka වෙලා රුද්ර)
පටන් ගත්තා යුද්ධ!
`),
  t("25e-lF-J42c", "Bandanagare", "Syko Kyan x Skoopy Dopper", "4:11", "sinhala-rap"),
  t("goNNrXgKyfY", "Jadi Mudi", "Shan Putha x Maduwa", "4:31", "sinhala-rap", `
සිතන්නාට සිත්සේ සිතුවැකි
මනලෝල කෙලිලෝල කොලුවෙකුගෙ කතුවැකි
Any quntuty අඟලක කොලේක මට එතුව හැකි
මේ සිංහාසනෙ මටනම් පොඩි පුටුවකි

மச்சி wrong நம்பர்
அப்ரோம் நா அடிக்க மாட்ட call
කැචී flows! මුජේ මාල් කරෙකෙයානා Roll
පටි Roll චැසි බෝල් ගැව්වම සැරබීම බෝතල්
කාල් අරික්කාල් නෑ අඩෝ මේවා ජෙනුයින් රාත්තල්

කුනිත්තා ලෙඩ නිට්ටාවට පිරික්සා
අපි බැලුවා
ගු හැත්තෑවට තිබ්බ රැප උස්සා ගෙනආ7 කොලුවා
ඉවසන්නෙ එකයිදෙකයි දැන්නං සිරා ලාවට දුකයි
කෝමහරි ගොඩ යන්නත් එපැයි, කරේ යන්නෙ ලපයි සිපයි

කෝ කෝ සද්දෙනම් මදි වගේ
Punch එක දෙන්නම් වෙඩිවගේ
තනියම නෙමෙයි සහයෝගෙන් වැඩ කරපං කඩි වගේ
නරියාට මිදි වගේ රැප තිත්තයි කිව්වා වැඩී වගේ
කොච්චර කිව්වත් හැදෙන්නෙ නෑ සමහරු ලිඳේ මැඩි වගේ
`),
  t("vRgWHE9e7mI", "Atha Arala Daala", "Lil Rome Praba x Tikx Kooda", "4:46", "sinhala-rap"),
  t("PtBYBrVye4w", "Kamak Na", "Shan Putha x Izzu", "3:46", "sinhala-rap", `
Meke rasama ape sindu
Ubalai nam issarahin bindu
Barapanthi pawichchiyak naa gahanawa badu paarak
Malakin dum daala kanawaddun
Mewa ape kollonge hitha udinma randhuu
Sellama Cricket dennam Malige wage pandu

Kalawan naa man Balapaan naa diss sathekatawath
Kariyo diha maana balan inne madi athakatawath
Barawahana pitaweem
Kollonta na vitamin
Eka peliyakata ohomanan tracks wateddi hith ridaweem

Mewa ubala hithannathi pathi
Karmaanthe kaadamana lamai mewa ahala thathi
Ubala putin nam api isis
A kaale meke high ex dan unath ehemai podhi
Bedan awe bola eddi mekata his athinP

Magampura rap maramasthaane
Sihi nathiwenna wadunaawe
Nondi novi wade karagaththe naa ne pahanthudawe
Meegollo podi detath maanchu daavi
Kaagahano gaga madawi maasa 6k daala wandanawe

Malankan gahuwe sellame wes nathuwa
Un naa kisi deyak deyyangen hena bakthiyen pathuwa
Meeke maara greezme oona welawata wahi nathuwa
Pelapath na saralai oona deyak loku kam nathuwa

Dewal denagaththema godak eli pahaliyen
Yukthiya pelapaaliyen
Dakiddi campus kararo api dakke manaliyen
Kulappui wana aliyek aasama de kara giye
Dosmure daaddhi kollo kiyanne mama kamak na

(Hook)
Magampurin
Hamannai Hamannai Hamannai Hamannai Hamannai
Ape unta itin
Kamak na kamak na kamak na kamak na kamak na

(Shan Putha)
Awussala gannam athule inna satha
Man thope
Mee undala danne iparani kathaa
Me ape
Kathandara newei mewa Real Story bosa
Dennam gindara wage nombara eke naada rataa

Hama kamisayema idiripasa siduru atha alu kadi
Rapa kumbuk kada wage ubala api darakadii
Athulweema thahanam
Sellama wate kambi
Adhi mathrawen dum bee
Penahalu una zombii

Wasanthe nemei pipune gimhaneka
Mang
Nagare nemei hadune gammaneka
Mang
Hindustan wayikkiye mama magampura memba
Lankawa watema mata yaluwo ambaneka

Meke wasanna amarui oluwe sensor weda naththam
Hemoma ai ahuwe answer nokaranne call gaththam
Ado "shit bung" thaama samaharunta RAP magic bung
Iwasan hitiyata mala paninawa podda athnam

"Sikura" bessa nalalen mage dan gewenne me kuja hathe
Thalana tharamatai thiyunuwa mage muwahathe
Fans la ekenma hadawathe
Ape sindu ahala haters la kalpana karai daha athe

Relationship eka me malahaa
Uba diga unu eka mamai umbata rahas kiyapu walahaa
Rate un rap ahanawa un ahanne virahaa
Ganudenuwa molahaa
Wadan widinawa kana haraha

Sata pata gaala dennam hiroshima nagasaki
Kuduwenna gahuwa wage Fatman Hitlar
Pita pita newei machan kalathuren Shana denne
Athal eka gindara nam mage wadan petrol

Hitha deepan rapata ahannepa mal sindu
Sinhala Muslim Burgur Christiyani Malay Hindu
Wadan katin badawel assen adiyatama bassai
Ape un lagadima Sinhala rapa udatama ussai

(Hook)
Magampurin
Hamannai Hamannai Hamannai Hamannai Hamannai
Ape unta itin
Kamak na kamak na kamak na kamak na kamak na
`),
  t("QKY9jEIXfVQ", "Kachal Kasi", "Lil Rome Praba x Smokio", "4:51", "sinhala-rap", `
Rap ලෝකේ මේ මාරාන්තික - සාධාරණයට දාන්නෑ තිත
ප්රාණයට විස වෙන්නෑ හිග - Bang Bang දග දාන්නෑ N!gga
වස විසනං sick අපි ආතල් වාදී - Call ආසල්වාසි හෙවුවේ කචල් කාසි
ගහපු Brake වලට වලට late උනම - Blade වචන latencyය බේත් වලට
රංගනේ කොහේත් ගැහුවොත් පෝර - නැත්තන් Fake වසවිස දැකලා නෑ ලොවෙත්
සුන්දර නගරයක් ඩෝ මේ - අම්මේ අම්මේ අම්මේ Amen Amen Amen
(ආතල් ඩෝ)

අත දුන්නා අත කෑවා, ඔලු දුන්නා අතගෑවා
මම උන්නාසේ හාවා, මගේ දුන්නෙං හද බෑවා
බෙදං කෑවා පොර කෑවා, මම දුන්නොත් කන්නං බෑවක්
හිතේ කුනු ගද ගැහුවා, ගද යන්නෑ තොපි නෑවත්
ඔහේ ගැහුවත් ලස්සනයි Bars
ලස්සනයි අනුංගේ උනත් බස්සද්දි Bars
මේක මගේ උරුනේ Rap වස්සන්නේ Stars
Rap එයි දස දාස් ගානින්, මං දෙන්නේ Last Warning
අත් අල්ලං Dance නෝනි, මං Shorty Fast OG
මේවා Advanced Logic, බීපල්ලා ලාOG
බිවුවාම තව ඕනි තව ඕනි තව ඕනී
කවුද බං මූ හොයයි Man දෑං
Rap kung Fu මං Vandam
නෑ ජින්තූ උබේ දෑං දෑං
හිත් පැසවයි උබේ තැං තැං වල
Praba බහිනකොට බර අවි අද Stoppage
රෝල ගනිනවා උදේ කොල්ලො අහනවා මූද ඒ?
Lord වගේ Talk දෙනවා
කොල්ලෝ ඉස්සරහා Joke වෙනවා
මූනට දැක්කම Shock වෙනවා
Radar එකෙන් Block වෙනවා
ගෝත්රිකයෝ හුගාක්ම, හුරතල් වන බූතාත්ම
මූ ශාස්ත්ර ඌ බ්රහ්ම, මතකයි හැම මූනාක්ම
බර වාහන බර අදී, Milligram තරාදී
අපි නැතුව කොහෙද හු|ත්තෝ පත්තු වෙන්නේ බර අවි
Lamborghini, Bugatti
හරක් හොරු කුපාඩි
ගහලා ඉන්නේ හුත්තෝ මං Gangster Rap උපාධි
(Bang Bang Bang)

Rap ලෝකේ මේ මාරාන්තික - සාධාරණයට දාන්නෑ තිත
ප්රාණයට විස වෙන්නෑ හිග - Bang Bang දග දාන්නෑ N!gga
වස විසනං sick අපි ආතල් වාදී - Call ආසල්වාසි හෙවුවේ කචල් කාසි
ගහපු Brake වලට වලට late උනම - Blade වචන latencyය බේත් වලට
රංගනේ කොහේත් ගැහුවොත් පෝර - නැත්තන් Fake වසවිස දැකලා නෑ ලොවෙත්
සුන්දර නගරයක් ඩෝ මේ - අම්මේ අම්මේ අම්මේ Amen Amen Amen
(ආතල් ඩෝ)

සිරිතක් විය සිර මැදිරියේ සිරි නැරඹීම ඒ දවස් වල
පිළිගත්තා හෝ නැතා - තිබ්බා හෝ නැතා - නැග්ගුවාමයි කරත්තම
සිහිවටනයක් ලෙස ගල්කිස්ස කූඩුවේ ලිව්වා මං නම හත් වරක්
ලෙඩ දා ගත්තේ නෑ මං කාලෙකින් ලෙඩ දාගන්නත් නෑ අවශ්යම
में आतंकतवादी - चेस था आज़ादी
(I'm a terrorist - Chess was freedom)
जैब कहब ना खली - डेली हसल वादी
(When I say no, I'm a daily hustle-man)
जैब कहब ना खली - डेली हसल वादी
(Married to the game - Saree on the street)
අපි සමාජේ බැස්සා - සමාජේ බැස්සා අපේ ගෙදර ආතල් වාසියි
හෙව්වෙ කචල් කාසි - case අසල්වාසීන්
18 සමරන්න පොලිසිය තුළ සළස්වාලිනි
19 යි, 20 යිත් පොලීසිය පස්සෙන්ම ආවා පීරමින්
21 වෙද්දි නීතියයි අව-නීතියයි සහජීවනින්
ආසාවල් හින්දා නෙමෙයි කළේ ජාවාරම්
හරවාලාගත්තා පමණමයි ආදායම්
සම්බන්ධතා වලින් සම්පූර්ණයි ජාලාවන්
සාමාන්ය සැප සනීප ඇහුවේ පාතාලයත්
නිසියාකාර සාන්ද්රණ රසායන, ඉරිසියාකාරයින් සමග නෑ සම්භාෂණ
උපත් භවයත් ආත්මයත් කලා බර, බුද්ධත්වයක් කාමයන් නසාහල
කිරි මුහුද කලඹන් ආව රාහු, අසුර සුරභාණු
Rap බැදි රාජ්යයේ පරාක්රමබාහු, මේ ලංකාව, මම රාවණ රවුළු

(ආතල් ඩෝ)
Rap ලෝකේ මේ මාරාන්තික - සාධාරණයට දාන්නෑ තිත
ප්රාණයට විස වෙන්නෑ හිග - Bang Bang දග දාන්නෑ N!gga
වස විසනං sick අපි ආතල් වාදී - Call ආසල්වාසි හෙවුවේ කචල් කාසි
ගහපු Brake වලට වලට late උනම - Blade වචන latencyය බේත් වලට
රංගනේ කොහේත් ගැහුවොත් පෝර - නැත්තන් Fake වසවිස දැකලා නෑ ලොවෙත්
සුන්දර නගරයක් ඩෝ මේ - අම්මේ අම්මේ අම්මේ Amen Amen Amen
(ආතල් ඩෝ)
`),
  t("tnZrhFN4X9s", "Yalla", "Shanu x Keefa", "3:44", "sinhala-rap"),
  t("80ncN1pHSR8", "Asawen", "Smokio", "2:57", "sinhala-rap"),

    t("2cpj4QSdvo0", "2026 සෙට් වෙන්න දැන්ම අහන්න Hit Music Song Sinhala  2026 හිට් වෙන  සින්දු  🎶 🎧💗🥰", "Silun Music", "18:45", "sinhala-hits"),
  t("eXtPsLLc7qM", "18 Wannam  ( 18 වන්නම් )", "Yuki Navaratne", "3:55", "sinhala-hits"),
  t("b2hvUpwxsRo", "මිලියනයේ ගීත එකතුව", "Swara Entertainment", "1:15:24", "sinhala-hits"),
  t("EeYrd8zRGqM", "2026 වයිරල් සිංදු ටික", "TN Audio Mart", "49:19", "sinhala-hits"),
  t("dR-9LZufOK8", "2026 Trending Music Video Collection 106 - Playlist 🥰", "Mihira Fernando and Mihira Fernando Music", "29:14", "sinhala-hits"),
  t("3XtMEbrH_DA", "Best Old Hit Sinhala Nonstop", "Video Dreams", "1:18:33", "sinhala-hits"),
  t("DusbtraiHes", "2024 Hit Sinhala Song Collection -  2024 සිංහල සින්දු 🎶", "Silun Music", "26:30", "sinhala-hits"),
  t("XWGcFYu7pHk", "හිතට දැනෙන්න අහන්න", "Colombo Beats", "28:10", "sinhala-hits"),
  t("ub6kinVUFDI", "31 Night 🔥 ( මේ අවුරුද්දෙ හිට්ම සින්දු එකතුව ) Ultimate Sinhala Party Hits 2025 ⚡️", "Oshana Alahakoon", "1:21:20", "sinhala-hits"),
  t("xunysojvYpM", "2024 & 2023 Hit Sinhala New Song Collection - 2024 හිට් කළ සිංදු New Sinhala Song 2024 aurudu songs", "Kevin X vibes", "1:36:05", "sinhala-hits"),
  t("Xlu71Nys_ys", "2026 ජනප්‍රියම වයිරල් සිංදු ටික 2026", "TN Audio Mart", "1:09:26", "sinhala-hits"),
  t("Hgg0RDcRz3A", "New Trending Sinhala Remix Collection (පැයක් එක දිගට) 4.0", "Oshana Alahakoon", "1:18:55", "sinhala-hits"),
  t("2l7lSCOcumw", "2025 Trending Band Nonstop", "Trending Music", "24:19", "sinhala-hits"),
  t("wbgQVbz2DoM", "New Trending Sinhala Remix Collection (පැයක් එක දිගට)", "Oshana Alahakoon", "1:12:06", "sinhala-hits"),
  t("7uz7WYNbOBs", "මේදවස් වල හැමෝම හොයන මනෝපාරකට සුපිරියක් 2026", "HD Muzic", "59:34", "sinhala-hits"),
  t("v6FImoWD2hg", "මේ දවස්වල හැමෝම හොයන Hit වෙනම Sinhala Songs Tika🔥", "PASINDU Beatz", "15:19", "sinhala-hits"),
  t("lOEMcc-8tVk", "2026 වයිරල්ම සිංදු ටික", "TN Audio Mart", "46:15", "sinhala-hits"),
  t("suvaw3x-Wao", "Best Sinhala New Songs 2022 (Sinhala New Songs)", "Alone Music", "1:00:48", "sinhala-hits"),
  t("MScx8uLG3kI", "🔥මනෝපාරකට එක දිගට අහන්න Vol 3", "ManoPara Music", "35:58", "sinhala-hits"),
  t("pa_ReZkG2uQ", "Trending sinhala songs collection 2026", "Tune VIBE and MTyunes", "33:04", "sinhala-hits"),
  t("xBr7fMTCCJk", "මේදවස් වල හැමෝම හොයන මනෝපාරකට සුපිරියක් 2026", "HD Muzic", "1:04:56", "sinhala-hits"),
  t("PWEbGXarNs0", "Dannawada Mawa (මගෙ මතකය නුඹ ගාව) Muthuja Sanahas Ft. @DILUBeats", "MUTHUJA", "4:24", "sinhala-hits"),
  t("FS9Q6v4Gm7U", "අලුත්ම වයිරල් සිංදු ටික", "TN Audio Mart", "42:19", "sinhala-hits"),
  t("DKhr0QppX9g", "2026 New Sinhala Songs Collection", "Batti Music - බට්ටි", "28:14", "sinhala-hits"),
  t("OTbyW7YbqWc", "අලුත්ම වයිරල් සිංදු ටික", "TN Audio Mart", "37:28", "sinhala-hits"),
  t("ZolI5-dWbLY", "2026 New Trending Dj Nonstop", "Dewagana Music", "16:42", "sinhala-hits"),
  t("WmIdBJckNPU", "Aasha (ආශා) – Buddhya Gayanali", "personal vlog", "3:10", "sinhala-hits"),
  t("2yhaKxaYteI", "⭐️Sinhala trending new released songs playlist 🎧⭐️", "Loonazenn music🎧", "21:55", "sinhala-hits"),
  t("cpUxjLKPkLI", "2024 Best song collection", "SB Television", "28:58", "sinhala-hits"),
  t("2asZXOkLD9s", "Top Viral Nonstop 2025", "Music Hitz Lk", "17:59", "sinhala-hits"),
  t("34DYGoA8mrA", "2026 වයිරල් සිංදු ටික", "TN Audio Mart", "49:25", "sinhala-hits"),
  t("3Titn1Q22GE", "මේ දවස් ටිකේ viral සිංදු ටික එකදිගට 🥹🔥❤️", "Umi Vibes", "32:03", "sinhala-hits"),
  t("8GIuJitQQI8", "2026 වයිරල් සිංදු ටික", "TN Audio Mart", "46:38", "sinhala-hits"),
  t("Wu27X7KkJ_4", "නිදහසේ අහන්න ❤️🍃", "4U VIBES", "22:45", "sinhala-hits"),
  t("WK7u3UG5ZeQ", "අලුත්ම වයිරල් සිංදු ටික", "TN Audio Mart", "33:08", "sinhala-hits"),
  t("iWfDZQEkyBE", "2026 වයිරල් සිංදු ටික", "TN Audio Mart", "41:33", "sinhala-hits"),
  t("2lSQmhAh7mk", "මනෝපාරකට 🎧 Sinhala Trending Songs Collection", "Tune VIBE", "23:01", "sinhala-hits"),
  t("lBWCVVN3qtA", "INFINITY BAND 🎸🔥", "HIMAVERSE", "45:53", "sinhala-hits"),
  t("nD_WQCCL12I", "Sansaraye Maa (සන්සාරයේ මා) - Ridma Weerawardena ft. Anu Madhubhashinie", "Ridma Weerawardena", "4:34", "sinhala-hits"),
  t("SPBSUegfuck", "Gee 7 Sinhala Songs Collection", "Gee 7 | ගී හත", "26:14", "sinhala-hits"),
  t("eM61Vfiq7as", "Sandawathiye", "Ridma Weerawardena", "4:01", "sinhala-hits"),
  t("8eTADOqTVsc", "Sonduru Siththam", "Ridma Weerawardena", "3:56", "sinhala-hits"),
  t("ixnjDzxjey0", "Ridma Weerawardena - Soya Awa (සොයා ආවා)", "Ridma Weerawardena", "4:18", "sinhala-hits"),
  t("ps0U405nQE8", "Yannam Mathaken(යන්නම් මතකෙන්) - Ridma Weerawardena, Thilina Boralessa [Lyric Video]", "Ridma Weerawardena", "4:11", "sinhala-hits"),
  t("zv2SiwkJTAw", "Naadagam Geeya (නාඩගම් ගීය) - Ridma Weerawardena ft.Charitha Attalage", "Ridma Weerawardena", "4:32", "sinhala-hits"),
  t("94CrQVq3fYs", "Premayak Thibuna (ප්‍රේමයක් තිබුණා)", "Ridma Weerawardena", "3:19", "sinhala-hits"),
  t("H9aOY33fRbw", "VIRAMAYE (විරාමයේ)", "Ridma Weerawardena", "4:48", "sinhala-hits"),
  t("iIm4gcybpsI", "Kuweni (කුවේණී) - Ridma Weerawardena ft. Dinupa Kodagoda", "Ridma Weerawardena", "4:34", "sinhala-hits"),
  t("LmhlzZ6HSxc", "Ridma Weerawardena Songs", "Music Island", "24:26", "sinhala-hits"),
  t("Qwfs-ka-LDs", "Ridma Weerawardena Song Playlist", "Feel The Beat🎶", "52:31", "sinhala-hits"),
  t("R_xsuNfdYoo", "DÀSÉ DÀSÉ", "Ridma Weerawardena", "6:06", "sinhala-hits"),
  t("7_dewnJ6ty4", "Rosa Thol Simbimi", "Roo Tunes", "3:43", "sinhala-hits"),
  t("8Me_Y5jjxF4", "Charitha Attalage Songs Collection", "PixelS", "19:19", "sinhala-hits"),
  t("lqqQS9qAsAU", "Ridma Weerawardena - Pichchamal Wassakin (පිච්ච මල් වැස්සකින්)", "Ridma Weerawardena", "4:19", "sinhala-hits"),
  t("enLE-n4HlK4", "2. AE HA(ඈ හා) - Ridma Weerawardena, Manuranga Wijesekara ft. Wayanaka Perera", "Ridma Weerawardena", "3:26", "sinhala-hits"),
  t("IameLpeF26A", "Gahaka Mal Pipila", "Roo Tunes", "4:06", "sinhala-hits"),
  t("Sag1WLNEApE", "චාමර වීරසිංහ හොඳම ගීත එකතුව 💫", "ලyrics", "26:26", "sinhala-hits"),
  t("-U83POAHo8U", "🎶 චාමර වීරසිංහගේ හොඳම ගීත 9ක්", "TSL Beat Lk", "27:22", "sinhala-hits"),
  t("uWJYAnspRhI", "Chamara Weerasinghe Best Collection - චාමර වීරසිංහගේ සියළුම ජනප්‍රිය ගීත", "Lakmal Jayasinghe", "3:00:03", "sinhala-hits"),
  t("FAkszyLFok0", "chamara weerasinghe songs nonstop  sinhala songs collection", "Deep Music LK", "28:41", "sinhala-hits"),
  t("SLD6SCC6HT0", "Hadawath Hatana Chamara Damith ( හදවත් හටන චාමර දමිත් එකට එක ) Sindu Lanka", "Sindu Lanka and Hitma Music", "1:13:57", "sinhala-hits"),
  t("eXZF8tDmyL4", "Chamara weera sinha best songs", "TRAVEL CEYLON  BRO", "19:01", "sinhala-hits"),
  t("BEoZeZUIYxY", "Chamara Medley - Lockup Sessions by Wanted EP-3", "Wanted Band Sri Lanka", "9:27", "sinhala-hits"),
  t("iCXv2bH-xeI", "Chamara Weerasinghe", "MR GSS🎵", "28:58", "sinhala-hits"),
  t("6ytwwNrAGtc", "Me Suba Pathum - Chamara Weerasinghe [www.hirutv.lk]", "Hiru Life Music", "3:05", "sinhala-hits"),
  t("Wyv6XkX8sMM", "Chamara Weerasinghe Songs Collection", "Lanka Rhythms", "26:29", "sinhala-hits"),
  t("HvQZ3hUcsVw", "Mathakayan Obe", "Roo Tunes", "5:32", "sinhala-hits"),
  t("UIJRRvfrF_s", "Liyannata Pem Hasunak(ලියන්නට පෙම් හසුනක්)", "Hitma Music and Sindu Lanka", "3:45", "sinhala-hits"),
  t("-Y7J2VrT5dQ", "Thawa Tika Kalekin", "Thisira Raviranga", "3:47", "sinhala-hits"),
  t("533ynTLazMQ", "Gatabaru Kande ( ගැටබරු කන්දේ )", "Hitma Music and Sindu Lanka", "4:01", "sinhala-hits"),
  t("_IqDrfq7sig", "චාමර වීරසිංහ Nonstop Collection", "SDK Tunes", "27:57", "sinhala-hits"),
  t("tzec8Sxlq0c", "Parasathu Yaya (පරසතු යාය) - Chamara Weerasinghe", "Emika Productions", "5:01", "sinhala-hits"),
  t("xBayLGXFwMY", "Dewathawiye - දේවතාවියේ", "Chamara Weerasinghe", "1:00:39", "sinhala-hits"),
  t("907gGZJnXg8", "Sundara Rathriyak - සුන්දර රාත්‍රියක්", "Chamara Weerasinghe", "59:05", "sinhala-hits"),
  t("Zh9b2cN6ozw", "BEST OF SHIHAN MIHIRANGA Songs ශිහාන් මිහිරංග සුමියුරු ගීත පෙළ #Shihan Mihiranga Songs #shehan", "MASTER BEATS", "23:12", "sinhala-hits"),
  t("ke2dzpAsEn0", "Best of Shihan Mihiranga songs", "Sarigama Music", "25:08", "sinhala-hits"),
  t("4ZhsZs9jKhY", "Shihan Mihiranga’s Best 7 Songs - Classic 7", "Classic 7", "28:14", "sinhala-hits"),
  t("RqDsqVnDuAs", "Shihan Mihiranga - Asa Gatena (ඇස ගැටෙනා)", "Shihan Mihiranga", "4:07", "sinhala-hits"),
  t("EfSmudaVh48", "Shihan Mihiranga Best Songs Collection", "Music Mania", "27:49", "sinhala-hits"),
  t("UBpdnwCbz2Y", "ශිහාන් මිහිරංග ~ හඳ රැදි ගී", "Music ZoNe", "1:12:01", "sinhala-hits"),
  t("oMwmJsp12fU", "Obage Mathaken   Shihan Mihiranga Song from Kasun Wickrama Arachchi", "Bollywood Fan Club", "3:59", "sinhala-hits"),
  t("3Gu_dQL2JL4", "Shihan Mihiranga Sanka Dineth Best Songs Collection", "𝐑𝐔𝐒𝐈𝐘𝐀 𝐁𝐑𝐎", "1:00:28", "sinhala-hits"),
  t("d9UUBNRkhQU", "Shihan Mihiranga - මට නෙලාගන්න බැරි", "SL Lyrics", "3:38", "sinhala-hits"),
  t("uhLL9wulecU", "Mata Nela Ganna", "Release", "3:30", "sinhala-hits"),
  t("Icb1F_8NkYM", "❤️❤️Shihan Mihiranga Songs Collection  ශිහාන් මිහිරංග ~ හඳ රැදි ගී    // Viral Songs // Hit Songs", "MELODYVERSE1990", "1:12:01", "sinhala-hits"),
  t("4Ye_VuN8fF4", "#Shihan Mihiranga Songs ශිහාන් මිහිරංග ගීත පෙලක්  එක දිගට", "Song maps", "28:13", "sinhala-hits"),
  t("5W0q1PuFuTA", "පෙරදා මැවූ සිනා", "DM BEATS 🅥", "4:01", "sinhala-hits"),
  t("czM8ggQhIb0", "සුළඟක් වෙලා ඔබ සොයා එන්න ඕනෙ", "DM BEATS 🅥", "4:05", "sinhala-hits"),
  t("EO5Z3B3YpdI", "Shihan Mihiranga Best Songs Collection", "Ash Music - ASH", "28:50", "sinhala-hits"),
  t("29tr4onau38", "Shihan Mihiranga - Dreams of Shihan - 01 / ශිහාන් මිහිරංග - 01", "A D R Music  ශ්‍රී ලංකා 🇱🇰", "43:10", "sinhala-hits"),
  t("YUPHFvVmrGY", "Love Hits of Shihan Mihiranga", "Hot Chocolate Band", "6:55", "sinhala-hits"),
  t("n3_60tEoags", "SANUKA WICKRAMASINGHE BEST SONGS COLLECTION", "INFINITY MUSIC", "22:07", "sinhala-hits"),
  t("FkEWSEnXHIw", "SANUKA - Awasan Satana (අවසන් සටන) Official Music Video", "SANUKA", "4:42", "sinhala-hits"),
  t("E4CAb7zmXgA", "SANUKA - Ithin Mama Innawa (ඉතින් මම ඉන්නවා) Official Music Video", "SANUKA", "5:13", "sinhala-hits"),
  t("jJmAyoJ-LOY", "SANUKA - Perawadanak (පෙරවදනක්) Official Music Video", "SANUKA", "4:29", "sinhala-hits"),
  t("hn2o_ojAtnk", "Sanuka Wickramasinghe", "Rhythm Zone", "1:00:53", "sinhala-hits"),
  t("siSk2dfDgYE", "SANUKA - Saragaye (සරාගයේ) Official Audio", "SANUKA", "3:53", "sinhala-hits"),
  t("YvrSRsuEsXw", "SANUKA - Mal Wiyan (මල් වියන්) Official Music Video", "SANUKA", "4:11", "sinhala-hits"),
  t("Xh3qVYPanoo", "SANUKA - Ciao Malli (චාඕ මල්ලි) Official Lyric Video", "SANUKA", "4:05", "sinhala-hits"),
  t("YWFUtwkRydE", "Perawadanak ( පෙරවදනක් )", "SO GOOD MUSIC .", "3:48", "sinhala-hits"),
  t("PaXxv7ocwuc", "SANUKA - Hitha Pura Mal (හිත පුරා මල්)", "SANUKA", "3:24", "sinhala-hits"),
  t("poQjuPzKb8E", "Sudu Meeduma (සුදු මීදුම පීදෙන තොටිල්ලේ) - @SANUKA", "Rookantha Goonatillake and SANUKA", "3:26", "sinhala-hits"),
  t("gAuNiZP88e4", "Purane (පුරාණේ) - @SANUKA", "Rookantha Goonatillake and SANUKA", "3:58", "sinhala-hits"),
  t("lWnSZnoQDlc", "SANUKA - Ithin Mama Innawa (ඉතින් මම ඉන්නවා) 🌸 Lyrics Video", "ලyrics", "4:08", "sinhala-hits"),
  t("2Ujta3PHAJA", "SANUKA - MOHINI (මෝහිණී) ft. MasterD", "SANUKA", "4:59", "sinhala-hits"),
  t("WD3texXDYL8", "SANUKA - Sanda Pinidiye (සඳ පිණිදියේ)", "SANUKA", "4:40", "sinhala-hits"),
  t("Lp1nL9Kq-os", "Sanuka Wickramasinghe Best Songs Collection with Lyrics", "ලyrics", "30:00", "sinhala-hits"),
  t("oW_jImtfZVM", "Windy - Manali (මනාලි) ft. SANUKA", "Windy Goonatillake", "4:42", "sinhala-hits"),
  t("wdWGyQoeFTo", "Sanuka Wickramasinghe Medley by Sarith & Surith", "Jaana", "4:18", "sinhala-hits"),
  t("MvRAYDP5Mqo", "Senkadagala Nuwarata (සෙන්කඩගල නුවරට) - Dinesh Gamage", "Dinesh Gamage", "4:23", "sinhala-hits"),
  t("2lwnVJXEtPM", "Wahi Bindu Watenawanam  (වැහි බිඳු වැටෙනවානම්) - Dinesh Gamage", "Dinesh Gamage", "3:30", "sinhala-hits"),
  t("vFatcptb94Q", "Dinesh Gamage best Songs collection", "Mano Me Official", "49:37", "sinhala-hits"),
  t("Z42aFor5MiM", "Thamarasa - Dinesh Gamage", "Dinesh Gamage", "3:41", "sinhala-hits"),
  t("WLGw5fcH7Nk", "Dinesh Gamage - Athin Mathin (ඈතින් මෑතින්)", "Dinesh Gamage", "3:08", "sinhala-hits"),
  t("4re22c1Sm9E", "Dinesh Gamage x Kaizer Kaiz - Lew Ginna (ලැව් ගින්න)", "Dinesh Gamage", "3:17", "sinhala-hits"),
  t("geqH_0zYexw", "Dinesh Gamage - Liyamuda Dan Anagathe (ලියමුද දැන් අනාගතේ)", "Dinesh Gamage", "3:58", "sinhala-hits"),
  t("BDM8Z8UewAQ", "Mala Kada Kada (මල කඩ කඩ) - Dinesh Gamage X @KaizerKaiz", "Dinesh Gamage", "3:49", "sinhala-hits"),
  t("kHFKcYbL3cY", "Thamarasa  තමරසා", "BLUESKY PRODUCTIONS", "3:41", "sinhala-hits"),
  t("XiUBLSOvBO8", "Kanchana Anuradhi x Dinesh Gamage -  Aganthuka Dese (ආගන්තුක දේසේ)", "Kanchana Anuradhi and 3 more", "3:57", "sinhala-hits"),
  t("0_HSOQBZvJM", "Veralu Mal 'වෙරළු මල්' Dinesh Gamage Ft @KaizerKaiz", "Dinesh Gamage", "3:40", "sinhala-hits"),
  t("wQJbeq5SYRw", "Shanudrie x Dinesh Gamage  - Keheralle (කෙහෙරැල්ලේ)", "Shanudrie", "3:29", "sinhala-hits"),
  t("lR1ROZo115Q", "Dinesh Gamage - Nuba Nisa (නුඹ නිසා)", "Dinesh Gamage and Shanudrie", "3:15", "sinhala-hits"),
  t("fr8pTM_ciYw", "Oba Nisa (ඔබ නිසා) - Dinesh Gamage", "Dinesh Gamage", "3:24", "sinhala-hits"),
  t("aNY7gWmcAnU", "Langa Langa - Dinesh Gamage Ft. Smokio", "C Music", "3:21", "sinhala-hits"),
  t("7OcflN1tLq8", "BEST SONG COLLECTION ❤ DINESH GAMAGE ❤️🎼🎧 #sinhalasongs #manoparakata #tendingsong #love #music", "Devidu Arachchi", "39:48", "sinhala-hits"),
  t("KwUMrmdu0Eo", "Munbe Vaa", "Dinesh Gamage", "1:56", "sinhala-hits"),
  t("S0cg40Nmw9o", "Munbe Vaa", "Shanudrie", "2:00", "sinhala-hits"),
  t("-M9Y4C8cLlA", "Best of Yasas Madagedara  2026 🔥", "Swarna Music lk", "29:15", "sinhala-hits"),
  t("lemE6DGU6vY", "Therunado Wisal Adare (තේරුනාදෝ විසල් ආදරේ) - Yasas Medagedara", "BLUESKY PRODUCTIONS", "4:52", "sinhala-hits"),
  t("YyWHaDXDAyM", "Yasas Medagedara", "SV creations", "28:18", "sinhala-hits"),
  t("3vzsIlXOYsc", "YASAS MEDAGEDARA All Songs Playlist", "MeloNight", "41:36", "sinhala-hits"),
  t("xMMuAvf7qlo", "Swetha Sande (ශ්වේත සඳේ) - Yasas Medagedara", "BLUESKY PRODUCTIONS", "4:37", "sinhala-hits"),
  t("oJYPppbnt1c", "Ehema Baluwama (එහෙම බැලුවාම) - Neera Movie", "BLUESKY PRODUCTIONS", "4:26", "sinhala-hits"),
  t("LVsOYHW3OxU", "Yasas Medagedara Songs Collection 2025", "Rythm With S@N", "28:18", "sinhala-hits"),
  t("NDnh8PvJXH4", "Yasas Medagedara Songs Collection 2026", "Mano Me Official", "49:50", "sinhala-hits"),
  t("B-grhf4odZI", "Yasas Medagedara - Me Thamayi Adare Yojana (මේ තමයි ආදරේ යෝජනා)", "Yasas Medagedara and 2 more", "3:49", "sinhala-hits"),
  t("dJIX1f8UTIQ", "Amathaka Wee Noya (අමතක වී නොයා) - Supun Perera", "Supun Perera and BLUESKY PRODUCTIONS", "4:53", "sinhala-hits"),
  t("sBNr4iP57vI", "Sharadha", "Yasas Medagedara", "5:59", "sinhala-hits"),
  t("puug4vl-VPw", "Ran Muduwaka (රන් මුදුවක) - Supun Perera", "Supun Perera", "4:14", "sinhala-hits"),
  t("smMky1B4FLM", "Sansarini (සංසාරිණී) - Yasas Medagedara", "Raspet.", "5:13", "sinhala-hits"),
  t("-yx7rcpZMqk", "Obage Dothin Pidu (ඔබගේ දෝතින් පිදූ ) - Yasas Medagedara", "Jaana", "3:23", "sinhala-hits"),
  t("4iOLWN9Skcc", "Muthu Muthu Wasse (මුතු මුතු වැස්සේ)  - Yasas Medagedara & Yashoda Medagedara", "Jaana", "4:55", "sinhala-hits"),
  t("sQmTReKrUuQ", "Chandrapani (චන්ද්‍රපාණි) Yasas Medagedara", "BLUESKY PRODUCTIONS", "7:33", "sinhala-hits"),
  t("m2-_RXmAyGw", "Mai Mal (මැයි මල්) - Visal Adare Movie", "BLUESKY PRODUCTIONS", "4:12", "sinhala-hits"),
  t("F3mZ9FBiMyQ", "Bathiya & Santhush", "Music Club", "27:15", "sinhala-hits"),
  t("Fh4OlUITIbU", "BnS Songs Collection with Lyrics", "ලyrics", "26:00", "sinhala-hits"),
  t("CwYRLuNbeeA", "එදා Hit ම සින්දු ආයෙත් එක දිගට", "M Entertainments", "1:19:50", "sinhala-hits"),
  t("0zLNz80HWVw", "Bathiya & Santhush Best Songs Collection", "MELODYVERSE1990", "46:52", "sinhala-hits"),
  t("281M1o1smII", "Bathiya & Santhush", "Music Galactic", "27:06", "sinhala-hits"),
  t("6FNJocyC3_U", "Unmadini Hanguna - Version #2", "Bathiya N Santhush", "3:56", "sinhala-hits"),
  t("B7_uoCk7kOo", "Pathu Pem Pathum & Gum Nade", "Bathiya N Santhush", "8:23", "sinhala-hits"),
  t("F33YqKAsapM", "Bathiya & Santhush (BnS) Songs Collection", "Secret Seven", "54:35", "sinhala-hits"),
  t("RwJIb9p3uhI", "Best Of BNS", "PRIMEMUSIX", "1:27:50", "sinhala-hits"),
  t("PN8-OcL5lNU", "Bathiya & Santhush (BnS) Fast Beat Songs Collection", "Secret Seven", "46:52", "sinhala-hits"),
  t("NGVsydpkGMY", "Manusathkule (Hot Mix)", "Bathiya N Santhush", "3:16", "sinhala-hits"),
  t("3b8Chrb3d_4", "Best Millenium Hits Of Bathiya N Santhush", "M Entertainments", "1:25:19", "sinhala-hits"),
  t("BWqyUszAXhw", "Neththara - Kasthuri Suwandaki (Live) - Bathiya & Santhush with Umaria", "Bathiya N Santhush", "6:43", "sinhala-hits"),
  t("qqlNYHZsDHM", "Bhathiya N Santhush best song collection", "Beat Music", "1:35:39", "sinhala-hits"),
  t("Kyw07p2FZhs", "Siri Sangabodhi Maligawedi", "Bathiya N Santhush", "5:30", "sinhala-hits"),
  t("2pumZasMYjs", "Unmada Prema Geeya (උන්මාද ප්‍රේම ගීය) - BNS x Yohani ft. Kaizer Kaiz", "Bathiya N Santhush", "4:30", "sinhala-hits"),
  t("CZRMZOagDF0", "Bathiya & Santhush", "DG World Music", "1:09:11", "sinhala-hits"),
  t("BzSQ4gDACGw", "Malpen Podak (2002)", "Bathiya N Santhush", "4:31", "sinhala-hits"),
  t("tV_3Q4kQBWA", "Centigradz Best Songs Collection", "Bliss", "24:18", "sinhala-hits"),
  t("0sFR9eKDaPE", "Centigradz Songs", "Secret Seven", "1:11:44", "sinhala-hits"),
  t("n5nSwxPwYrs", "Best Of Centigradz", "PRIMEMUSIX", "1:13:56", "sinhala-hits"),
  t("DLOF62BLduM", "Centigradz 's Songs Collection", "Ceylon Lyrics", "24:24", "sinhala-hits"),
  t("6e10WZWGOJ0", "Hits Of Centigradz❤️‍🔥", "MR GSS🎵", "18:22", "sinhala-hits"),
  t("SCJYmJXZ1iA", "මතක අලුත් කරන Centigradz Slowed + Reverb Collection", "PlayFeel Music", "15:22", "sinhala-hits"),
  t("LirHLzYExUE", "Centigradz Old Vibes Best Songs Collection", "SL Beater", "24:05", "sinhala-hits"),
  t("28oPwzIbAyY", "Ran Van Mal Dam - Centigradz", "CENTIGRADZ", "3:24", "sinhala-hits"),
  t("a9Awsefnisg", "Hadaganna Me Hitha - Centigradz  ( Official Music Video - Full )", "CENTIGRADZ", "3:35", "sinhala-hits"),
  t("FXRvZtob95k", "Centigradz - Diwrala Pawasanna (320kbps) Audio Spectrum By AM Equalizer", "AM Equalizer", "3:47", "sinhala-hits"),
  t("1a7JRykA5Xg", "Sinhala Songs", "මියුරු නද", "24:23", "sinhala-hits"),
  t("K5FK4s04ahk", "CENTIGRADZ", "සරිගම MUSIC", "16:28", "sinhala-hits"),
  t("04Fjw2mgYpQ", "Pahasara - Centigradz", "CENTIGRADZ", "3:18", "sinhala-hits"),
  t("PM-PE8X38qc", "Centigradz Ranidu Lankage Best Songs Collection", "𝐑𝐔𝐒𝐈𝐘𝐀 𝐁𝐑𝐎", "56:55", "sinhala-hits"),
  t("T_vcQTCE6Eg", "Dark Angel -  Centigradz", "M Entertainments", "3:38", "sinhala-hits"),
  t("fJTMT0NeJvg", "Diurala Pawasanna", "Roo Tunes", "3:45", "sinhala-hits"),
  t("Utm1p-d4ATM", "Centigradz and D Tap Best Song Collection", "SL Evoke Music", "1:02:00", "sinhala-hits"),
  t("w7HeD_37hgo", "Centigradz Best Songs Collection with Lyrics", "ලyrics", "21:00", "sinhala-hits"),
  t("fuJRbIFjWfY", "Hanthana Sihine - W. D. Amaradeva ft Umaria New Sinhala Song", "Rajitha Jayamini Withanachchi", "3:31", "sinhala-hits"),
  t("bcOGevBZ-r4", "Wassanayata (Cinematic Symphony) – Umara Sinhawansa", "UMARA MUSIC", "9:04", "sinhala-hits"),
  t("xQIMi2yppew", "ඇහි පිල්ලමක් - උමාරියා සිංහවංශ - විජයබා කොල්ලය", "UMARIA", "3:44", "sinhala-hits"),
  t("s_-hiSeRb_U", "Umaria Sinhawansa ( උමාරියා ) - Trico වසන්තය with MARIANS", "Marians", "16:48", "sinhala-hits"),
  t("WYar9LPKMPE", "UMARIA - MUSAWAN (මුසාවන්)", "UMARIA", "3:23", "sinhala-hits"),
  t("unwHOdYo8RI", "Umaria Singhawansha Song Collection", "SL Evoke Music", "51:37", "sinhala-hits"),
  t("DOyFZyrmROM", "Best Songs Collection", "රසෝඝ - RASOGHA", "27:05", "sinhala-hits"),
  t("O5VbLrjFW7o", "Sumudu Sayane  (සුමුදු සයනේ) - Umariya Sinhawansa and T. M. Jayarathna", "Suresh Maliyadde", "3:58", "sinhala-hits"),
  t("wYFgzwTYi38", "Umaria X Raveen", "Sankalana and Raveen Tharuka", "2:58", "sinhala-hits"),
  t("RqEOWdKHWIo", "Wassanayata - Umaria ft  Infinity Live at Interflash 2020", "Infinity", "4:11", "sinhala-hits"),
  t("GWjmEcLZQjA", "Thelakataha Gaatha", "Kuweni by Charitha Attalage", "5:11", "sinhala-hits"),
  t("AL9pkjCOea8", "Wassanayata Atha Wnala", "My Clips", "4:15", "sinhala-hits"),
  t("1XH6S17X5nc", "Nura Sadak (නුරා සඳක්) Bathiya Jayakody X Umaria Sinhawansa", "Bathiya N Santhush and UMARIA", "4:02", "sinhala-hits"),
  t("Fp-q8Db0yOg", "SOSA LEAN - MONSTER X UMARA Prod. By Chamath Sangeeth", "Sosa Lean and 2 more", "3:57", "sinhala-hits"),
  t("vMmPxdTXw_k", "ඔය මුවේ", "UDAYA SHREE", "4:33", "sinhala-hits"),
  t("zwuLVgKB2Ts", "UMARIA SINHAWANSHA WITH FLASHBACK", "DREAM MIUSIC", "17:04", "sinhala-hits"),
  t("RHH9NE9-yNc", "Hiru Mal (හිරු මල්) - Ruwan Hettiarachchi ft Umaria", "Ruwan Hettiarachchi", "4:45", "sinhala-hits"),
  t("wIuOoXWmb8k", "Mumunanawa (මුමුණනවා) – Umaria Sinhawansa", "UMARIA", "4:36", "sinhala-hits"),
  t("yR4w-QmsXeE", "Heena Wimane (හීන විමානේ)", "Wasthi Productions 'වස්ති' and Pop Punk", "2:52", "sinhala-hits"),
  t("6V62okYjrCc", "Mandaram Kathawe - මන්දාරම් කතාවේ - Anushka Udana - Wasthi - Official Song", "Wasthi TV", "3:39", "sinhala-hits"),
  t("GAQQYdC-YyY", "Anushka Udana (wasthi) song collection", "Beat Music", "29:35", "sinhala-hits"),
  t("eKm8QxyXyGs", "Ayasaye (ආයාසයේ) Anushka Udana Ft. DILU Beats & Nisal Gamage", "Wasthi Productions 'වස්ති'", "3:25", "sinhala-hits"),
  t("t-onipRJx8k", "Marunu Hithe - Anushka Udana (Wasthi) Official Music Video", "CHAMUSRI", "3:43", "sinhala-hits"),
  t("LeZUcO7Kh_I", "මනොපාරකට හොදම ටික තනියම අහන්න", "SL Dark Night Miusic 🎶🌙", "18:31", "sinhala-hits"),
  t("MN192EwA-PY", "Kiyaapan - Anushka Udana Ft. Chamath & Yasho", "Wasthi Productions 'වස්ති' and C Music", "2:46", "sinhala-hits"),
  t("DZpBLD2wFD0", "Marunu Hithe - මැරුණු හිතේ - Anushka Udana - Plain tea යයි සිංදු දෙකයි", "Wasthi TV", "2:26", "sinhala-hits"),
  t("OqBo4DIKwDk", "Pushpa Raagaya - Anushka Udana (Sri Lankan Famous Songs Mashup Cover) Official Video", "Anushka Udana Liyanage", "5:23", "sinhala-hits"),
  t("yHyc4TWjKaw", "Marunu Hithe (මැරුණු හිතේ) - Anushka Udana", "Raspet.", "3:05", "sinhala-hits"),
  t("S4wL3p_y6cM", "Nurawani", "Anushka Udana", "3:12", "sinhala-hits"),
  t("Aenkpn9Cvrg", "Nurawani", "Wasthi Productions 'වස්ති'", "4:12", "sinhala-hits"),
  t("lhUCzB7gTuM", "Mage Prathama Adare -  මගේ ප්‍රථම ආදරේ  (Cover Version) - Anushka Udana - Plain tea යයි සිංදු දෙකයි", "Wasthi TV", "2:14", "sinhala-hits"),
  t("SmE9RVXAz7I", "Weraduna Thena - Anushka Udana ft Terisha Chathurika", "Anushka Udana Liyanage", "3:04", "sinhala-hits"),
  t("-wemTt_m9k0", "Nurawani -  නුරාවණී - Anushka Udana -  Plain tea යයි සිංදු දෙකයි", "Wasthi TV", "2:56", "sinhala-hits"),
  t("EnoYfOj46ss", "Nurawani - Anushka Udana (Wasthi) cover by Infinity", "Infinity", "3:43", "sinhala-hits"),
  t("KsOJJ3nzqU4", "Mandaram Kathawe ( මන්දාරම් කතාවේ )", "SO GOOD MUSIC .", "3:21", "sinhala-hits"),
  t("HooQFtEKVPo", "Nurawani Lyrics​ Video", "Lyrics Com LK", "3:06", "sinhala-hits"),
  t("xjEV8EgLfLY", "Piyath Rajapakse - Ai Mama Adare (ඇයි මම ආදරේ)", "Piyath Rajapakse", "4:32", "sinhala-hits"),
  t("h5v8drqsQ0Y", "Piyath Rajapakse - Bandimu Suda (බඳිමු සුදා)", "Piyath Rajapakse", "4:11", "sinhala-hits"),
  t("6eyf9MNJvrg", "Priyawee (ප්‍රියාවී) - Piyath Rajapakse", "M Entertainments", "3:49", "sinhala-hits"),
  t("WKvsFMEyeTw", "Piyath Rajapakse x WePlus - Ai Mama Adare (ඇයි මම ආදරේ)", "WePlus", "3:55", "sinhala-hits"),
  t("HdeVoLKSB64", "Piyath Rajapakse - Yali Hamuwenne Kedhinadha Api (යලි හමුවෙන්නෙ කෙදිනද අපි) ft. WePlus", "WePlus", "3:36", "sinhala-hits"),
  t("-KfhserpoYk", "Best of piyath rajapaksha 2026🔥", "Dew BeatZ", "14:57", "sinhala-hits"),
  t("hVkpsKE_rtU", "Piyath Rajapakse - Yali Hamuwenne Kedhinadha Api (යලි හමුවෙන්නෙ  කෙදිනද අපි)", "Piyath Rajapakse", "3:00", "sinhala-hits"),
  t("tAj-mXUfjdw", "Yali Hamuwanne Kedinada api Lyrics Video (RedRabbit) Piyath Rajapaksha", "Rabbit Music", "3:00", "sinhala-hits"),
  t("vGAIeEMd1SY", "WePlus - Hathara Kendare (හතර කේන්දරේ) Medley", "WePlus", "5:52", "sinhala-hits"),
  t("o7DHq5mR3eg", "Piyath Rajapakse & Sandani Fernando - Adare Ma Namin ( ආදරේ මා නමින් )", "Piyath Rajapakse", "3:34", "sinhala-hits"),
  t("0OrMPASl9kQ", "Piyath Rajapakse - Seedevi (සීදේවී) Official Music Video", "Piyath Rajapakse", "3:32", "sinhala-hits"),
  t("chNulQ-TWTY", "Piyath Rajapakse - Priyawee (ප්‍රියාවී) ft. WePlus", "WePlus", "4:54", "sinhala-hits"),
  t("jooZbNusVsQ", "Piyath Rajapakse - Ma Dinawanna ( මා දිනවන්න )", "Piyath Rajapakse", "4:13", "sinhala-hits"),
  t("fYsLGtsTTwo", "Handawaka (හැන්දෑවක)", "MR GSS🎵", "19:22", "sinhala-hits"),
  t("iT1C-recumo", "SadiM : Adare Wadi Wela", "SadiM MusiC", "3:41", "sinhala-hits"),
  t("h6yVDUInhWY", "WePlus - Nirayase ( නිරායාසේ )", "WePlus", "5:02", "sinhala-hits"),
  t("SP7zoQfuQS4", "Adare Wadi Wela ( ආදරේ වැඩි වෙලා ) - Piyath Rajapakse", "Ceylon Lyrics", "3:43", "sinhala-hits"),
  t("a6D6YfDNaIs", "Supun Perera - Mage Duwe (මගෙ දුවේ)", "Supun Perera", "4:22", "sinhala-hits"),
  t("mtoCWf49eGQ", "Nosithama (නොසිතාම) - Supun Perera", "Supun Perera", "3:38", "sinhala-hits"),
  t("J2WNC23ZIn0", "Supun Perera All songs Playlist", "MeloNight", "39:16", "sinhala-hits"),
  t("_S0Wv4pKcl0", "Senehas Aware (සෙනෙහස් අවාරේ)", "Supun Perera", "4:03", "sinhala-hits"),
  t("5xpKMfw2SNY", "Surath Suwaya (සුරත් සුවය) - Supun Perera, Sadara Bandara, Saritha Edirisinghe, Charitha Attalage", "Supun Perera", "3:39", "sinhala-hits"),
  t("JR9Lp8xLfRk", "Ma Prarthanawe (මා ප්‍රාර්ථනාවේ) Supun Perera - Official Video (Song Only)", "Supun Perera", "3:50", "sinhala-hits"),
  t("uKY_uaFBN4Y", "Radhawani රාධාවණී : Supun Perera", "Supun Perera", "4:41", "sinhala-hits"),
  t("VBZ3v3IX1Wo", "Supun Perera", "MusIc MooDs 🎧🎵", "31:46", "sinhala-hits"),
  t("TJSsHHLX8vI", "Supun Perera Song Collection l සුපුන් පෙරේරාගේ ලස්සනම ගීත එකතුව", "YouTune", "28:30", "sinhala-hits"),
  t("fac_dXEE6fU", "Mulu Lowama (මුළු ලොවම) - Supun Perera, Mahendra Pasqual", "Dr. Rohana Weerasinghe Official", "4:41", "sinhala-hits"),
  t("RG3e2REaU9U", "Sumudu Walawaka (සුමුදු වළාවක)", "Yugathra", "4:01", "sinhala-hits"),
  t("YPmE_UdRVrg", "Loke Karakenne Na(ලෝකෙ කැරකෙන්නෙ නෑ) - Naadha Gama ft The Lankans In Melbourne: Official Music Video", "NaadhaGama and 5 more", "4:39", "sinhala-hits"),
  t("n64UsxWXX8k", "Mage Duwe (මගෙ දුවේ)", "Yugathra", "4:07", "sinhala-hits"),
  t("mCcMZU0wbEI", "Chandana Liyanarachchi සමඟ Supun Perera", "Sri Lankan Beats", "28:36", "sinhala-hits"),
  t("Lj8ZGTpZhps", "Prathihari (ප්‍රාතිහාරි)", "Yugathra", "4:52", "sinhala-hits"),
  t("4AD8G_z9bXo", "Dilu beats best song collection", "Sunset VibeZ", "28:46", "sinhala-hits"),
  t("1frt1f74dJ8", "DILU Beats - Neth Manema (මං නුඹෙ නෙත් මානෙම ඉන්නම්) Official Music Video", "DILU Beats", "3:36", "sinhala-hits"),
  t("6LwMe6M_GTA", "DILU Beats - Nohadan Priyawe (හිරු හැංගුනාවේ වළාවේ) Official Music Video", "DILU Beats", "4:50", "sinhala-hits"),
  t("iFtRFiLwTu4", "Best of DILU Beats", "LCK Audio", "28:01", "sinhala-hits"),
  t("GTFB4JBlHnQ", "DILU Beats - Numba Kagedo (මේ දෙව් දූ සුරලෝකෙන් ආවාදෝ)", "DILU Beats and BLUESKY PRODUCTIONS", "4:13", "sinhala-hits"),
  t("kcw4DJKJZnc", "DILU Beats - Numbawa Soya (නුඹව සොයා) Official Music Video", "DILU Beats", "4:53", "sinhala-hits"),
  t("IQRsgDXwScE", "Uvindu Ayshcharya All Song Playlist - Uvindu Ayshcharya Song Collection 2026 - All Top Song Uvindu", "Music Woow  and M Woow Records", "21:05", "sinhala-hits"),
  t("L4frIExQNn0", "මනෝපාරකට", "Loonazenn music🎧", "22:47", "sinhala-hits"),
  t("K4UjOgTd_hM", "DILU Beats - Maa Dihaa (බලාපන් සෝබනී මා දිහා) Official Music Video", "DILU Beats", "4:11", "sinhala-hits"),
  t("Mo6BtpGay6s", "DILU Beats - Ahimi E Dasa (අහිමි ඒ දෑස) Official Music Video", "DILU Beats", "4:14", "sinhala-hits"),
  t("IGBmOky6QoA", "DILU Beats - Waiwaara (වෛවාර) Ft. Chamath Sangeeth & Yashodha Adhikari", "C Music and Chamath Sangeeth", "2:56", "sinhala-hits"),
  t("01Esha1NElo", "Denetha Mama Soyai", "DILU Beats", "3:31", "sinhala-hits"),
  t("SJj8rtMoPYU", "🔥 Top Sinhala Hits Collection", "AH Music", "1:38:44", "sinhala-hits"),
  t("ky-V1PQ6jh8", "DILU Beats - Numba Ha (Suraganak Wilasa) - Official Lyrics Video", "DILU Beats", "2:44", "sinhala-hits"),
  t("f3skwtbANB8", "DILU Beats - Mawila (Piya Satahan Wadunanam Me Pare) feat. @kinglotuss", "DILU Beats and King Lotuss", "4:26", "sinhala-hits"),
  t("dZPIWtszAgY", "DILU Beats - Dase Durin (Kelawara Nathi Adare) Official Music Video", "DILU Beats", "2:42", "sinhala-hits"),
  t("nwIe8KtnBUI", "මනෝපාරකට Dilu Beats Slowed + Reverb Collection", "PlayFeel Music", "24:47", "sinhala-hits"),
  t("ue67vAhq8DM", "Iman Fernando - Ridunawe (රිදුනාවේ) ft . @DILUBeats", "Iman Fernando", "3:58", "sinhala-hits"),
  t("Fu2PbiqlrcQ", "Santhana Susum", "Suneera Sumanga", "3:03", "sinhala-hits"),
  t("0ZJ6OD4BgaU", "Best of Suneera Sumanga", "Wishma Graphics", "27:59", "sinhala-hits"),
  t("cXkX85LrJKM", "Ahinda man Parana Kaviyak", "Lasantha Ariyarathna", "5:08", "sinhala-hits"),
  t("b0Dx2n2H8tw", "Suneera Sumanga Best Songs Collection", "𝐑𝐔𝐒𝐈𝐘𝐀 𝐁𝐑𝐎", "32:45", "sinhala-hits"),
  t("sbg1Udos0Pg", "NELA GANUMATA -නෙලා ගැනුමට -ගායනය - suneera sumanga-සංගීතය- kapila aparakka -පද -Narada wijesuriya", "NETH TV", "3:50", "sinhala-hits"),
  t("Dm8zMF_e0SM", "Dineka Apitath Weradila Athi", "Suneera Sumanga", "3:47", "sinhala-hits"),
  t("gLknsh5AHq4", "Suneera Sumanga - Sudu muna dekaganna ( සුදු මූණ දැකගන්න ) Ft. CASPY", "Caspy Acoustic Band and Chanaka Nagoda", "5:25", "sinhala-hits"),
  t("C2n4dQ6nefI", "Sara Sip Sayuru (සරා සිප් සයුරු)", "Ma Nowana Mama", "4:33", "sinhala-hits"),
  t("JJTBosUUu-U", "Suneera Sumanga Best Songs", "Vertex Studio", "40:17", "sinhala-hits"),
  t("O_Za79W7fJ0", "🎶 සුනීර සුමංගගේ හොඳම ගීත 10", "අහස් ගඟ - Ahas Ganga", "40:40", "sinhala-hits"),
  t("FI6edXh02d0", "Mage Husma By Suneera Sumanga", "MM Rhythm Hub", "3:48", "sinhala-hits"),
  t("9vm22XGl3pE", "Mama Awith Innam", "Suneera Sumanga", "4:27", "sinhala-hits"),
  t("KGn2vSI1bvs", "Vikasitha Pem", "Roo Tunes", "3:31", "sinhala-hits"),
  t("rjD4c7lDZC4", "Kumariyaka Pa Salamba Saluna (කුමරියක පා සළඹ සැලුනා)", "Ma Nowana Mama", "3:50", "sinhala-hits"),
  t("A1feI-8EvHk", "Mathak Wena Tharam  (මතක් වෙන තරම්)- Suneera Sumanga", "Ridmika Madhubhashini and 2 more", "4:07", "sinhala-hits"),
  t("989OWJmNXOI", "දරුවෝ වාගෙම", "Abhisheka Wimalaweera and Suneera Sumanga", "6:04", "sinhala-hits"),
  t("TnB4_Mus_Jw", "Aradhana", "Roo Tunes", "4:31", "sinhala-hits"),
  t("OM6p3xWCAlA", "rookantha gunathilaka nonstop", "SL MUSIC MIX", "29:56", "sinhala-hits"),
  t("beenV198BQc", "Sandapana Wage Dilenne", "Hiru TV", "4:32", "sinhala-hits"),
  t("NnFf1cyB0N0", "Rookantha Gunathilaka Best Songs Collection", "𝐑𝐔𝐒𝐈𝐘𝐀 𝐁𝐑𝐎", "1:18:33", "sinhala-hits"),
  t("LvizrLgCMhU", "Rookantha Gunathilaka Best Songs Collection", "NM KGY", "2:13:32", "sinhala-hits"),
  t("C3PaUuWJxN4", "Sinhala Songs", "Dr. Rohana Weerasinghe Official", "1:14:19", "sinhala-hits"),
  t("70udTFi_8-k", "Sinhala Songs", "Gee Lanka", "1:18:56", "sinhala-hits"),
  t("0RADF_oGiWw", "Sanda Pinidiye (සඳ පිණිදියේ) - @RookanthaGoonatillake", "Rookantha Goonatillake", "4:48", "sinhala-hits"),
  t("QccY-RNfd1o", "Nihanda Mawathe", "Roo Tunes", "4:43", "sinhala-hits"),
  t("Fu8od_1CYkc", "Me Diganthaye (මේ දිගන්තයේ) - Rookantha Goonatillake", "Rookantha Goonatillake", "6:23", "sinhala-hits"),
  t("8o8q36EcZ1Q", "Diganthaye Rookantha Gunathilake", "Risitha Padmaperuma", "6:35", "sinhala-hits"),
  t("tsmteNoCzWY", "Anatha Maruthe", "Hiru TV", "3:44", "sinhala-hits"),
  t("yj87Bv7EMOo", "Rookantha Goonatillake - Anganawo -අංගනාවෝ-රූකාන්ත ගුණතිලක", "Sri Tv", "3:20", "sinhala-hits"),
  t("gDOuYd4POpI", "Rookantha Goonatillake - Diganthaye (දිගන්තයේ)", "Rookantha Goonatillake", "6:36", "sinhala-hits"),
  t("7SpKC7MitvU", "Rookantha - Sanda Basa (සඳ බැස)", "Rookantha Goonatillake", "7:19", "sinhala-hits"),
  t("N1q9IucFioI", "Rookantha Goonatillake - Renu Renu (රේණු රේණු)", "Rookantha Goonatillake", "3:56", "sinhala-hits"),
  t("LK4wyn50iGQ", "Mama Ahauwwa Horen (මම ඇහැව්වා හොරෙන්) - Rookantha Goonathillake [Lyric Video]", "Dr. Rohana Weerasinghe Official", "4:35", "sinhala-hits"),
  t("_Xz4G4ViI-U", "Dasama Riddana", "Hiru TV", "5:28", "sinhala-hits"),
  t("_7hspL9QSs8", "රූකාන්ත ගුණතිලක හොඳම ගීත එකතුව", "Sri lankan Songs", "22:24", "sinhala-hits"),
  t("tNOLJDlBKKU", "Pandith Amaradewa Best Songs Collection No 2", "Silence", "45:26", "sinhala-hits"),
  t("fgpMt8c8urg", "පණ්ඩිත් අමරදේවයන් ගැයූ ලයාන්විතම ගී එකතුව", "ලyrics", "25:30", "sinhala-hits"),
  t("Z_88MJ2dwts", "Best of W D  Amaradeva Vol 01", "Nalin Pathirana", "29:05", "sinhala-hits"),
  t("TJeN4iKigu4", "W. D Amaradewa Buddhist Song Collection", "Online Music LK", "55:36", "sinhala-hits"),
  t("Kce-DZKcVYE", "W.D. Amaradewa", "SOURYE TV", "25:18", "sinhala-hits"),
  t("NK8gEE1ll_Q", "පණ්ඩිත් අමරදේව අමරණීය ගී එකතුව W.D.Amaradeva song collection", "Sinhala Classics", "26:30", "sinhala-hits"),
  t("oTtDvuf3XXM", "W D  Amaradeva Songs Collection", "Kombuwa TV", "27:22", "sinhala-hits"),
  t("kB3TaB5hZwE", "ඈත කඳුකර හිමව් අරණේ  Etha Kandukara Himaw Arane - පණ්ඩිත් අමරදේව WD Amaradeva (Mahagama Sekara).", "DinuraCreations for Sinhala Songs", "3:57", "sinhala-hits"),
  t("P9moY_jlOBg", "W D AMARADEVA SUPER HITS 1 - 1 W D අමරදේව SUPER HITS 1", "Wasantha De Fon", "27:27", "sinhala-hits"),
  t("iELyLytlCk8", "The Golden Voice of Amaradewa", "Cry4Rock", "51:05", "sinhala-hits"),
  t("Z9z1Q-1nH_0", "W.D. Amaradewa Best Song Collection", "Katie Patton", "1:33:04", "sinhala-hits"),
  t("Rs3pgHi_uCo", "තරු අරුන්දතී 𝐓𝐡𝐚𝐫𝐮 𝐀𝐫𝐮𝐧𝐝𝐚𝐭𝐡𝐢 - පණ්ඩිත් අමරදේව 𝐖.𝐃. 𝐀𝐦𝐚𝐫𝐚𝐝𝐞𝐯𝐚", "DinuraCreations for Sinhala Songs", "4:30", "sinhala-hits"),
  t("dcRMUu8PUEo", "WD Amaradeva ~ Giman Harina Diyamba Dige ගිමන් හරින දියඹ දිගේ..", "DinuraCreations", "3:38", "sinhala-hits"),
  t("93MaG5qzeTI", "Sanda Tharu Nihadai", "W. D. Amaradeva Official", "3:08", "sinhala-hits"),
  t("RA71OuO1W80", "Sanda Tharu Nihadai (සඳ තරු නිහඬයි ) - W.D.Amaradewa (Full Lyrics Video)", "PHONIX", "3:11", "sinhala-hits"),
  t("bN0LiY0as30", "Sinhala Classical Songs Collection", "Dr. Rohana Weerasinghe Official", "1:15:06", "sinhala-hits"),
  t("cWzfAx0qXAM", "Thambaravila - W. D. Amaradeva", "Nissanka", "1:56:43", "sinhala-hits"),
  t("nV6QCF8fl5c", "ගුණදාස කපුගේ සුපිරි සිංදු ටිකක්/gunadasa kapuge supiri sindu tikak.", "Mr.Chabiya", "30:01", "sinhala-hits"),
  t("7imLL6WVszU", "Gunadasa Kapuge - Best of kapuge", "Music Master lk", "9:59", "sinhala-hits"),
  t("PIcBCgoGd-k", "Bimbarak Senaga", "Rathna Sri Wijesinghe", "3:37", "sinhala-hits"),
  t("XCNGbMe4UUY", "Gunadasa Kapuge Best Songs Collection", "NM KGY", "2:19:10", "sinhala-hits"),
  t("-X84GVPWado", "Gunadasa Kapuge Best Song Collection", "Sindu Malliya Production", "6:29", "sinhala-hits"),
  t("krW2gFtnn3I", "ගුණදාස කපුගේ ලස්සනම ගීත එකතුව", "ලyrics", "21:00", "sinhala-hits"),
  t("trMbubJcTt4", "ගුණදාස කපුගේ ශූරීන්ගේ ගීත එකතුව - 03", "ලyrics", "21:21", "sinhala-hits"),
  t("X1DAcjKUDOA", "Duka Hadu Dena Raye", "Wasantha Bandara Disanayake", "3:43", "sinhala-hits"),
  t("DpxdS8ZHSvs", "දුක හාදු දෙන රැයේ - ගුණදාස කපුගේ", "ELAKIRI LANKA", "3:43", "sinhala-hits"),
  t("JKy4U1pgY8k", "Acoustic Versions of Gunadasa Kapuge Vol:1", "Supiri 10", "32:24", "sinhala-hits"),
  t("0iCOFWE159k", "Tharumal Yaayama ( තරුමල් යායම )", "We Did It Global", "3:51", "sinhala-hits"),
  t("xdTx6gpHKlI", "Man Mula Wee - Gunadasa Kapuge", "Sinhala Songs", "3:57", "sinhala-hits"),
  t("T5hiQe0Cmxw", "දෑස නිලුපුල් තෙමා - ගුණදාස කපුගේ", "ELAKIRI LANKA", "3:29", "sinhala-hits"),
  t("d9iHkr1eUtU", "Sinhala Songs", "Radio Eka", "1:06:02", "sinhala-hits"),
  t("-blYtmnOsgs", "Gunadasa Kapuge Songs Collection", "SP M VIBES", "49:12", "sinhala-hits"),
  t("DZlywL7Tjpg", "විශාරද ගුණදාස කපුගේ ශූරීන්ගේ හොඳම ගීත එකතුව", "SL Evoke Music", "52:41", "sinhala-hits"),
  t("vdHfQcu2uZM", "GUNADASA KAPUGE SONGS.// ගුනදාස කපුගේ සින්දු එකතුව.// Songs.Lk", "Songs Lk", "20:17", "sinhala-hits"),
  t("BAOldc5tDyQ", "Nanda Malani X Gunadasa Kapuge X WD Amaradewa X Karunarathna Divulgane Songs Live Nonstop 2026", "RMX Tunes and RMX Tunes Nonstop", "40:59", "sinhala-hits"),
  t("6W0S6bFtBho", "එච්. ආර්. ජෝතිපාලයන්ගේ හොඳම ගීත", "ලyrics", "27:00", "sinhala-hits"),
  t("AwkXYOERsds", "එච්. ආර්. ජෝතිපාලයන්ගේ හොඳම ගීත - 2", "ලyrics", "28:00", "sinhala-hits"),
  t("r5eby39XtMM", "H.R.Jothipala Best Song Collection", "Gee Sewana-ගී සෙවණ", "1:08:20", "sinhala-hits"),
  t("v-R8JbEfvoA", "Jothipala song", "SL Beautiful world", "22:14", "sinhala-hits"),
  t("1jNANrDwnIk", "H.R.Jothipala - Saman mal piyalle", "TimelessSL", "2:55", "sinhala-hits"),
  t("vNqHLMkWDlo", "ජෝතිගේ තබ්ලා ගීත එක දිගට", "MOON LIGHT (The Light of Silent Love)", "54:10", "sinhala-hits"),
  t("clNJBz6E3wQ", "H R Jothipala Best Songs Collection", "𝐑𝐔𝐒𝐈𝐘𝐀 𝐁𝐑𝐎", "1:22:14", "sinhala-hits"),
  t("hVM1GVf5LFA", "H R Jothipala Best Songs Collection 2", "NM KGY", "3:10:56", "sinhala-hits"),
  t("cRUv0XRgFeU", "🔥 H.R. ජෝතිපාල TOP 7 ජනප්‍රියම ගීත", "M.V.N Music Official", "27:41", "sinhala-hits"),
  t("shIIx2lUbhw", "Jothipala best songs collection/old sinhala songs/අමරණීය ජෝති ගී /H.R.Jothipala/එච්.ආර්.ජෝතිපාල", "lassana sindu", "18:25", "sinhala-hits"),
  t("QrsuoFnWNwc", "sada nomakena jothi menna jothi gee ekathuvak", "SL dissa", "46:31", "sinhala-hits"),
  t("78YLXxMGwX4", "Gee Nade Mage Jothipala Version (අමනාප වෙන්න හොද නෑ)", "Yeheli Music", "3:13", "sinhala-hits"),
  t("TL0O49xqW34", "Top Sinhala Songs Collection", "Gee Lanka", "1:33:10", "sinhala-hits"),
  t("YHwRuqsbSWE", "Adaren Hitha Hinahe", "Dope Sindu", "4:23", "sinhala-hits"),
  t("-0MbatlAsz4", "එච්. ආර්. ජෝතිපාලයන් ගැයූ හොඳම ගීත - 03", "ලyrics", "26:26", "sinhala-hits"),
  t("-TTUpnRDR5g", "H.R.Jothipala And Anjaleen Gunathilaka - Pata Podak", "TimelessSL", "5:14", "sinhala-hits"),
  t("Xk9UZ9pzM1g", "ක්ලැරන්ස් විජේවර්ධනයන්ගේ ගීත එකතුව", "ලyrics", "21:43", "sinhala-hits"),
  t("kzI8Y2p5bZU", "Clarence (ක්ලැරන්ස්) - Rhythm of the Guitar - 2025", "M Entertainments", "15:22", "sinhala-hits"),
  t("CCktO6vD7N8", "Clarence Wijewardena songs අහලා බලන්නම ඔින සුපිරි ගීත 18 ක්", "SL Old songs", "1:02:27", "sinhala-hits"),
  t("gJMMlaU7LrU", "Best of Clarence Wijewardana Vol 01", "SEVEN NOTES - ස්වර හත", "1:02:43", "sinhala-hits"),
  t("_YnAkndPOz0", "2FORTY2 - Clarence බයිලා Medley", "2FORTY2", "9:31", "sinhala-hits"),
  t("zk0yR-2j5gA", "Tribute to Clarence 2023 Live Concert by Chandimal Fernando", "Chandimal Fernando", "2:42:11", "sinhala-hits"),
  t("wThahudBpLA", "Clarence Medley 2 -  Clarence Unplugged with Marians (DVD Video) - REMASTERED", "Marians", "7:41", "sinhala-hits"),
  t("xH7sZlpkafY", "Clarence Medley", "Hot Chocolate Band and Tehan Perera", "11:26", "sinhala-hits"),
  t("dspVwuwltww", "Sihina Lowak", "Clarence Wijewardena", "4:44", "sinhala-hits"),
  t("8hvarZ0G7kQ", "Sihina Lowak Dutuwa Mathakai / Clarence Wijewardena / Sinhala Lyrics / Old Sinhala Songs", "Sinhala Lyrics", "4:44", "sinhala-hits"),
  t("XAEB6MkPScY", "අහලා බලන්නම ඔින සුපිරි සිංදු 20 ක්", "M Entertainments", "1:00:26", "sinhala-hits"),
  t("KpaIAqFxF_w", "මංගෝ කලු නැන්දේ", "ART MOVIES", "3:24", "sinhala-hits"),
  t("gUfvRH7xW7E", "Clarence Wijewardena Nonstop", "M Entertainments", "23:20", "sinhala-hits"),
  t("-Q-XRJyvtb0", "2FORTY2 - රෑ තාරකාවෝ", "2FORTY2", "5:30", "sinhala-hits"),
  t("Xtwuqaa5WHg", "CLARENCE THE LEGEND  MAGICAL MUSIC BLEND #clarence #sinhala #music #clarencewijewardena #coversongs", "ABHISHEK MOON LIGHT CREATIONS", "1:08:25", "sinhala-hits"),
  t("dCMiLlZzlgw", "Sada Ek Dinak -  Clarence Wijewardena", "Sri Tv", "3:23", "sinhala-hits"),
  t("EeCqSirZf-c", "Clarence Medley - PYRAMIDZ - Weddings - Live at Cinnamon Grand", "PYRAMIDZ", "6:30", "sinhala-hits"),
  t("Z0fPjJs9ojk", "Flashback Sihivatana 7, Vol. 2", "Clarence Wijewardena", "22:01", "sinhala-hits"),
  t("j8dzQsW4l5w", "Milton Mallawarachchi Best Songs මිල්ටන් මල්ලවාරච්චි ගීත එකතුව VOL 2", "Dash Music SL", "27:59", "sinhala-hits"),
  t("b63wNOyMx-c", "Milton Mallawarachchi Best Songs", "Music Device", "27:59", "sinhala-hits"),
  t("J_BUuPcqvXA", "Sinhala Songs", "CeyMusic", "1:25:11", "sinhala-hits"),
  t("3mE7Qa-C4II", "මිල්ටන් මල්ලවාරච්චි ගී එකතුව", "ලyrics", "29:34", "sinhala-hits"),
  t("KytaoLU6J2A", "Milton Mallawarchchi Best Songs", "eTrendings", "26:46", "sinhala-hits"),
  t("jRAK-Pn1dww", "Milton Mallawarachchi Songs", "Gee Sewana-ගී සෙවණ", "1:08:14", "sinhala-hits"),
  t("8UYvOwFtJSg", "Vikasitha Pathuman Obe Laye(විකසිත පැතුමන්) Milton Mallawarachchi", "Music Hub", "3:15", "sinhala-hits"),
  t("c9yVpzbSN5s", "Obe Nil Nuwan ( ඔබෙ නිල් නුවන්  )", "We Did It Global", "2:59", "sinhala-hits"),
  t("8_63mgpYURA", "IWURU THALA - ඉවුරු තලා", "Ananda Thewarapperuma", "3:28", "sinhala-hits"),
  t("5ycFv4x6olU", "Eda Raa එදා රෑ  Movie Songs 🎶 Milton Mallawarachchi ❤️    මතකයන් ආයෙත් අවදි කරන ගී එකතුව", "Lunu Dehi Music 🎶", "15:17", "sinhala-hits"),
  t("gQNr4Tivjwk", "Best of Milton Mallawarachchi/ Original Music", "Media nonstop songs", "1:10:12", "sinhala-hits"),
  t("EqAPLLBNHfI", "මිල්ටන් මල්ලවාරච්චි අමරණීය ගීත එකතුව", "ලyrics", "26:00", "sinhala-hits"),
  t("p_Y1428XXvA", "Best of Milton Mallawarachchi Vol 01", "SEVEN NOTES - ස්වර හත", "1:04:21", "sinhala-hits"),
  t("fKxM-tCRVEo", "Pera Eka Dawasaka Sada Nathi Sawasaka - Milton Mallawaarachchi", "Studio D&D", "2:45", "sinhala-hits"),
  t("qRK-EgonSbY", "Sinhala 80's EDM", "Avi_beats", "45:02", "sinhala-hits"),
  t("rdMoyFFKQNQ", "Milton Viraha Gee 40 Nonstop Milton Mallawarachchi Songs Milton Songs Milton Mallawarachchi Nonstop", "Sinhala Sindu", "2:09:50", "sinhala-hits"),
  t("qGKgvVjr2iI", "Milton Mallawarachchi ❤️ Eda Raa (එදා රෑ) - Sinhala Movie Songs & Memories", "Lunu Dehi Music 🎶", "18:22", "sinhala-hits"),
  t("k-Pdg0O_W9Q", "TM Jayarathna All Time Best songs", "Rhythm Zone", "39:03", "sinhala-hits"),
  t("LWWoOyqWbNs", "SUNFLOWER OLD LIVE", "LIVEBEATLK", "19:31", "sinhala-hits"),
  t("f4jLbuvZBZ4", "Sinhala Songs", "Radio Eka", "1:12:06", "sinhala-hits"),
  t("j5KoNJMGpmE", "T. M. ජයරත්න Acoustic Songs Collection T. M. Jayarathna Best Songs list Best hitz", "Best Hitz SL", "20:57", "sinhala-hits"),
  t("QrVJvVDwTSY", "T M ජයරත්න සුපිරිම ගීත Reggae තාලෙට", "Reggae Saami", "22:52", "sinhala-hits"),
  t("T8itBLGkyt4", "Listen to the Best Songs Collection Ever! T M Jayarathna", "Sinhala Hits Songs", "27:34", "sinhala-hits"),
  t("ROAMNakh-9Y", "𝗧.𝗠.𝗝𝗔𝗬𝗔𝗥𝗔𝗧𝗛𝗡𝗔 𝗕𝗘𝗦𝗧 𝗦𝗢𝗡𝗚 𝗖𝗢𝗟𝗟𝗘𝗖𝗧𝗜𝗢𝗡💗✨#TMJayarathna #SinhalaSongs #DreamyChords #best #SinhalaClassic", "𝗗𝗥𝗘𝗔𝗠𝗬 𝗖𝗛𝗢𝗥𝗗𝗦", "18:15", "sinhala-hits"),
  t("qkXFJjJgQnM", "T. M.  Jayarathne TOP 8 hit songs remix collection", "Top Eight Stuff", "36:15", "sinhala-hits"),
  t("dbhWPkJm5KA", "☀️TM ජයරත්න සජීවී ප්‍රසංග l සංගීත කණ්ඩායම් 4 සමඟ║TM Jayarathna Songs║TM Jayarathna Live Show║TM Song", "Sri Songs", "26:05", "sinhala-hits"),
  t("GgXaz19AIrQ", "Sonduru Atheethaye   T M  Jayarathna", "Kumara Bandara", "4:07", "sinhala-hits"),
  t("PXhX8_0DGrU", "Sonduru Atheethaye", "Dr. Rohana Weerasinghe Official", "4:14", "sinhala-hits"),
  t("4uFTNExdVo4", "Me Ayurin Api (මේ අයුරින් අපි)", "Ma Nowana Mama", "4:45", "sinhala-hits"),
  t("a9ywkc9e_to", "Ruwata Ruwe Lyrics - T.M. Jayarathna", "song lyrics007", "3:40", "sinhala-hits"),
  t("UYxJiAN8w9U", "ටී.එම්. ජයරත්නයන්ගේ හොඳම ගීත (ගී පද සමගින්)", "ලyrics", "21:32", "sinhala-hits"),
  t("7xQ25aBdPf0", "Sithata Danena Me (සිතට දැනෙන) -TM Jayarathne, Kularatne Ariyawansa", "Dr. Rohana Weerasinghe Official", "5:03", "sinhala-hits"),
  t("b8jvxtWAJm0", "WAYO (Live) - Anduru Kutiya Thula (අඳුරු කුටිය තුල) by TM Jayarathna", "WAYO", "5:31", "sinhala-hits"),
  t("P1mLNwLOmLM", "Sinhala Songs", "Gee Lanka", "1:13:03", "sinhala-hits"),
  t("sOOPZA9M5e0", "T.M Jayaratha / Pali bagra / Kapuge Best Band Old Sinhala Song Nonstop", "Sidagana Music", "1:25:00", "sinhala-hits"),
  t("Z2C8cjDQt10", "Sinhala Songs", "ලyrics", "28:20", "sinhala-hits"),
  t("vxYTeha9d84", "Sinhala Songs", "Gee Lanka", "1:16:04", "sinhala-hits"),
  t("zvPlabb-oTE", "Sinhala Songs", "Radio Eka", "1:12:18", "sinhala-hits"),
  t("0FrAjRA1ZBw", "Santhapa Mawathe - Sunil Edirisinghe", "Sunil Edirisinghe", "3:32", "sinhala-hits"),
  t("7oyLu3j5SdE", "Sinhala EDM", "Avi_beats", "37:35", "sinhala-hits"),
  t("gS9bAT7SoRY", "Sinhala Songs", "Gee Lanka", "1:21:54", "sinhala-hits"),
  t("rLsWAkeg2AU", "Malata Suwanda Se - Sunil Edirisinghe", "Sunil Edirisinghe", "3:33", "sinhala-hits"),
  t("4UsOQtHbnRw", "Ahasa Polowa - Sunil Edirisinghe", "Sunil Edirisinghe", "4:03", "sinhala-hits"),
  t("_bPa7e2API8", "Pura Poya Handata - Sunil Edirisinghe", "Sunil Edirisinghe", "3:19", "sinhala-hits"),
  t("32wNO_5E_6Y", "Sunil Edirisinghe Gagata Kapana Ini", "Ceylon Hits", "3:17", "sinhala-hits"),
  t("_ZdMDmBE3Rg", "Nim therak nodutu me lokaye /නිම් තෙරක් නොදුටු මේ ලෝකයේ / Sunil Edirisinghe 🎶 @m.a.s.vmadushan.846", "M.A.S.V Madushan.", "3:26", "sinhala-hits"),
  t("x1cHjFiBVc0", "Epa Yali Hamuwanna - Sunil Edirisinghe", "Sunil Edirisinghe", "4:01", "sinhala-hits"),
  t("XUP51ahFhWw", "Me Tharam Siyumelida Kalugal", "Sunil Edirisinghe", "4:01", "sinhala-hits"),
  t("WhwZjTAA_V4", "Pata Dedunu Sedila (පාට දේදුනු සේදිලා)", "SARIGAMA Old Sinhala Songs", "3:04", "sinhala-hits"),
  t("I8tc0C571es", "Awapasa Ahasaka - Sunil Edirisinghe", "Sunil Edirisinghe", "3:43", "sinhala-hits"),
  t("MzJRL9Utaw0", "Ahasai Oba Mata - Sanka Edirisinghe with Sankani Edirisinghe", "Sunil Edirisinghe", "3:54", "sinhala-hits"),
  t("nhz6FaamoQQ", "Sinhala Songs", "Radio Eka", "1:46:50", "sinhala-hits"),
  t("emBvgpgMUpE", "Sinhala Songs", "Victor Ratnayake", "49:30", "sinhala-hits"),
  t("bQ9PbXGS4_w", "Sinhala Romantic Songs Collections", "Victor Ratnayake", "1:03:11", "sinhala-hits"),
  t("OQQiO1NSvCE", "සඳකැන් වැසිලා", "Victor Ratnayake", "3:40", "sinhala-hits"),
  t("5BCaoB9ZwQc", "Sinhala Songs", "Victor Ratnayake", "1:05:54", "sinhala-hits"),
  t("jEyNJ8ZJuZU", "Sinhala Songs", "Radio Eka", "1:11:26", "sinhala-hits"),
  t("EyEPly3kSGA", "Asha Nirasha Mawu ආශා නිරාශා මැවූ - Dr.Victor Rathnayake", "Victor Ratnayake", "3:26", "sinhala-hits"),
  t("0ItGJpEoDUs", "Miyuru Kalpana (මියුරු කල්පනා) - Victor Rathnayake Live @ Nelum Pokuna", "Chathura Prasad Perera", "3:51", "sinhala-hits"),
  t("dfmqU7SHz2s", "වික්ටර් රත්නායකගේ සුපිරිම ගීත Reggae තාලෙට", "Reggae Saami", "29:34", "sinhala-hits"),
  t("ePro-gTjU-0", "අපෙ හැඟුම්වලට", "Victor Ratnayake", "3:54", "sinhala-hits"),
  t("B7ljpbHqIbs", "තනිවෙන්නට මගේ ලොවේ", "Victor Ratnayake", "3:31", "sinhala-hits"),
  t("ZHCw3qr7rp8", "වික්ටර් රත්නායක  With Sunflower (Old) Live", "LIVEBEATLK", "3:03", "sinhala-hits"),
  t("0rAAlnUtzYM", "Sinhala Songs", "Gee Lanka", "1:31:21", "sinhala-hits"),
  t("Ptm4lB52DYw", "VICTOR RATHNAYAKE BEST SONGS #victor #sinhala #best #love songs sinhala #sinhala best #virelvideo", "ABHISHEK MOON LIGHT CREATIONS", "1:37:11", "sinhala-hits"),
  t("9rMIxwB_JwQ", "ආදර ගඟුලෙහි ඉවුරෙ රැඳී Adara Gangulehi - Dr Victor Rathnayake", "Victor Ratnayake", "3:58", "sinhala-hits"),
  t("h1s4Kak-OEY", "දිනෙක හිරු බැස Dineka Hiru Besa - Dr. Victor Rathnayake", "Victor Ratnayake", "4:07", "sinhala-hits"),
  t("le11KW-v_n0", "Obe Dethol Pethi / Sarara Seri Sarana Thek /Victor Rathnayake", "Victor Ratnayake", "3:16", "sinhala-hits"),
  t("Y652y_eYSPk", "අඩවන් දෑසින් පවසනු රහසින්", "Victor Ratnayake", "3:33", "sinhala-hits"),
  t("sJAMLH6waX0", "Andura Bidinnata (අඳුර බිඳින්නට) - Victor Rathnayake Live @ Nelum Pokuna", "Chathura Prasad Perera", "4:13", "sinhala-hits"),
  t("s8l_K57nX_w", "අමරසිරි පීරිස් මහතාගේ හොඳම ගීත එකතුව", "ලyrics", "25:25", "sinhala-hits"),
  t("Se2gqckerIQ", "අමරසිරි පීරිස්ගේ ජනප්‍රිය ගීත එකතුව", "Prasanna Sampath", "29:51", "sinhala-hits"),
  t("PrZfREXM3Rs", "Kavuruwath Naha", "Amarasiri Peiris", "4:26", "sinhala-hits"),
  t("XcEvbwc0e98", "Sinhala Songs", "Radio Eka", "1:15:11", "sinhala-hits"),
  t("GDqbu9jKZ7E", "Kauruwath Naha - Amarasiri Peiris Songs - Old Sinhala Songs - Full HD Video", "Sinhala Songs", "4:26", "sinhala-hits"),
  t("ytxPJ8YK4NE", "AMARASIRI PLAYLIST SUPER HITS PLAYLIST 1 අමරසිරි පීරිස් සුපිරි ගී", "Wasantha De Fon", "29:59", "sinhala-hits"),
  t("p2xwD-E2EVI", "Amarasiri Peiris Best Songs Collection", "𝐑𝐔𝐒𝐈𝐘𝐀 𝐁𝐑𝐎", "1:00:15", "sinhala-hits"),
  t("ubmiu3lxB8Y", "Sonduriye", "Lakhanda Radio", "4:31", "sinhala-hits"),
  t("rZ7I363CKUY", "Aya Yanna Giya Makila Lyrics", "Lyrics LK", "4:28", "sinhala-hits"),
  t("_J9EiGMcTlA", "Amarasiri Peiris & Sunil Edirisinghe/Best sinhala songs collections & meaning /Hadawathe Ridmaya 😍😍", "Hadawathe Ridmaya", "1:00:05", "sinhala-hits"),
  t("xpct92gYCs0", "Aya Yanna Giya", "Amarasiri Peiris", "4:28", "sinhala-hits"),
  t("U400UCdUUaM", "Ikigasa Handana - Amarasiri Peiris", "SLTMobitel", "4:11", "sinhala-hits"),
  t("EZPgjO-tvIQ", "Amarasiri Peiris Songs I Sinhala Songs I Amarasiri Peiris Mix Hits", "Lanka Wave", "24:14", "sinhala-hits"),
  t("t36PknyRcT4", "Landune - Amarasiri Peiris Songs - Old Sinhala Songs - Full HD Video", "Sinhala Songs", "3:00", "sinhala-hits"),
  t("dNdtd0Gk6kM", "Landune", "Amarasiri Peiris", "3:00", "sinhala-hits"),
  t("o_oqb6s9T2M", "Mage Punchi Rosa Male (මගේ පුංචි රෝස මලේ)", "SARIGAMA Old Sinhala Songs", "4:26", "sinhala-hits"),
  t("SC9DU1KNbs4", "PINTHARUWE", "Nimantha Kaluarachchie", "5:02", "sinhala-hits"),
  t("ub7osYAzAYM", "Bachi Susan Song Collection", "MMC MUSIC 🐰🎶", "25:21", "sinhala-hits"),
  t("CaY9j7nl_t8", "NEENA ( නීනා ) - Bachi Susan x Pasan Liyanage", "Bachi Susan", "4:28", "sinhala-hits"),
  t("x_44YS4B6Xo", "Oba Enakal(Man Dama Oba Eda)", "Evoke Music", "4:16", "sinhala-hits"),
  t("mtQUZ7Mc-SQ", "Bachi Susan @ Sparsha Songs Selection (බාචි සුසාන් සමග ස්පර්ශ)", "MuSIck Box", "23:38", "sinhala-hits"),
  t("kcObhoIVeWU", "Bachi Susan", "Danuka Prasantha", "16:25", "sinhala-hits"),
  t("WJ03Cty1GDE", "Mage Duwe", "Sirasa TV Digital", "4:19", "sinhala-hits"),
  t("n8kTXQn3aHQ", "Channa Kinnaravi", "Release", "3:53", "sinhala-hits"),
  t("i7-0fRvQPkI", "Channa Kinnaravi (චන්න කින්නරාවී) - Bachi Susan", "OEB", "3:58", "sinhala-hits"),
  t("InoWBUYhhAU", "Maga Bala Hadana - bachi susan", "Sri Tv", "3:33", "sinhala-hits"),
  t("9SDTW_5oI-8", "Bachi Susan Song Collection", "RUBY MUSIC", "25:21", "sinhala-hits"),
  t("D4eR6ZRL2WY", "Bambara Nade (Nihanda Gamane) feat. Bachi Susan and Shanika Maduhmali", "Keshan Perera", "4:08", "sinhala-hits"),
  t("aUoSnZPg-QM", "Bambara Nade", "Roo Tunes", "6:25", "sinhala-hits"),
  t("9kPmPIJ99pQ", "Visekari ( Lyric Video) - Pasan Liyanage ft. Bachi Susan & Rude Bwoy", "Redfox Records", "4:56", "sinhala-hits"),
  t("pyMlzxUfcXY", "Ashawo", "Roo Tunes", "3:51", "sinhala-hits"),
  t("J5wTsc5Hl3I", "Hitha Hiri Watunado", "Gee Tunes", "3:23", "sinhala-hits"),
  t("xamfW9cGF04", "Adare", "Bachi Susan", "4:11", "sinhala-hits"),
  t("nMIO9le5YRM", "Adare Para Yawi Nam   Bachi Susan", "Bachi Susan", "4:26", "sinhala-hits"),
  t("k3c_Bpj6bVk", "Oba Enakal(Man Dama Oba Eda)", "Evoke Music", "3:46", "sinhala-hits"),
  t("mnLM9lKzGWc", "Romesh Sugathapala’s Best 7 Songs - Classic 7 ❤.", "CLASSIC 7", "29:54", "sinhala-hits"),
  t("sxwXHbG4fEo", "MIHIRAVI", "Romesh Sugathapala", "4:49", "sinhala-hits"),
  t("oQwzKNM2ZXY", "Mandakini - Romesh Sugathapala Official Music Video( මන්දාකිණි)", "Romesh Sugathapala", "5:14", "sinhala-hits"),
  t("68v_ZvBv1Xs", "Neela Dase - Official Video", "Romesh Sugathapala", "5:07", "sinhala-hits"),
  t("IalwuceS4_E", "Romesh Sugathapala Best Songs Collection", "𝐑𝐔𝐒𝐈𝐘𝐀 𝐁𝐑𝐎", "1:16:47", "sinhala-hits"),
  t("P_T5ekI1jIg", "Mage Sukumala", "Romesh Sugathapala", "3:33", "sinhala-hits"),
  t("dG-tifZ1TBs", "Romesh Sugathapala x INFINITY - Nethu Saluna (නෙතු සැලුනා) (Live Performance)", "Infinity and Romesh Sugathapala", "5:37", "sinhala-hits"),
  t("pFapmqqAckY", "Husma Wage - Romesh Sugathapala [www.hirutv.lk]", "Hiru TV  LIVE", "3:29", "sinhala-hits"),
  t("5XgBHM_bhuw", "Romesh Sugathapala (රොමේෂ් සුගතපාල) Songs Collection With Flashback", "DILA Creation", "17:59", "sinhala-hits"),
  t("NyR14SrfxRA", "Hithumathe", "M Entertainments", "3:54", "sinhala-hits"),
  t("fYVouJvht10", "මන්දාරමේ  Romesh Sugathapala Official Music Video", "Romesh Sugathapala", "6:29", "sinhala-hits"),
  t("PYehqRC3MkU", "Rawatanna Epa - Romesh Sugathapala [www.hirutv.lk]", "Hiru Life Music", "3:58", "sinhala-hits"),
  t("JxNmBONdeBA", "Hadawath Hadana", "Romesh Sugathapala", "4:46", "sinhala-hits"),
  t("PxWP3HI3_Yo", "Hamunowana - Romesh Sugathapala [www.hirutv.lk]", "Hiru TV  LIVE", "4:23", "sinhala-hits"),
  t("_UrHhhaWHQY", "හමු නොවනා / රොමේශ් සුගතපාල - Hamu nowana lesa aye / Romesh sugathapala", "Sri Tv", "4:22", "sinhala-hits"),
  t("--qFV7smGto", "Romesh Sugathapala - Nethu Saluna Revisited (නෙතු සැලුනා)", "Romesh Sugathapala", "4:44", "sinhala-hits"),
  t("MKkyWpIkd_c", "SAMUGENA", "Romesh Sugathapala", "5:26", "sinhala-hits"),
  t("urNFjLZeGkA", "Nethu Saluna", "Thaala Creations - තාල", "5:26", "sinhala-hits"),
  t("rKVfIDEOkHI", "නදීමාල් පෙරේරා  Acoustic Songs Collection Nadeemal Perera Best Songs list Best hitz", "Best Hitz SL", "19:45", "sinhala-hits"),
  t("LF6yledNE74", "Mayam Kalawe - Nadeemal Perera", "Nadeemal Perera", "4:05", "sinhala-hits"),
  t("lJ3xjHnrrIU", "මා නොවන මම- නදීමාල් පෙරේරා- maa nowana mama- Nadeemal Perera#SL Songs", "Love Music", "29:27", "sinhala-hits"),
  t("l-CKsJZyCNI", "Nadeemal Perera - Adariye (ආදරියේ) feat. Pasan Liyanage", "Nadeemal Perera", "5:39", "sinhala-hits"),
  t("6QStcG7a7Z4", "Mayam Kalawe(මායම් කලාවේ) by Nadeemal Perera - Lyric Video by The Lyricist", "The Lyricist", "3:46", "sinhala-hits"),
  t("IUU7QaSKOXU", "Kandulinma Gayuu", "Gayan Gunawardana", "4:02", "sinhala-hits"),
  t("2rN9gc7UkQs", "Asaliya (අසලියා) - Nadeemal Perera", "Nadeemal Perera", "4:53", "sinhala-hits"),
  t("HjnNEVvCP6I", "Adariye", "Roo Tunes", "6:23", "sinhala-hits"),
  t("XlGqKciHVic", "Nura Wasanthe (නුරා වසන්තේ)", "Sirasa TV Digital", "4:17", "sinhala-hits"),
  t("WV3wexhXL14", "Ma Nowana Oba with Sajitha Anthony & Nadeemal Perera ( 30 - 07 - 2021 )", "SL TONE", "26:40", "sinhala-hits"),
  t("p6UICV4I8Gw", "Nadeemal Perera - E Kaale Wage (ඒ කාලේ වාගේ) Official Music Video", "Nadeemal Perera", "4:09", "sinhala-hits"),
  t("m_gvhjaSMac", "Nadeemal Perera - Pabasara Ran Pabalu (පබසර රන් පබලු)", "Nadeemal Perera", "3:07", "sinhala-hits"),
  t("IaXC-SThu90", "Nadeemal Perera Songs Collection", "SL Mix Songs", "36:31", "sinhala-hits"),
  t("x0oTMSVFFNs", "Nadeemal Perera - Nura Wasanthe", "SL Lyrics", "4:31", "sinhala-hits"),
  t("TCs9b9eWTIM", "රනඹර ඉඳුදුනු සිතුවම් වෙලා", "SL Gold Hits", "2:56", "sinhala-hits"),
  t("-I93t_iawug", "Maa Neth Kadalle (මා නෙත් කැදැල්ලේ) - Amal Perera & Nadeemal Perera", "Jaana", "3:20", "sinhala-hits"),
  t("pS1Aj-6TC3U", "Anganawo - Voice Of Nadeemal Perera", "Ethrereum PoS", "3:01", "sinhala-hits"),
  t("B6DvAXtVh6c", "Best of Nadeemal perera (නදීමාල් පෙරේරා)", "You with Music", "28:23", "sinhala-hits"),
  t("IRnpITL0nf4", "Kanchana Anuradhi x Sajitha Anthony", "Kanchana Anuradhi", "4:23", "sinhala-hits"),
  t("DpYHW0buQv4", "කාංචනා අනුරාධි හොඳම ගීත එකතුව", "SL Evoke Music", "28:43", "sinhala-hits"),
  t("yE2vpQRD5XA", "Kanchana Anuradhi - RAGANA (රඟනා)", "Kanchana Anuradhi", "3:38", "sinhala-hits"),
  t("ZVSy_6KYYXI", "Opada (ඔපදා) - KANCHANA ANURADHI Official Music Video", "SGM Tunes", "3:20", "sinhala-hits"),
  t("l-bWUV6qT94", "Sihil Pinna (සිහිල් පින්න) – Kanchana Anuradhi", "Bathiya N Santhush", "4:22", "sinhala-hits"),
  t("HEm9KIjEVV4", "Aaley Mal ( ආලේ මල් ) - Kanchana Anuradhi Official Music Video", "SGM Tunes", "3:19", "sinhala-hits"),
  t("L1l4fifhSA0", "Kanchana Anuradhi - ROMEO (රෝමියෝ)", "Kanchana Anuradhi", "3:12", "sinhala-hits"),
  t("3Mb9mj4vyKw", "Kaali (කාලි) - Kanchana Anuradhi  [Lyric Video]", "Tharindu Damsara", "3:44", "sinhala-hits"),
  t("JvywnNza2R8", "Kanchana Anuradhi - UDURAWEE (උදුරාවී) Official Lyric Video", "Kanchana Anuradhi", "3:34", "sinhala-hits"),
  t("zjoOyGi-rOw", "Seethala Pinne (සීතල පින්නේ)", "Ma Nowana Mama", "4:47", "sinhala-hits"),
  t("ot50HxhJmgQ", "Naden - Kanchana Anuradhi & Supun Perera", "C Music", "3:16", "sinhala-hits"),
  t("MhbsIe5MVHA", "M A G E  - Kanchana Anuradhi", "C Music", "3:08", "sinhala-hits"),
  t("QCYpeUGRznk", "Kanchana Anuradhi - HADISIDA MANDA ( හදිසිද මන්දා ) Official Music Video", "Kanchana Anuradhi", "4:13", "sinhala-hits"),
  t("tclmjc8xRHg", "Kanchana Anuradhi - PATHINIYANE  ( පතිනියනේ ) From Father Movie", "Kanchana Anuradhi", "2:58", "sinhala-hits"),
  t("B8WSy7zRlrw", "Malsara Balma (මල්සරා බැල්ම හෙලා)", "TV Derana LIVE", "3:39", "sinhala-hits"),
  t("y-19Tmbv9_g", "Kanchana Anuradhi", "NAADA", "3:40", "sinhala-hits"),
  t("hcOxDuySYO4", "RAINI - MALWAARAM (මල්වාරම්) - Plain Teaයයි සින්දු දෙකයි", "RAINI CHARUKA", "4:03", "sinhala-hits"),
  t("6_i9igypaUw", "Raini Charuka", "Danuka Prasantha", "12:56", "sinhala-hits"),
  t("j7aYq3ivvfw", "RAINI - Kaluwarata Hitha Baya Hinda ( කළුවරට හිත බය හින්දා ) Sinhala Version", "RAINI CHARUKA", "6:36", "sinhala-hits"),
  t("0MqYGYmJrGw", "Nobala (Lyrics) -  Raini Charuka", "Vashi Lyrics", "4:00", "sinhala-hits"),
  t("cFokBjCPjE8", "Chanchala Dase -Raini Charuka", "Raj Thillaiyampalam", "4:37", "sinhala-hits"),
  t("D8d-yhPz_Kg", "RAINI - SAROJANI (සරෝජනි)", "RAINI CHARUKA", "5:03", "sinhala-hits"),
  t("B49ws7SGUC8", "RAINI  LIVE with LunuDehi ❤️🎙️", "Lunu Dehi", "14:13", "sinhala-hits"),
  t("JHJ9i2quwWE", "Neela Kadugate - Raini Charuka Goonatillake n Gayan Perera (Daddy)", "RAINI CHARUKA", "3:46", "sinhala-hits"),
  t("DqYMG4rb8DU", "Artist 03 රයිනි චාරුකා ගී එකතුව Raini charuka songs collection", "wasanthayaka", "35:22", "sinhala-hits"),
  t("E8aQ5uR6AvY", "Kusumata Lanwee (Original Cover)", "Roo Tunes", "7:58", "sinhala-hits"),
  t("ZXj2_0AygfY", "Raini Charuka / Flashback Semi Acoustic Live in Concert", "Enemy Beat", "19:02", "sinhala-hits"),
  t("4Aem7cdxBjA", "RAINI - Chanchala Daase (චංචල දෑසේ) - Youth on RED with Sarith Surith & The News", "RAINI CHARUKA", "3:49", "sinhala-hits"),
  t("7L8FRbuYAEk", "Piyamanne", "Sirasa TV Digital", "4:08", "sinhala-hits"),
  t("ebTjEzNL4QM", "Kaluwarata hitha baya hinda ( කළුවරට හිත බය හින්දා )", "SO GOOD MUSIC .", "4:04", "sinhala-hits"),
  t("dLiCvjFuts4", "Manika (මැණිකා) - DIMI3 X Raini Charuka", "Dimi3 and RAINI CHARUKA", "4:09", "sinhala-hits"),
  t("oYw_GDKhlio", "RAINI - Kusumata Lanwee (කුසුමට ලංවී) with The News @ Youth on RED", "RAINI CHARUKA", "4:04", "sinhala-hits"),
  t("-_5pDg27mR4", "Malwaram (මල්වාරම්)", "Kapilan Kugavel", "5:20", "sinhala-hits"),
  t("uXOqfKpf3hQ", "Malwaram-Raini Charuka Feat Kapil -", "Kapilan Kuga", "5:21", "sinhala-hits"),
  t("U05bZ-D613w", "Mihindu hits songs collection", "The Rhythm", "21:05", "sinhala-hits"),
  t("t0FAETwUvs8", "Mihindu Ariyaratne - Ridena Hadawatha", "Mihindu Ariyaratne", "3:35", "sinhala-hits"),
  t("twIX1qFZGLM", "Mihindu Ariyaratne - Anawakiyak", "Mihindu Ariyaratne", "5:24", "sinhala-hits"),
  t("mnm2k_sDxlk", "Mihindu Ariyaratne - Premaya Nisamai", "Mihindu Ariyaratne", "5:09", "sinhala-hits"),
  t("vUqGlktNzSg", "•Some of Mihindu Ariyarathna's best songs in a row", "Livin Vibes", "21:27", "sinhala-hits"),
  t("Mvvq3dX3ZEo", "Chakithaya", "Roo Tunes", "4:53", "sinhala-hits"),
  t("T10C89mQ2lA", "Chakithaya - Mihindu Ariyaratne", "Mihindu Ariyaratne", "5:02", "sinhala-hits"),
  t("znWhBL--nGw", "Sparsha ( ස්පර්ශ ) With Mihindu Ariyarathne", "SL TG MUSIC", "26:13", "sinhala-hits"),
  t("6Gf4VRf1w84", "Mihindu Ariyaratne - Siyambala Malak (Asanka Priyamantha Peiris Cover) Live at Kome Vibez", "Mihindu Ariyaratne", "2:15", "sinhala-hits"),
  t("1k9YkNFtw0w", "Ma Paladuwa Oya (මා පැලඳුව ඔය)", "Yugathra", "3:59", "sinhala-hits"),
  t("6i736Q8zHks", "Nomakena Adare (නොමැකෙනා ආදරේ) - Mihindu Ariyaratne x Isuru Wickramanayaka", "Mihindu Ariyaratne and Isuru Wickramanayaka", "4:00", "sinhala-hits"),
  t("-Q5WUI8ijmQ", "Raj Thillaiyampalam - Yana Thanaka  ft. Mihindu Ariyaratne", "Raj Thillaiyampalam", "4:59", "sinhala-hits"),
  t("poxbsC1sEvY", "Shrungarini", "Keshan Perera", "4:13", "sinhala-hits"),
  t("lv3p39h08WU", "Chakithaya (Audio) - Mihindu Ariyaratne (Nemesis)", "Mihindu Ariyaratne", "4:38", "sinhala-hits"),
  t("6SZMg3mh2rg", "Mihindu Ariyaratne - Ridena Hadawatha", "Mihindu Ariyaratne", "3:15", "sinhala-hits"),
  t("QYOEKp39gyM", "Mihindu Ariyaratne - Duwani", "Mihindu Ariyaratne", "4:55", "sinhala-hits"),
  t("FbovmXFXLzg", "Premaye Mandahasini (ප්‍රේමයේ මන්දහාසිනී) - Mihindu Ariyaratne", "Dr. Rohana Weerasinghe Official", "3:45", "sinhala-hits"),
  t("_w3QPpp2g38", "යන තැනක ( yana thanaka ) - Mihindu ariyaratne", "Chanuka Hewage", "4:47", "sinhala-hits"),
  t("KtKv6ZKqZFQ", "LAHIRU PERERA BEST SONGS COLLECTION", "INFINITY MUSIC", "26:20", "sinhala-hits"),
  t("HcAqCssBbXE", "Rambari - Lahiru Perera", "La Signore Music", "4:47", "sinhala-hits"),
  t("_5pM-nVOuLE", "Lahiru Perera Best Nostalgic Songs Collection🖤 (All Time Favorites)", "Megha Ranasinghe", "15:18", "sinhala-hits"),
  t("nONkwVe4dHc", "La Signore (Lahiru Perera) - Mata Rawana -", "La Signore Music", "3:57", "sinhala-hits"),
  t("zK8Vu0X2gz0", "La Signore (Lahiru Perera) - Hawasaka Ma - ft Abhisheka -", "La Signore Music", "4:13", "sinhala-hits"),
  t("HLGnpUygnMk", "Desin Pe", "La Signore Music", "3:28", "sinhala-hits"),
  t("rrwjIZF8JiI", "La Signore - Kessata Kos Eta - Ft Umara -", "La Signore Music", "4:31", "sinhala-hits"),
  t("YhbzBp1U3fE", "Dasin Pa Ma - Lahiru Perera Lyrics Animation", "Janith Anuradha", "2:53", "sinhala-hits"),
  t("QOyM2mcXlUc", "Sudu Gavme Ai - Lahiru Perera, Nathasha Perera - www.Music.lk", "Music.lk", "3:44", "sinhala-hits"),
  t("Fw7ssBtC9UU", "Rathu Rata Kaju", "La Signore Music", "4:42", "sinhala-hits"),
  t("l9jjXmitZc0", "Dekopul Kandulin Thema (feat. La Signore)", "Abhisheka Wimalaweera", "2:56", "sinhala-hits"),
  t("snhff6urfOs", "Dekopul Kandulin Thema (LYRICS) - අමා", "Tharindu Korala", "3:46", "sinhala-hits"),
  t("i5IgN6Ch42U", "(Lahiru Perera)- ft Abhisheka   - Hawasaka Ma LYRICS VIDEO", "B4 EDITz", "4:34", "sinhala-hits"),
  t("oy6I7ZsLFcw", "Dance mix party සිංහල Sinhala Hindi Mashup Songs", "Unknown933", "26:52", "sinhala-hits"),
  t("gtEKWjBK6Vc", "Mana Bandu (මන බැන්දු) - Lahiru perera [lyrics video]", "LyricsNation", "4:05", "sinhala-hits"),
  t("iklG8I-_DX0", "Lahiru Perera Songs Collection with Lyrics", "ලyrics", "22:00", "sinhala-hits"),
  t("cwuhG9iMNTs", "LAHIRU PERERA හොදම ටික එක දිගට Purple Range සමග ගොඩකවෙලට", "Shashika Video Team", "18:35", "sinhala-hits"),
  t("0L1ooLjGKJ0", "La Signore (Lahiru Perera) - Mottu -", "La Signore Music", "5:39", "sinhala-hits"),
  t("UMPVEqt3O6E", "Greatest Hits Of Chinthy", "M Entertainments", "1:11:35", "sinhala-hits"),
  t("7bxuipG7__o", "Naari (නාරී) - Chinthy", "M Entertainments", "4:47", "sinhala-hits"),
  t("bjdvjpLGQ34", "🎵 Chinthy Best Hits", "VibeMusic Srilanka", "36:29", "sinhala-hits"),
  t("WNUibHoqKMI", "Sokari", "M Entertainments", "3:42", "sinhala-hits"),
  t("iGod9b99YhE", "Chinthy Best Songs", "𝐑𝐔𝐒𝐈𝐘𝐀 𝐁𝐑𝐎", "35:42", "sinhala-hits"),
  t("K2p81kJg3Q4", "2000's අධිමාත්‍රා", "M Entertainments", "1:19:10", "sinhala-hits"),
  t("6TafyDVYOsE", "Sokari (සොකරි) - Ramiya", "M Entertainments", "3:26", "sinhala-hits"),
  t("pb1F60hVy1E", "CHINTHY - Lassanata Idunu / ලස්සනට ඉදුනු (Lyrics)", "SL Lyrics", "3:30", "sinhala-hits"),
  t("iSIiWjC464Y", "නැටවෙන SriPop එක පෙලට", "M Entertainments", "1:05:30", "sinhala-hits"),
  t("nW5jjBzwhuQ", "Kadappuli (කඩප්පුලි) - Chinthy", "M Entertainments", "3:00", "sinhala-hits"),
  t("uhOkrgV_H1I", "Naari  (නාරි)- Ramiya", "M Entertainments", "3:32", "sinhala-hits"),
  t("QABl-OyaZe0", "CHINTHY -  THARUMINI ft. Raini Goonatilake", "Chinthy", "3:57", "sinhala-hits"),
  t("8sZcJ9nLT3I", "Adhi naada (අධි නාද)", "M Entertainments", "56:17", "sinhala-hits"),
  t("vN2Pavg0meU", "Chanchalai (චන්චලයි) - Chinthy", "M Entertainments", "4:02", "sinhala-hits"),
  t("UhKQgEg--pw", "Chinthy - Waraka Madula / වරකා මදුල (Lyrics)", "SL Lyrics", "3:04", "sinhala-hits"),
  t("PfbvG3O3kys", "CHINTHY - Lassanata Idunu ft. Raffaela", "Chinthy", "3:33", "sinhala-hits"),
  t("lVZhfAS-lHc", "Sokari (සොකරි)", "M Entertainments", "3:27", "sinhala-hits"),
  t("O8q3G5Ne8gE", "Jeewithe Windinna", "Gayya Music", "3:53", "sinhala-hits"),
  t("berDLC4Si1w", "Aaley - Ai Kale (ආලේ -ඇයි කලේ) - Daddy Live at Naadha Gama 360", "daddyonthetube and NaadhaGama", "6:15", "sinhala-hits"),
  t("DsG8PkzvpBA", "Daddy Band Songs Collection - ඩැඩීලගේ හිතට වදින සින්දු 6ක්", "Sinbeat", "22:29", "sinhala-hits"),
  t("4UzMhZ3kZGo", "Daddy - Chandrayan Pidu Live ( Aaley ආලේ Concert Version)", "daddyonthetube", "8:49", "sinhala-hits"),
  t("2s35K6GPwH0", "Chandrayan Pidu (චන්ද්‍රයන් පිදූ) - Daddy Live at Naadha Gama 360", "daddyonthetube and NaadhaGama", "7:07", "sinhala-hits"),
  t("z22Z_jY8STA", "Gayan Perera", "BRK Creation", "28:40", "sinhala-hits"),
  t("n_Vvx420mkk", "Aradhana", "daddyonthetube", "4:00", "sinhala-hits"),
  t("jzwW_Bi4NiQ", "DADDY - Aaley (ආලේ) Official Music Video", "daddyonthetube", "4:20", "sinhala-hits"),
  t("VQScFETNQcA", "Ai Kale - Daddy", "daddyonthetube", "4:35", "sinhala-hits"),
  t("hwiNEO47L2o", "Daddy - Ai Kale (ඇයි කලේ) [Chords && Lyrics]", "ChordsNLyrics", "4:21", "sinhala-hits"),
  t("8IqGkX7jlxg", "Aradhana - Daddy", "Music.lk", "4:00", "sinhala-hits"),
  t("zhSBi-NmOJk", "Daddy nonstop", "Kaluwara TV NEW", "26:17", "sinhala-hits"),
  t("Jo4-RMlDyUQ", "SMS", "Gayya Music", "2:54", "sinhala-hits"),
  t("kX1HSODxxFY", "Massina", "Gayya Music", "3:33", "sinhala-hits"),
  t("ADCpPDWELRk", "Desa Maane", "daddyonthetube", "4:30", "sinhala-hits"),
  t("O1VzIvqwUwE", "Daddy - Desa Maane (දෑස මානේ)", "daddyonthetube", "5:09", "sinhala-hits"),
  t("1yzjmThMqVI", "Tiken Tika", "Gayya Music", "3:57", "sinhala-hits"),
  t("P8w2Xs5Koi8", "Daddy - Dangalanna Be Live දඟලන්න බෑ Feat.  Naadro ( Aaley ආලේ Concert Version)", "daddyonthetube", "4:16", "sinhala-hits"),
  t("Trtqz8SwqCE", "Sachie Leoze - Paradise(පාරාදීසේ) ft Sandro & Prod. Katta", "SachieLeoze and 2 more", "3:14", "sinhala-rap"),
  t("Yrt-v5LC31c", "Paradise", "Release", "3:19", "sinhala-rap"),
  t("dqK4pEFNCxU", "හොඳම රැප් ටික එක දිගට", "SNB VIBE  and 4 more", "24:29", "sinhala-rap"),
  t("O7K37MyWhBw", "SHERA - රැදවියන් (Radawiyan)", "SHERA and 3 more", "5:51", "sinhala-rap"),
  t("awwARknhBsE", "2026 හොල්ලපු සිංහල රැප්👽Tik Tok Trending Sinhala Rap", "Sindu infinity", "25:25", "sinhala-rap"),
  t("-0ER7ltaVtk", "බෙහෙත් - Rap සෙල්ලම - එක දිගට Rap අහන්න", "Oshana Alahakoon", "27:09", "sinhala-rap"),
  t("HUxb1wdDEUA", "හිතට වදින සුපිරිම රැප්9 ක්", "@OBITO", "28:20", "sinhala-rap"),
  t("aQREGZYHj6k", "Lil Rome (Praba & Shera) - Dn Danawa", "Mrulz Music", "3:08", "sinhala-rap"),
  t("dtpYM_IVdXE", "TIK TOK TRENDING RAP NONSTOP 2025", "Infinity Remix", "27:58", "sinhala-rap"),
  t("8vlCnQHZBXY", "🎧 සීන් එකේ ඉද්දි අහන්න සුපිරි ‍රැප් සෙට්එක", "ss lyrics", "27:55", "sinhala-rap"),
  t("4jwEfXErJmc", "Keefa - Double එකේ - Prod. By Chamath Sangeeth - Official Music Video", "Keefa and C Music", "4:26", "sinhala-rap"),
  t("-75nogAP3RU", "Ramesses Reezy x Smokio- තන්ත්‍ර (Tantra)", "LFATOL RAP", "3:57", "sinhala-rap"),
  t("dYu0maXNgzo", "01 Punchi Malith x Puliya x Chathuwa x BabeOnDaBeat -  Heavy Weight", "Chathuwa and 5 more", "5:03", "sinhala-rap"),
  t("vzyyUP2XtWc", "Smokio - නිදහසී (Nidahasi)", "LFATOL RAP", "2:43", "sinhala-rap"),
  t("sIb4lONoK6g", "2025 SMOKIO BEST RAP SONGS", "Sahan Dananjaya", "28:26", "sinhala-rap"),
  t("3XS907KwGn8", "Smokio X Reezy Best Rap Song Collection", "Basura X vibes", "1:05:48", "sinhala-rap"),
  t("Ljuk6KPsSAc", "Nidahasi", "Smokio", "2:46", "sinhala-rap"),
  t("niONT_-a8uw", "Smokio - Colombo Rebellion", "Smokio", "2:27", "sinhala-rap"),
  t("vx_9eGggld4", "K Mac - Peli 100 (පේලි සීය) ft. Smokio - Official Music Video 2021", "44 Music", "6:17", "sinhala-rap"),
  t("vyldtcdJFHs", "SMOKIO RAP MASK OFF REMIX", "BLACK MUSIC", "20:58", "sinhala-rap"),
  t("RBprX4JA0ug", "Pathra (පත්‍ර) Cover kevin smokio", "Smokio FansTv", "3:45", "sinhala-rap"),
  t("rBe4jC0jiy0", "Smokio x Costa - UKUZA", "Costa and GOD MADE THIS BEAT", "2:45", "sinhala-rap"),
  t("fB4Y0u89c9g", "SMOKIO - MARILA IPADUNA ( මැරිලා ඉපදුනා )  Official Music Video", "Smokio", "4:15", "sinhala-rap"),
  t("xMXpNgZWSnU", "MOOZE - MAGE WARGEN ft. KEEFA x SMOKIO (OMV)", "MOOZE", "4:28", "sinhala-rap"),
  t("CA-p-EWjHVA", "Dope Gang - 'KAAM' Mixtape Music Video (Smokio x TeeCee x Reezy) Re produced by - SNAKY Music", "Dope Gang", "3:10", "sinhala-rap"),
  t("MH1TV46HpnA", "දෙස් - Ravi jay, Samith Gomes Ft. Gimantha Arampath", "Ravi Jay and Samith Gomes", "3:19", "sinhala-rap"),
  t("38XlciCv3YU", "Ravi Jay & Yuki Nawarathne - Bora Diya", "Ravi Jay", "3:24", "sinhala-rap"),
  t("hPsaAFBsFJQ", "Galana Ganga (ගලන ගඟ ) - Ravi jay ft. Charitha Attalage", "Ravi Jay", "3:09", "sinhala-rap"),
  t("sbTC9aDaIJA", "Yuki Navaratne & Ravi Jay - Numbata Mathakada ' නුඹට මතකද '", "Ravi Jay", "4:46", "sinhala-rap"),
  t("_881wu-E-TM", "Yuki Navaratne & Ravi Jay - Api Nam Thawei", "Yuki Navaratne", "3:31", "sinhala-rap"),
  t("AX937AwLKRs", "Yuki Navaratne & Ravi Jay - Api Nam Thawei (අපි නම් තැවෙයි) ft. WePlus", "WePlus", "4:14", "sinhala-rap"),
  t("7OP8x9wm8n0", "Wanka Rataa (වංක රටා) Ravi Jay - Shenick", "Ravi Jay", "3:30", "sinhala-rap"),
  t("FCbdpvexz4Q", "Yuki Navaratne & Ravi Jay - Manali ( මනාලි ) ft. WePlus", "WePlus", "3:14", "sinhala-rap"),
  t("zqgX2BLp7-Y", "Heena Maka (හීන මකා) - Harshadewa ft. Ravi Jay", "Ravi Jay", "4:25", "sinhala-rap"),
  t("06TIcdfrGVg", "YUKI & RAVI JAY HITS#2024 #oldsongs #newsong Best of Yuki Navaratne", "MUSIC ADDICTION", "15:00", "sinhala-rap"),
  t("ZO2nxitNp3M", "Kiyanna Hithan Innawanan ( කියන්න හිතං ඉන්නවා නම් )  - A Ryan", "A Ryan", "4:16", "sinhala-rap"),
  t("fmE4qEkiowI", "Yuki Navaratne & Ravi Jay - Rasthafari ( රස්තෆාරී ) ft. WePlus", "WePlus", "3:54", "sinhala-rap"),
  t("SifAUXQP1P0", "නුඹට මතකද", "YAKUZA Beats", "3:43", "sinhala-rap"),
  t("Wgx4CQxQz5c", "License Na (ලයිසන් නෑ).Ravi jay", "Ravi Jay", "3:20", "sinhala-rap"),
  t("2-SpnT9LiTg", "මයුරා (Mayuraa) - Ravi Jay", "Ravi Jay", "3:02", "sinhala-rap"),
  t("yg5PXGg4ARI", "Rahath Himiwarun (රහත් හිමිවරුන්) - DHYAN HEWAGE ft. Ravi Jay", "Dhyan Hewage", "5:07", "sinhala-rap"),
  t("4s2WqGEGuLE", "Costa - The Best Heart Touching", "NM KING MUSIC", "28:52", "sinhala-rap"),
  t("xwqkMGOmjjE", "Costa x MasterD - Bala Walapemi බලා වැලපෙමි", "Costa and GOD MADE THIS BEAT", "3:21", "sinhala-rap"),
  t("PYmGRYtK_1Q", "Costa  - Costamaarley", "Costa and GOD MADE THIS BEAT", "3:32", "sinhala-rap"),
  t("9KRUSH0lUMc", "Costa x Tikx Kooda - Paavi Ahase Tharuwak (පාවී අහසෙ තරුවක්) - Episode 08", "Costa", "4:01", "sinhala-rap"),
  t("aFwBgKIbdvc", "Costa x Lil Rome Praba - Na Hook", "Costa and 4 more", "2:50", "sinhala-rap"),
  t("oEdjz16N4HI", "Costa x Duava - Gammane ගම්මානේ", "Costa", "4:05", "sinhala-rap"),
  t("zoLkAU-NNRk", "Costa x Nikz - NIKES  නIKES", "Costa and GOD MADE THIS BEAT", "3:30", "sinhala-rap"),
  t("vGn1_--fJaU", "Costa x Kaizer Kaiz - Thanamalwila Kellek තණමල්විල කෙල්ලෙක්", "Costa and 2 more", "3:32", "sinhala-rap"),
  t("lJ5y-aoWQyY", "Costa x Tikx Kooda - Kakuli කැකුලි", "Costa", "3:10", "sinhala-rap"),
  t("Vre876m4D74", "Costa - Soora Pappa සූර පප්පා", "Costa and GOD MADE THIS BEAT", "2:53", "sinhala-rap"),
  t("Hn6X4Kmklro", "Costa x Cairo Rich - Charlie Roge", "Costa", "3:30", "sinhala-rap"),
  t("5Ei6GhRiNmo", "Chathuwa x Costa - Sihiyath Awasihiyen සිහියත් අවසිහියෙන්", "Chathuwa and 2 more", "3:55", "sinhala-rap"),
  t("3_ns5RTDQ3Y", "Pharmacy (ෆාමසි)- costa x GRIZZLY da ZOMBIE", "GRIZZLY da ZOMBIE", "4:02", "sinhala-rap"),
  t("1S1M_yIowVQ", "Costa x KK 20 Kola 20 කොළ 20 Kola", "Costa and GOD MADE THIS BEAT", "3:39", "sinhala-rap"),
  t("PZhhDZxnHvc", "Party", "Big Doggy", "5:29", "sinhala-rap"),
  t("K5I5kJOW5E8", "Costa x Maliya - Jackson Michael - Episode 09", "Costa and GOD MADE THIS BEAT", "3:50", "sinhala-rap"),
  t("yLhJnGdKuw4", "Dilo & Costa - Anganmana Sumana", "Dilo", "2:42", "sinhala-rap"),
  t("4YiDrTxEx-g", "SHAN PUTHA x Dr.BSKing - Wel Panta (SI Shantha) වෙල් පැන්ටා", "Dr.BSKing", "4:29", "sinhala-rap"),
  t("zR0u32Lleac", "Sandamali", "SHAN PUTHA", "3:48", "sinhala-rap"),
  t("xyuAQnvf1YU", "Shan Putha Sinhala Rap Collection   2023 Sinhala Rap   Shan Putha New Rap   Sinhala Rap Nonstop mp4", "B4B DAMAA YT", "24:45", "sinhala-rap"),
  t("PLOzg1C6jzc", "SHAN PUTHA HITZ  BEST COLLECTION  ශාන් පුතා 2025  SINHALA RAP NONSTOP (NO BAD WORDS)", "Sahan Dananjaya", "23:13", "sinhala-rap"),
  t("86d6nQygRxQ", "Shan Putha × Dilu Beats - Ai Man Awe (ඇයි මං ආවේ)", "SHAN PUTHA", "4:06", "sinhala-rap"),
  t("kekgoMGpvco", "DJ JNK (Jana) x @SHANPUTHA  x @Moniyo_ - Bonnona", "DJ JNK", "6:38", "sinhala-rap"),
  t("rbILl4UdsnY", "Shan Putha - VisaBJAY (විසබීජේ)", "SHAN PUTHA", "4:15", "sinhala-rap"),
  t("fvC2lxGAuJM", "Shan Putha - Jothiy ( Pakistan", "SHAN PUTHA", "4:02", "sinhala-rap"),
  t("b7dUGLCpH2A", "Laga Lagatama (ලඟ ලඟටම) - Thiwanka Dilshan Ft. Shan Putha", "SGM Tunes", "3:20", "sinhala-rap"),
  t("BN5TSqIprvk", "Pandam Alla", "Dimi3", "4:41", "sinhala-rap"),
  t("Kmfsw8NIp9I", "Shan Putha - Santhosey", "SHAN PUTHA", "6:37", "sinhala-rap"),
  t("4XIJ9ONMU70", "Shan Putha - Neranjana", "SHAN PUTHA", "4:14", "sinhala-rap"),
  t("20XIhk8FyGI", "Purudu Pare", "SHAN PUTHA", "3:52", "sinhala-rap"),
  t("TEQFWsLq01Q", "Shan Putha - Upathinma Dangale (හිනා වෙලා ඉන්නේ 02) ft. @MADUWA", "SHAN PUTHA", "3:48", "sinhala-rap"),
  t("bHJQsOJMdZg", "Shan Putha x Rachchy x MinnyMe - URUJUAL (ඌරුජුවල්)", "SHAN PUTHA", "6:08", "sinhala-rap"),
  t("itL_-VfOhmA", "Gemak Deela - Iraj", "IRAJ", "4:15", "sinhala-rap"),
  t("5CdGRiTLVtk", "A Kale ( ඒ කාලේ ) - K Mac Ft. IRAJ", "IRAJ", "3:43", "sinhala-rap"),
  t("CTh6NXiz1f0", "Colombo - K Mac Ft. Iraj & Jay ( Official Music Video )", "IRAJ", "3:17", "sinhala-rap"),
  t("r0ttB1dfXQE", "Kotthu", "M Entertainments", "4:23", "sinhala-rap"),
  t("10bG3MzXFGI", "Nil Denethi", "IRAJ", "3:55", "sinhala-rap"),
  t("tAA53HvFuu0", "Iraj - Nil Denethi", "IRAJ", "3:55", "sinhala-rap"),
  t("cCr5BONLO14", "IRAJ - Kaada Raja", "IRAJ", "3:46", "sinhala-rap"),
  t("jqq-nkgozmE", "Sellakkaraya - Kaizer Kaiz Ft. Lil Neo", "IRAJ", "4:57", "sinhala-rap"),
  t("F-v8Jf6d3WQ", "IRAJ MIX COLLECTION SONGS", "Mine Music Studio", "1:27:17", "sinhala-rap"),
  t("2F7m_3syO0U", "Sitti Maneela", "IRAJ", "3:43", "sinhala-rap"),
  t("xe0b_lI3G80", "Iraj - Sitti Maneela", "IRAJ", "3:49", "sinhala-rap"),
  t("gYEhmRQjH1s", "Rap Sellama - Iraj & Big Doggy", "IRAJ", "3:46", "sinhala-rap"),
  t("S2cQ3xd5SP0", "Katakaranam (චුම්භන මල් මාලා) - Iraj & Killer B ft. Kushani", "Ceylon Lyrics", "3:43", "sinhala-rap"),
  t("tVumcPVY1Rg", "මං වර්තමාන Rap ජෝතිපාල මේ ලියන්නේ පටුන ! - Wiskiy", "IRAJ", "14:39", "sinhala-rap"),
  t("n6sRtbX17Ec", "Mama Sil Bidagaththe ( මම සිල් බිඳ ගත්තේ ) - Iraj", "IRAJ", "3:56", "sinhala-rap"),
  t("gkaKEG-hXfk", "Ran Ran Ran - Iraj & sangeeth Ft. Krishan & Static K9", "IRAJ", "3:09", "sinhala-rap"),
  t("0P9YO0k4tCU", "Mal Sinduwa - Killer B Ft. Iraj", "IRAJ and KillerB", "3:44", "sinhala-rap"),
  t("akt00oAQ1R4", "Rochana x Dilo x Xayn - Tsunami", "ChadFat and 4 more", "2:53", "sinhala-rap"),
  t("RHEbnJ7z1pU", "Dilo Songs Collection", "SL Mix Songs", "29:45", "sinhala-rap"),
  t("t2thnIDVpts", "Dilo - Hada Gassuna", "Dilo", "3:13", "sinhala-rap"),
  t("Wpj9HtURGpI", "Dilo - Mosthare", "Dilo", "3:09", "sinhala-rap"),
  t("okF6SNGazCU", "Dilo - Karacola", "Dilo", "2:28", "sinhala-rap"),
  t("Zsre_LFtVzQ", "Sando ft. Dilo - Na Na Na", "Sando and Dilo", "3:30", "sinhala-rap"),
  t("OjRDCWEvHjQ", "Dilo - Manopara", "Dilo", "3:12", "sinhala-rap"),
  t("ilshZqWGWa0", "Nube Ras Lyrics - නුඹෙ රැස් - Zany Inzane & Dilo - Nube Ras - Ceylone Lyrics Club", "Storap", "2:56", "sinhala-rap"),
  t("x_g-XCQ4r8o", "Dilo & Sando - Saayam", "Dilo and 2 more", "2:49", "sinhala-rap"),
  t("lwEZTT-umWM", "Dilo & @DILUBeats - Alinde (ඈට වැයු වීණාවේ) Official Lyric Video", "Dilo", "2:43", "sinhala-rap"),
  t("WjHtqfuStoY", "Maliga (මාලිගා) - Big Doggy x Smokio x Dilo", "Big Doggy", "4:45", "sinhala-rap"),
  t("axoixF_AO6g", "Dilo & @DILUBeats  - Soyure", "Dilo", "3:19", "sinhala-rap"),
  t("B4hrIXpIdLI", "Zany Inzane x Dilo x OOSeven - NAGAZAKI", "Zany Inzane", "3:44", "sinhala-rap"),
  t("2Vnx6DWsdDE", "Hada Gassuna ( හද ගැස්සුනා ) 🎧 BASS BOOSTED AUDIO 🎧 - Dilo", "Maxxa Beatz", "3:21", "sinhala-rap"),
  t("F8ld7EFepJA", "Dilo", "Lyrics Com LK", "3:11", "sinhala-rap"),
  t("uEQanSjqJVk", "Zany Inzane & Dilo - Numbe Ras (නුඹෙ රැස්)", "Zany Inzane", "2:58", "sinhala-rap"),
  t("fh307BSSovM", "Alokaya - Badu Banda(බඩු භාන්ඩ) Feat. Fill T & Max Demon", "Alokaya", "4:19", "sinhala-rap"),
  t("9WQ-7MXlOw0", "A Sinhalaya ( ඒ සිංහලයා ) - Nishantha ft. Fill-T & K Mac", "GGM", "3:27", "sinhala-rap"),
  t("hNe4bE8KjQw", "Ape Paththe Maara Siddi", "M Entertainments", "3:27", "sinhala-rap"),
  t("VubWirZSDcU", "Fill T - යකඩ මන්නේ ( YAKADA MANNE ) OFFICIAL MUSIC VIDEO", "ATTIDIYE  PUGNGNARATHANA  and 3 more", "3:56", "sinhala-rap"),
  t("83ST10D7ZHQ", "A AI", "CHESTER 91", "3:52", "sinhala-rap"),
  t("Hd0szTvsGRA", "BNA - පටි රෝල්  ft Fill T", "BNA4LIFE", "5:13", "sinhala-rap"),
  t("a1O9qXO-Mxg", "A Ai (ඒ ඇයි?) - Chester 91 Ft. Fill T x Max Demon", "Chester 91", "4:15", "sinhala-rap"),
  t("dZ5LxD1CPk4", "Mathrawa - Gnana Katha (ඥාන කතා) ft. Fill T x Ashi Kay x Bro D", "Mathrawa and 2 more", "4:03", "sinhala-rap"),
  t("LVEZNqq2dKg", "Malli", "Fill-T", "3:41", "sinhala-rap"),
  t("M7AR1ylz9Po", "Shanthi", "Fill-T", "3:38", "sinhala-rap"),
  t("FgATd-yAkgY", "LWA CYPHER 2016 (Lankans with attitude)", "LWA Official", "12:24", "sinhala-rap"),
  t("vqupEOYsCuw", "Fill-t ගෙන යුරේනිට අමුවෙන් ම රැප් එකක්...", "Hiru TV", "1:16", "sinhala-rap"),
  t("ooj82uyL7LE", "Handahana (Mask OFF) - Rasthiyadu Padanama x 44 kalliya ft. Fill T", "Infinity Remix", "8:40", "sinhala-rap"),
  t("wznmZx6gDsI", "Shane Zing x Pazi x Fill T - Lottery Ticket", "shane zing and PAZI", "6:10", "sinhala-rap"),
  t("G7jfq6kCpNA", "A Sinhalaya ( ඒ සිංහලයා ) - Nishantha ft. Fill-T & K Mac", "AST MUSIC", "3:13", "sinhala-rap"),
  t("TnuMRipl5Kw", "හැමෝම දන්න ලේ මාපිලා", "රැප් කලාව උඩටම", "1:04", "sinhala-rap"),
  t("fehlMrQlNaU", "Ata Nathi Saw ( ඇට නැති සවු )   FILL-T New Rap 2023  ft Mob Big", "Fill-T", "4:14", "sinhala-rap"),
  t("aMk28D2rQIc", "Drill Team Cypher 2014/15 ft. iClown & Fill T, Big Doggy, Omee, Zen, AF", "Drill Team Westnahira", "10:59", "sinhala-rap"),
  t("jBCOKCGseGo", "MasterD - Run Run Run ( රුං රුං රුං  ) Lyrical Video", "Master D", "4:07", "sinhala-rap"),
  t("c4emZ4_CBuU", "MasterD -  Huga Denek (හුග දෙනෙක්)Official Music Video [Animation]", "Master D", "3:48", "sinhala-rap"),
  t("l0Aqhe3gaao", "MASTER D – FULL LIVE PERFORMANCE", "Master D and Alokana", "12:21", "sinhala-rap"),
  t("jm27cSFSba4", "Master D Rap Collection", "SD Beats", "27:17", "sinhala-rap"),
  t("GdtNy-3pKM4", "MasterD -  Samaharak Budi ( සමහරක් බුදී ) Official Music Video", "Master D", "6:10", "sinhala-rap"),
  t("7BvUsWJsN-c", "MasterD - Captain ( කැප්ටන් ) Official Animation Video", "Master D", "3:31", "sinhala-rap"),
  t("CdLmRBQ43uM", "Dasarath Dash x Master D x Cozzy - Mata Ba 'Hithuwakkari'", "Dasarath Dash and 2 more", "2:50", "sinhala-rap"),
  t("I8tbvx27kq4", "Master D - Kamathima De Ft. Yochristiansz", "Master D and 2 more", "3:43", "sinhala-rap"),
  t("UI7mB9CbV7U", "MasterD - Pampori ( පම්පෝරි ) Wanakkam pre Diss Official Video", "Master D", "2:32", "sinhala-rap"),
  t("i69RJcFRleg", "K Mac - Ko Adare (කෝ ආදරේ) ft DKM & Master D - Official Video", "44 Music", "4:37", "sinhala-rap"),
  t("18wc6DRKEFY", "Ghana Andhura - Master D", "Noize TV", "3:56", "sinhala-rap"),
  t("GedmLbtk4vw", "Drill Team Presents Ayomaya (අයෝමය) ft. Manasick, MasterD & BEE", "Drill Team Westnahira and 2 more", "4:09", "sinhala-rap"),
  t("afnqG5pO1e4", "MasterD - Mal Yaaya ( මල් යාය ) Official Music Video", "Master D", "3:31", "sinhala-rap"),
  t("BGah_EdK9ms", "MasterD - Aththata Waradi Man( ඇත්තට වැරදි මං ) Official Music Video", "Master D", "2:33", "sinhala-rap"),
  t("-55SUPmeZuU", "MasterD - Debara (දෙබරා) Official Music Video", "Master D", "4:11", "sinhala-rap"),
  t("7g9rOzNKqhQ", "KAIZER KAIZ X DKM - Bandu (බන්දු)", "Kaizer Kaiz and DKM Official", "3:36", "sinhala-rap"),
  t("KFii9MR9uXc", "GRIZZLY da ZOMBIE x Kaizer Kaiz x Junior Crysto - Egypt (ඉජිප්ට්)", "GRIZZLY da ZOMBIE and 2 more", "2:52", "sinhala-rap"),
  t("6pWhqZK-3B0", "Kaizer Kaiz ft - 9.40 (නමයයි හතලියයි)", "Kaizer Kaiz", "2:48", "sinhala-rap"),
  t("AePreuba4Ck", "Kesara + Sinhala - Kaizer Kaiz (Mixtape 2014)", "Kaizer Kaiz", "2:09", "sinhala-rap"),
  t("8Zu9NjqRq70", "Kaizer Kaiz – Wenas (වෙනස්)", "Kaizer Kaiz and 2 more", "2:40", "sinhala-rap"),
  t("ieX-U0ZUCYs", "Omari l ඔමරි පෑ නුරා", "Evoke Music", "3:02", "sinhala-rap"),
  t("5UjBbdfz3Fs", "Udumbara (උදුම්බරා) - AJ x Kaizer Kaiz", "AJ Official", "3:01", "sinhala-rap"),
  t("P1DOuikhE_I", "Liyuma - Kaizer Kaiz Ft Lil Neo ( Music Video )", "Migzzy Mindblaster", "3:50", "sinhala-rap"),
  t("KG8qlkOmo8Q", "Kathandare", "IRAJ", "3:38", "sinhala-rap"),
  t("5BwlzwChCUk", "Kathandare ( කතන්දරේ ) - Kaizer Kaiz & Genevieve Ft. IRAJ", "SMOKE tv", "3:40", "sinhala-rap"),
  t("kY2lox6U-vw", "Kaizer Kaiz ගේ සුපිරිම සිංදු සෙට් එක 🔥", "Mano Music", "33:34", "sinhala-rap"),
  t("gb64fM79yiw", "Rathu Katta - Kaizer Kaiz (mixtape)", "Best Of Sinhala Rap", "3:09", "sinhala-rap"),
  t("BxoEtFilVr0", "Dukak na ND,Kaizer Kaiz and Lil Lio (Part Time Lover part Two)", "Ceylon “BENJIYA” Channel", "4:37", "sinhala-rap"),
  t("gsj75Fqm3bQ", "Kaizer Kaiz Ft. Clewz - Rajawaru", "Clewz", "3:11", "sinhala-rap"),
  t("qjPz2xLYHeg", "Danunu Adare", "Sanjula Himala", "2:49", "sinhala-rap"),
  t("xZZiblWAUo8", "Baila NonsTop", "EURO Creation", "13:15", "sinhala-dj"),
  t("oNAwom_3jJU", "3SIXTY – SINHALA DANCE BAILA", "3Sixty", "8:07", "sinhala-dj"),
  t("4ONmiOMRs-s", "Best Sinhala Baila Song 2023", "Ama Music Official", "15:19", "sinhala-dj"),
  t("ZTa9HSfmZe4", "Sinhala Baila Songs Nonstop 2026 🔥", "3Sixty", "9:11", "sinhala-dj"),
  t("JIJoSQHuxQY", "අඩියක් ගහලා නටන්න පදිරි නන්ස්ටෝප් එක", "Jaanu Music", "9:46", "sinhala-dj"),
  t("FIDDnIhyt1U", "Gypsies Dj Mix Nonstop", "M Entertainments", "49:03", "sinhala-dj"),
  t("0hPumzHIkPc", "සුවද සබන් ඇග ගලා", "Baila Sami", "3:52", "sinhala-dj"),
  t("PFrnP6AugmM", "M.S ප්‍රනාන්දු බයිලා නන්ස්ටොප්", "N&N VIDEO", "13:22", "sinhala-dj"),
  t("BAyx47iKb9E", "31 Night නටමු හැමෝම", "DJ MADHUSH MS-Galewela", "20:25", "sinhala-dj"),
  t("v6LqzHTt-R4", "New sinhala dj nonstop sinhala", "★ 𝑷𝒐𝒅𝒅𝒂 𝑹𝒆𝒎𝒊𝒙 𝑯𝒖𝒃 ★", "18:23", "sinhala-dj"),
  t("f9C24LMiq4c", "Rambari", "Dj UsHaN", "4:13", "sinhala-dj"),
  t("ZAJMpWU-qn8", "sinhala best baila song ] nihal nelsan ] nelsan vass ]", "S L S  Music", "18:38", "sinhala-dj"),
  t("Led99SMn91I", "Sinhala EDM  80's Dance Melody", "Avi_beats", "31:39", "sinhala-dj"),
  t("ulDLn8TIl2I", "Infinity Sinhala Baila Medley 1 (Live) - Infinity - Sundown Sessions I", "Infinity", "7:45", "sinhala-dj"),
  t("sxJX1lKfrvY", "🔥 6-8 PARTY DJ DANCE MIX 2026", "DJ HESHAN", "38:53", "sinhala-dj"),
  t("IhXZBo5bcQ4", "2K25 New Kawadi Papare Nonstop Vol.2 (DJ SADEW) 10Min Kawadi Mania Old papare Dj Nonstop", "Dj Sadew Remix", "9:20", "sinhala-dj"),
  t("tl6737QWMEA", "BEST DJ 6/8 EDM NONSTOP REMIX 2026", "DJ HESHAN", "15:32", "sinhala-dj"),
  t("EyAw1GaxxBI", "New 6-8 Dj Nonstop 2025 Sinhala", "Dj Saduu jay", "25:35", "sinhala-dj"),
  t("sijoMFPhpjs", "Sinhala X hindi X tamil dance remix ( 6/8 party vibes ) Djay imash", "DJ IMASH OFFICIAL ᵃˢʰˢᵉʰᵘ", "11:09", "sinhala-dj"),
  t("YH-Ad10ctWw", "Sinhala DJ Remix", "DJ ASNK", "8:21", "sinhala-dj"),
  t("qZRQygj-hSY", "2025 New 6-8 Dance Mix Dj Nonstop", "DJ MIHIYA", "10:39", "sinhala-dj"),
  t("rBTA2BHkWDk", "New Sinhala Dj Remix Nonstop 2026", "DJ ASNK", "8:01", "sinhala-dj"),
  t("LDfcQo_7Ylo", "All in One 6/8 Collection - (CMBeats Remix)", "CMBEATS", "2:39:18", "sinhala-dj"),
  t("vh9A0zMHPg8", "2025 Trending Songs Party Dance Mix 6-8 Dj Nonstop Sinhala", "DJ MIHIYA", "12:10", "sinhala-dj"),
  t("fc48r3PFvww", "🔥ගමම දෙදරන්න හොදම ටිකෙන් DJ Nonstop", "SL BUS DJ BEATS", "10:03", "sinhala-dj"),
  t("8JYEckbU02E", "155BPM - Sinhala & Hindi Songs Party Dance Mix 6/8 Kawadi Dj Nonstop 2025", "DJ EVIN ENTERTAINMENT", "11:25", "sinhala-dj"),
  t("NLC62TGVl64", "130BPM - House & 6/8 Party Dance Mix Dj Nonstop 2025", "DJ MIHIYA", "10:04", "sinhala-dj"),
  t("Px80DfvJP6Q", "Trending DJ Nonstop 2025", "DJ MIHIYA", "11:26", "sinhala-dj"),
  t("WXWiXMphF30", "New Sinhala Party Dance Dj Nonstop", "DJ MALIYA", "22:39", "sinhala-dj"),
  t("H-tnlaKof7s", "2026 6-8 Sinhala DJ Nonstop Party Dance Remix Bass Boosted Viral TikTok 🎵", "Sri Lanka Music", "13:21", "sinhala-dj"),
  t("NjpXdEWTjUQ", "Kawadi Papare Baila Mix 🔥 ඒක කොහොමද සැප නේ #papare #remixnonstop #srilankamusic #dancemusic #trend", "Reggae Colors", "12:33", "sinhala-dj"),
  t("HpX-egFwDJs", "Baila Gamuda Remix Karala - Official Music Video HQ", "Bathiya N Santhush", "4:21", "sinhala-dj"),
  t("9fNlPHo6LXo", "Papare (පපරේ)", "M Entertainments", "3:31", "sinhala-dj"),
  t("GP8bbCwjBxg", "2025 Dj nonstop sinhala // New songs Dj New nonstop sinhala // dj Remix @Rajarata_Remix_Hub", "RAJARATA  REMIX  HUB ™️", "11:42", "sinhala-dj"),
  t("s5v4FO2dXuA", "Seeduwa Bravo Papare Uyire Uyire / Srilanka Live Band / live in Hikkaduwa", "Fire Drums Studio", "2:23", "sinhala-dj"),
  t("w4akXPP-vEw", "EDM Papare Mix", "Baila Sami", "9:53", "sinhala-dj"),
  t("QGY5N1qxlWo", "Piya Manne Kawadi Papare Nonstop", "DJ YASIRU", "3:02", "sinhala-dj"),
  t("6tOVimmRLrE", "Papare Music Sri Lanka Nonstop", "M Entertainments", "24:26", "sinhala-dj"),
  t("uRXXUQjt8Gk", "Tamil Sinhala Papare Remix. Dj killer sanjay.dj killer production.2025", "Dj killer production", "12:56", "sinhala-dj"),
  t("vkQGG17ny1M", "Kawadi - Papare Nonstop ( කාවාඩි පපරේ )", "Ceylon melody", "27:37", "sinhala-dj"),
  t("KPKaoY23EMA", "Papare", "M Entertainments", "3:26", "sinhala-dj"),
  t("OvM5lksC5h8", "Sri Lankan Cricket Papare - Vol 1", "RandySath", "27:21", "sinhala-dj"),
  t("wNzUgOlAZKs", "Kawadi Baila 6/8 Papare Dj Nonstop", "DJ EVIN ENTERTAINMENT", "9:20", "sinhala-dj"),
  t("8l7uzNQRBco", "Kawadi Papare", "ART SONG", "2:14", "sinhala-dj"),
  t("vewd7theNdk", "කන පැලෙන්න සුපිරි කාවඩි පපරෙ nonstop එකක් අහමුද", "Sinhala Hit Box", "44:39", "sinhala-dj"),
  t("TDzNuNSb26I", "papare baila remix nonstop 2024", "Dj killer production", "6:13", "sinhala-dj"),
  t("iXb9lzZltJA", "Reggae Remix Sinhala Songs Collection", "KS VIBES 🅥", "22:48", "sinhala-dj"),
  t("ASR6RzlHiiQ", "The Best Raggae songs Collection", "ST music side", "29:18", "sinhala-dj"),
  t("9KA27hZdq50", "සුපිරිම සිංදු එක දිගට අහන්න 🔥🎧", "Reggae Saami", "29:28", "sinhala-dj"),
  t("9bvHTJ-iOBc", "Reggae Vibes Collection 🌴🎶", "SL DROP UP", "1:02:24", "sinhala-dj"),
  t("ummrSu3QRwc", "Sinhala Reggae Nonstop 2026", "Pandora Beats", "17:29", "sinhala-dj"),
  t("-kbdbeozGUc", "අමරදේවයන්ගේ සුපිරිම ගීත Reggae තාලෙට", "Reggae Saami", "22:39", "sinhala-dj"),
  t("MsYVmyaRtvE", "ලස්සන රෙගේ සිංදු එකතුව", "Reggae cr boy", "21:26", "sinhala-dj"),
  t("tYBZKAu7qf4", "Sinhala Reggae Songs 2026 Nonstop", "Pandora Beats", "16:58", "sinhala-dj"),
  t("I4WShAEbiTc", "The Best Raggae songs Collection", "ST music side and ECHO m u s i c", "25:38", "sinhala-dj"),
  t("6bYJ3a4xk38", "රෙගේ style සින්දු නන්ස්ටොප් එක සිංහල", "MusicHouse", "17:07", "sinhala-dj"),
  t("S4EYrUtZGzo", "Best Sri Lankan Reggae Nonstop", "Wishwin Beats", "19:20", "sinhala-dj"),
  t("nfbOkvgHmz0", "Sinhala Reggae Songs Nonstop", "MusicHouse", "19:06", "sinhala-dj"),
  t("-zcUtkXr7uc", "Sahara Flash Reggae Medley (REMIX) - DJShaan x Jay Dilu - Fanta - Malsara Song - Sinhala Remix 2024", "Shaan Remix", "7:15", "sinhala-dj"),
  t("OVcvLR-7b6E", "එක දිගට අහන්න හිට්ම සිංදු වල සුපිරිම Reggae Version", "Sindu Lanka and Hitma Music", "44:52", "sinhala-dj"),
  t("gzFg3a9j8XA", "Sinhala Reggae Remix Songs Collection", "KS VIBES 🅥", "10:50", "sinhala-dj"),
  t("IiQkaXMOCpk", "නිම් තෙරක් නොදුටු (Nim Therak Nodutu)", "Zion", "3:32", "sinhala-dj"),
  t("AjElKGGaFZ4", "Rataa Reggae Medley", "Ravi Royster and RATAA", "7:44", "sinhala-dj"),
  t("1ZGD9WXCrjk", "The Best Raggae songs Collection", "ST music side", "22:51", "sinhala-dj"),
  t("6kHRgaUivFc", "CALIPSO NONSTOP Part 1", "Classic music Hub", "28:43", "sinhala-dj"),
  t("JmU6Lz83jD4", "බයිලා ටික එක දිගට", "Live Hitz LK", "18:38", "sinhala-dj"),
  t("0kOqCSvqz9w", "Sinhala Calypso Nonstop / සිංහල කැලිප්සෝ නන්ස්ටොප්", "all S entertainment", "24:41", "sinhala-dj"),
  t("16g-quHejR4", "Manike Calypso", "Chandimal Fernando", "24:37", "sinhala-dj"),
  t("HrBdFSgle3w", "INFINITY Baila Melody 🔥❤️", "HIMAVERSE", "16:14", "sinhala-dj"),
  t("TkNHL7j_VKw", "Temptation - Nonstop Partytime", "Chandimal Fernando", "49:42", "sinhala-dj"),
  t("oVrDdiCy0R0", "Baila Time", "Sohan & The X'periments", "20:26", "sinhala-dj"),
  t("pwE0dtEYFKw", "Free Birds Nonstop", "Free Birds", "16:53", "sinhala-dj"),
  t("t6zDg0xakBM", "Best  Sinhala Baila Songs Nonstop Baila,Sinhala Baila Songs Collection Best Baila Hit Sinhala,", "Unseen Colors", "1:00:45", "sinhala-dj"),
  t("GSwRTKx2XlQ", "🔥 2FORTY2 BAILA MEDLEY එකදිගට 🎶", "HIMAVERSE", "17:01", "sinhala-dj"),
  t("mvEjbUpELSM", "REDEEMERS", "Redeemers", "28:39", "sinhala-dj"),
  t("bDtI3ZYm24U", "බයිලා Party Mix", "Xpressions and Manjula Martis", "8:11", "sinhala-dj"),
  t("dz_E8EIrBKE", "All time Sri Lankan Baila Hits", "Damean Sellar", "52:28", "sinhala-dj"),
  t("GaPkBMT1qNU", "Sinhala Top 10 EDM Mixtape 19", "Avi_beats", "37:51", "sinhala-dj"),
  t("70TjnSb6Tng", "Sinhala Top 10 EDM Mixtape 32", "Avi_beats", "41:15", "sinhala-dj"),
  t("eEdiPr5RHQE", "Sinhala Top 10 EDM Mixtape 31", "Avi_beats", "39:46", "sinhala-dj"),
  t("HRiPAGAI3G8", "Sinhala Top 10 EDM Mixtape 35", "Avi_beats", "39:14", "sinhala-dj"),
  t("kis6rfuWHlM", "Sinhala Top 10 EDM Mixtape 26", "Avi_beats", "38:50", "sinhala-dj"),
  t("Ggv9ZO2KmRg", "Sinhala Top 10 EDM Mixtape 27", "Avi_beats", "33:53", "sinhala-dj"),
  t("thGTGgomCjk", "Sinhala Top 10 EDM Mixtape 28", "Avi_beats", "33:59", "sinhala-dj"),
  t("aYswIymN2mE", "Sinhala EDM  80's Dance Melody 2", "Avi_beats", "28:21", "sinhala-dj"),
  t("DhCK4yVRACA", "Sinhala Top 10 EDM Mixtape 29", "Avi_beats", "35:07", "sinhala-dj"),
  t("A8T1UnwpBiE", "Sinhala EDM  80's Dance Melody 3", "Avi_beats", "29:33", "sinhala-dj"),
  t("XVey-lBnKiM", "දෙවිනුවර පෙරහැරේ කාවඩිත් පදිරිවෙලා නැටවෙන සුපිරිම නන්ස්ටෝප් එක! 🔥 Sinhala EDM Mix", "SL Meetare and SL Sadde", "50:35", "sinhala-dj"),
  t("1_WFBQWfym0", "3 August 2026සුපිරිම පරණ සිංදු EDM Remix 🔥", "ㅤㅤㅤㅤㅤ𓃭 ŜŁ ⟶𝐁𝒶sⒽ𝐢..ㅤㅤㅤㅤ", "53:59", "sinhala-dj"),
  t("CkjMbNDnego", "Sinhala 80's EDM", "Avi_beats", "43:25", "sinhala-dj"),
  t("5_ON04Th-74", "අලුත්ම EDM Remix Nonstop සිංදු එකතුවක්", "Plus music", "26:13", "sinhala-dj"),
  t("8-9XzLwHdTI", "නිතර ඇහෙන්නැති ලස්සනම EDM සිංදු එකදිගට අහන්න", "Music Seeker", "21:23", "sinhala-dj"),
  t("12Pf5ap4mm4", "Sinhala Top 10 EDM Mixtape 30", "Avi_beats", "41:37", "sinhala-dj"),

  // English trending
  t("ekr2nIex040", "APT.", "ROSÉ & Bruno Mars", "2:54", "english", `
채영이가 좋아하는 랜덤 게임, 랜덤 게임
Game start

아파트, 아파트, 아파트, 아파트
아파트, 아파트, uh, uh-huh, uh-huh
아파트, 아파트, 아파트, 아파트
아파트, 아파트, uh, uh-huh, uh-huh

Kissy face, kissy face sent to your phone, but
I'm tryna kiss your lips for real (uh-huh, uh-huh)
Red hearts, red hearts, that's what I'm on, yeah
Come give me somethin' I can feel, oh-oh-oh

Don't you want me like I want you, baby?
Don't you need me like I need you now?
Sleep tomorrow, but tonight go crazy
All you gotta do is just meet me at the

아파트, 아파트, 아파트, 아파트
아파트, 아파트, uh, uh-huh, uh-huh
아파트, 아파트, 아파트, 아파트
아파트, 아파트, uh, uh-huh, uh-huh

It's whatever (whatever), it's whatever (whatever)
It's whatever (whatever) you like (hoo)
Turn this 아파트 into a club (uh-huh, uh-huh)
I'm talking drink, dance, smoke, freak, party all night (come on)
건배, 건배, girl, what's up? Oh-oh-oh

Don't you want me like I want you, baby?
Don't you need me like I need you now?
Sleep tomorrow, but tonight go crazy
All you gotta do is just meet me at the

아파트, 아파트, 아파트, 아파트
아파트, 아파트, uh, uh-huh, uh-huh
아파트, 아파트, 아파트, 아파트
아파트, 아파트, uh, uh-huh, uh-huh

Hey, so now you know the game
Are you ready? 'Cause I'm comin' to get ya, get ya, get ya
Hold on, hold on, I'm on my way (yeah, yeah, yeah, yeah, yeah)
Yeah, yeah, yeah, yeah, yeah, I'm on my way (yeah, yeah, yeah, yeah, yeah)
Hold on, hold on, I'm on my way (yeah, yeah, yeah, yeah, yeah)
Yeah, yeah, yeah, yeah, yeah, I'm on my way

Don't you want me like I want you, baby?
Don't you need me like I need you now?
Sleep tomorrow, but tonight go crazy
All you gotta do is just meet me at the

아파트, 아파트, 아파트, 아파트
아파트, 아파트 (just meet me at the), uh, uh-huh, uh-huh
아파트, 아파트, 아파트, 아파트
아파트, 아파트 (just meet me at the), uh, uh-huh, uh-huh

아파트, 아파트, 아파트, 아파트
아파트, 아파트 (just meet me at the), uh, uh-huh, uh-huh
아파트, 아파트, 아파트, 아파트
아파트, 아파트, uh, uh-huh, uh-huh
`),
  t("eVli-tstM5E", "Espresso", "Sabrina Carpenter", "3:21", "english", `
Now he's thinkin' 'bout me every night, oh
Is it that sweet? I guess so
Say you can't sleep, baby, I know
That's that me espresso
Move it up, down, left, right, oh
Switch it up like Nintendo
Say you can't sleep, baby, I know
That's that me espresso

I can't relate to desperation
My give-a-damns are on vacation
And I got this one boy and he won't stop calling
When they act this way, I know I got 'em

Too bad your ex don't do it for ya
Walked in and dream-came-trued it for ya
Soft skin and I perfumed it for ya
(Yes) I know I Mountain Dew it for ya
(Yes) that morning coffee, brewed it for ya
(Yes) one touch and I brand-newed it for ya, hmm

And now he's thinkin' 'bout me every night, oh
Is it that sweet? I guess so
Say you can't sleep, baby, I know
That's that me espresso
Move it up, down, left, right, oh
Switch it up like Nintendo
Say you can't sleep, baby, I know
That's that me espresso

Is it that sweet? I guess so

I'm working late 'cause I'm a singer
Oh, he looks so cute wrapped 'round my finger
My twisted humor make him laugh so often
My honeybee, come and get this pollen

Too bad your ex don't do it for ya
Walked in and dream-came-trued it for ya
Soft skin and I perfumed it for ya
(Yes) I know I Mountain Dew it for ya
(Yes) that morning coffee, brewed it for ya
(Yes) one touch and I brand-newed it for ya (stupid)

Now he's thinkin' 'bout me every night, oh
Is it that sweet? I guess so
Say you can't sleep, baby, I know
That's that me espresso
Move it up, down, left, right, oh
Switch it up like Nintendo
Say you can't sleep, baby, I know
That's that me espresso (yes)

Thinkin' 'bout me every night, oh
Is it that sweet? I guess so
Say you can't sleep, baby, I know
That's that me espresso
Move it up, down, left, right, oh
Switch it up like Nintendo
Say you can't sleep, baby, I know
That's that me espresso

Is it that sweet? I guess so
Mm, that's that me espresso
`),
  t("xiZUf98A1Ts", "CHANEL", "Tyla", "3:10", "english", `
Put her in Chanel, put her in Chanel
How you say you love me? You ain't put me in Chanel
How you say you love me? You ain't put me in Chanel
How you say you love me? You ain't put me in Chanel
How you say you love me? You ain't put me in Chanel
How you say you love me? You ain't put me in Chanel
Say you love me, put me in Chanel

Turns out, I had you turned out
What's my mood? Try me, come find out
One more time, stop tryna read my mind
I'm not her, and she's not me, and you're not mine

(Bitch, I'm on the tenth floor, P) lil' yeah with me
(Baby, I'm on DND) please don't bother me
(AP, no VV) flawless diamond piece
(Yeah, you gotta make me freeze)
Reasons that you gotta

(Mm-mm) put her in Chanel, (mm-mm) put her in Chanel
How you say you love me? You ain't put me in Chanel
How you say you love me? You ain't put me in Chanel
How you say you love me? You ain't put me in Chanel
How you say you love me? You ain't put me in Chanel
How you say you love me? You ain't put me in Chanel
Say you love me, put me in Chanel

I'm a big dawg, baby, underdog, baby
Self-made bitch, yeah, you ain't upgrade me
Waistline crazy, mandem chase me
Say you wan' see me, where you gon' take me?

(Mm-mm) put her in Chanel, (mm-mm) put her in Chanel
How you say you love me? You ain't put me in Chanel
Say you love me, put me in Chanel

Walkin', standin' tall, but still fall for me
You comin' with baggage, it's costin' me
Still don't have it all, but give it all to me
Come and turn me on, boy, go off on me

(Bitch, I'm on the tenth floor, P) lil' yeah with me
(Baby, I'm on DND) please don't bother me
(AP, no VV) flawless diamond piece
(Yeah, you gotta make me freeze)
Reasons that you gotta

(Mm-mm) put her in Chanel, (mm-mm) put her in Chanel
How you say you love me? You ain't put me in Chanel
How you say you love me? You ain't put me in Chanel
How you say you love me? You ain't put me in Chanel
How you say you love me? You ain't put me in Chanel
How you say you love me? You ain't put me in Chanel
Say you love me, put me in Chanel

I'm a big dawg, baby, underdog, baby
Self-made bitch, yeah, you ain't upgrade me
Waistline crazy, mandem chase me
Say you wan' see me, where you gon' take me?

(Mm-mm) put her in Chanel, (mm-mm) put her in Chanel
How you say you love me? You ain't put me in Chanel
Say you love me, put me in Chanel

Put her in Chanel, put her in Chanel
How you say you love me? You ain't put me in Chanel
How you say you love me? You ain't put me in Chanel
How you say you love me? You ain't put me in Chanel
How you say you love me? You ain't put me in Chanel
How you say you love me? You ain't put me in Chanel
Say you love me, put me in Chanel
`),
  t("G7KNmW9a75Y", "Flowers", "Miley Cyrus", "3:22", "english", `
We were good, we were gold
Kinda dream that can't be sold
We were right 'til we weren't
Built a home and watched it burn

Mmm, I didn't wanna leave you, I didn't wanna lie
Started to cry, but then remembered I

I can buy myself flowers
Write my name in the sand
Talk to myself for hours
Say things you don't understand
I can take myself dancing
And I can hold my own hand
Yeah, I can love me better than you can

Can love me better, I can love me better, baby
Can love me better, I can love me better, baby

Paint my nails cherry red
Match the roses that you left
No remorse, no regret
I forgive every word you said

Ooh, I didn't wanna leave you, baby, I didn't wanna fight
Started to cry, but then remembered I

I can buy myself flowers
Write my name in the sand
Talk to myself for hours, yeah
Say things you don't understand
I can take myself dancing, yeah
I can hold my own hand
Yeah, I can love me better than you can

Can love me better, I can love me better, baby
Can love me better, I can love me better, baby
Can love me better, I can love me better, baby
Can love me better, I- (ooh, I)

I didn't wanna leave you, I didn't wanna fight
Started to cry, but then remembered I

I can buy myself flowers (uh-huh)
Write my name in the sand
Talk to myself for hours (yeah)
Say things you don't understand (you never will)
I can take myself dancing, yeah
I can hold my own hand
Yeah, I can love me better than
Yeah, I can love me better than you can

Can love me better, I can love me better, baby (oh, oh)
Can love me better, I can love me better, baby (than you can)
Can love me better, I can love me better, baby
Can love me better, I-
`),
  t("4NRXx6U8ABQ", "Blinding Lights", "The Weeknd", "4:23", "english", `
Yeah

I've been tryna call
I've been on my own for long enough
Maybe you can show me how to love, maybe
I'm going through withdrawals
You don't even have to do too much
You can turn me on with just a touch, baby

I look around and
Sin City's cold and empty (oh)
No one's around to judge me (oh)
I can't see clearly when you're gone

I said, ooh, I'm blinded by the lights
No, I can't sleep until I feel your touch
I said, ooh, I'm drowning in the night
Oh, when I'm like this, you're the one I trust
(Hey, hey, hey)

I'm running out of time
'Cause I can see the sun light up the sky
So I hit the road in overdrive, baby, oh

The city's cold and empty (oh)
No one's around to judge me (oh)
I can't see clearly when you're gone

I said, ooh, I'm blinded by the lights
No, I can't sleep until I feel your touch
I said, ooh, I'm drowning in the night
Oh, when I'm like this, you're the one I trust

I'm just walking by to let you know (by to let you know)
I can never say it on the phone (say it on the phone)
Will never let you go this time (ooh)
I said, ooh, I'm blinded by the lights
No, I can't sleep until I feel your touch
(Hey, hey, hey)
(Hey, hey, hey)

I said, ooh, I'm blinded by the lights
No, I can't sleep until I feel your touch
`),
  t("H5v3kku4y6Q", "As It Was", "Harry Styles", "2:46", "english", `
Come on, Harry, we wanna say goodnight to you

Holdin' me back
Gravity's holdin' me back
I want you to hold out the palm of your hand
Why don't we leave it at that?

Nothin' to say
When everything gets in the way
Seems you cannot be replaced
And I'm the one who will stay, oh-oh-oh

In this world, it's just us
You know it's not the same as it was
In this world, it's just us
You know it's not the same as it was
As it was, as it was
You know it's not the same

Answer the phone
"Harry, you're no good alone
Why are you sitting at home on the floor?
What kind of pills are you on?"

Ringin' the bell
And nobody's comin' to help
Your daddy lives by himself
He just wants to know that you're well, oh-oh-oh

In this world, it's just us
You know it's not the same as it was
In this world, it's just us
You know it's not the same as it was
As it was, as it was
You know it's not the same

Go home, get ahead, light-speed internet
I don't wanna talk about the way that it was
Leave America, two kids follow her
I don't wanna talk about who's doin' it first

Hey
As it was
You know it's not the same as it was
As it was, as it was
`),
  t("kTJczUoc26U", "STAY", "The Kid LAROI & Justin Bieber", "2:38", "english", `
I do the same thing I told you that I never would
I told you I'd change, even when I knew I never could
I know that I can't find nobody else as good as you
I need you to stay, need you to stay, hey (oh)

I get drunk, wake up, I'm wasted still
I realize the time that I wasted here
I feel like you can't feel the way I feel
Oh, I'll be f- up if you can't be right here

Oh, ooh-woah (oh, ooh-woah, ooh-woah)
Oh, ooh-woah (oh, ooh-woah, ooh-woah)
Oh, ooh-woah (Oh, ooh-woah, ooh-woah)
Oh, I'll be f- up if you can't be right here

I do the same thing I told you that I never would
I told you I'd change, even when I knew I never could
I know that I can't find nobody else as good as you
I need you to stay, need you to stay, hey

I do the same thing I told you that I never would
I told you I'd change, even when I knew I never could
I know that I can't find nobody else as good as you
I need you to stay, need you to stay, hey

When I'm away from you, I miss your touch (ooh)
You're the reason I believe in love
It's been difficult for me to trust (ooh)
And I'm afraid that I'ma f- it up
Ain't no way that I can leave you stranded
'Cause you ain't ever left me empty-handed
And you know that I know that I can't live without you
So, baby, stay

Oh, ooh-woah (oh, ooh-woah, ooh-woah)
Oh, ooh-woah (oh, ooh-woah, ooh-woah)
Oh, ooh-woah (oh, ooh-woah, ooh-woah)
I'll be f- up if you can't be right here

I do the same thing I told you that I never would
I told you I'd change, even when I knew I never could
I know that I can't find nobody else as good as you
I need you to stay, need you to stay, hey

I do the same thing I told you that I never would
I told you I'd change, even when I knew I never could
I know that I can't find nobody else as good as you
I need you to stay, need you to stay, hey

Woah-oh
I need you to stay, need you to stay, hey
`),
  t("TUVcZfQe-Kw", "Levitating", "Dua Lipa ft. DaBaby", "3:51", "english", `
If you wanna run away with me, I know a galaxy
And I can take you for a ride
I had a premonition that we fell into a rhythm
Where the music don't stop for life
Glitter in the sky, glitter in my eyes
Shining just the way I like
If you're feeling like you need a little bit of company
You met me at the perfect time

You want me, I want you, baby
My sugarboo, I'm levitating
The Milky Way, we're renegading
Yeah, yeah, yeah, yeah, yeah

I got you, moonlight, you're my starlight
I need you all night, come on, dance with me
I'm levitating
You, moonlight, you're my starlight (you're the moonlight)
I need you all night, come on, dance with me
I'm levitating

I believe that you're for me, I feel it in our energy
I see us written in the stars
We can go wherever, so let's do it now or never, baby
Nothing's ever, ever too far
Glitter in the sky, glitter in our eyes
Shining just the way we are
I feel like we're forever, every time we get together
But whatever, let's get lost on Mars

You want me, I want you, baby
My sugarboo, I'm levitating
The Milky Way, we're renegading
Yeah, yeah, yeah, yeah, yeah

I got you, moonlight, you're my starlight
I need you all night, come on, dance with me
I'm levitating
You, moonlight, you're my starlight (you're the moonlight)
I need you all night, come on, dance with me
I'm levitating (whoo)

You can fly away with me tonight
You can fly away with me tonight
Baby, let me take you for a ride
Yeah, yeah, yeah, yeah, yeah
I'm levitating (whoo)

You can fly away with me tonight
You can fly away with me tonight
Baby, let me take you for a ride
Yeah, yeah, yeah, yeah, yeah (whoo)

My love is like a rocket, watch it blast off
And I'm feeling so electric, dance my arse off
And even if I wanted to, I can't stop
Yeah, yeah, yeah, yeah, yeah

My love is like a rocket, watch it blast off
And I'm feeling so electric, dance my arse off
And even if I wanted to, I can't stop
Yeah, yeah, yeah, yeah, yeah

You want me, I want you, baby
My sugarboo, I'm levitating
The Milky Way, we're renegading

I got you (yeah), moonlight, you're my starlight
I need you all night (all night), come on, dance with me
I'm levitating (whoo)

You can fly away with me tonight (tonight)
You can fly away with me tonight
Baby, let me take you for a ride
Yeah, yeah, yeah, yeah, yeah (take you for a ride)
I'm levitating (whoo)

You can fly away with me tonight (tonight)
You can fly away with me tonight
Baby, let me take you for a ride
Yeah, yeah, yeah, yeah, yeah (let me take you for a ride)

I got you, moonlight, you're my starlight (you are my starlight)
I need you all night, come on, dance with me (come on, dance with me, baby)
I'm levitating
You, moonlight, you're my starlight (you're the moonlight)
I need you all night, come on, dance with me
I'm levitating
`),
  t("mRD0-GxqHVo", "Heat Waves", "Glass Animals", "3:56", "english", `
Last night, all I think about is you
Don't stop, baby, you can walk through
Don't wanna, but I think about you
You know that I'm never gonna lose

Road shimmer, wiggling the vision
Heat, heat waves, I'm swimming in a mirror
Road shimmer, wiggling the vision
Heat, heat waves, I'm swimmin' in a-

Sometimes all I think about is you
Late nights in the middle of June
Heat waves been faking me out
Can't make you happier now

Sometimes all I think about is you
Late nights in the middle of June
Heat waves been faking me out
Can't make you happier now

Usually, I put something on TV
So we never think about you and me
But today, I see our reflections clearly in Hollywood
Laying on the screen

You just need a better life than this
You need something I can never give
Fake water all across the road
It's gone now, the night has come, but

Sometimes all I think about is you
Late nights in the middle of June
Heat waves been faking me out
Can't make you happier now

You can't fight it, you can't breathe
You say something so loving, but
Now I gotta let you go
You'll be better off with someone new

I don't wanna be alone
You know it hurts me too
You look so broken when you cry
One more and then I say goodbye

Sometimes all I think about is you
Late nights in the middle of June
Heat waves been faking me out
Can't make you happier now

Sometimes all I think about is you
Late nights in the middle of June
Heat waves been faking me out
Can't make you happier now

I just wonder what you're dreaming of
When you sleep and smile so comfortable
I just wish that I could give you that
That look that's perfectly un-sad

Sometimes all I think about is you
Late nights in the middle of June
Heat waves been faking me out
Heat waves been faking me out

Sometimes all I think about is you
Late nights in the middle of June
Heat waves been faking me out
Can't make you happier now

Sometimes all I think about is you
Late nights in the middle of June
Heat waves been faking me out
Can't make you happier now

Road shimmer wiggling the vision
Heat, heat waves, I'm swimming in a mirror
Road shimmer wiggling the vision
Heat, heat waves, I'm swimming in a mirror
`),
  t("JGwWNGJdvx8", "Shape of You", "Ed Sheeran", "4:24", "english", `
The club isn't the best place to find a lover
So the bar is where I go (mm-mm)
Me and my friends at the table doing shots
Drinking fast, and then we talk slow (mm-mm)
You come over and start up a conversation with just me
And trust me, I'll give it a chance now (mm-mm)
Take my hand, stop, put "Van the Man" on the jukebox
And then we start to dance
And now I'm singing like

Girl, you know I want your love
Your love was handmade for somebody like me
Come on now, follow my lead
I may be crazy, don't mind me
Say, "Boy, let's not talk too much
Grab on my waist and put that body on me"
Come on now, follow my lead
Come, come on now, follow my lead
(Mm-mm)

I'm in love with the shape of you
We push and pull like a magnet do
Although my heart is falling too
I'm in love with your body
Last night you were in my room
And now my bed sheets smell like you
Every day discovering something brand new
Oh, I'm in love with your body

Oh I, oh I, oh I, oh I
Oh, I'm in love with your body
Oh I, oh I, oh I, oh I
Oh, I'm in love with your body
Oh I, oh I, oh I, oh I
Oh, I'm in love with your body
Every day discovering something brand new
I'm in love with the shape of you

One week in we let the story begin
We're going out on our first date (mm-mm)
But you and me are thrifty, so go all-you-can-eat
Fill up your bag, and I fill up a plate (mm-mm)

We talk for hours and hours about the sweet and the sour
And how your family is doing okay (mm-mm)
And leave and get in a taxi, then kiss in the back seat
Tell the driver make the radio play
And I'm singing like

Girl, you know I want your love
Your love was handmade for somebody like me
Come on now, follow my lead
I may be crazy, don't mind me
Say, "Boy, let's not talk too much
Grab on my waist and put that body on me"
Come on now, follow my lead
Come, come on now, follow my lead
(Mm-mm)

I'm in love with the shape of you
We push and pull like a magnet do
Although my heart is falling too
I'm in love with your body
Last night you were in my room
And now my bed sheets smell like you
Every day discovering something brand new
Oh, I'm in love with your body

Oh I, oh I, oh I, oh I
Oh, I'm in love with your body
Oh I, oh I, oh I, oh I
Oh, I'm in love with your body
Oh I, oh I, oh I, oh I
Oh, I'm in love with your body
Every day discovering something brand new
I'm in love with the shape of you

Come on, be my baby, come on
Come on, be my baby, come on
Come on, be my baby, come on
Come on, be my baby, come on
Come on, be my baby, come on
Come on, be my baby, come on
Come on, be my baby, come on
Come on, be my baby, come on

I'm in love with the shape of you
We push and pull like a magnet do
Although my heart is falling too
I'm in love with your body
Last night you were in my room
And now my bed sheets smell like you
Every day discovering something brand new
Oh, I'm in love with your body

Come on, be my baby, come on
Come on, be my baby, come on (I'm in love with your body)
Come on, be my baby, come on
Come on, be my baby, come on (oh, I'm in love with your body)
Come on, be my baby, come on
Come on, be my baby, come on (I'm in love with your body)
Every day discovering something brand new
I'm in love with the shape of you
`),
  t("nkRyAVQdqAA", "Let It Talk To Me", "Sean Paul x INNA", "2:35", "english", `
Let it talk to me (baby girl)
Just slow it down, let your body speak (speak)
I know that timin' is everythin' (got me weak)
How long I got is infinity (you see it?), Infinity

Let it talk to me
Just slow it down, let your body speak
I know that timin' is everythin' (everythin')
How long I got is infinity, infinity

You got the vibe and I'm feelin' you, girl
Missin' my flight 'cause you show me the world
Your body be talkin', I love what I heard
If this is the night, then just give me the word
Give me the word, show me a sign
Tell me you're ready and I'll make you mine
And what I'm sippin' on, this ain't no lies
Real talk, girl, when me lookin' at your eyes

I can see you over-analyse everythin' girl (ay)
'Cau you can't put your trust into everythin'
But it's a must 'cau your body keep flirtin'
Make the riddim does keep on workin'
Baby girl (do it), I'm hurtin'
'Cau your body does keep on twerkin'
But your eyes keep lookin' and lurkin'
I have got all the time in the world

Let it talk to me (set it)
Just slow it down, let your body speak (turn it up)
I know that timin' is everythin' (let's do this)
How long I got is infinity (sure), infinity

Let it talk, step, step
Baby girl don't you nuh worry, no fret
Let it talk, step, step
Look how long me and you fi connect
Let it talk, step, step (yeah)
Shake it up don't you worry, no fret
Let it talk, step, step (yeah)
Look how long me and you fi connect

Hold on tight
Baby girl 'cau me love when you brace it back
Tell the DJ turn it up max
Blast it up, we're not turnin' back
So long
I got this love to give you one time
And boy, you're movin' so fine
You come and loosin' my mind

Let it talk to me (ay)
Just slow it down, let your body speak (right away)
I know that timin' is everythin' (no play, no play)
How long I got is infinity (nuh, straight up, yeah), infinity

Let it talk, step, step (woo!)
Baby girl don't you nuh worry, no fret
Let it talk, step, step
Look how long me and you fi connect
Let it talk, step, step
Shake it up don't you worry, no fret
Let it talk, step, step
Look how long me and you fi connect
`),
  t("SZpiiixlHWY", "IS IT", "Tyla", "2:41", "english", `
Is it the fucks that I don't give?
Is it the men that I don't miss?
Is this song why we get along?
Or am I coming on a little strong?
Is it the way this dress unzips?
Is it the girls that I came with?
'Cause the more that you tell me "Don't"
It's the more that you turn me on

I can't leave, I can't leave
Leave you alone with your eyes on me, no
I can't leave, I can't leave
Dancing alone don't look right on me, yeah
I can't leave, I can't leave
Leave you alonе with your eyes on me, no
I can't lеave, I can't leave
Dancing alone don't look right on me, yeah

Is it wrong that I wanna get right
Wanna get right with you?
Is it wrong that I wanna get right
Wanna get right?

Is it the cup when it leaves my lips?
That got me thinking things like this (Like)
Like what it's like when you take me home
And what it's like when you take it off
Is it the idea that I like?
Or do I really wanna make you mine?
Or do we leave it all on the floor?
Either way I need a little more

I can't leave, I can't leave
Leave you alone with your eyes on me, no
I can't leave, I can't leave
Dancing alone don't look right on me, yeah (On me)
I can't leave, I can't leave
Leave you alone with your eyes on me, no (Yeah)
I can't leave, I can't leave
Dancing alone don't look right on me, yeah

Is it wrong that I wanna get right
Wanna get right with you?
Is it wrong that I wanna get right
Wanna get right with you?

Leave, I, I can't leave, no
Leave, I, I, leave, no

Is it wrong that I wanna get right
Wanna get right with you?
Is it wrong that I wanna get right
Wanna get right with you?
`),
];

const byId = new Map(TRACKS.map((track) => [track.id, track]));

function pick(ids: string[]): Track[] {
  return ids.flatMap((id) => {
    const track = byId.get(id);
    return track ? [track] : [];
  });
}

export function tracksIn(category: Category): Track[] {
  return TRACKS.filter((track) => track.category === category);
}

/** The home "Most Popular in Sri Lanka" chart: Sinhala hits, DJ mixes and rap interleaved. */
export const POPULAR_IN_SRI_LANKA: Track[] = pick([
  "ZL-RLA6YRDU",
  "gHwX3ujcVas",
  "w9NYD6vEUgs",
  "2euX0MvU-Wo",
  "SFUUnfn8_qI",
  "LhtMcJpTN_M",
  "iQod_uvewIM",
  "9pmjTLTL4sc",
  "2yGMZAgqrVM",
  "8z4_omUR7t4",
  "LFttJXxhgVk",
  "ArkDQvI_OPE",
]);

export const FEATURED_ARTIST = {
  name: "Smokio",
  tagline: "The sharpest pen in Sinhala rap — diss tracks, street anthems and hooks that stick.",
  tracks: TRACKS.filter((track) => track.artist.includes("Smokio")),
};

export type Playlist = {
  id: string;
  name: string;
  description: string;
  /** Index of the gradient token used for the cover, 1-5. */
  tone: 1 | 2 | 3 | 4 | 5;
  tracks: Track[];
};

export const PLAYLISTS: Playlist[] = [
  {
    id: "adare",
    name: "Adare Vibes",
    description: "Sinhala love songs for when the heart is full.",
    tone: 1,
    tracks: pick([
      "W-ZYJkNO_Bs", "V_V6jyJ9RZ0", "2yGMZAgqrVM", "H2w_5SI9Awg", "hoh0TQfBtrk",
      "kibBo8XC_KU", "UdSbbjyWJRA", "2euX0MvU-Wo",
    ]),
  },
  {
    id: "party",
    name: "Party Nonstop",
    description: "6/8 beats and DJ remixes to keep the floor moving.",
    tone: 2,
    tracks: tracksIn("sinhala-dj"),
  },
  {
    id: "street",
    name: "Street Bars",
    description: "The hardest Sinhala rap and hip-hop right now.",
    tone: 3,
    tracks: tracksIn("sinhala-rap"),
  },
  {
    id: "night-drive",
    name: "Late Night Drive",
    description: "Slow burners, Sinhala and English, for empty roads.",
    tone: 4,
    tracks: pick([
      "4NRXx6U8ABQ", "LhtMcJpTN_M", "mRD0-GxqHVo", "bnIgkFPGsu0", "H5v3kku4y6Q",
      "exOfeLnbfSM", "kTJczUoc26U", "ZL-RLA6YRDU",
    ]),
  },
  {
    id: "global",
    name: "Global Heat",
    description: "English songs trending around the world.",
    tone: 5,
    tracks: tracksIn("english"),
  },
];

export function searchCatalogue(query: string): Track[] {
  const words = query.toLowerCase().split(/\s+/).filter(Boolean);
  if (words.length === 0) return [];
  return TRACKS.filter((track) => {
    const label = CATEGORIES.find((c) => c.id === track.category)?.label ?? "";
    const haystack = `${track.title} ${track.artist} ${label}`.toLowerCase();
    return words.every((word) => haystack.includes(word));
  });
}

export function coverUrl(id: string, size: "small" | "large" = "small"): string {
  return `https://i.ytimg.com/vi/${id}/${size === "large" ? "hq720" : "mqdefault"}.jpg`;
}

export function formatDuration(seconds: number): string {
  if (!Number.isFinite(seconds) || seconds <= 0) return "–:––";
  const total = Math.floor(seconds);
  const h = Math.floor(total / 3600);
  const m = Math.floor((total % 3600) / 60);
  const s = String(total % 60).padStart(2, "0");
  return h > 0 ? `${h}:${String(m).padStart(2, "0")}:${s}` : `${m}:${s}`;
}