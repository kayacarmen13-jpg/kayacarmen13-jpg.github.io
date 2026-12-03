# Kaya Carmen — writing portfolio

A single-page portfolio. Retro Macintosh CRT opening, editorial magazine spreads,
and a plain-text content file you can edit without touching layout.

## Run it

```bash
npm install
npm run dev
```

Open the URL it prints (usually http://localhost:5173).

## Edit the words

Everything you'd want to change lives in **`src/content.ts`**:

- `site` — name, tagline, contacts, footer lines
- `issues` — the three magazine issues (title, category, subtitle, quote, essay paragraphs)
- `bootLines` — the opening terminal lines

Save the file and the browser updates instantly.

## Colours & type

`src/index.css`, at the top, under `PALETTE`:

```
--color-paper  #f5f2e9   page ground
--color-bone   #e7e6dc   panels, page background
--color-ink    #243b83   all text, all rules
--color-plate-*          the three magazine cover colours
```

Type roles:

- `.display` — Instrument Serif, for headlines
- `.prose-editorial` — Newsreader, for essay text (with drop cap)
- `.meta` — IBM Plex Mono, for labels, categories, timestamps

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

No routing configuration is needed — the site switches views in React state, not URLs.

## Later: real URLs for essays

When you want `/writing/divine-machinery` to be a real link, add `react-router`
and a `_redirects` file (Netlify) or a `vercel.json` rewrite:

```
/*  /index.html  200
```

That's the only thing standing between this and a multi-page site.
