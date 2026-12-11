import { useEffect, useState } from "react";
import { SlidersHorizontal } from "lucide-react";
import { cn } from "@/lib/utils";

export type EqStyle = "bars" | "ring" | "orbit";
export type EqTheme = "purple" | "cyan" | "gold" | "rainbow";

export interface EqSettings {
  style: EqStyle;
  theme: EqTheme;
  intensity: number;
}

const DEFAULT_SETTINGS: EqSettings = {
  style: "bars",
  theme: "purple",
  intensity: 1.2,
};

const THEMES: Record<EqTheme, { label: string; primary: string; secondary: string; glow: string }> = {
  purple: {
    label: "Neon Purple",
    primary: "#a855f7",
    secondary: "#ec4899",
    glow: "rgba(168, 85, 247, 0.65)",
  },
  cyan: {
    label: "Cyber Cyan",
    primary: "#06b6d4",
    secondary: "#3b82f6",
    glow: "rgba(6, 182, 212, 0.65)",
  },
  gold: {
    label: "Gold Fire",
    primary: "#f59e0b",
    secondary: "#ef4444",
    glow: "rgba(245, 158, 11, 0.65)",
  },
  rainbow: {
    label: "DJ Rainbow",
    primary: "#10b981",
    secondary: "#8b5cf6",
    glow: "rgba(236, 72, 153, 0.65)",
  },
};

