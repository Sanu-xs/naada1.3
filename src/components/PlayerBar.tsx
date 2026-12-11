import { useEffect, useState } from "react";
import {
  ArrowLeft,
  Loader2,
  Pause,
  Play,
  Repeat,
  Repeat1,
  Shuffle,
  SkipBack,
  SkipForward,
  Volume1,
  Volume2,
  VolumeX,
} from "lucide-react";
import { usePlaybackProgress, usePlayer } from "@/lib/player";
import { coverUrl, formatDuration } from "@/lib/tracks";
import { cn } from "@/lib/utils";
import { DjVisualizer } from "./DjVisualizer";
import { LiveBg } from "./LiveBg";
import { Scrubber } from "./Scrubber";
import { LikeButton } from "./TrackViews";

const iconButton =
  "grid size-10 shrink-0 cursor-pointer place-items-center rounded-full text-muted-foreground transition-all hover:text-foreground hover:scale-110 active:scale-90 disabled:pointer-events-none disabled:opacity-40 focus-visible:outline-hidden focus-visible:ring-3 focus-visible:ring-ring";

function Transport({ large = false }: { large?: boolean }) {
  const player = usePlayer();
  const idle = !player.current;
  const RepeatIcon = player.repeat === "one" ? Repeat1 : Repeat;
  const repeatLabel =
    player.repeat === "off" ? "Repeat: off" : player.repeat === "all" ? "Repeat: all songs" : "Repeat: this song";
  return (
    <div className={cn("flex items-center justify-center", large ? "gap-5" : "gap-1")}>
      <button type="button" aria-label="Shuffle" aria-pressed={player.shuffle} onClick={player.toggleShuffle} className={cn(iconButton, player.shuffle && "text-primary-glow")}>
        <Shuffle className="size-[18px]" />
      </button>
      <button type="button" aria-label="Previous song" disabled={idle} onClick={player.previous} className={cn(iconButton, "text-foreground")}>
        <SkipBack className={cn("fill-current", large ? "size-7" : "size-5")} />
      </button>
      <PlayPause className={large ? "size-16" : "size-11"} iconClass={large ? "size-7" : "size-5"} />
      <button type="button" aria-label="Next song" disabled={idle} onClick={player.next} className={cn(iconButton, "text-foreground")}>
        <SkipForward className={cn("fill-current", large ? "size-7" : "size-5")} />
      </button>
      <button type="button" aria-label={repeatLabel} onClick={player.cycleRepeat} className={cn(iconButton, player.repeat !== "off" && "text-primary-glow")}>
        <RepeatIcon className="size-[18px]" />
      </button>
    </div>
  );
}

function PlayPause({ className, iconClass }: { className?: string; iconClass?: string }) {
  const player = usePlayer();
  return (
    <button
      type="button"
      aria-label={player.isPlaying ? "Pause" : "Play"}
      disabled={!player.current}
      onClick={(e) => { e.stopPropagation(); player.toggle(); }}
      className={cn("bg-brand text-primary-foreground shadow-glow grid shrink-0 cursor-pointer place-items-center rounded-full transition-transform hover:scale-105 active:scale-95 disabled:opacity-50", className)}
    >
      {player.isLoading && !player.isPlaying ? <Loader2 className={cn("animate-spin", iconClass)} /> : player.isPlaying ? <Pause className={cn("fill-current", iconClass)} /> : <Play className={cn("translate-x-px fill-current", iconClass)} />}
    </button>
  );
}

function SeekBar({ className }: { className?: string }) {
  const player = usePlayer();
  const { position, duration } = usePlaybackProgress();
  const [dragging, setDragging] = useState<number | null>(null);
  const shown = dragging ?? position;
  return (
    <div className={cn("flex items-center gap-2.5", className)}>
      <span className="text-muted-foreground w-10 text-right text-[11px] tabular-nums">
        {player.current ? formatDuration(Math.max(shown, 0.001)).replace("–:––", "0:00") : "0:00"}
      </span>
      <Scrubber label="Song position" value={shown} max={duration} disabled={!player.current || duration <= 0} onChange={setDragging} onCommit={(v) => { player.seek(v); setDragging(null); }} />
      <span className="text-muted-foreground w-10 text-[11px] tabular-nums">{formatDuration(duration)}</span>
    </div>
  );
}

