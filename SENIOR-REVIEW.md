# Learn Orca senior review

Review date: 2026-12-15

Scope: `panel/index.html`, `panel/styles.css`, `panel/app.js`, `orca-plugin.json`, `scripts/sync-web.mjs`, `README.md`, and the generated `docs/` mirror.

## Executive readout

The free-order quest change is correct: every quest chip, cheat-sheet Practice button, locator modal Practice button, and completed-state check now has a non-sequential path. Graduation still depends on `state.completed.every(Boolean)`, so the 0/6 to 6/6 progress and share-card gate are independent of quest order.

No P0 crash or timer race was found in this review. The timer callbacks capture the quest state object and check identity before mutating it; `leaveCurrent()` clears scheduled timers and resets an in-flight quest before navigation; storage reads and writes are guarded. The main risk is not the new order logic, but the absence of automated interaction coverage around this state machine and the desktop-only behavior of sandboxed panel actions.

## P0 blockers

None found.

The current transition guards in `panel/app.js:726-752` and `panel/app.js:2228-2369` cover rapid navigation during beat animations, including the two-step approval quests. `node --check`, plugin validation, plugin checking, and the rendered panel shot all pass. This is a static and rendered review, not a claim that every browser or Orca host version has been exercised.

## P1 high-ROI findings

### P1. Sandbox links and PNG export do not use the Orca user APIs

`panel/app.js:1562-1565` emits `_blank` anchors and `panel/app.js:2480-2487` copies the URL when it detects Orca. Orca's sandbox guest policy denies popups and intercepts anchor navigation, so the dual Star links are not actually opened in the desktop panel. `panel/app.js:2108-2127` uses an anchor download for the PNG; the same policy can make this unreliable in the desktop panel.

Use `orca.shell.openExternal(url)` on the click path when `orca.host.has('shell.openExternal')`, and use `orca.files.saveAs({ suggestedName, mimeType, data })` for the PNG when available. Keep the existing copy and web fallback for unsupported hosts, and surface cancelled or unavailable results instead of implying that a download happened. These methods need transient user activation, so call them directly from the delegated click handler.

### P1. The state machine has no automated interaction tests

`panel/app.js` is a single 2,500-line closure. The repository has no test suite, and `orca plugin check .` reports that there are no components panels to check, so it does not exercise HTML panel interactions. Add a small browser smoke suite or a deterministic DOM harness covering: each of the six quest chips from a fresh state, practice from each cheat card, practice from each locator modal, arbitrary completion order, timer cancellation while switching views, repeated clicks during busy phases, language and theme changes, storage-denied boot, and the final Canvas gate.

The generated `docs/` copy should be checked by the same smoke suite or by a CI step after `scripts/sync-web.mjs`, not only by a manual hash check. The graph review also identifies `renderQuestsView`, `drawShareCard`, and `locatorSvg` as high-connectivity, untested functions.

### P1. Canvas drawing and export need capability and failure boundaries

`panel/app.js:1854-2059` assumes a working 2D Canvas and `Path2D`. `drawShareCard()` is called before the `toDataURL()` try block in `savePng()`, and a partial Canvas implementation or a runtime `Path2D` failure can leave the graduation view with an uncaught event error. Wrap the whole draw and save path, restore the Canvas context in a `finally` block, and provide a text fallback with the share copy when Canvas is unavailable.

The Canvas has only a generic `role="img"` label at `panel/app.js:1839`; add a nearby accessible text summary or a hidden list of the six earned badges. Also test long CJK names, combining marks, emoji, font fallback, narrow widths, and high device-pixel-ratio displays. `fitText()` prevents horizontal overflow, but there is no screenshot or text assertion for clipping.

### P1. Storage fallback is safe but opaque

`loadSaved()` and `saveProgress()` catch storage failures at `panel/app.js:589-752`, which prevents a crash in an opaque or storage-disabled iframe. The UX silently starts over, however, and there is no indication that progress cannot persist. Add an in-memory fallback plus a one-time non-alarming notice such as “This panel cannot save progress on this device.” Version the storage payload explicitly and consider replacing the generated-looking key with a stable human-readable namespace so support and migration are possible.

