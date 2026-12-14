# Learn Orca · Orca 新手村

[中文](#中文) · [English](#english)

Play online: **https://pr1p.github.io/learn-orca/**

---

## 中文

Learn Orca 是一个 6 关的互动闯关小游戏，专门给不写代码的人：写手、运营行政、产品经理、家长、独立创作者。不用敲任何命令，点卡片、看小舞台上的虎鲸助手翻车再修好，3 分钟玩懂 Orca 的核心机关。默认中文，一键切换 EN。

它同时是两样东西，内容完全一致：

- **Orca 侧边栏插件**：`orca-plugin.json` 声明的 `sandboxed-ui` 面板，界面在 `panel/`，权限为零（`capabilities: []`），不读工作区、不联网。
- **免费网页版**：`docs/`，直接用 GitHub Pages 部署，零后端、零 CDN、零构建，断网也能玩。

### 6 个关卡

| 关卡 | 场景 | 解锁 |
| --- | --- | --- |
| Lv.1 开箱 | 告别黑框，额度撞墙也不慌 | `Chat UI` + 切模型 / 看额度换号 |
| Lv.2 分桌 | 两份稿子撞车了 | `Worktree` |
| Lv.3 记忆 | 怎么天天都要从头教 | `SOUL` + `MEMORY` + `Items` |
| Lv.4 组队 | 别把所有活塞进一个聊天框 | `Bot` + `Worker` + `Agent Mail` |
| Lv.5 省心 | 别吵我，也别卡死 | `Automations` + `Needs you` + `NO_REPLY` |
| Lv.6 遥控 | 人不在电脑前也能点拍板 | `Orca Mobile` + 端到端加密配对 |

每关三拍：先看它怎么翻车，再挑一张牌（选错有好笑的失败），最后看修好的动画、拿徽章、揭晓真实术语和一句人话总结。

### 人话速查卡

6 张可视化卡片，每张都有一张小示意图、一句人话解释、「在 Orca 哪里看得到」提示、掌握状态，以及「去练这关」按钮，随时回去重练任何一关。

### 毕业证分享图

6 关全通后领取毕业证：根据你踩坑的次数得到一个称号（天生大管家 / 淡定总控官 / 防坑排雷王），写上你的名字或 @ID，实时生成一张 1200×900 的 PNG 分享图。图片完全在本地用 Canvas 绘制，不上传任何东西。可以保存 PNG、复制分享文案；喜欢的话顺手给 [stablyai/orca](https://github.com/stablyai/orca) 和 [Pr1p/learn-orca](https://github.com/Pr1p/learn-orca) 点个 Star。

### 部署网页版（GitHub Pages，$0）

1. 把仓库推到 GitHub。
2. 仓库 Settings → Pages → Deploy from a branch，选默认分支和 `/docs` 目录，保存。
3. 打开 `https://<你的 GitHub 名>.github.io/learn-orca/`。

### 安装为 Orca 侧边栏插件

1. 本地开发：在仓库里运行 `orca plugin dev watch .` 并批准面板；正式安装：通过 Orca 插件市场。
2. 在 Orca 右侧边栏打开 **Learn Orca**。
3. 面板不申请任何权限、不发任何网络请求，会自动跟随 Orca 的主题颜色。

进度、昵称和语言只存在本机 `localStorage`（包在 `try/catch` 里，沙箱禁用存储时就从头开始，不会报错）。

---

## English

Learn Orca is a 6-quest interactive onboarding game for people who do not write code. No commands to type: click action cards, watch a tiny orca helper break things and fix them on a live stage, and get Orca's core ideas in about 3 minutes. Chinese is the default, with a one-click EN toggle.

It ships as two identical things:

- **Orca sidebar panel**: a `sandboxed-ui` plugin declared in `orca-plugin.json`, UI in `panel/`, zero capabilities (`capabilities: []`). No workspace access, no network access.
- **Free web version**: `docs/`, ready for GitHub Pages. No backend, no CDN, no build step, works offline.

### The six quests

| Quest | Scene | Unlocks |
| --- | --- | --- |
| Lv.1 Start | Ditch the Black Box & Swap Models | `Chat UI` + model & quota switch |
| Lv.2 Desks | Two Drafts Collide | `Worktree` |
| Lv.3 Memory | Groundhog Day Amnesia | `SOUL` + `MEMORY` + `Items` |
| Lv.4 Crew | One Captain, Quiet Crew | `Bot` + `Worker` + `Agent Mail` |
| Lv.5 Quiet | Quiet & Unblocked | `Automations` + `Needs you` + `NO_REPLY` |
| Lv.6 Remote | Approve from the Couch | `Orca Mobile` + end-to-end encrypted pairing |

Every quest has three beats: watch it break, pick a card (the wrong one fails in a funny, realistic way), then see the fix, earn a badge, and learn the real term with a one-line takeaway.

### Visual cheat sheet

Six cards, each with a mini diagram, a plain-language line, a "Where in Orca" hint, a mastery status, and a **Practice** button that drops you back into that quest any time.

### Graduation share card

Clear all six quests to claim a diploma. Your title depends on how many decoy cards you picked (Natural Captain / Calm Operator / Pitfall Hunter). Add your name or @handle and a 1200×900 PNG card is drawn live, fully on your device with Canvas. Nothing is uploaded. Save the PNG, copy the share text, and if you like it, star [stablyai/orca](https://github.com/stablyai/orca) and [Pr1p/learn-orca](https://github.com/Pr1p/learn-orca).

### Deploy the web version (GitHub Pages, $0)

1. Push this repository to GitHub.
2. Settings → Pages → Deploy from a branch, pick the default branch and the `/docs` folder, save.
3. Open `https://<your-github-name>.github.io/learn-orca/`.

### Install as an Orca sidebar panel

1. For local development, run `orca plugin dev watch .` in the repo and approve the panel. Otherwise install it from Orca's plugin marketplace.
2. Open **Learn Orca** from Orca's right sidebar.
3. The panel asks for no permissions, makes no network requests, and follows Orca's theme colors.

Progress, nickname, and language live only in this device's `localStorage`, wrapped in `try/catch`, so sandboxes that block storage simply start fresh.

---

## Develop

```sh
node --check panel/app.js     # syntax check
node scripts/sync-web.mjs     # mirror panel/ into docs/
orca plugin validate .        # manifest + folder check
orca plugin check .           # validate and render the panel once
orca plugin shot <plugin-id> --width 380 --out preview-panel.png
```

- `panel/index.html`, `panel/styles.css`, `panel/app.js`: the game, zero dependencies.
- `docs/`: generated mirror of `panel/`. Edit `panel/`, then run `node scripts/sync-web.mjs`.
- `scripts/sync-web.mjs`: tiny zero-dependency copy script.

## License

MIT
