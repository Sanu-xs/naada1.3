import { createFileRoute, Link } from "@tanstack/react-router";
import { Play } from "lucide-react";
import { PlayAllButtons, SectionHeading } from "@/components/Shelf";
import { TrackCard, TrackRow } from "@/components/TrackViews";
import { usePlayer } from "@/lib/player";
import {
  CATEGORIES,
  FEATURED_ARTIST,
  PLAYLISTS,
  POPULAR_IN_SRI_LANKA,
  coverUrl,
  isCategory,
  tracksIn,
  type Track,
} from "@/lib/tracks";
import { cn } from "@/lib/utils";

// The home route ships no og:image, so serve-time hosting can inject the
// project's social preview (explicit og:image or latest screenshot).
export const Route = createFileRoute("/")({
  validateSearch: (search: Record<string, unknown>): { cat?: string } => {
    const cat = search["cat"];
    return typeof cat === "string" && cat ? { cat } : {};
  },
  head: () => ({
    meta: [
      { title: "NAADA — Sinhala hits, DJ remixes, rap and trending English songs" },
      {
        name: "description",
        content:
          "Listen to the most popular songs in Sri Lanka: Sinhala hits, DJ nonstop mixes, Sinhala rap and trending English tracks, free on NAADA.",
      },
      { property: "og:title", content: "NAADA — the sound of Sri Lanka, turned up" },
      {
        property: "og:description",
        content: "Sinhala hits, DJ nonstop mixes, Sinhala rap and trending English songs in one player.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
});

const pill =
  "shrink-0 rounded-full px-4 py-2 text-sm font-bold transition-all hover:scale-105 active:scale-95 focus-visible:outline-hidden focus-visible:ring-3 focus-visible:ring-ring";

function Shelf({ title, tracks }: { title: string; tracks: Track[] }) {
  return (
    <section>
      <SectionHeading title={title} />
      <div className="no-scrollbar -mx-4 flex snap-x gap-3 overflow-x-auto px-4 pb-2 sm:-mx-6 sm:px-6 lg:-mx-10 lg:px-10">
        {tracks.map((track) => (
          <TrackCard key={track.id} track={track} list={tracks} className="w-40 shrink-0 snap-start sm:w-44" />
        ))}
      </div>
    </section>
  );
}

function Hero() {
  const player = usePlayer();
  const top = POPULAR_IN_SRI_LANKA[0];
  if (!top) return null;
  return (
    <section className="shadow-glow relative isolate overflow-hidden rounded-3xl">
      <img
        src={coverUrl(top.id, "large")}
        alt=""
        fetchPriority="high"
        width={1280}
        height={720}
        className="absolute inset-0 -z-20 size-full object-cover"
      />
      <div className="from-background via-background/85 absolute inset-0 -z-10 bg-linear-to-r to-transparent" />
      <div className="from-background/80 absolute inset-0 -z-10 bg-linear-to-t to-transparent" />
      <div className="animate-rise max-w-xl px-6 py-10 sm:px-10 sm:py-14">
        <p className="text-primary-glow text-[11px] font-bold tracking-[0.22em] uppercase">#1 in Sri Lanka right now</p>
        <h1 className="font-display mt-3 text-4xl leading-[1.05] font-extrabold sm:text-6xl">
          The sound of <span className="text-brand">Sri Lanka</span>, turned up.
        </h1>
        <p className="text-muted-foreground mt-4 text-sm sm:text-base">
          Sinhala hits, 6/8 DJ nonstops, street rap and the English songs everyone is playing.
        </p>
        <div className="mt-7 flex flex-wrap items-center gap-3">
          <button
            type="button"
            onClick={() => player.play(top, POPULAR_IN_SRI_LANKA)}
            className="bg-brand text-primary-foreground shadow-glow focus-visible:ring-ring inline-flex h-12 cursor-pointer items-center gap-2 rounded-full px-6 text-sm font-bold transition-transform hover:scale-105 focus-visible:ring-3 focus-visible:outline-hidden active:scale-95"
          >
            <Play className="size-4 fill-current" /> Play {top.title}
          </button>
          <span className="text-muted-foreground text-sm font-semibold">{top.artist}</span>
        </div>
      </div>
    </section>
  );
}

function Index() {
  const { cat } = Route.useSearch();
  const active = isCategory(cat) ? cat : null;
  const activeLabel = CATEGORIES.find((c) => c.id === active)?.label;
  const filtered = active ? tracksIn(active) : [];

  return (
    <div className="mx-auto flex max-w-7xl flex-col gap-10">
      <Hero />

      <nav aria-label="Categories" className="no-scrollbar -mx-4 flex gap-2 overflow-x-auto px-4 sm:mx-0 sm:px-0">
        <Link
          to="/"
          search={{}}
          resetScroll={false}
          className={cn(pill, active === null ? "bg-brand text-primary-foreground shadow-glow" : "glass text-muted-foreground hover:text-foreground")}
        >
          All
        </Link>
        {CATEGORIES.map((category) => (
          <Link
            key={category.id}
            to="/"
            search={{ cat: category.id }}
            resetScroll={false}
            className={cn(
              pill,
              active === category.id ? "bg-brand text-primary-foreground shadow-glow" : "glass text-muted-foreground hover:text-foreground",
            )}
          >
            {category.label}
          </Link>
        ))}
      </nav>

      {active ? (
        <section>
          <SectionHeading
            eyebrow={active === "english" ? "Trending worldwide" : "Most Popular in Sri Lanka"}
            title={activeLabel ?? ""}
            action={<PlayAllButtons tracks={filtered} className="hidden sm:flex" />}
          />
          <PlayAllButtons tracks={filtered} className="mb-4 sm:hidden" />
          <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 md:grid-cols-4 xl:grid-cols-6">
            {filtered.map((track) => (
              <TrackCard key={track.id} track={track} list={filtered} />
            ))}
          </div>
        </section>
      ) : (
        <section>
          <SectionHeading eyebrow="Sinhala hits · DJ mixes · Rap" title="Most Popular in Sri Lanka" />
          <div className="glass grid gap-x-4 rounded-3xl p-2 sm:p-3 md:grid-cols-2">
            {POPULAR_IN_SRI_LANKA.map((track, i) => (
              <TrackRow key={track.id} track={track} list={POPULAR_IN_SRI_LANKA} rank={i + 1} />
            ))}
          </div>
        </section>
      )}

      <section className="glass shadow-glow relative isolate grid overflow-hidden rounded-3xl md:grid-cols-[minmax(0,2fr)_minmax(0,3fr)]">
        <div className="relative min-h-56">
          <img
            src={coverUrl(FEATURED_ARTIST.tracks[0]?.id ?? "", "large")}
            alt={`${FEATURED_ARTIST.name} in a music video`}
            loading="lazy"
            decoding="async"
            width={1280}
            height={720}
            className="absolute inset-0 size-full object-cover"
          />
          <div className="from-background/90 absolute inset-0 bg-linear-to-t to-transparent md:bg-linear-to-l" />
          <div className="absolute inset-x-0 bottom-0 p-6">
            <p className="text-primary-glow text-[11px] font-bold tracking-[0.22em] uppercase">Featured artist</p>
            <h2 className="font-display mt-1 text-4xl font-extrabold sm:text-5xl">{FEATURED_ARTIST.name}</h2>
          </div>
        </div>
        <div className="p-4 sm:p-6">
          <p className="text-muted-foreground mb-4 text-sm">{FEATURED_ARTIST.tagline}</p>
          <PlayAllButtons tracks={FEATURED_ARTIST.tracks} className="mb-3" />
          {FEATURED_ARTIST.tracks.map((track) => (
            <TrackRow key={track.id} track={track} list={FEATURED_ARTIST.tracks} />
          ))}
        </div>
      </section>

      <section>
        <SectionHeading eyebrow="Curated for you" title="Mood playlists" />
        <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-5">
          {PLAYLISTS.map((playlist) => (
            <Link
              key={playlist.id}
              to="/playlist/$playlistId"
              params={{ playlistId: playlist.id }}
              className={cn(
                "group shadow-glow focus-visible:ring-ring relative flex aspect-[4/5] flex-col justify-end overflow-hidden rounded-2xl p-4 transition-transform duration-300 hover:-translate-y-1 focus-visible:ring-3 focus-visible:outline-hidden",
                `tone-${playlist.tone}`,
              )}
            >
              <img
                src={coverUrl(playlist.tracks[0]?.id ?? "")}
                alt=""
                loading="lazy"
                decoding="async"
                width={320}
                height={180}
                className="absolute -top-2 -right-6 size-28 rotate-12 rounded-xl object-cover opacity-80 shadow-xl transition-transform duration-500 group-hover:rotate-6 group-hover:scale-110"
              />
              <div className="from-background/70 absolute inset-0 bg-linear-to-t to-transparent" />
              <div className="relative">
                <p className="font-display text-lg leading-tight font-bold">{playlist.name}</p>
                <p className="text-foreground/80 mt-1 line-clamp-2 text-xs">{playlist.description}</p>
                <p className="text-foreground/70 mt-2 text-[11px] font-bold">{playlist.tracks.length} songs</p>
              </div>
            </Link>
          ))}
        </div>
      </section>

      {!active &&
        CATEGORIES.map((category) => (
          <Shelf key={category.id} title={category.label} tracks={tracksIn(category.id)} />
        ))}
    </div>
  );
}
