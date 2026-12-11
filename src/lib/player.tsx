import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useRef,
  useState,
  type ReactNode,
} from "react";
import { toast } from "sonner";
import { nextIndex, previousIndex, type RepeatMode } from "./queue";
import type { Track } from "./tracks";

type YTPlayer = {
  loadVideoById: (id: string) => void;
  playVideo: () => void;
  pauseVideo: () => void;
  stopVideo: () => void;
  seekTo: (seconds: number, allowSeekAhead: boolean) => void;
  setVolume: (volume: number) => void;
  getCurrentTime: () => number;
  getDuration: () => number;
  destroy: () => void;
};

type YTEvent = { data: number; target: YTPlayer };

type YTNamespace = {
  Player: new (
    element: HTMLElement,
    options: {
      width: number;
      height: number;
      playerVars: Record<string, string | number>;
      events: {
        onReady: (event: YTEvent) => void;
        onStateChange: (event: YTEvent) => void;
        onError: (event: YTEvent) => void;
      };
    },
  ) => YTPlayer;
};

declare global {
  interface Window {
    YT?: YTNamespace;
    onYouTubeIframeAPIReady?: () => void;
  }
}

const STATE = { ENDED: 0, PLAYING: 1, PAUSED: 2, BUFFERING: 3 } as const;
const VOLUME_KEY = "naada:volume";

type PlayerState = {
  queue: Track[];
  index: number;
  current: Track | null;
  isPlaying: boolean;
  isLoading: boolean;
  shuffle: boolean;
  repeat: RepeatMode;
  volume: number;
};

type PlayerActions = {
  /** Plays `track`; `list` becomes the queue so Next and Previous move through it. */
  play: (track: Track, list?: Track[]) => void;
  toggle: () => void;
  next: () => void;
  previous: () => void;
  seek: (seconds: number) => void;
  setVolume: (volume: number) => void;
  toggleShuffle: () => void;
  cycleRepeat: () => void;
};

type Progress = { position: number; duration: number };

const PlayerContext = createContext<(PlayerState & PlayerActions) | null>(null);
const ProgressContext = createContext<Progress>({ position: 0, duration: 0 });

