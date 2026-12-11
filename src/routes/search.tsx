import { queryOptions, useSuspenseQuery } from "@tanstack/react-query";
import { createFileRoute, Link, type ErrorComponentProps } from "@tanstack/react-router";
import { TrackRow } from "@/components/TrackViews";
import { searchSongs } from "@/lib/youtube.functions";

const searchOptions = (q: string) =>
  queryOptions({
    queryKey: ["search", q],
    queryFn: () => (q ? searchSongs({ data: { q } }) : { tracks: [], live: false }),
    staleTime: 10 * 60 * 1000,
  });

const SUGGESTIONS = ["Smokio", "DJ nonstop", "Uvindu Ayshcharya", "Shan Putha", "Remix", "Tyla", "The Weeknd"];

export const Route = createFileRoute("/search")({
  validateSearch: (search: Record<string, unknown>): { q?: string } => {
    const q = search["q"];
    return typeof q === "string" && q.trim() ? { q: q.trim().slice(0, 100) } : {};
  },
  loaderDeps: ({ search }) => ({ q: search.q ?? "" }),
  loader: ({ context, deps }) => context.queryClient.ensureQueryData(searchOptions(deps.q)),
  head: () => ({
    meta: [
      { title: "Search songs and artists — NAADA" },
      { name: "description", content: "Search Sinhala songs, DJ remixes, rap tracks, artists and English songs on NAADA." },
      { property: "og:title", content: "Search songs and artists — NAADA" },
      { property: "og:description", content: "Find any Sinhala song, DJ remix, rap track or English song and play it instantly." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "robots", content: "noindex" },
    ],
  }),
  component: SearchPage,
  notFoundComponent: () => <p className="text-muted-foreground py-10 text-center">Nothing here.</p>,
  errorComponent: ({ reset }: ErrorComponentProps) => (
    <div className="glass mx-auto mt-10 max-w-md rounded-3xl px-6 py-12 text-center">
      <h1 className="font-display text-2xl font-bold">Search didn't load</h1>
      <p className="text-muted-foreground mt-2 text-sm">Check your connection and try again.</p>
      <button
        type="button"
        onClick={reset}
        className="bg-brand text-primary-foreground mt-6 inline-flex h-11 cursor-pointer items-center rounded-full px-6 text-sm font-bold"
      >
        Try again
      </button>
    </div>
  ),
});

function Suggestions() {
  return (
    <div className="flex flex-wrap gap-2">
      {SUGGESTIONS.map((word) => (
        <Link
          key={word}
          to="/search"
          search={{ q: word }}
          className="glass text-muted-foreground hover:text-foreground rounded-full px-4 py-2 text-sm font-bold transition-all hover:scale-105"
        >
          {word}
        </Link>
      ))}
    </div>
  );
}

function SearchPage() {
  const { q = "" } = Route.useSearch();
  const { data } = useSuspenseQuery(searchOptions(q));

  if (!q) {
    return (
      <div className="mx-auto max-w-4xl py-4">
        <h1 className="font-display text-3xl font-extrabold sm:text-5xl">Search</h1>
        <p className="text-muted-foreground mt-2 mb-6 text-sm">
          Type a song, artist, DJ remix or rap track in the bar above, or start with one of these.
        </p>
        <Suggestions />
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-4xl py-4">
      <p className="text-primary-glow text-[11px] font-bold tracking-[0.22em] uppercase">
        {data.live ? "Search results" : "From NAADA's featured songs"}
      </p>
      <h1 className="font-display mt-1 mb-6 text-3xl font-extrabold break-words sm:text-4xl">
        {data.tracks.length > 0 ? `Results for “${q}”` : `No songs found for “${q}”`}
      </h1>
      {data.tracks.length > 0 ? (
        <div className="glass animate-rise rounded-3xl p-2 sm:p-3">
          {data.tracks.map((track) => (
            <TrackRow key={track.id} track={track} list={data.tracks} />
          ))}
        </div>
      ) : (
        <>
          <p className="text-muted-foreground mb-6 text-sm">Check the spelling, or try one of these.</p>
          <Suggestions />
        </>
      )}
    </div>
  );
}
