import { useEffect, useRef, useState, type ReactNode } from "react";
import { Link, useLocation, useNavigate } from "@tanstack/react-router";
import { Heart, Home, Search, X } from "lucide-react";
import { useFavorites } from "@/lib/favorites";
import { PLAYLISTS } from "@/lib/tracks";
import { cn } from "@/lib/utils";
import { Logo } from "./Logo";
import { PlayerBar } from "./PlayerBar";

const NAV = [
  { to: "/", label: "Home", icon: Home },
  { to: "/search", label: "Search", icon: Search },
  { to: "/liked", label: "Liked Songs", icon: Heart },
] as const;

function SearchBox() {
  const navigate = useNavigate();
  const pathname = useLocation({ select: (location) => location.pathname });
  const urlQuery = useLocation({
    select: (location) => {
      const q = (location.search as Record<string, unknown>)["q"];
      return typeof q === "string" ? q : "";
    },
  });
  const onSearch = pathname === "/search";
  const [value, setValue] = useState(onSearch ? urlQuery : "");
  const typed = useRef(false);

  // Leaving the results page clears the box; arriving by a link shows that link's words.
  useEffect(() => {
    if (typed.current) return;
    setValue(onSearch ? urlQuery : "");
  }, [onSearch, urlQuery]);

  const go = (text: string) => {
    typed.current = false;
    const q = text.trim();
    void navigate({ to: "/search", search: q ? { q } : {}, replace: onSearch });
  };

  // Results follow the typing after a short pause.
  useEffect(() => {
    if (!typed.current) return;
    const q = value.trim();
    if (q.length === 1) return;
    const timer = window.setTimeout(() => go(value), 450);
    return () => window.clearTimeout(timer);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [value]);

  return (
    <form
      role="search"
      className="relative w-full max-w-2xl"
      onSubmit={(event) => {
        event.preventDefault();
        go(value);
      }}
    >
      <Search className="text-muted-foreground pointer-events-none absolute top-1/2 left-4 size-5 -translate-y-1/2" />
      <input
        type="search"
        name="q"
        value={value}
        onChange={(event) => {
          typed.current = true;
          setValue(event.target.value);
        }}
        placeholder="Search Sinhala songs, DJ remixes, rap, artists…"
        aria-label="Search songs and artists"
        autoComplete="off"
        enterKeyHint="search"
        className="glass placeholder:text-muted-foreground focus:ring-ring h-12 w-full rounded-full pr-12 pl-12 text-sm font-medium transition-shadow outline-hidden focus:ring-2 [&::-webkit-search-cancel-button]:hidden"
      />
      {value && (
        <button
          type="button"
          aria-label="Clear search"
          onClick={() => {
            setValue("");
            if (onSearch) go("");
          }}
          className="text-muted-foreground hover:text-foreground absolute top-1/2 right-2 grid size-9 -translate-y-1/2 cursor-pointer place-items-center rounded-full"
        >
          <X className="size-4" />
        </button>
      )}
    </form>
  );
}

function Sidebar() {
  const { liked } = useFavorites();
  return (
    <aside className="glass fixed inset-y-0 left-0 z-30 hidden w-64 flex-col gap-8 border-y-0 border-l-0 px-4 pt-6 pb-28 lg:flex">
      <Link to="/" aria-label="NAADA home" className="px-2">
        <Logo />
      </Link>
      <nav aria-label="Main" className="flex flex-col gap-1">
        {NAV.map(({ to, label, icon: Icon }) => (
          <Link
            key={to}
            to={to}
            activeOptions={{ exact: true, includeSearch: false }}
            className="text-muted-foreground hover:text-foreground hover:bg-accent/50 flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-semibold transition-colors"
            activeProps={{ className: "bg-accent/70 !text-foreground" }}
          >
            <Icon className="size-5" />
            <span>{label}</span>
            {to === "/liked" && liked.length > 0 && (
              <span className="bg-brand text-primary-foreground ml-auto rounded-full px-2 py-0.5 text-[11px] font-bold tabular-nums">
                {liked.length}
              </span>
            )}
          </Link>
        ))}
      </nav>
      <div className="min-h-0 flex-1 overflow-y-auto">
        <p className="text-muted-foreground px-3 text-[11px] font-bold tracking-[0.2em] uppercase">Mood playlists</p>
        <div className="mt-2 flex flex-col gap-1">
          {PLAYLISTS.map((playlist) => (
            <Link
              key={playlist.id}
              to="/playlist/$playlistId"
              params={{ playlistId: playlist.id }}
              className="text-muted-foreground hover:text-foreground hover:bg-accent/50 flex items-center gap-3 rounded-xl px-3 py-2 text-sm font-medium transition-colors"
              activeProps={{ className: "bg-accent/70 !text-foreground" }}
            >
              <span className={cn("size-7 shrink-0 rounded-md", `tone-${playlist.tone}`)} />
              <span className="truncate">{playlist.name}</span>
            </Link>
          ))}
        </div>
      </div>
    </aside>
  );
}

function MobileNav() {
  return (
    <nav
      aria-label="Main"
      className="glass fixed inset-x-0 bottom-0 z-40 grid grid-cols-3 border-x-0 border-b-0 pb-[env(safe-area-inset-bottom)] lg:hidden"
    >
      {NAV.map(({ to, label, icon: Icon }) => (
        <Link
          key={to}
          to={to}
          activeOptions={{ exact: true, includeSearch: false }}
          className="text-muted-foreground flex h-16 flex-col items-center justify-center gap-1 text-[11px] font-semibold transition-colors"
          activeProps={{ className: "!text-foreground [&>svg]:text-primary-glow" }}
        >
          <Icon className="size-5" />
          {label}
        </Link>
      ))}
    </nav>
  );
}

export function AppShell({ children }: { children: ReactNode }) {
  return (
    <div className="min-h-dvh lg:pl-64">
      <Sidebar />
      <header className="sticky top-0 z-20 flex items-center gap-3 px-4 py-3 backdrop-blur-xl sm:px-6 lg:px-10">
        <Link to="/" aria-label="NAADA home" className="shrink-0 lg:hidden">
          <Logo className="[&>span:last-child]:hidden sm:[&>span:last-child]:inline" />
        </Link>
        <SearchBox />
      </header>
      <main className="px-4 pt-2 pb-44 sm:px-6 lg:px-10 lg:pb-32">{children}</main>
      <PlayerBar />
      <MobileNav />
    </div>
  );
}