export function PlayerProvider({ children }: { children: ReactNode }) {
  const mountRef = useRef<HTMLDivElement>(null);
  const playerRef = useRef<YTPlayer | null>(null);
  const readyRef = useRef(false);
  const failuresRef = useRef(0);

  const [queue, setQueue] = useState<Track[]>([]);
  const [index, setIndex] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [shuffle, setShuffle] = useState(false);
  const [repeat, setRepeat] = useState<RepeatMode>("off");
  const [volume, setVolumeState] = useState(80);
  const [progress, setProgress] = useState<Progress>({ position: 0, duration: 0 });

  // Player callbacks are registered once, so they read the latest state from this ref.
  const live = useRef({ queue, index, shuffle, repeat, volume, isPlaying });
  live.current = { queue, index, shuffle, repeat, volume, isPlaying };

  const start = useCallback((list: Track[], position: number) => {
    const track = list[position];
    if (!track) return;
    setQueue(list);
    setIndex(position);
    setProgress({ position: 0, duration: track.duration });
    setIsLoading(true);
    live.current = { ...live.current, queue: list, index: position };
    // Called straight from the tap so phones allow the sound to start.
    if (readyRef.current) playerRef.current?.loadVideoById(track.id);
  }, []);

  const advance = useCallback(
    (ended: boolean) => {
      const { queue: list, index: at, shuffle: sh, repeat: rp } = live.current;
      const target = nextIndex({ index: at, length: list.length, shuffle: sh, repeat: rp, ended });
      if (target === null) {
        setIsPlaying(false);
        setIsLoading(false);
        return;
      }
      start(list, target);
    },
    [start],
  );
  const advanceRef = useRef(advance);
  advanceRef.current = advance;

  useEffect(() => {
    const stored = Number(window.localStorage.getItem(VOLUME_KEY));
    if (Number.isFinite(stored) && stored > 0 && stored <= 100) {
      setVolumeState(stored);
      live.current.volume = stored;
    }

    let cancelled = false;
    const create = () => {
      if (cancelled || !mountRef.current || !window.YT || playerRef.current) return;
      // The API replaces this element with its iframe, so React must not own it.
      const host = document.createElement("div");
      mountRef.current.appendChild(host);
      playerRef.current = new window.YT.Player(host, {
        width: 200,
        height: 200,
        playerVars: { controls: 0, disablekb: 1, playsinline: 1, rel: 0, origin: window.location.origin },
        events: {
          onReady: (event) => {
            readyRef.current = true;
            event.target.setVolume(live.current.volume);
            const pending = live.current.queue[live.current.index];
            if (pending) event.target.loadVideoById(pending.id);
          },
          onStateChange: (event) => {
            if (event.data === STATE.PLAYING) {
              failuresRef.current = 0;
              setIsPlaying(true);
              setIsLoading(false);
            } else if (event.data === STATE.PAUSED) {
              setIsPlaying(false);
              setIsLoading(false);
            } else if (event.data === STATE.BUFFERING) {
              setIsLoading(true);
            } else if (event.data === STATE.ENDED) {
              advanceRef.current(true);
            }
          },
          onError: () => {
            failuresRef.current += 1;
            const { queue: list, index: at } = live.current;
            const title = list[at]?.title ?? "This song";
            if (list.length > 1 && failuresRef.current <= Math.min(list.length, 5)) {
              toast(`${title} can't be played here. Skipping to the next song.`);
              advanceRef.current(false);
            } else {
              toast.error(`${title} can't be played here.`);
              setIsPlaying(false);
              setIsLoading(false);
            }
          },
        },
      });
    };

    if (window.YT?.Player) {
      create();
    } else {
      const earlier = window.onYouTubeIframeAPIReady;
      window.onYouTubeIframeAPIReady = () => {
        earlier?.();
        create();
      };
      if (!document.querySelector("script[data-naada-yt]")) {
        const script = document.createElement("script");
        script.src = "https://www.youtube.com/iframe_api";
        script.async = true;
        script.dataset["naadaYt"] = "true";
        document.head.appendChild(script);
      }
    }

    return () => {
      cancelled = true;
      readyRef.current = false;
      playerRef.current?.destroy();
      playerRef.current = null;
    };
  }, []);

  useEffect(() => {
    if (!isPlaying) return;
    const tick = () => {
      const player = playerRef.current;
      if (!player) return;
      const duration = player.getDuration();
      setProgress((previous) => ({
        position: player.getCurrentTime(),
        duration: duration > 0 ? duration : previous.duration,
      }));
    };
    tick();
    const timer = window.setInterval(tick, 500);
    return () => window.clearInterval(timer);
  }, [isPlaying, index, queue]);

  const actions = useMemo<PlayerActions>(
    () => ({
      play: (track, list) => {
        const source = list && list.length > 0 ? list : [track];
        const position = source.findIndex((item) => item.id === track.id);
        if (position >= 0) start(source, position);
        else start([track, ...source], 0);
      },
      toggle: () => {
        const player = playerRef.current;
        if (!player || !readyRef.current) return;
        if (live.current.isPlaying) player.pauseVideo();
        else player.playVideo();
      },
      next: () => advance(false),
      previous: () => {
        const player = playerRef.current;
        const { queue: list, index: at } = live.current;
        if (player && readyRef.current && player.getCurrentTime() > 3) {
          player.seekTo(0, true);
          setProgress((p) => ({ ...p, position: 0 }));
          return;
        }
        start(list, previousIndex(at, list.length));
      },
      seek: (seconds) => {
        if (!readyRef.current) return;
        playerRef.current?.seekTo(seconds, true);
        setProgress((p) => ({ ...p, position: seconds }));
      },
      setVolume: (value) => {
        const clamped = Math.max(0, Math.min(100, Math.round(value)));
        setVolumeState(clamped);
        if (readyRef.current) playerRef.current?.setVolume(clamped);
        try {
          window.localStorage.setItem(VOLUME_KEY, String(clamped));
        } catch {
          // Volume just won't be remembered.
        }
      },
      toggleShuffle: () => setShuffle((value) => !value),
      cycleRepeat: () =>
        setRepeat((mode) => (mode === "off" ? "all" : mode === "all" ? "one" : "off")),
    }),
    [advance, start],
  );

  const value = useMemo(
    () => ({
      queue,
      index,
      current: queue[index] ?? null,
      isPlaying,
      isLoading,
      shuffle,
      repeat,
      volume,
      ...actions,
    }),
    [queue, index, isPlaying, isLoading, shuffle, repeat, volume, actions],
  );

  return (
    <PlayerContext.Provider value={value}>
      <ProgressContext.Provider value={progress}>
        {children}
        {/* The sound source: kept rendered but out of sight. */}
        <div
          ref={mountRef}
          aria-hidden="true"
          className="pointer-events-none fixed bottom-0 left-0 -z-10 size-[200px] overflow-hidden opacity-0"
        />
      </ProgressContext.Provider>
    </PlayerContext.Provider>
  );
}

export function usePlayer() {
  const value = useContext(PlayerContext);
  if (!value) throw new Error("usePlayer must be used inside PlayerProvider");
  return value;
}

/** Changes twice a second while playing; keep it out of lists so they don't re-render. */
export function usePlaybackProgress(): Progress {
  return useContext(ProgressContext);
}