function Volume({ className }: { className?: string }) {
  const player = usePlayer();
  const [beforeMute, setBeforeMute] = useState(80);
  const Icon = player.volume === 0 ? VolumeX : player.volume < 50 ? Volume1 : Volume2;
  return (
    <div className={cn("flex items-center gap-1", className)}>
      <button type="button" aria-label={player.volume === 0 ? "Unmute" : "Mute"} onClick={() => { if (player.volume === 0) player.setVolume(beforeMute || 80); else { setBeforeMute(player.volume); player.setVolume(0); } }} className={iconButton}>
        <Icon className="size-5" />
      </button>
      <Scrubber label="Volume" value={player.volume} max={100} onChange={player.setVolume} />
    </div>
  );
}export function PlayerBar() {
  const player = usePlayer();
  const [fullView, setFullView] = useState(false);
  const track = player.current;
  const { position, duration } = usePlaybackProgress();
  const percent = duration > 0 ? Math.min(100, (position / duration) * 100) : 0;

  useEffect(() => {
    if (track?.id) setFullView(true);
    else setFullView(false);
  }, [track?.id]);

  return (
    <>
      <section aria-label="Player" className="glass shadow-glow fixed inset-x-2 bottom-[calc(4.25rem+env(safe-area-inset-bottom))] z-40 rounded-2xl lg:inset-x-0 lg:bottom-0 lg:rounded-none lg:border-x-0 lg:border-b-0">
        <div className="bg-foreground/10 absolute inset-x-3 top-0 h-0.5 overflow-hidden rounded-full lg:hidden">
          <div className="bg-brand h-full transition-[width] duration-500 ease-linear" style={{ width: `${percent}%` }} />
        </div>
        <div className="grid grid-cols-[minmax(0,1fr)_auto] items-center gap-2 p-2 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.6fr)_minmax(0,1fr)] lg:gap-6 lg:px-5 lg:py-3">
          <div className="relative grid min-w-0 grid-cols-[auto_minmax(0,1fr)_auto] items-center gap-3">
            {track ? <img key={track.id} src={coverUrl(track.id)} alt="" className="bg-muted size-12 rounded-lg object-cover lg:size-14" /> : <div className="bg-muted size-12 rounded-lg lg:size-14" />}
            <div className="min-w-0">
              <p className="truncate text-sm font-bold">{track ? track.title : "Nothing playing yet"}</p>
              <p className="text-muted-foreground truncate text-xs">{track ? track.artist : "Pick a song to start listening"}</p>
            </div>
            {track && <button type="button" aria-label="Open Full Screen" onClick={() => setFullView(true)} className="absolute inset-0 cursor-pointer rounded-lg" />}
            {track && <LikeButton track={track} className="relative z-10 hidden sm:grid" />}
          </div>
          <div className="flex items-center gap-1 lg:hidden">
            {track && <LikeButton track={track} className="sm:hidden" />}
            <PlayPause className="size-10" iconClass="size-[18px]" />
            <button type="button" aria-label="Next" disabled={!track} onClick={player.next} className={cn(iconButton, "text-foreground")}><SkipForward className="size-5 fill-current" /></button>
          </div>
          <div className="hidden flex-col items-center gap-1.5 lg:flex">
            <Transport />
            <SeekBar className="w-full max-w-xl" />
          </div>
          <div className="hidden items-center justify-end gap-3 lg:flex">
            <Volume className="w-40" />
          </div>
        </div>
      </section>

      {fullView && track && (
        <div className="fixed inset-0 z-50 flex flex-col justify-between overflow-y-auto p-5 sm:p-8">
          <LiveBg cover={coverUrl(track.id, "large")} isPlaying={player.isPlaying} />

          <div className="mx-auto flex w-full max-w-5xl items-center justify-between">
            <button type="button" onClick={() => setFullView(false)} className="bg-foreground/10 hover:bg-foreground/15 flex cursor-pointer items-center gap-2 rounded-full px-4 py-2 text-xs font-semibold backdrop-blur-md transition">
              <ArrowLeft className="size-4" /> Back to Browse
            </button>
            <span className="text-xs font-bold tracking-widest uppercase opacity-70">NAADA DJ STUDIO</span>
            <LikeButton track={track} />
          </div>

          {/* Centered Circular DJ Equalizer & Song Info */}
          <div className="mx-auto my-auto flex w-full max-w-xl flex-col items-center py-6 text-center">
            <DjVisualizer cover={coverUrl(track.id, "large")} isPlaying={player.isPlaying} />
            <h1 className="mt-6 text-2xl font-bold drop-shadow sm:text-3xl">{track.title}</h1>
            <p className="text-muted-foreground mt-1.5 text-base">{track.artist}</p>
          </div>

          <div className="mx-auto flex w-full max-w-2xl flex-col gap-3 pb-2">
            <SeekBar />
            <div className="flex items-center justify-between gap-4">
              <div className="hidden w-32 sm:block" />
              <Transport large />
              <Volume className="hidden w-32 sm:flex" />
            </div>
          </div>
        </div>
      )}
    </>
  );
}