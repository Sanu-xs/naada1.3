import { Heart, Pause, Play } from "lucide-react";
import { useFavorites } from "@/lib/favorites";
import { usePlayer } from "@/lib/player";
import { coverUrl, formatDuration, type Track } from "@/lib/tracks";
import { cn } from "@/lib/utils";

export function Equalizer({ className }: { className?: string }) {
  return (
    <span className={cn("flex h-4 items-end gap-[3px]", className)} aria-hidden="true">
      <span className="eq-bar" />
      <span className="eq-bar [animation-delay:-0.3s]" />
      <span className="eq-bar [animation-delay:-0.6s]" />
    </span>
  );
}

export function LikeButton({ track, className }: { track: Track; className?: string }) {
  const { isLiked, toggle } = useFavorites();
  const liked = isLiked(track.id);
  return (
    <button
      type="button"
      aria-pressed={liked}
      aria-label={liked ? `Remove ${track.title} from Liked Songs` : `Add ${track.title} to Liked Songs`}
      onClick={(event) => {
        event.stopPropagation();
        toggle(track);
      }}
      className={cn(
        "text-muted-foreground hover:text-foreground focus-visible:ring-ring grid size-9 shrink-0 cursor-pointer place-items-center rounded-full transition-all hover:scale-110 focus-visible:ring-3 focus-visible:outline-hidden active:scale-90",
        liked && "text-primary-glow hover:text-primary-glow",
        className,
      )}
    >
      <Heart className={cn("size-[18px] transition-all", liked && "fill-current")} />
    </button>
  );
}

function useTrackState(track: Track) {
  const player = usePlayer();
  const isCurrent = player.current?.id === track.id;
  return { player, isCurrent, isPlaying: isCurrent && player.isPlaying };
}

/** Square cover card for grids and horizontal shelves. */
export function TrackCard({ track, list, className }: { track: Track; list: Track[]; className?: string }) {
  const { player, isCurrent, isPlaying } = useTrackState(track);
  return (
    <div
      className={cn(
        "group glass hover:bg-accent/60 relative rounded-2xl p-3 transition-all duration-300 hover:-translate-y-1",
        isCurrent && "ring-primary/70 ring-1",
        className,
      )}
    >
      <div className="relative aspect-square overflow-hidden rounded-xl">
        <img
          src={coverUrl(track.id)}
          alt=""
          loading="lazy"
          decoding="async"
          width={320}
          height={320}
          className="bg-muted size-full object-cover transition-transform duration-500 group-hover:scale-110"
        />
        <div className="from-background/70 absolute inset-0 bg-linear-to-t to-transparent" />
        <span className="bg-background/70 absolute top-2 left-2 rounded-full px-2 py-0.5 text-[11px] font-semibold tabular-nums backdrop-blur-sm">
          {formatDuration(track.duration)}
        </span>
        <button
          type="button"
          aria-label={isPlaying ? `Pause ${track.title}` : `Play ${track.title}`}
          onClick={() => (isCurrent ? player.toggle() : player.play(track, list))}
          className="focus-visible:ring-ring absolute inset-0 cursor-pointer rounded-xl focus-visible:ring-3 focus-visible:outline-hidden"
        >
          <span
            className={cn(
              "bg-brand text-primary-foreground shadow-glow absolute right-2.5 bottom-2.5 grid size-11 place-items-center rounded-full transition-all duration-300",
              isCurrent
                ? "translate-y-0 opacity-100"
                : "translate-y-2 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 group-focus-within:translate-y-0 group-focus-within:opacity-100 [@media(hover:none)]:translate-y-0 [@media(hover:none)]:opacity-100",
            )}
          >
            {isPlaying ? <Pause className="size-5 fill-current" /> : <Play className="size-5 translate-x-px fill-current" />}
          </span>
        </button>
      </div>
      <div className="mt-3 grid grid-cols-[minmax(0,1fr)_auto] items-center gap-1">
        <div className="min-w-0">
          <p className={cn("truncate text-sm font-bold", isCurrent && "text-primary-glow")}>{track.title}</p>
          <p className="text-muted-foreground truncate text-xs">{track.artist}</p>
        </div>
        <LikeButton track={track} className="-mr-1.5" />
      </div>
    </div>
  );
}

/** One line in a song list. */
export function TrackRow({ track, list, rank }: { track: Track; list: Track[]; rank?: number }) {
  const { player, isCurrent, isPlaying } = useTrackState(track);
  return (
    <div
      className={cn(
        "group hover:bg-accent/50 relative grid grid-cols-[auto_minmax(0,1fr)_auto] items-center gap-3 rounded-xl p-2 transition-colors",
        isCurrent && "bg-accent/60",
      )}
    >
      <button
        type="button"
        aria-label={isPlaying ? `Pause ${track.title}` : `Play ${track.title}`}
        onClick={() => (isCurrent ? player.toggle() : player.play(track, list))}
        className="focus-visible:ring-ring absolute inset-0 cursor-pointer rounded-xl focus-visible:ring-3 focus-visible:outline-hidden"
      />
      <div className="pointer-events-none flex items-center gap-3">
        {rank !== undefined && (
          <span className="text-muted-foreground font-display w-6 text-center text-sm font-bold tabular-nums">
            {rank}
          </span>
        )}
        <div className="relative size-12 shrink-0 overflow-hidden rounded-lg">
          <img
            src={coverUrl(track.id)}
            alt=""
            loading="lazy"
            decoding="async"
            width={96}
            height={96}
            className="bg-muted size-full object-cover"
          />
          <span
            className={cn(
              "bg-background/60 absolute inset-0 grid place-items-center transition-opacity",
              isCurrent ? "opacity-100" : "opacity-0 group-hover:opacity-100",
            )}
          >
            {isPlaying ? <Equalizer /> : <Play className="size-4 fill-current" />}
          </span>
        </div>
      </div>
      <div className="pointer-events-none min-w-0">
        <p className={cn("truncate text-sm font-bold", isCurrent && "text-primary-glow")}>{track.title}</p>
        <p className="text-muted-foreground truncate text-xs">{track.artist}</p>
      </div>
      <div className="relative flex items-center gap-1">
        <span className="text-muted-foreground pointer-events-none text-xs tabular-nums">
          {formatDuration(track.duration)}
        </span>
        <LikeButton track={track} />
      </div>
    </div>
  );
}
