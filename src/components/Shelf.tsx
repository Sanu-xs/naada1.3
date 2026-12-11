import type { ReactNode } from "react";
import { Play, Shuffle } from "lucide-react";
import { usePlayer } from "@/lib/player";
import type { Track } from "@/lib/tracks";
import { cn } from "@/lib/utils";

export function SectionHeading({ title, eyebrow, action }: { title: string; eyebrow?: string; action?: ReactNode }) {
  return (
    <div className="mb-4 grid grid-cols-[minmax(0,1fr)_auto] items-end gap-3">
      <div className="min-w-0">
        {eyebrow && (
          <p className="text-primary-glow mb-1 text-[11px] font-bold tracking-[0.22em] uppercase">{eyebrow}</p>
        )}
        <h2 className="font-display text-xl font-bold sm:text-2xl">{title}</h2>
      </div>
      {action}
    </div>
  );
}

export function PlayAllButtons({ tracks, className }: { tracks: Track[]; className?: string }) {
  const player = usePlayer();
  const first = tracks[0];
  if (!first) return null;
  return (
    <div className={cn("flex flex-wrap items-center gap-3", className)}>
      <button
        type="button"
        onClick={() => player.play(first, tracks)}
        className="bg-brand text-primary-foreground shadow-glow focus-visible:ring-ring inline-flex h-12 cursor-pointer items-center gap-2 rounded-full px-6 text-sm font-bold transition-transform hover:scale-105 focus-visible:ring-3 focus-visible:outline-hidden active:scale-95"
      >
        <Play className="size-4 fill-current" /> Play all
      </button>
      <button
        type="button"
        onClick={() => {
          const pick = tracks[Math.floor(Math.random() * tracks.length)] ?? first;
          if (!player.shuffle) player.toggleShuffle();
          player.play(pick, tracks);
        }}
        className="glass hover:bg-accent/60 focus-visible:ring-ring inline-flex h-12 cursor-pointer items-center gap-2 rounded-full px-6 text-sm font-bold transition-all hover:scale-105 focus-visible:ring-3 focus-visible:outline-hidden active:scale-95"
      >
        <Shuffle className="size-4" /> Shuffle
      </button>
    </div>
  );
}
