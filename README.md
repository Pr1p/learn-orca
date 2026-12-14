# Learn Orca

Learn Orca is a 3-quest interactive onboarding game for people who do not write code. Click action cards, watch a tiny animated Orca workbench react, and learn what `Worktree`, `SOUL.md`, `MEMORY.md`, `Items`, `Automations`, `Needs you`, and `NO_REPLY` actually mean in plain language. 中文 is the default, with a one-click EN toggle.

It ships as two identical things:

- **Orca sidebar panel**: a `sandboxed-ui` plugin declared in `orca-plugin.json`, with its UI in `panel/` and zero capabilities (`capabilities: []`). No workspace access, no network access.
- **Static web version**: `docs/`, ready for GitHub Pages at $0. No backend, no CDN, no build step, works offline.

## Play online (free, GitHub Pages)

1. Push this repository to GitHub (for example `learn-orca`).
2. In the repository settings, open **Pages**, choose **Deploy from a branch**, pick your default branch and the `/docs` folder, then save.
3. Open `https://<your-github-name>.github.io/learn-orca/` to play.

## Install as an Orca sidebar panel

1. Install this folder or repository as a plugin (for local development, run `orca plugin dev watch .` inside the repo and approve the panel; from a catalog, install it through Orca's plugin marketplace).
2. Open the **Learn Orca** panel from Orca's right sidebar.
3. The panel asks for no permissions and makes no network requests. It reads Orca's host theme variables when available and falls back to a warm paper light theme or carbon dark theme when opened on the web.

## Quests

- **Lv.1 两份稿子撞车了 / Two Drafts Collide**: two helpers, one desk, one overwritten file. Unlocks **Worktree** (a desk of its own).
- **Lv.2 怎么天天都要从头教 / Groundhog Day Amnesia**: a sticky-note wall at 99% clutter. Unlocks **SOUL** + **MEMORY** + **Items**.
- **Lv.3 别吵我，也别卡死 / Quiet & Unblocked**: noisy reports, a risky group notice, and a frozen second task. Unlocks **Automations** + **Needs you** + **NO_REPLY**.

Finishing all three unlocks a graduation card and a permanent **人话速查卡 / Plain Cheat Sheet** tab. Progress is stored lightly in `localStorage` inside `try/catch`, so sandboxed iframes simply start fresh instead of failing.

## Develop

```sh
node --check panel/app.js     # syntax check
node scripts/sync-web.mjs     # mirror panel/ into docs/
orca plugin validate .        # manifest + folder check
orca plugin check .           # validate and render the panel once
orca plugin shot . --out preview-panel.png   # PNG preview of the panel as Orca draws it
```

Files:

- `panel/index.html`, `panel/styles.css`, `panel/app.js`: the game, zero dependencies.
- `docs/`: generated mirror of `panel/` for GitHub Pages. Edit `panel/`, then run `node scripts/sync-web.mjs`.
- `scripts/sync-web.mjs`: tiny zero-dependency copy script.

## License

MIT
