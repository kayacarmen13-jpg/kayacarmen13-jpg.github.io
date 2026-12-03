# Kaya Carmen — writing portfolio

A writing desk, not a webpage. The home screen is a soft-focus desk: a printed
title page, a taped memo, desktop icons, a folder, and your photograph washed in
baby blue. Everything opens in a window you can drag. Articles scroll inside
their window, like reading in a room.

The CRT boot screen is shelved for now — it is imagined as a short intro before
the desk. The code is still there; flip `features.intro` in `src/content.ts` to
`true` to bring the machine back.

On phones and small tablets the same desk becomes a single column, with each
window opening full-width.

## Run it

```bash
npm install
npm run dev
```

Open the URL it prints (usually http://localhost:5173).

## Edit the words

Everything you'd want to change lives in **`src/content.ts`**:

- `site` — name, mark, tagline, intro line, volume, domain, contact, location, footer
- `issues` — the three issues. Each has a title, category, subtitle, pull quote,
  cover colour (`plate`), page count, and `essay` — an array of paragraphs.
  **The essays are sample copy I wrote to prove the layout. Replace them.**
- `features.intro` — `false` hides the CRT boot screen; `true` brings it back
- `bootLines` — the opening terminal lines (used when `features.intro` is on)
- `memo` — the taped note on the desk
- `deskItems` — the four desktop icons and their labels

Save the file and the browser updates instantly.

## Change the wallpaper

Replace **`public/wallpaper.jpg`** with your image (around 1920px wide is
plenty). The site fades it to 20%, blurs it slightly, and lays a blue-to-blush
wash and a soft studio glow over it. The **wallpaper** item in the menu bar
drops it to 7% when you want to concentrate.

## Colours & type

`src/index.css`, at the top, under `PALETTE`:

```
--color-paper   #f5f2e9   window paper
--color-bone    #e7e6dc   panels, menu bar
--color-ink     #243b83   all text, all rules
--color-blush   #f8dee8   title bars, folders, memo
--color-sky     #dfe9f4   desk base
--color-plate-*           the three magazine cover colours
```

Type roles:

- `.display` / `.italic-display` — Instrument Serif, for headlines
- `.article-body` — Newsreader at 17px with a drop cap, for essays
- `.meta` — IBM Plex Mono, for labels, titles, timestamps only

Window furniture lives in the same file: `.window`, `.titlebar` (pink pinstripe),
`.folder`, `.note`, `.desk-icon`, plus the CRT screen in `Machine.tsx`.

## How it is built

```
src/App.tsx                 picks Desktop or MobileShell by screen width
src/components/Desktop.tsx  menu bar, window state, dragging, icons, folder
src/components/Masthead.tsx the printed title page on the desk
src/components/Window.tsx   the window frame (title bar, close, scroll area)
src/components/Machine.tsx  the Macintosh bezel + CRT (shelved intro)
src/components/Terminal.tsx the typed conversation (shelved intro)
src/components/panels/      reading room, article, about, contact, lost drafts
src/content.ts              all copy + the intro switch
```

Windows are React state, not URLs. Closing a window keeps its list position;
articles open as their own windows over the reading room. Escape closes the
focused window.

## Put it online

**Quickest (no Git):**

```bash
npm run build
```

Then drag the `dist/` folder onto https://app.netlify.com/drop

**Proper (auto-deploys):**

1. Create a repo on GitHub and push this folder.
2. Go to vercel.com (or netlify.com) → Import Project → pick the repo.
3. Framework preset: **Vite**. Build command: `npm run build`. Output: `dist`.
4. Every `git push` now rebuilds the live site.

No routing configuration is needed — the site switches windows in React state,
not URLs.

## Later: real URLs for essays

When you want `/writing/divine-machinery` to be a real link, add `react-router`
and a `_redirects` file (Netlify) or a `vercel.json` rewrite:

```
/*  /index.html  200
```

That's the only thing standing between this and a multi-page site.
