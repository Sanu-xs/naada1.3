import { createFileRoute, Link, notFound, type ErrorComponentProps } from "@tanstack/react-router";
import { PlayAllButtons } from "@/components/Shelf";
import { TrackRow } from "@/components/TrackViews";
import { PLAYLISTS, coverUrl } from "@/lib/tracks";
import { cn } from "@/lib/utils";

export const Route = createFileRoute("/playlist/$playlistId")({
  loader: ({ params }) => {
    const playlist = PLAYLISTS.find((item) => item.id === params.playlistId);
    if (!playlist) throw notFound();
    return playlist;
  },
  head: ({ loaderData }) => {
    if (!loaderData) return { meta: [{ title: "Playlist — NAADA" }, { name: "robots", content: "noindex" }] };
    const title = `${loaderData.name} — NAADA playlist`;
    return {
      meta: [
        { title },
        { name: "description", content: loaderData.description },
        { property: "og:title", content: title },
        { property: "og:description", content: loaderData.description },
        { property: "og:type", content: "music.playlist" },
        { name: "twitter:card", content: "summary_large_image" },
      ],
    };
  },
  component: PlaylistPage,
  notFoundComponent: () => (
    <Message title="Playlist not found" text="This playlist doesn't exist or was removed." />
  ),
  errorComponent: ({ error }: ErrorComponentProps) => (
    <Message title="This playlist didn't load" text={error.message} />
  ),
});

function Message({ title, text }: { title: string; text: string }) {
  return (
    <div className="glass mx-auto mt-10 max-w-md rounded-3xl px-6 py-12 text-center">
      <h1 className="font-display text-2xl font-bold">{title}</h1>
      <p className="text-muted-foreground mt-2 text-sm">{text}</p>
      <Link
        to="/"
        className="bg-brand text-primary-foreground mt-6 inline-flex h-11 items-center rounded-full px-6 text-sm font-bold"
      >
        Back to home
      </Link>
    </div>
  );
}

function PlaylistPage() {
  const playlist = Route.useLoaderData();
  return (
    <div className="mx-auto max-w-4xl">
      <header className="animate-rise flex flex-col gap-5 py-4 sm:flex-row sm:items-end">
        <div
          className={cn(
            "shadow-glow relative size-32 shrink-0 overflow-hidden rounded-3xl sm:size-40",
            `tone-${playlist.tone}`,
          )}
        >
          <img
            src={coverUrl(playlist.tracks[0]?.id ?? "")}
            alt=""
            width={320}
            height={180}
            className="size-full object-cover opacity-60 mix-blend-luminosity"
          />
        </div>
        <div className="min-w-0">
          <p className="text-primary-glow text-[11px] font-bold tracking-[0.22em] uppercase">Mood playlist</p>
          <h1 className="font-display mt-1 text-4xl font-extrabold sm:text-6xl">{playlist.name}</h1>
          <p className="text-muted-foreground mt-2 text-sm">
            {playlist.description} · {playlist.tracks.length} songs
          </p>
        </div>
      </header>
      <PlayAllButtons tracks={playlist.tracks} className="my-6" />
      <div className="glass rounded-3xl p-2 sm:p-3">
        {playlist.tracks.map((track, i) => (
          <TrackRow key={track.id} track={track} list={playlist.tracks} rank={i + 1} />
        ))}
      </div>
    </div>
  );
}