export function DjVisualizer({
  cover,
  isPlaying,
}: {
  cover: string;
  isPlaying: boolean;
}) {
  const [settings, setSettings] = useState<EqSettings>(() => {
    try {
      const saved = localStorage.getItem("naada_eq_settings");
      return saved ? { ...DEFAULT_SETTINGS, ...JSON.parse(saved) } : DEFAULT_SETTINGS;
    } catch {
      return DEFAULT_SETTINGS;
    }
  });

  const [showControls, setShowControls] = useState(false);
  const [tick, setTick] = useState(0);

  useEffect(() => {
    localStorage.setItem("naada_eq_settings", JSON.stringify(settings));
  }, [settings]);

  useEffect(() => {
    if (!isPlaying) return;
    const id = setInterval(() => {
      setTick((t) => t + 1);
    }, 90);
    return () => clearInterval(id);
  }, [isPlaying]);

  const theme = THEMES[settings.theme];
  const barCount = 48;

  return (
    <div className="flex flex-col items-center gap-4">
      <div className="relative flex size-64 items-center justify-center sm:size-72">
        <div
          className={cn(
            "absolute inset-6 rounded-full blur-2xl transition-all duration-300",
            isPlaying ? "scale-110 opacity-80" : "scale-95 opacity-30"
          )}
          style={{ background: `radial-gradient(circle, ${theme.primary}, ${theme.secondary})` }}
        />

        {settings.style === "bars" && (
          <svg viewBox="0 0 260 260" className="absolute inset-0 size-full -rotate-90">
            {Array.from({ length: barCount }).map((_, i) => {
              const angle = (i / barCount) * 360;
              const wave = isPlaying
                ? Math.abs(Math.sin(tick * 0.35 + i * 0.45) * Math.cos(tick * 0.2 - i * 0.2))
                : 0.08;
              const barHeight = Math.max(4, wave * 34 * settings.intensity);
              const hue = settings.theme === "rainbow" ? (i * (360 / barCount) + tick * 8) % 360 : null;
              const strokeColor = hue !== null ? `hsl(${hue}, 90%, 60%)` : i % 2 === 0 ? theme.primary : theme.secondary;

              return (
                <line
                  key={i}
                  x1="130"
                  y1="36"
                  x2="130"
                  y2={36 - barHeight}
                  stroke={strokeColor}
                  strokeWidth="3.2"
                  strokeLinecap="round"
                  transform={`rotate(${angle} 130 130)`}
                  className="transition-all duration-100"
                />
              );
            })}
          </svg>
        )}

        {settings.style === "ring" && (
          <>
            <div
              className="absolute inset-4 rounded-full border-2 transition-transform duration-150"
              style={{
                borderColor: theme.primary,
                boxShadow: `0 0 25px ${theme.glow}`,
                transform: isPlaying
                  ? `scale(${1 + Math.abs(Math.sin(tick * 0.3)) * 0.08 * settings.intensity})`
                  : "scale(0.98)",
              }}
            />
            <div
              className="absolute inset-8 rounded-full border-2 border-dashed transition-transform duration-200"
              style={{
                borderColor: theme.secondary,
                transform: `rotate(${tick * 4}deg) scale(${
                  isPlaying ? 1 + Math.abs(Math.cos(tick * 0.25)) * 0.06 * settings.intensity : 0.98
                })`,
              }}
            />
          </>
        )}

        {settings.style === "orbit" && (
          <div
            className="absolute inset-3 rounded-full border-4 border-transparent"
            style={{
              borderTopColor: theme.primary,
              borderBottomColor: theme.secondary,
              boxShadow: `0 0 20px ${theme.glow}`,
              transform: `rotate(${tick * (6 * settings.intensity)}deg)`,
            }}
          />
        )}

        <div
          className="relative z-10 size-44 overflow-hidden rounded-full border-4 border-black/60 shadow-2xl sm:size-48"
          style={{
            transform: isPlaying ? `rotate(${(tick * 2) % 360}deg)` : undefined,
            boxShadow: `0 0 30px ${theme.glow}`,
          }}
        >
          <img src={cover} alt="" className="size-full object-cover" />
          <div className="bg-background/90 border-foreground/20 absolute top-1/2 left-1/2 size-6 -translate-x-1/2 -translate-y-1/2 rounded-full border-2" />
        </div>
      </div>

      <button
        type="button"
        onClick={() => setShowControls((v) => !v)}
        className="bg-foreground/10 hover:bg-foreground/15 text-foreground flex cursor-pointer items-center gap-1.5 rounded-full px-3.5 py-1.5 text-xs font-medium transition"
      >
        <SlidersHorizontal className="size-3.5" />
        {showControls ? "Hide DJ Customizer" : "Customize Equalizer"}
      </button>

      {showControls && (
        <div className="bg-background/80 border-border w-full max-w-sm space-y-3 rounded-2xl border p-3.5 text-xs backdrop-blur-md">
          <div className="space-y-1.5">
            <p className="text-muted-foreground font-semibold">Equalizer Style</p>
            <div className="grid grid-cols-3 gap-1.5">
              {(["bars", "ring", "orbit"] as EqStyle[]).map((st) => (
                <button
                  key={st}
                  type="button"
                  onClick={() => setSettings((s) => ({ ...s, style: st }))}
                  className={cn(
                    "cursor-pointer rounded-lg py-1.5 font-medium capitalize transition",
                    settings.style === st
                      ? "bg-primary text-primary-foreground"
                      : "bg-foreground/5 text-muted-foreground hover:text-foreground"
                  )}
                >
                  {st === "bars" ? "DJ Bars" : st === "ring" ? "Pulse Ring" : "Turntable"}
                </button>
              ))}
            </div>
          </div>

          <div className="space-y-1.5">
            <p className="text-muted-foreground font-semibold">Neon Color</p>
            <div className="grid grid-cols-2 gap-1.5">
              {(Object.keys(THEMES) as EqTheme[]).map((th) => (
                <button
                  key={th}
                  type="button"
                  onClick={() => setSettings((s) => ({ ...s, theme: th }))}
                  className={cn(
                    "flex cursor-pointer items-center gap-2 rounded-lg px-2.5 py-1.5 font-medium transition",
                    settings.theme === th
                      ? "bg-foreground/15 text-foreground ring-primary ring-1"
                      : "bg-foreground/5 text-muted-foreground hover:text-foreground"
                  )}
                >
                  <span
                    className="size-3 rounded-full"
                    style={{ background: THEMES[th].primary }}
                  />
                  {THEMES[th].label}
                </button>
              ))}
            </div>
          </div>

          <div className="space-y-1">
            <div className="flex justify-between">
              <span className="text-muted-foreground font-semibold">Beat Bounce</span>
              <span className="tabular-nums">{Math.round(settings.intensity * 100)}%</span>
            </div>
            <input
              type="range"
              min="0.5"
              max="2.0"
              step="0.1"
              value={settings.intensity}
              onChange={(e) =>
                setSettings((s) => ({ ...s, intensity: parseFloat(e.target.value) }))
              }
              className="accent-primary w-full cursor-pointer"
            />
          </div>
        </div>
      )}
    </div>
  );
}
