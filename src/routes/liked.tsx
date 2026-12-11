import { createFileRoute, Link } from "@tanstack/react-router";
import { Heart } from "lucide-react";
import { PlayAllButtons } from "@/components/Shelf";
import { TrackRow } from "@/components/TrackViews";
import { useFavorites } from "@/lib/favorites";

export const Route = createFileRoute("/liked")({
  head: () => ({
    meta: [
      { title: "Liked Songs — NAADA" },
      { name: "description", content: "Your favourite songs on NAADA, saved on this device." },
      { property: "og:title", content: "Liked Songs — NAADA" },
      { property: "og:description", content: "Your favourite songs on NAADA, saved on this device." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Liked,
});

function Liked() {
  const { liked } = useFavorites();
  return (
    <div className="mx-auto max-w-4xl">
      <header className="animate-rise flex flex-col gap-5 py-4 sm:flex-row sm:items-end">
        <div className="bg-brand shadow-glow grid size-32 shrink-0 place-items-center rounded-3xl sm:size-40">
          <Heart className="size-14 fill-current" />
        </div>
        <div className="min-w-0">
          <p className="text-primary-glow text-[11px] font-bold tracking-[0.22em] uppercase">Playlist</p>
          <h1 className="font-display mt-1 text-4xl font-extrabold sm:text-6xl">Liked Songs</h1>
          <p className="text-muted-foreground mt-2 text-sm">
            {liked.length === 1 ? "1 song" : `${liked.length} songs`} · saved on this device
          </p>
        </div>
      </header>

      {liked.length > 0 ? (
        <>
          <PlayAllButtons tracks={liked} className="my-6" />
          <div className="glass rounded-3xl p-2 sm:p-3">
            {liked.map((track, i) => (
              <TrackRow key={track.id} track={track} list={liked} rank={i + 1} />
            ))}
          </div>
        </>
      ) : (
        <div className="glass mt-8 rounded-3xl px-6 py-14 text-center">
          <p className="font-display text-xl font-bold">No liked songs yet</p>
          <p className="text-muted-foreground mx-auto mt-2 max-w-sm text-sm">
            Tap the heart on any song and it will be kept here, even after you close the app.
          </p>
          <Link
            to="/"
            className="bg-brand text-primary-foreground shadow-glow mt-6 inline-flex h-11 items-center rounded-full px-6 text-sm font-bold transition-transform hover:scale-105"
          >
            Find songs
          </Link>
        </div>
      )}
    </div>
  );
}
