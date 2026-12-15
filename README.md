# Learn Orca · Orca 新手村

[中文](#中文) · [English](#english)

Play online: **https://pr1p.github.io/learn-orca/**

---

## 中文

Learn Orca 是一个 6 关的互动闯关小游戏，专门给不写代码的人：写手、运营行政、产品经理、家长、独立创作者。不用敲任何命令，真的动手拖便签、分桌面、派 Worker、按批准键，看小舞台上的虎鲸助手翻车再修好，3 分钟玩明白 Orca 的核心功能。默认中文，一键切换 EN。

它同时是两样东西，内容完全一致：

- **Orca 侧边栏插件**：`orca-plugin.json` 声明的 `sandboxed-ui` 面板，界面在 `panel/`，权限为零（`capabilities: []`），不读工作区、不联网。
- **免费网页版**：`docs/`，直接用 GitHub Pages 部署，零后端、零 CDN、零构建，断网也能玩。

### 6 个关卡

| 关卡 | 场景 | 学会 |
| --- | --- | --- |
| Lv.1 开箱 | 告别黑框，额度撞墙也不慌 | `Chat UI` + 切模型 / 看额度换号 |
| Lv.2 分桌 | 两份稿子撞车了 | `Worktree` |
| Lv.3 记忆 | 怎么天天都要从头教 | `SOUL` + `MEMORY` + `Items` |
| Lv.4 派活 | 别把所有活塞进一个聊天框 | `Bot` + `Worker` + `Agent Mail` |
| Lv.5 省心 | 别吵我，也别卡死 | `Automations` + `Needs you` + `NO_REPLY` |
| Lv.6 遥控 | 人不在电脑前也能点拍板 | `Orca Mobile` + 端到端加密配对 |

6 关可以按任意顺序点开，也可以随时从速查卡重练任何一关。

每关都是真动手的小游戏：Lv.1 点卡片切进 Chat UI，盯住右上角模型条在额度见红时原地换满血号；Lv.2 开新桌面、把任务 A/B 分桌放好；Lv.3 把四张便签归类到 SOUL、MEMORY、Items 或扔掉；Lv.4 判断哪件事留给大管家、哪件装 Agent Mail 派后台 Worker；Lv.5 在凌晨值班台按 NO_REPLY、挂 Needs you 拍板卡、直接发消息，最后点卡片批准；Lv.6 扫码配对手机、点中继上的锁看密文，再在手机屏幕上按批准。做错会翻车、有音效和震动反馈，做对会拿徽章、揭晓真实术语和一句大白话总结。

顶部可以切换「正常 / 咆哮」（Chill / Chaos）语气和音效开关：咆哮模式里翻车会收获红温拍桌虎鲸、更抖的舞台、弹幕吐槽和突然安静下来的禅意收尾。所有音效都在本地用 Web Audio 合成，零外部文件、零网络请求。

### 挣来的成绩

每关的翻车都会记进本机存档：撞额度、文件撞车、便签错投、派错 Worker、凌晨吵醒老板、自己缠 VPN。6 关全通后按真实表现给你一个称号：零失误是「天生大管家」，吵醒老板是「凌晨两点叫醒老板专业户」，在咆哮模式里撞过车还会变成「红温拍桌幸存者」，另有「便签墙考古学家」「卡点续命大师」「淡定总控官」。毕业证上会写出「6 关全通 · 零失误 · 吵醒老板 0 次」这样的成绩单和通关用时。

### 功能速查卡

6 张可视化卡片，每张都有一张小示意图、一句大白话解释、「在 Orca 里在哪找」提示、掌握状态，以及「再练这关」按钮，随时回去重练任何一关。

### 毕业证分享图

6 关全通后领取毕业证：根据你真实踩过的坑得到称号（天生大管家 / 凌晨两点叫醒老板专业户 / 文件撞车见证者 / 红温拍桌幸存者 / 便签墙考古学家 / 卡点续命大师 / 淡定总控官），写上你的名字或 @ID，实时生成一张 1200×900 的 PNG 分享图，图上写着你的成绩单和用时。图片完全在本地用 Canvas 绘制，不上传任何东西。可以保存 PNG、复制带成绩的分享文案；喜欢的话顺手给 [stablyai/orca](https://github.com/stablyai/orca) 和 [Pr1p/learn-orca](https://github.com/Pr1p/learn-orca) 点个 Star。

### 部署网页版（GitHub Pages，$0）

1. 把仓库推到 GitHub。
2. 仓库 Settings → Pages → Deploy from a branch，选默认分支和 `/docs` 目录，保存。
3. 打开 `https://<你的 GitHub 名>.github.io/learn-orca/`。

### 安装为 Orca 侧边栏插件

1. 本地开发：在仓库里运行 `orca plugin dev watch .` 并批准面板；正式安装：通过 Orca 插件市场。
2. 在 Orca 右侧边栏打开 **Learn Orca**。
3. 面板不申请任何权限、不发任何网络请求，会自动跟随 Orca 的主题颜色。

进度、成绩、语气/音效设置、昵称和语言只存在本机 `localStorage`（键名 `learn-orca:v3`，会自动迁移旧版记录；沙箱禁用存储时改用内存兜底并显示一条不打扰的提示，不会报错）。

---

## English

Learn Orca is a 6-quest interactive onboarding game for people who do not write code. No commands to type: really drag notes into bins, open desks, dispatch Workers, hit approve, watch a tiny orca helper break things and fix them on a live stage, and get Orca's core ideas in about 3 minutes. Chinese is the default, with a one-click EN toggle.

It ships as two identical things:

- **Orca sidebar panel**: a `sandboxed-ui` plugin declared in `orca-plugin.json`, UI in `panel/`, zero capabilities (`capabilities: []`). No workspace access, no network access.
- **Free web version**: `docs/`, ready for GitHub Pages. No backend, no CDN, no build step, works offline.

### The six quests

| Quest | Scene | Teaches |
| --- | --- | --- |
| Lv.1 Start | Ditch the Black Box & Swap Models | `Chat UI` + model & quota switch |
| Lv.2 Desks | Two Drafts Collide | `Worktree` |
| Lv.3 Memory | Groundhog Day Amnesia | `SOUL` + `MEMORY` + `Items` |
| Lv.4 Crew | One Captain, Quiet Crew | `Bot` + `Worker` + `Agent Mail` |
| Lv.5 Quiet | Quiet & Unblocked | `Automations` + `Needs you` + `NO_REPLY` |
| Lv.6 Remote | Approve from the Couch | `Orca Mobile` + end-to-end encrypted pairing |

All six quests are playable in any order, and any quest can be practiced again from the cheat sheet.

Every quest is a tiny hands-on game: swap models on the live pill when quota hits red in Lv.1, open a second desk and split two tasks in Lv.2, sort four sticky notes into SOUL, MEMORY, Items or trash in Lv.3, route jobs between Captain Bot and Agent Mail Workers in Lv.4, run the 2 AM triage desk with NO_REPLY, Needs you cards and direct sends in Lv.5, then scan-pair your phone, tap the relay padlock for ciphertext and approve from the couch in Lv.6. Mistakes bounce back with sound and screen shake; fixes earn a badge, the real term and a one-line takeaway.

The top bar has a **Chill / Chaos** tone toggle and a sound switch. In Chaos mode mistakes bring an angry desk-slamming orca, punchier shakes, clipped danmaku commentary and an abrupt zen calm on the fix. All audio is synthesized locally with Web Audio: no audio files, no network requests.

### Earned stats

Every slip is tracked in the local save: quota hits, desk crashes, misfiled notes, delegation mistakes, waking the boss at 2 AM and DIY VPN tangles. Clear all six quests and your title comes from what actually happened: zero mistakes earns Natural Captain, waking the boss earns 2 AM Boss Waker, crashes earn Crash Test Survivor (or Desk-Slam Survivor if a crash happened in Chaos mode), plus Sticky-Note Archaeologist, Clutch Quota Saver and Calm Operator. The diploma shows a stats line such as "6/6 cleared · zero mistakes · boss woken 0×" plus your clear time.

### Visual cheat sheet

Six cards, each with a mini diagram, a plain-language line, a "Where in Orca" hint, a mastery status, and a **Practice** button that drops you back into that quest any time.

### Graduation share card

Clear all six quests to claim a diploma. Your title depends on your real in-game mistakes (Natural Captain / 2 AM Boss Waker / Crash Test Survivor / Desk-Slam Survivor if a crash happened in Chaos mode / Sticky-Note Archaeologist / Clutch Quota Saver / Calm Operator). Add your name or @handle and a 1200×900 PNG card is drawn live with your earned stats and clear time, fully on your device with Canvas. Nothing is uploaded. Save the PNG, copy the share text with your stats, and if you like it, star [stablyai/orca](https://github.com/stablyai/orca) and [Pr1p/learn-orca](https://github.com/Pr1p/learn-orca).

### Deploy the web version (GitHub Pages, $0)

1. Push this repository to GitHub.
2. Settings → Pages → Deploy from a branch, pick the default branch and the `/docs` folder, save.
3. Open `https://<your-github-name>.github.io/learn-orca/`.

### Install as an Orca sidebar panel

1. For local development, run `orca plugin dev watch .` in the repo and approve the panel. Otherwise install it from Orca's plugin marketplace.
2. Open **Learn Orca** from Orca's right sidebar.
3. The panel asks for no permissions, makes no network requests, and follows Orca's theme colors.

Progress, earned stats, tone/sound settings, nickname, and language live only in this device's `localStorage` under `learn-orca:v3` (older saves migrate automatically). Storage access is wrapped in `try/catch`, with an in-memory fallback and a subtle notice when a sandbox blocks storage.

### Desktop panel vs web version

- **Star links**: in the Orca desktop panel they go through `orca.shell.openExternal(url)` on the click path, with a clipboard-copy fallback if the host declines or the call fails. On the web they stay normal `target="_blank"` links.
- **Graduation PNG**: in the desktop panel it uses `orca.files.saveAs({ suggestedName: 'learn-orca-graduate.png', mimeType: 'image/png', data })` and reports saved, cancelled, or failed honestly. On the web (or hosts without `files.saveAs`) it uses the `<a download>` path. If Canvas 2D or `Path2D` is unavailable, the graduation view falls back to a text diploma and a compact badge summary.
- **Social preview**: `panel/og-card.png` (also mirrored to `docs/og-card.png`) is the static 1200×630 Open Graph image referenced by `panel/index.html`.

---

## Develop

```sh
node --check panel/app.js     # syntax check
node --check scripts/sync-web.mjs
node --check tests/smoke.mjs
node scripts/sync-web.mjs     # mirror panel/ into docs/ and verify SHA-256
node scripts/sync-web.mjs --check  # fail on any drift between panel/ and docs/
node tests/smoke.mjs          # static, sync, policy, and headless-browser smoke suite
orca plugin validate .        # manifest + folder check
orca plugin check .           # validate and render the panel once
orca plugin shot local.learn-orca --width 380 --out preview-panel.png  # refresh preview-panel.png
```

- `panel/index.html`, `panel/styles.css`, `panel/app.js`, `panel/og-card.png`: source of truth, zero dependencies.
- `docs/`: generated mirror of `panel/` (including `index.html`, `styles.css`, `app.js`, `og-card.png`). Do not edit `docs/` by hand; edit `panel/`, then run `node scripts/sync-web.mjs`.
- `scripts/sync-web.mjs`: zero-dependency copy script with post-copy SHA-256 verification and `--check` mode.
- `tests/smoke.mjs`: zero-npm-dependency smoke test. Runs sync/policy/static checks and, when Chrome or Edge is available, drives the panel headlessly over CDP through all six quests, practice flows, modal accessibility, timer cancellation, storage-denied boot, Canvas export, language/theme toggles, and narrow/wide overflow checks.
- `preview-panel.png`: refreshed with `orca plugin shot local.learn-orca --width 380 --out preview-panel.png` after visible UI changes.

## License

MIT