### P1. Keyboard and screen-reader semantics are incomplete

The tabs at `panel/app.js:1603-1619` have `role="tab"` and `aria-selected`, but no `aria-controls`, roving `tabindex`, or Left/Right/Home/End handling. The quest map uses `aria-pressed`, but the active quest is not announced as the current panel. The locator dialog has a useful focus trap at `panel/app.js:2499-2518`, but it does not mark the background inert or provide an `aria-describedby` for the steps. Add semantic tabpanel relationships, keyboard movement, focus announcements for the active quest, and a dialog description.

Busy animations disable action cards, but there is no `aria-busy` state or concise live status for people who cannot see the stage. Preserve the existing reduced-motion rule in `panel/styles.css:2250-2258` and add focus-visible coverage for the newly always-enabled quest buttons.

### P1. First-use copy still front-loads product jargon

The human summaries are helpful, but a new writer, parent, or administrator still meets `Worktree`, `SOUL.md`, `MEMORY.md`, `Items`, `Bot`, `Worker`, `Agent Mail`, `Automations`, `Needs you`, `NO_REPLY`, and `E2EE` in the quest title or first action. Add a one-line “what this changes for you” sentence before the product term, plus a small glossary link from the first screen. Rename the README table column from “Unlocks” to “Teaches” or “You will learn” so it cannot be read as a prerequisite gate now that practice is intentionally free-order.

### P1. Marketplace metadata and release hygiene need a publish pass

`orca-plugin.json` is structurally valid and correctly declares `sandboxed-ui` with `capabilities: []`, but it remains at version `0.2.1` after this behavior change and has no repository, homepage, license, author, or keyword metadata. Confirm which optional fields the marketplace schema accepts, bump the version for the release, and add a short release note. The README has good local commands but should also document how the generated `preview-panel.png` is refreshed and how desktop-only link and file actions behave.

### P1. Sync script has no integrity mode

`scripts/sync-web.mjs` deletes and recreates `docs/`, then copies every entry from `panel/`. It is simple and deterministic, but it does not fail if a future source file is accidentally omitted by a change to the copy logic, and it does not verify hashes itself. Add a `--check` mode or post-copy SHA-256 assertions, and make CI run the check after the normal sync. Keep generated-file status explicit in the README.

## P2 improvements

- Split localization, quest state transitions, rendering, and Canvas drawing into small modules or at least named sections with a few pure helpers. Keep the zero-build workflow if that is a product constraint.
- Add a reset confirmation and an export/import option for local progress. A parent or workshop facilitator may want to move a completed run between browsers without adding a server.
- Add `og:title`, `og:description`, and `og:image` metadata to `panel/index.html` and the generated web page. A static default preview image would make the public link more legible in chat; do not upload personal names or progress.
- The copied share text currently includes the title and URL but not the learner's entered name. Include the name only when the learner supplied one, and keep a short version suitable for chat plus the URL.
- Keep the dual Star loop, but label the links with intent, for example “Star Orca” and “Star Learn Orca,” and explain that both are optional. In the card, use one clear primary action and a smaller secondary link rather than two equal raw URLs. In Orca, open them through the consented shell API; in the web version, preserve normal browser links.
- Consider a small QR or short-link treatment on the graduation card only if it remains readable at 1200x900. The current card already has a compact footer and should not become a poster of calls to action.
- Add a “what you learned” text block below the Canvas so the graduation result is useful even when image saving is blocked or images are disabled.

## Verification record

- `node --check panel/app.js`: passed.
- `node scripts/sync-web.mjs`: passed; `panel/` and `docs/` SHA-256 hashes match for `app.js`, `styles.css`, and `index.html`.
- `orca plugin validate .`: passed.
- `orca plugin check .`: passed; the CLI reports no components panels to check because this plugin uses an HTML panel.
- `orca plugin shot local.learn-orca --width 380 --out preview-panel.png`: passed; refreshed a 380px dark-theme panel shot.
- Repository policy scan: zero occurrences of the forbidden legacy product spelling, the forbidden double-em dash, the yellow star emoji, or a local user path in the reviewed source and generated mirror.
