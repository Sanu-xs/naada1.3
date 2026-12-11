<!-- LOVABLE:BEGIN -->
> [!IMPORTANT]
> This project is connected to [Lovable](https://lovable.dev). Avoid rewriting
> published git history — force pushing, or rebasing/amending/squashing commits
> that are already pushed — as it rewrites history on Lovable's side and the
> user will likely lose their project history.
>
> Commits you push to the connected branch sync back to Lovable and show up in
> the editor, so keep the branch in a working state.

## What Lovable manages

Rules outside this block are the project's own. Change the pieces below in
Lovable, not by hand. With the [Lovable MCP](https://mcp.lovable.dev)
connected, `send_message` asks Lovable to do it; otherwise ask the user to
use the editor.

- **Database.** Do not add or edit `supabase/migrations/` or `drizzle/`.
  Ask Lovable to change the schema.
- **Generated files.** Do not edit a file whose header says it is automatically
  generated.
- **AI gateway.** Keep model calls on Lovable's gateway, and keep
  `LOVABLE_API_KEY` out of browser code.
- **Connectors.** Lovable provides native connectors. `list_connectors` shows
  which are enabled; `add_connector` only returns the dashboard link. When a
  connector is enabled, calls go through the connector gateway and need
  `LOVABLE_API_KEY`. When Lovable does not provide one, users can bring their
  own key and store it in Secrets.
- **Secrets.** Lovable manages them. Do not put secret values in the repo.
<!-- LOVABLE:END -->

## Project rules

- Playback: every song is a YouTube video id played by one hidden YouTube IFrame player owned by `src/lib/player.tsx` (mounted once in `__root.tsx`). Why: one player keeps music running across page changes; never create a second player or an `<audio>` element.
- Queue order (next/previous, shuffle, repeat) lives in pure functions in `src/lib/queue.ts` with tests in `src/test/queue.test.ts`. Why: the player callbacks stay thin and the rules stay testable.
- Catalogue: featured songs, categories and mood playlists are data in `src/lib/tracks.ts`; cover art is derived from the video id with `coverUrl`. Why: no stored images to keep in sync.
- Search: `searchSongs` (`src/lib/youtube.functions.ts`) calls the YouTube Data API with the `YOUTUBE_API_KEY` secret and falls back to the built-in catalogue when the key is missing or the call fails. Why: the key must stay on the server and search must never show an error for a missing key.
- Liked songs and volume persist in `localStorage` (keys prefixed `naada:`), read only inside effects. Why: owner chose device storage; reading during render breaks hydration.
- The app is dark only: tokens live in `:root` in `src/styles.css`, there is no `.dark` block.
