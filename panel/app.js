(function () {
  'use strict';

  const STORAGE_KEY = 'learn-orca-v1';

  const I18N = {
    zh: {
      ui: {
        docTitle: 'Orca 新手村 · Learn Orca',
        brandTag: 'Learn Orca',
        brand: 'Orca 新手村',
        sub: '3 个小关卡，3 分钟看懂 Orca 怎么干活',
        tabQuests: '闯关',
        tabCheat: '人话速查卡',
        gradChip: '毕业卡',
        short: ['分桌', '记忆', '省心'],
        lockedTip: '先过上一关',
        replay: '重玩本关',
        stepShort: ['翻车', '选牌', '升级'],
        step1: '第 1 步 · 先看它怎么翻车',
        step2: '第 2 步 · 挑一张牌',
        retryTitle: '这招没成，再挑一张',
        seeGrad: '领取毕业卡',
        takeawayLabel: '人话总结',
        foot: '零依赖 · 离线可玩 · 进度只存在这台设备',
        langBtn: 'EN',
        langLabel: 'Switch to English',
        themeToDark: '切换到深色',
        themeToLight: '切换到浅色'
      },
      q1: {
        title: '两份稿子撞车了',
        unlock: '解锁 Worktree · 独立桌面',
        sceneCap: '两位助手已经待命，两份稿子只差一张桌面。',
        b1prompt: '你让两位助手同时开工：一位写《周报》，一位做《活动方案》。',
        b1card: '直接在同一个桌面开干',
        b1cap: '同一张桌面，两份稿子一起落盘，谁覆盖谁全看手速。',
        chaosCap: '啪！两份稿子互相覆盖，合体成了《周报活动方案_v2_冲突.doc》。',
        b2prompt: '两位助手还在抢同一支笔，现在怎么办？',
        decoy: '口头嘱咐两个助手小心点，别碰彼此的文件',
        calmCap: '乖了三秒……',
        decoyFail: '又撞上了！靠提醒防不住手滑。',
        fix: '开张独立新桌面（分桌干活）',
        fixCap: '桌面一分为二：桌面 A 写周报，桌面 B 做方案，两条进度同时跑满。',
        badgeKicker: '获得徽章',
        badge: '分桌大师',
        term: 'Worktree',
        termHuman: '独立桌面',
        takeaway: '每个并行任务独占一张物理桌面，互不覆盖、绝不串台。',
        next: '下一关：怎么天天都要从头教',
        svg: {
          sharedDesk: '同一张桌面',
          deskA: '桌面 A · 周报',
          deskB: '桌面 B · 活动方案',
          weekly: '周报',
          event: '活动方案',
          mergedFile: '周报活动方案_v2_冲突.doc',
          calmBubble: '记住啦～'
        }
      },
      q2: {
        title: '怎么天天都要从头教',
        unlock: '解锁 SOUL + MEMORY + Items',
        sceneCap: '记忆墙上已经贴了几张便签，看起来还算清爽。',
        b1prompt: '昨天你才交代过：写周报别用官话，先列 3 条重点。今天它又忘得一干二净。',
        b1card: '把聊天记录和临时琐事全贴上记忆墙',
        b1cap: '聊天记录、买菜清单、群聊碎碎念，全往墙上贴。',
        chaosCap: '记忆墙堆到 99%，它把上周取消的聚餐也写进了今天的周报。',
        b2prompt: '记忆墙快炸了，怎么让它记得稳又不串台？',
        decoy: '每天早上手动把长提示词再复制粘贴一遍',
        decoyCap: '它照做了，你的电量也见底了。累死人，这不是省心！',
        fix: '拆成三件套：岗位手册 + 一页索引 + 任务白板',
        fixCap: '便签磁吸归位：SOUL.md 管长期规矩，MEMORY.md 是一页偏好索引，Items 白板只放任务指针。',
        badgeKicker: '获得徽章',
        badge: '清爽管家',
        term: 'SOUL · MEMORY · Items',
        termHuman: '长期规矩 + 偏好索引 + 任务白板',
        takeaway: '长期规矩和偏好留精简索引，临时任务丢进任务板，记忆永远不串台。',
        next: '下一关：别吵我，也别卡死',
        svg: {
          memoryWall: '记忆墙',
          clutter: '杂乱度',
          energy: '你的电量',
          soul: 'SOUL.md · 长期规矩',
          memory: 'MEMORY.md · 一页索引',
          items: 'Items · 任务白板',
          hall1: '上周取消的聚餐',
          hall2: '怎么混进来了？',
          docTitle: '周报'
        }
      },
      q3: {
        title: '别吵我，也别卡死',
        unlock: '解锁 Automations + Needs you + NO_REPLY',
        sceneCap: '助手在旁边候命，两条轨道都还空着。',
        b1prompt: '每天例行巡检一次，遇到外部群通知要发，后面还排着第二份周报。',
        b1card: '死守终端每分钟汇报，碰到发群消息原地卡死等我点确定',
        b1cap: '你盯着屏幕，助手也盯着你，谁都不敢走开。',
        chaosCap: '通知刷屏，第二份周报被卡在审批门外，原地冻红。',
        b2prompt: '想安静、想安全、还不想卡住后面的活，选哪张？',
        decoy: '全自动放飞，不用问我直接往全员大群发',
        decoyCap: '红警报！真发错大群就社死了，高危动作必须人拍板。',
        fix: '定时休眠 + 关键步挂『等你拍板』卡 + 无事闭嘴',
        sleepCap: '助手定时休眠，闹钟一响才醒来干活。',
        wakeCap: '闹钟响了，它醒来先跑巡检，走到「发群通知」前停下挂号。',
        needsTitle: '等你拍板',
        needsBody: '要往全员大群发通知，现在发吗？',
        needsMeta: '高危动作 · 你点头才执行',
        approve: '批准发送',
        needsCap: '拍板卡挂在这儿，助手没干等：它转身把轨道 2 的周报整理完了。',
        approvedCap: '你一点批准，群通知发出，轨道 1 收工。没事的巡检安静退场：NO_REPLY。',
        badgeKicker: '获得徽章',
        badge: '淡定总控',
        term: 'Automations · Needs you · NO_REPLY',
        termHuman: '定时休眠 + 异步拍板 + 无事退场',
        takeaway: '平时休眠省心，高危异步等你拍板不卡队列，没事安静退场。',
        svg: {
          track1: '轨道 1 · 巡检 + 群通知',
          track2: '轨道 2 · 周报整理',
          notice: '发群通知',
          report: '周报整理',
          risky: '高危',
          waiting: '待拍板',
          blocked: '卡住',
          sorting: '整理中',
          done: '完成',
          noReply: '巡检无新消息',
          noReplyTag: 'NO_REPLY',
          sentBubble: '已发全员大群！',
          dangerSub: '社死现场'
        }
      },
      cheat: {
        title: '人话速查卡',
        sub: '在 Orca 里看到这些词，回来扫一眼就行。',
        where: '在哪会遇到',
        items: [
          { term: 'Worktree', human: '独立桌面', desc: '每个并行任务独占一张桌面，互不覆盖。', where: '同时让多个助手并行干活时' },
          { term: 'SOUL.md', human: '岗位手册', desc: '长期规矩和口吻，一次写好反复用。', where: '看项目或助手的设定文件时' },
          { term: 'MEMORY.md', human: '一页索引', desc: '一页纸装下你的偏好和习惯，不塞流水账。', where: '助手要记住你的口味和规矩时' },
          { term: 'Items', human: '任务白板', desc: '白板只放任务指针，临时任务不污染长期记忆。', where: '查看待办或交接任务时' },
          { term: 'Automations', human: '定时闹钟', desc: '到点自己醒来干活，不用你一直守着。', where: '设置每日巡检、定时汇报时' },
          { term: 'Needs you', human: '等你拍板', desc: '高危动作前挂起一张拍板卡，其他任务照常跑。', where: '侧边栏提示需要你点头时' },
          { term: 'NO_REPLY', human: '没事闭嘴', desc: '检查完没新情况就安静退场，不刷屏打扰你。', where: '定时任务什么都没发现时' }
        ]
      },
      grad: {
        kicker: 'Orca 新手村毕业',
        title: '三关全通，你已经是人话 Orca 玩家了',
        sub: '下次在侧边栏里看到这些词，不用慌：它们只是帮你把桌面、记忆和节奏管好的小机关。',
        badges: ['分桌大师', '清爽管家', '淡定总控'],
        replay: '重新开始新手村',
        cheatBtn: '打开人话速查卡',
        note: '进度只存在这台设备的浏览器里，放心随便点。'
      }
    },
    en: {
      ui: {
        docTitle: 'Learn Orca',
        brandTag: 'Newbie Village',
        brand: 'Learn Orca',
        sub: '3 tiny quests, 3 minutes, real Orca ideas',
        tabQuests: 'Quests',
        tabCheat: 'Plain Cheat Sheet',
        gradChip: 'Grad card',
        short: ['Desks', 'Memory', 'Quiet'],
        lockedTip: 'Finish the previous quest first',
        replay: 'Replay',
        stepShort: ['Break', 'Fix', 'Unlock'],
        step1: 'Step 1 · Watch it break',
        step2: 'Step 2 · Pick a card',
        retryTitle: 'That one did not work. Pick another card.',
        seeGrad: 'Claim graduation card',
        takeawayLabel: 'In plain words',
        foot: 'Zero dependencies · Works offline · Progress stays on this device',
        langBtn: '中文',
        langLabel: '切换到中文',
        themeToDark: 'Switch to dark',
        themeToLight: 'Switch to light'
      },
      q1: {
        title: 'Two Drafts Collide',
        unlock: 'Unlocks Worktree · a desk of its own',
        sceneCap: 'Two helpers are ready, two drafts need a desk.',
        b1prompt: 'You ask two helpers to start at once: one writes the Weekly Report, one plans the Event.',
        b1card: 'Start both on the same desk',
        b1cap: 'One shared desk, two files landing at once. Whoever types last wins.',
        chaosCap: 'Crash! The two drafts overwrite each other into Weekly_Event_Plan_v2_CONFLICT.doc.',
        b2prompt: 'Both helpers are still grabbing the same pen. What now?',
        decoy: 'Ask them nicely not to touch each other’s files',
        calmCap: 'They behave for three whole seconds...',
        decoyFail: 'Crash again! Reminders do not stop slippery fingers.',
        fix: 'Open a separate desk for each (split the work)',
        fixCap: 'The desk splits in two: Desk A writes the report, Desk B plans the event. Both bars fill at once.',
        badgeKicker: 'Badge unlocked',
        badge: 'Desk Splitter',
        term: 'Worktree',
        termHuman: 'a desk of its own',
        takeaway: 'Each parallel task gets its own physical desk, so nothing overwrites or mixes.',
        next: 'Next: Groundhog Day Amnesia',
        svg: {
          sharedDesk: 'One shared desk',
          deskA: 'Desk A · Weekly Report',
          deskB: 'Desk B · Event Plan',
          weekly: 'Weekly',
          event: 'Event Plan',
          mergedFile: 'Weekly_Event_Plan_v2_CONFLICT.doc',
          calmBubble: 'We promise!'
        }
      },
      q2: {
        title: 'Groundhog Day Amnesia',
        unlock: 'Unlocks SOUL + MEMORY + Items',
        sceneCap: 'A few notes on the wall for now. Looks manageable.',
        b1prompt: 'Yesterday you said: skip the corporate fluff, lead with 3 key points. Today it forgot all of it.',
        b1card: 'Paste every chat log and random note onto the memory wall',
        b1cap: 'Chat logs, grocery lists, group chatter: all slapped onto the wall.',
        chaosCap: 'The wall hits 99% clutter, and last week’s cancelled dinner sneaks into today’s report.',
        b2prompt: 'The memory wall is about to burst. How do you make it remember cleanly?',
        decoy: 'Copy-paste the giant prompt by hand every single morning',
        decoyCap: 'It follows along, and your battery hits zero. Exhausting, not exactly peace of mind!',
        fix: 'Split into three: role handbook + one-page index + task board',
        fixCap: 'Sticky notes snap into place: SOUL.md holds long-term rules, MEMORY.md is a one-page index, Items keeps task pointers.',
        badgeKicker: 'Badge unlocked',
        badge: 'Tidy Mind',
        term: 'SOUL · MEMORY · Items',
        termHuman: 'handbook + index + task board',
        takeaway: 'Keep long-term rules and preferences in a short index, and drop one-off tasks on the board. Memory stops mixing things up.',
        next: 'Next: Quiet & Unblocked',
        svg: {
          memoryWall: 'Memory wall',
          clutter: 'Clutter',
          energy: 'Your energy',
          soul: 'SOUL.md · Long-term rules',
          memory: 'MEMORY.md · One-page index',
          items: 'Items · Task board',
          hall1: 'Last week’s cancelled',
          hall2: 'dinner got mixed in?',
          docTitle: 'Weekly'
        }
      },
      q3: {
        title: 'Quiet & Unblocked',
        unlock: 'Unlocks Automations + Needs you + NO_REPLY',
        sceneCap: 'The helper is on standby, both tracks are open.',
        b1prompt: 'A daily routine check, an external group notice to send, and a second report waiting behind it.',
        b1card: 'Hover over the terminal reporting every minute, and freeze at the group notice until I click OK',
        b1cap: 'You stare at the screen, the helper stares at you. Nobody can walk away.',
        chaosCap: 'Notifications spam the screen while the second report sits frozen behind the approval gate.',
        b2prompt: 'You want quiet, safe, and no frozen queue. Which card?',
        decoy: 'Let it rip and blast the all-hands group without asking',
        decoyCap: 'Red alert! One wrong send to the big group and you are famous for the wrong reason. Risky steps need a human yes.',
        fix: 'Scheduled sleep + a Needs you card at risky steps + quiet when idle',
        sleepCap: 'The helper sleeps on schedule and wakes only when the alarm rings.',
        wakeCap: 'The alarm rings. It wakes, runs the check, and stops at the group notice with a decision card.',
        needsTitle: 'Needs you',
        needsBody: 'Send this notice to the all-hands group now?',
        needsMeta: 'Risky step · runs only after your OK',
        approve: 'Approve send',
        needsCap: 'The card waits for you, and the helper does not sit idle: it finishes Track 2 (the weekly report) while you decide.',
        approvedCap: 'You click Approve, the notice goes out, Track 1 wraps up. The quiet check bows out: NO_REPLY.',
        badgeKicker: 'Badge unlocked',
        badge: 'Calm Captain',
        term: 'Automations · Needs you · NO_REPLY',
        termHuman: 'scheduled sleep + async approval + quiet exit',
        takeaway: 'Sleep quietly on schedule, pause risky steps for your yes without blocking the queue, and bow out silently when there is nothing to say.',
        svg: {
          track1: 'Track 1 · Check + Group notice',
          track2: 'Track 2 · Weekly report',
          notice: 'Group notice',
          report: 'Weekly report',
          risky: 'Risky',
          waiting: 'Needs you',
          blocked: 'Blocked',
          sorting: 'Sorting',
          done: 'Done',
          noReply: 'No new messages',
          noReplyTag: 'NO_REPLY',
          sentBubble: 'Sent to all-hands!',
          dangerSub: 'oh no'
        }
      },
      cheat: {
        title: 'Plain-language cheat sheet',
        sub: 'See one of these words in Orca? Come back and scan one line.',
        where: 'Where you meet it',
        items: [
          { term: 'Worktree', human: 'Independent desk', desc: 'Each parallel task gets its own desk, so nothing overwrites.', where: 'When several helpers work at once' },
          { term: 'SOUL.md', human: 'Role handbook', desc: 'Your long-term rules and voice, written once and reused.', where: 'In a project or helper setup file' },
          { term: 'MEMORY.md', human: 'One-page index', desc: 'A single page of preferences and habits, not a diary.', where: 'When a helper needs to remember your style' },
          { term: 'Items', human: 'Task board', desc: 'Holds pointers to tasks, so one-off work never pollutes memory.', where: 'When checking to-dos or handing off work' },
          { term: 'Automations', human: 'Alarm clock', desc: 'Wakes up on schedule, no need to watch it.', where: 'Daily checks and scheduled reports' },
          { term: 'Needs you', human: 'Approval card', desc: 'Pauses risky steps for your yes while other tasks keep moving.', where: 'When the sidebar flags something for your OK' },
          { term: 'NO_REPLY', human: 'Quiet exit', desc: 'Finishes quietly when there is nothing new to report.', where: 'When a scheduled check finds nothing' }
        ]
      },
      grad: {
        kicker: 'Orca Newbie Village Graduate',
        title: 'All three quests cleared. You speak fluent human Orca.',
        sub: 'Next time these words show up in the sidebar, no panic: they are just little levers for desks, memory, and pace.',
        badges: ['Desk Splitter', 'Tidy Mind', 'Calm Captain'],
        replay: 'Replay the village',
        cheatBtn: 'Open the cheat sheet',
        note: 'Progress stays in this browser only. Click around freely.'
      }
    }
  };

  const QUESTS = [
    { id: 'q1', decoyIcon: 'chat', fixIcon: 'split' },
    { id: 'q2', decoyIcon: 'clipboard', fixIcon: 'layers' },
    { id: 'q3', decoyIcon: 'send', fixIcon: 'clock' }
  ];

  const inOrca = (function () {
    try {
      return typeof orca !== 'undefined' && !!orca && !!orca.host;
    } catch (error) {
      return false;
    }
  })();

  function el(id) {
    return document.getElementById(id);
  }

  function freshQuest() {
    return { beat: 1, phase: 'idle', mood: 'working', captionKey: 'sceneCap', feedback: null, busy: false };
  }

  function loadSaved() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) return {};
      const data = JSON.parse(raw);
      return data && typeof data === 'object' ? data : {};
    } catch (error) {
      return {};
    }
  }

  const saved = loadSaved();
  const prefersDark = !!(window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches);
  const state = {
    lang: saved.lang === 'en' ? 'en' : 'zh',
    theme: saved.theme === 'dark' || saved.theme === 'light' ? saved.theme : prefersDark ? 'dark' : 'light',
    tab: 'quests',
    view: 0,
    completed: [false, false, false],
    qs: [freshQuest(), freshQuest(), freshQuest()]
  };

  if (Array.isArray(saved.completed)) {
    for (let i = 0; i < 3; i++) state.completed[i] = !!saved.completed[i];
  }
  if (state.completed.every(Boolean)) {
    state.view = 'grad';
  } else {
    state.view = state.completed.findIndex(function (done) { return !done; });
    if (state.view < 0) state.view = 0;
  }
  state.qs = [0, 1, 2].map(function (i) {
    if (!state.completed[i]) return freshQuest();
    return { beat: 3, phase: 'fix', mood: 'happy', captionKey: 'fixCap', feedback: null, busy: false };
  });

  // Inside Orca, adopt host colors but normalize any token that would be
  // unreadable on the host surface (for example a very faint border).
  (function adoptHostTokens() {
    if (!inOrca) return;
    try {
      function parseColor(raw) {
        if (!raw) return null;
        const val = String(raw).trim();
        const hex = val.match(/^#([0-9a-f]{3}|[0-9a-f]{6}|[0-9a-f]{8})$/i);
        if (hex) {
          let h = hex[1];
          if (h.length === 3) h = h.replace(/./g, function (c) { return c + c; });
          const a = h.length === 8 ? parseInt(h.slice(6, 8), 16) / 255 : 1;
          return { r: parseInt(h.slice(0, 2), 16), g: parseInt(h.slice(2, 4), 16), b: parseInt(h.slice(4, 6), 16), a: a };
        }
        const rgb = val.match(/rgba?\(\s*([\d.]+)[,\s]+([\d.]+)[,\s]+([\d.]+)(?:[,\s/]+([\d.]+%?))?\s*\)/i);
        if (rgb) {
          let a = 1;
          if (rgb[4] !== undefined) a = rgb[4].indexOf('%') >= 0 ? parseFloat(rgb[4]) / 100 : Number(rgb[4]);
          return { r: Number(rgb[1]), g: Number(rgb[2]), b: Number(rgb[3]), a: isNaN(a) ? 1 : a };
        }
        return null;
      }
      function over(top, bottom) {
        const a = top.a;
        return { r: top.r * a + bottom.r * (1 - a), g: top.g * a + bottom.g * (1 - a), b: top.b * a + bottom.b * (1 - a), a: 1 };
      }
      function mix(base, toward, t) {
        return { r: base.r + (toward.r - base.r) * t, g: base.g + (toward.g - base.g) * t, b: base.b + (toward.b - base.b) * t, a: 1 };
      }
      function relLum(c) {
        function ch(v) {
          v = v / 255;
          return v <= 0.03928 ? v / 12.92 : Math.pow((v + 0.055) / 1.055, 2.4);
        }
        return 0.2126 * ch(c.r) + 0.7152 * ch(c.g) + 0.0722 * ch(c.b);
      }
      function contrast(a, b) {
        const la = relLum(a);
        const lb = relLum(b);
        return (Math.max(la, lb) + 0.05) / (Math.min(la, lb) + 0.05);
      }
      function toHex(c) {
        function h(v) {
          return ('0' + Math.round(Math.max(0, Math.min(255, v))).toString(16)).slice(-2);
        }
        return '#' + h(c.r) + h(c.g) + h(c.b);
      }
      const rootStyle = getComputedStyle(document.documentElement);
      const bodyStyle = getComputedStyle(document.body);
      function readVar(name) {
        const raw = (rootStyle.getPropertyValue(name) || bodyStyle.getPropertyValue(name) || '').trim();
        return raw ? parseColor(raw) : null;
      }
      const bg = readVar('--orca-background') || parseColor(rootStyle.backgroundColor);
      if (!bg) return;
      const isDark = relLum(bg) < 0.35;
      state.theme = isDark ? 'dark' : 'light';
      const fb = isDark
        ? { surface: '#1a2128', fg: '#e9eff3', muted: '#98a6b2', border: '#2e3b46', accent: '#4cc3d1' }
        : { surface: '#fffdf7', fg: '#1d242c', muted: '#6d675a', border: '#dcd0b9', accent: '#0f7a88' };
      const fg = readVar('--orca-foreground') || parseColor(fb.fg);
      let surface = readVar('--orca-surface') || parseColor(fb.surface);
      if (surface.a < 1) surface = over(surface, bg);
      if (contrast(surface, bg) < 1.08) surface = mix(bg, fg, isDark ? 0.07 : 0.04);
      const hostMuted = readVar('--orca-muted');
      const muted = hostMuted && hostMuted.a >= 0.9 && contrast(hostMuted, surface) >= 3.8 ? hostMuted : parseColor(fb.muted);
      const hostBorder = readVar('--orca-border');
      let border;
      if (hostBorder && hostBorder.a >= 0.25 && contrast(over(hostBorder, surface), surface) >= 1.45) {
        border = over(hostBorder, surface);
      } else {
        border = mix(surface, fg, 0.18);
      }
      const hostAccent = readVar('--orca-accent');
      const accent = hostAccent && hostAccent.a >= 0.9 && contrast(hostAccent, surface) >= 2.4 ? hostAccent : parseColor(fb.accent);
      const out = document.documentElement.style;
      out.setProperty('--bg', toHex(bg));
      out.setProperty('--surface', toHex(surface));
      out.setProperty('--fg', toHex(fg));
      out.setProperty('--muted', toHex(muted));
      out.setProperty('--border', toHex(border));
      out.setProperty('--accent', toHex(accent));
      out.setProperty('--accent-ink', relLum(accent) > 0.35 ? '#06262b' : '#ffffff');
    } catch (error) {
      // Keep stylesheet defaults if host colors cannot be parsed.
    }
  })();

  let timers = [];
  function schedule(fn, ms) {
    const id = setTimeout(function () {
      timers = timers.filter(function (t) { return t !== id; });
      fn();
    }, ms);
    timers.push(id);
    return id;
  }
  function clearTimers() {
    timers.forEach(clearTimeout);
    timers = [];
  }

  function saveProgress() {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify({
        completed: state.completed,
        lang: state.lang,
        theme: state.theme
      }));
    } catch (error) {
      // Sandboxed iframes or private mode can block storage; the game still works.
    }
  }

  function L() {
    return I18N[state.lang] || I18N.zh;
  }

  // ---------------------------------------------------------------- icons & mascot

  function icon(name) {
    const paths = {
      spark: '<path d="M9 1.5 10.8 6l4.7 1.2-4.7 1.3L9 13l-1.8-4.5L2.5 7.2 7.2 6 9 1.5Z" fill="currentColor"/>',
      chat: '<path d="M2.5 3.5h11a1 1 0 0 1 1 1v6a1 1 0 0 1-1 1H8l-3.2 2.4v-2.4H2.5a1 1 0 0 1-1-1v-6a1 1 0 0 1 1-1Z" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linejoin="round"/>',
      split: '<rect x="2" y="2.5" width="5" height="9" rx="1.2" fill="none" stroke="currentColor" stroke-width="1.5"/><rect x="9" y="2.5" width="5" height="9" rx="1.2" fill="none" stroke="currentColor" stroke-width="1.5"/>',
      clipboard: '<rect x="3" y="3" width="10" height="11" rx="1.6" fill="none" stroke="currentColor" stroke-width="1.5"/><path d="M6 3V2h4v1M5.5 7h5M5.5 10h3.5" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" fill="none"/>',
      layers: '<path d="M8 2 2 5l6 3 6-3-6-3ZM2 8l6 3 6-3M2 11l6 3 6-3" fill="none" stroke="currentColor" stroke-width="1.4" stroke-linejoin="round" stroke-linecap="round"/>',
      send: '<path d="M2 8 14 2 10 14 7.4 9.2 2 8Z" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linejoin="round"/><path d="m7.4 9.2 3-3" stroke="currentColor" stroke-width="1.4" stroke-linecap="round"/>',
      clock: '<circle cx="8" cy="8.5" r="5.5" fill="none" stroke="currentColor" stroke-width="1.5"/><path d="M8 5.5v3.2l2 1.3M5.5 2.5 4.5 1M10.5 2.5 11.5 1" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round"/>',
      replay: '<path d="M3 8a5 5 0 1 0 1.6-3.7M3 3.2v2.6h2.6" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/>',
      moon: '<path d="M12.8 10.2A5.8 5.8 0 0 1 5.8 3.2a5.9 5.9 0 1 0 7 7Z" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linejoin="round"/>',
      sun: '<circle cx="8" cy="8" r="3" fill="none" stroke="currentColor" stroke-width="1.5"/><path d="M8 1.2v1.6M8 13.2v1.6M1.2 8h1.6M13.2 8h1.6M3.2 3.2l1.1 1.1M11.7 11.7l1.1 1.1M12.8 3.2l-1.1 1.1M4.3 11.7l-1.1 1.1" stroke="currentColor" stroke-width="1.5" stroke-linecap="round"/>'
    };
    return '<svg viewBox="0 0 16 16" class="ico" aria-hidden="true">' + (paths[name] || paths.spark) + '</svg>';
  }

  function medalSvg() {
    return '<svg class="medal-svg" viewBox="0 0 64 64" aria-hidden="true">' +
      '<path class="ribbon" d="M22 34 14 58l12-8 6 10 2-22Z"/>' +
      '<path class="ribbon ribbon2" d="M42 34 50 58 38 50l-6 10-2-22Z"/>' +
      '<circle cx="32" cy="28" r="18" class="medal-disc"/>' +
      '<circle cx="32" cy="28" r="13" class="medal-inner"/>' +
      '<path class="medal-star" d="m32 16.5 3.5 7 7.7 1.1-5.6 5.4 1.4 7.6-7-3.7-7 3.7 1.4-7.6-5.6-5.4 7.7-1.1Z"/>' +
      '</svg>';
  }

  function mascotSvg() {
    return '<g class="mascot">' +
      '<circle cx="40" cy="44" r="37" class="mascot-halo"/>' +
      '<g class="spout">' +
        '<path d="M45 14q-2-8 4-10M50 16q0-9 8-9M55 18q4-6 10-2" class="spout-line"/>' +
        '<circle cx="39" cy="9" r="2.4" class="spout-dot"/>' +
        '<circle cx="58" cy="6" r="2" class="spout-dot"/>' +
      '</g>' +
      '<path class="fin" d="M34 26q5-16 16-15-3 10-1 19Z"/>' +
      '<ellipse class="body" cx="40" cy="46" rx="28" ry="23"/>' +
      '<ellipse class="belly" cx="36" cy="58" rx="17" ry="10.5"/>' +
      '<path class="flipper" d="M58 54q10 4 9 13-8-1-13-6Z"/>' +
      '<g class="eye-normal">' +
        '<circle class="eye-white" cx="52" cy="40" r="5.6"/>' +
        '<circle class="pupil" cx="53.6" cy="41" r="2.6"/>' +
      '</g>' +
      '<g class="eye-x"><path d="m48 36 9 9M57 36l-9 9"/></g>' +
      '<g class="eye-sleep"><path d="M48 41q4 4 8 0"/></g>' +
      '<circle class="blush" cx="61" cy="49" r="4"/>' +
      '<g class="sparkle">' +
        '<path d="m14 16 2.5 5 5 2.5-5 2.5L14 31l-2.5-5-5-2.5 5-2.5Z"/>' +
        '<path d="m70 12 2 4 4 2-4 2-2 4-2-4-4-2 4-2Z"/>' +
        '<path d="m74 62 1.6 3.2 3.2 1.6-3.2 1.6L74 71.6l-1.6-3.2-3.2-1.6 3.2-1.6Z"/>' +
      '</g>' +
      '<g class="zzz">' +
        '<text x="66" y="24" class="z z1">z</text>' +
        '<text x="74" y="14" class="z z2">Z</text>' +
        '<text x="66" y="4" class="z z3">Z</text>' +
      '</g>' +
      '</g>';
  }

  function miniMascotSvg() {
    return '<svg viewBox="0 0 80 80" class="mini-mascot-svg" aria-hidden="true">' + mascotSvg() + '</svg>';
  }

  function standaloneMascotSvg() {
    return '<div class="mascot-happy"><svg viewBox="0 0 80 80" class="grad-mascot-svg" aria-hidden="true">' + mascotSvg() + '</svg></div>';
  }

  function helperSvg(letter, cls) {
    return '<g class="helper ' + cls + '">' +
      '<circle r="21" class="helper-body"/>' +
      '<circle cx="-7" cy="-5" r="3" class="helper-eye"/>' +
      '<circle cx="7" cy="-5" r="3" class="helper-eye"/>' +
      '<path d="M-7 6q7 6 14 0" class="helper-mouth"/>' +
      '<text x="0" y="-28" class="helper-tag">' + letter + '</text>' +
      '</g>';
  }

  // ---------------------------------------------------------------- scene 1

  function sceneQ1() {
    const s = L().q1.svg;
    let sparks = '';
    for (let i = 0; i < 8; i++) {
      const a = (Math.PI * 2 * i) / 8 + 0.2;
      const x1 = Math.cos(a) * 34;
      const y1 = Math.sin(a) * 26;
      const x2 = Math.cos(a) * 58;
      const y2 = Math.sin(a) * 44;
      sparks += '<line x1="' + x1.toFixed(1) + '" y1="' + y1.toFixed(1) + '" x2="' + x2.toFixed(1) + '" y2="' + y2.toFixed(1) + '" class="spark-line"/>';
    }
    return '<svg viewBox="0 0 600 300" aria-hidden="true">' +
      '<g transform="translate(36 14) scale(0.74)">' + mascotSvg() + '</g>' +
      '<g class="desk-single">' +
        '<rect x="66" y="112" width="468" height="160" rx="18" class="desk"/>' +
        '<text x="88" y="138" class="svg-label">' + s.sharedDesk + '</text>' +
      '</g>' +
      '<g class="desk-lanes">' +
        '<rect x="26" y="112" width="264" height="160" rx="18" class="lane lane-a"/>' +
        '<rect x="310" y="112" width="264" height="160" rx="18" class="lane lane-b"/>' +
        '<text x="46" y="134" class="svg-label">' + s.deskA + '</text>' +
        '<text x="330" y="134" class="svg-label">' + s.deskB + '</text>' +
        '<rect x="46" y="250" width="224" height="10" rx="5" class="bar-track"/>' +
        '<rect x="46" y="250" width="224" height="10" rx="5" class="bar-fill fill-a"/>' +
        '<g class="check check-a"><circle cx="250" cy="202" r="14" class="check-bg"/><path d="m243 202 5 5 10-11" class="check-path"/></g>' +
        '<rect x="330" y="250" width="224" height="10" rx="5" class="bar-track"/>' +
        '<rect x="330" y="250" width="224" height="10" rx="5" class="bar-fill fill-b"/>' +
        '<g class="check check-b"><circle cx="534" cy="202" r="14" class="check-bg"/><path d="m527 202 5 5 10-11" class="check-path"/></g>' +
      '</g>' +
      '<g transform="translate(300 96)">' +
        helperSvg('A', 'helper-a') +
        helperSvg('B', 'helper-b') +
      '</g>' +
      '<g transform="translate(300 150)">' +
        '<g class="doc doc-a">' +
          '<rect x="-46" y="-46" width="92" height="94" rx="10" class="doc-paper"/>' +
          '<path d="M30-46 46-30H30Z" class="doc-fold"/>' +
          '<text x="0" y="-12" class="doc-title">' + s.weekly + '</text>' +
          '<rect x="-28" y="2" width="56" height="5" rx="2.5" class="doc-line"/>' +
          '<rect x="-28" y="14" width="44" height="5" rx="2.5" class="doc-line"/>' +
          '<rect x="-28" y="26" width="52" height="5" rx="2.5" class="doc-line"/>' +
        '</g>' +
        '<g class="doc doc-b">' +
          '<rect x="-46" y="-46" width="92" height="94" rx="10" class="doc-paper doc-paper-b"/>' +
          '<path d="M30-46 46-30H30Z" class="doc-fold doc-fold-b"/>' +
          '<text x="0" y="-12" class="doc-title">' + s.event + '</text>' +
          '<rect x="-28" y="2" width="56" height="5" rx="2.5" class="doc-line"/>' +
          '<rect x="-28" y="14" width="48" height="5" rx="2.5" class="doc-line"/>' +
          '<rect x="-28" y="26" width="38" height="5" rx="2.5" class="doc-line"/>' +
        '</g>' +
      '</g>' +
      '<g transform="translate(300 184)">' +
        '<g class="sparks">' + sparks + '</g>' +
        '<g class="garbled">' +
          '<path d="M-44-12q10-8 20 0t20 0 20 0 20 0" class="garble-line"/>' +
          '<path d="M-38 2q12 9 24 0t24 0 20 0" class="garble-line"/>' +
          '<path d="M-30 16q10-7 20 0t20 0 22 0" class="garble-line"/>' +
        '</g>' +
      '</g>' +
      '<g transform="translate(300 262)">' +
        '<g class="merged-badge">' +
          '<rect x="-122" y="-13" width="244" height="26" rx="9" class="merged-plate"/>' +
          '<text x="0" y="5" text-anchor="middle" class="merged-text">' + s.mergedFile + '</text>' +
        '</g>' +
      '</g>' +
      '<g transform="translate(300 50)">' +
        '<g class="calm-bubble">' +
          '<rect x="-62" y="-18" width="124" height="36" rx="14" class="calm-plate"/>' +
          '<path d="M-16 18l-8 12 22-12Z" class="calm-plate"/>' +
          '<text x="0" y="5" text-anchor="middle" class="calm-text">' + s.calmBubble + '</text>' +
        '</g>' +
      '</g>' +
      '</svg>';
  }

  // ---------------------------------------------------------------- scene 2

  function sceneQ2() {
    const s = L().q2.svg;
    const binX = [14, 207, 400];
    const binW = 186;
    const binData = [
      { head: 'soul-head', label: s.soul },
      { head: 'memory-head', label: s.memory },
      { head: 'items-head', label: s.items }
    ];
    let bins = '';
    binData.forEach(function (bin, idx) {
      const x = binX[idx];
      const headPath = 'M' + (x + 12) + ' 206h' + (binW - 24) + 'a12 12 0 0 1 12 12v12H' + x + 'v-12a12 12 0 0 1 12-12Z';
      bins += '<g class="bin">' +
        '<rect x="' + x + '" y="206" width="' + binW + '" height="82" rx="12" class="bin-body"/>' +
        '<path d="' + headPath + '" class="bin-head ' + bin.head + '"/>' +
        '<text x="' + (x + 14) + '" y="223" class="bin-title">' + bin.label + '</text>' +
        '</g>';
    });

    let notes = '';
    for (let i = 0; i < 26; i++) {
      const col = i % 6;
      const row = Math.floor(i / 6);
      const x = 50 + col * 48 + (((i * 7) % 9) - 4);
      const y = 68 + row * 23 + (((i * 5) % 9) - 4);
      const rot = ((i * 13) % 25) - 12;
      const bin = i < 9 ? 0 : i < 18 ? 1 : 2;
      const slot = i < 9 ? i : i < 18 ? i - 9 : i - 18;
      const txAbs = binX[bin] + 33 + (slot % 5) * 30;
      const tyAbs = 250 + Math.floor(slot / 5) * 23;
      const delay = (i * 0.018).toFixed(3);
      notes += '<g transform="translate(' + x + ' ' + y + ')">' +
        '<g class="note c' + (i % 6) + (i < 4 ? ' pre' : '') + '" style="--tx:' + (txAbs - x) + 'px;--ty:' + (tyAbs - y) + 'px;--r:' + rot + 'deg;--d:' + delay + 's">' +
          '<rect x="-17" y="-12" width="34" height="24" rx="4" class="note-paper"/>' +
          '<rect x="-10" y="-4" width="20" height="2.5" rx="1.25" class="note-line"/>' +
          '<rect x="-10" y="2" width="13" height="2.5" rx="1.25" class="note-line"/>' +
          '<rect x="-10" y="7" width="17" height="2.5" rx="1.25" class="note-line"/>' +
        '</g>' +
        '</g>';
    }

    const docRows = [84, 106, 128].map(function (y) {
      return '<g>' +
        '<circle cx="498" cy="' + (y + 3) + '" r="6" class="check-bg"/>' +
        '<path d="M495 ' + (y + 3) + 'l2.4 2.4 4.6-5" class="check-path" style="stroke-width:1.8"/>' +
        '<rect x="510" y="' + y + '" width="50" height="6" rx="3" class="doc-line ok-line"/>' +
        '</g>';
    }).join('');

    return '<svg viewBox="0 0 600 300" aria-hidden="true">' +
      '<rect x="22" y="22" width="306" height="168" rx="16" class="wall"/>' +
      '<text x="36" y="46" class="svg-label">' + s.memoryWall + '</text>' +
      '<text x="148" y="44" class="svg-mini">' + s.clutter + '</text>' +
      '<rect x="198" y="35" width="72" height="9" rx="4.5" class="bar-track"/>' +
      '<rect x="198" y="35" width="72" height="9" rx="4.5" class="bar-fill clutter-fill"/>' +
      '<text id="clutterPct" x="314" y="44" class="svg-mini" text-anchor="end">18%</text>' +
      bins +
      notes +
      '<g class="energy">' +
        '<text x="336" y="27" class="svg-mini">' + s.energy + '</text>' +
        '<rect x="424" y="17" width="144" height="10" rx="5" class="bar-track"/>' +
        '<rect x="424" y="17" width="144" height="10" rx="5" class="bar-fill energy-fill"/>' +
      '</g>' +
      '<g transform="translate(404 30)">' +
        '<g class="hallucination">' +
          '<rect x="-70" y="-22" width="140" height="44" rx="13" class="hall-plate"/>' +
          '<path d="M-18 22l-10 12 26-9Z" class="hall-plate"/>' +
          '<text x="0" y="-3" text-anchor="middle" class="hall-text">' + s.hall1 + '</text>' +
          '<text x="0" y="12" text-anchor="middle" class="hall-text">' + s.hall2 + '</text>' +
        '</g>' +
      '</g>' +
      '<g transform="translate(352 72) scale(1.04)">' + mascotSvg() + '</g>' +
      '<g class="report-doc">' +
        '<rect x="474" y="38" width="104" height="152" rx="12" class="doc-paper"/>' +
        '<text x="526" y="62" text-anchor="middle" class="doc-title">' + s.docTitle + '</text>' +
        '<line x1="492" y1="71" x2="560" y2="71" class="doc-rule"/>' +
        '<g class="doc-idle">' +
          '<rect x="492" y="84" width="68" height="6" rx="3" class="doc-line"/>' +
          '<rect x="492" y="101" width="54" height="6" rx="3" class="doc-line"/>' +
          '<rect x="492" y="118" width="64" height="6" rx="3" class="doc-line"/>' +
          '<rect x="492" y="135" width="46" height="6" rx="3" class="doc-line"/>' +
        '</g>' +
        '<g class="doc-chaos">' +
          '<path d="M492 86q10-8 20 0t20 0 20 0" class="garble-line"/>' +
          '<rect x="492" y="101" width="56" height="6" rx="3" class="doc-line danger-line"/>' +
          '<path d="M492 121q12 8 24 0t24 0 20 0" class="garble-line"/>' +
          '<text x="526" y="160" text-anchor="middle" class="doc-bang">?!</text>' +
        '</g>' +
        '<g class="doc-fix">' + docRows + '</g>' +
      '</g>' +
      '</svg>';
  }

  // ---------------------------------------------------------------- scene 3

  function sceneQ3() {
    const s = L().q3.svg;
    const bubbleSeeds = [
      { x: 300, y: 42, w: 86 },
      { x: 500, y: 34, w: 76 },
      { x: 428, y: 94, w: 92 },
      { x: 552, y: 74, w: 70 },
      { x: 282, y: 176, w: 80 },
      { x: 468, y: 162, w: 88 },
      { x: 338, y: 232, w: 76 },
      { x: 520, y: 224, w: 82 },
      { x: 252, y: 110, w: 70 }
    ];
    let bubbles = '';
    bubbleSeeds.forEach(function (b, i) {
      const hw = b.w / 2;
      bubbles += '<g transform="translate(' + b.x + ' ' + b.y + ')">' +
        '<g class="bubble" style="--i:' + i + '">' +
          '<rect x="' + (-hw) + '" y="-13" width="' + b.w + '" height="26" rx="13" class="bubble-pill"/>' +
          '<circle cx="' + (-hw + 14) + '" cy="0" r="4.6" class="bubble-dot"/>' +
          '<rect x="' + (-hw + 25) + '" y="-6" width="' + (b.w - 40) + '" height="4" rx="2" class="bubble-line"/>' +
          '<rect x="' + (-hw + 25) + '" y="2" width="' + ((b.w - 40) * 0.6).toFixed(1) + '" height="4" rx="2" class="bubble-line"/>' +
        '</g>' +
        '</g>';
    });

    return '<svg viewBox="0 0 600 300" aria-hidden="true">' +
      '<rect x="22" y="128" width="156" height="132" rx="16" class="station"/>' +
      '<g transform="translate(158 86)">' +
        '<g class="ring">' +
          '<path d="M-26-14q-8-12 4-20M26-14q8-12-4-20" class="ring-arc"/>' +
          '<path d="M-36-6q-10-6-6-18M36-6q10-6 6-18" class="ring-arc ring-arc2"/>' +
        '</g>' +
        '<circle cx="-12" cy="-22" r="7" class="bell"/>' +
        '<circle cx="12" cy="-22" r="7" class="bell"/>' +
        '<circle r="19" class="clock-face"/>' +
        '<path d="M0 0v-10M0 0l7 4" class="clock-hand"/>' +
      '</g>' +
      '<g transform="translate(48 112) scale(1.06)">' + mascotSvg() + '</g>' +
      '<rect x="200" y="26" width="384" height="104" rx="16" class="lane-track lane-track1"/>' +
      '<rect x="200" y="158" width="384" height="112" rx="16" class="lane-track lane-track2"/>' +
      '<text x="218" y="48" class="svg-label">' + s.track1 + '</text>' +
      '<text x="218" y="180" class="svg-label">' + s.track2 + '</text>' +
      '<g class="task1">' +
        '<rect x="218" y="58" width="150" height="46" rx="10" class="task-card"/>' +
        '<text x="230" y="86" class="task-title">' + s.notice + '</text>' +
        '<g class="task1-badge">' +
          '<rect x="322" y="66" width="38" height="18" rx="5" class="badge-danger"/>' +
          '<text x="341" y="79" text-anchor="middle" class="badge-text">' + s.risky + '</text>' +
        '</g>' +
        '<g class="task1-check"><circle cx="348" cy="81" r="11" class="check-bg"/><path d="m342 81 4 4 8-9" class="check-path" style="stroke-width:2.4"/></g>' +
        '<rect x="218" y="112" width="150" height="6" rx="3" class="bar-track"/>' +
        '<rect x="218" y="112" width="150" height="6" rx="3" class="bar-fill task1-fill"/>' +
      '</g>' +
      '<g class="t1-waiting">' +
        '<rect x="394" y="58" width="168" height="46" rx="10" class="zone zone-warn"/>' +
        '<circle cx="414" cy="81" r="5" class="pulse-dot"/>' +
        '<text x="428" y="86" class="zone-text">' + s.waiting + '</text>' +
      '</g>' +
      '<g class="noreply">' +
        '<rect x="394" y="58" width="168" height="46" rx="10" class="zone zone-quiet"/>' +
        '<text x="478" y="77" text-anchor="middle" class="zone-text quiet-main">' + s.noReply + '</text>' +
        '<text x="478" y="93" text-anchor="middle" class="zone-tag">' + s.noReplyTag + '</text>' +
      '</g>' +
      '<g class="task2">' +
        '<rect x="218" y="190" width="150" height="46" rx="10" class="task-card"/>' +
        '<text x="230" y="218" class="task-title">' + s.report + '</text>' +
        '<g class="task2-check"><circle cx="348" cy="213" r="11" class="check-bg"/><path d="m342 213 4 4 8-9" class="check-path" style="stroke-width:2.4"/></g>' +
        '<rect x="218" y="244" width="150" height="6" rx="3" class="bar-track"/>' +
        '<rect x="218" y="244" width="150" height="6" rx="3" class="bar-fill task2-fill"/>' +
      '</g>' +
      '<g class="t2-blocked">' +
        '<rect x="394" y="190" width="168" height="50" rx="10" class="zone zone-danger"/>' +
        '<path d="M406 213h12v9h-12zM409 213v-3a3 3 0 0 1 6 0v3" class="lock-icon"/>' +
        '<text x="430" y="220" class="zone-text">' + s.blocked + '</text>' +
      '</g>' +
      '<g class="t2-sorting">' +
        '<rect x="394" y="190" width="168" height="50" rx="10" class="zone"/>' +
        '<circle cx="414" cy="215" r="6" class="spinner-ring"/>' +
        '<text x="430" y="220" class="zone-text">' + s.sorting + '</text>' +
      '</g>' +
      '<g class="t2-done">' +
        '<rect x="394" y="190" width="168" height="50" rx="10" class="zone zone-success"/>' +
        '<circle cx="414" cy="215" r="11" class="check-bg"/>' +
        '<path d="m408 215 4 4 8-9" class="check-path" style="stroke-width:2.4"/>' +
        '<text x="432" y="220" class="zone-text">' + s.done + '</text>' +
      '</g>' +
      bubbles +
      '<g transform="translate(300 150)">' +
        '<g class="danger-banner">' +
          '<circle r="50" class="siren-ring s1"/>' +
          '<circle r="50" class="siren-ring s2"/>' +
          '<rect x="-158" y="-46" width="316" height="92" rx="18" class="danger-plate"/>' +
          '<text x="0" y="-3" text-anchor="middle" class="danger-title">' + s.sentBubble + '</text>' +
          '<text x="0" y="21" text-anchor="middle" class="danger-sub">' + s.dangerSub + '</text>' +
        '</g>' +
      '</g>' +
      '</svg>';
  }

  function sceneSvg(id) {
    if (id === 'q1') return sceneQ1();
    if (id === 'q2') return sceneQ2();
    return sceneQ3();
  }

  // ---------------------------------------------------------------- chrome & views

  function renderChrome() {
    const ui = L().ui;
    document.documentElement.lang = state.lang === 'zh' ? 'zh-CN' : 'en';
    document.title = ui.docTitle;
    const badge = el('brandBadge');
    if (badge) badge.innerHTML = miniMascotSvg();
    const kicker = el('brandKicker');
    if (kicker) kicker.textContent = ui.brandTag;
    const title = el('brandTitle');
    if (title) title.textContent = ui.brand;
    const sub = el('brandSub');
    if (sub) sub.textContent = ui.sub;
    const langBtn = el('langBtn');
    if (langBtn) {
      langBtn.textContent = ui.langBtn;
      langBtn.setAttribute('aria-label', ui.langLabel);
      langBtn.title = ui.langLabel;
    }
    const foot = el('foot');
    if (foot) foot.textContent = ui.foot;
    applyTheme();
  }

  function applyTheme() {
    document.documentElement.dataset.theme = state.theme;
    const btn = el('themeBtn');
    if (!btn) return;
    btn.hidden = inOrca;
    btn.innerHTML = icon(state.theme === 'light' ? 'moon' : 'sun');
    btn.title = state.theme === 'light' ? L().ui.themeToDark : L().ui.themeToLight;
    btn.setAttribute('aria-label', btn.title);
  }

  function renderTabs() {
    const tabs = el('tabs');
    if (!tabs) return;
    const ui = L().ui;
    const items = [
      ['quests', ui.tabQuests],
      ['cheat', ui.tabCheat]
    ];
    tabs.innerHTML = items.map(function (item) {
      const active = state.tab === item[0];
      return '<button type="button" role="tab" class="tab' + (active ? ' active' : '') + '" data-tab="' + item[0] + '" aria-selected="' + active + '">' + item[1] + '</button>';
    }).join('');
  }

  function renderAll() {
    renderChrome();
    renderTabs();
    renderMain();
  }

  function renderMain() {
    if (state.tab === 'cheat') renderCheat();
    else renderQuestsView();
  }

  function levelChipsHtml() {
    const ui = L().ui;
    const allDone = state.completed.every(Boolean);
    let html = QUESTS.map(function (q, i) {
      const locked = i > 0 && !state.completed[i - 1];
      const done = state.completed[i];
      const active = state.view === i;
      return '<button type="button" class="level-chip' + (active ? ' active' : '') + (done ? ' done' : '') + (locked ? ' locked' : '') +
        '" data-action="chip" data-quest="' + i + '"' + (locked ? ' disabled' : '') +
        ' title="' + (locked ? ui.lockedTip : '') + '" aria-pressed="' + active + '">' +
        '<span class="lv-num">Lv.' + (i + 1) + '</span>' +
        (done ? '<span class="chip-check" aria-hidden="true">✓</span>' : '') +
        '<span class="lv-name">' + ui.short[i] + '</span>' +
        '</button>';
    }).join('');
    if (allDone) {
      const active = state.view === 'grad';
      html += '<button type="button" class="level-chip grad-chip' + (active ? ' active' : '') + '" data-action="chip" data-quest="grad" aria-pressed="' + active + '">' +
        '<span class="lv-num">★</span><span class="lv-name">' + ui.gradChip + '</span></button>';
    }
    return html;
  }

  function renderLevelStrip() {
    const strip = el('levelStrip');
    if (strip) strip.innerHTML = levelChipsHtml();
  }

  function needsDockHtml() {
    const q3 = L().q3;
    return '<div class="needs-dock">' +
      '<div class="needs-card">' +
        '<div class="needs-icon" aria-hidden="true">' + icon('clock') + '</div>' +
        '<div class="needs-copy">' +
          '<span class="needs-meta">' + q3.needsMeta + '</span>' +
          '<strong>' + q3.needsTitle + '</strong>' +
          '<p>' + q3.needsBody + '</p>' +
        '</div>' +
        '<button type="button" class="btn primary approve-btn" id="approveBtn" data-action="approve">' + q3.approve + '</button>' +
      '</div>' +
      '</div>';
  }

  function questHtml(i) {
    const q = QUESTS[i];
    const qs = state.qs[i];
    const c = L()[q.id];
    const ui = L().ui;
    return '<section class="quest">' +
      '<div class="quest-head">' +
        '<div class="quest-title-row">' +
          '<span class="lv-tag">Lv.' + (i + 1) + '</span>' +
          '<h2>' + c.title + '</h2>' +
          '<button type="button" class="replay-btn" data-action="replay" title="' + ui.replay + '">' + icon('replay') + '<span>' + ui.replay + '</span></button>' +
        '</div>' +
        '<p class="unlock-line"><span class="unlock-dot" aria-hidden="true"></span>' + c.unlock + '</p>' +
      '</div>' +
      '<div class="stage-shell" id="stageShell" data-phase="' + qs.phase + '">' +
        '<div class="stage" id="stage" data-scene="' + q.id + '" data-phase="' + qs.phase + '" data-mood="' + qs.mood + '">' +
          sceneSvg(q.id) +
        '</div>' +
        (q.id === 'q3' ? needsDockHtml() : '') +
        '<p class="stage-caption" id="stageCaption" aria-live="polite">' + (c[qs.captionKey] || '') + '</p>' +
      '</div>' +
      '<div class="beat-area" id="beatArea"></div>' +
      '</section>';
  }

  function renderQuestsView() {
    const main = el('main');
    if (!main) return;
    main.innerHTML = '<div class="level-strip" id="levelStrip"></div><div id="questBody"></div>';
    renderLevelStrip();
    const body = el('questBody');
    if (state.view === 'grad') {
      body.innerHTML = gradHtml();
      return;
    }
    body.innerHTML = questHtml(state.view);
    renderBeat();
    const qs = state.qs[state.view];
    updateDynamicBits(qs ? qs.phase : 'idle');
  }

  function stepTrackHtml(beat) {
    const labels = L().ui.stepShort;
    const parts = [];
    for (let n = 0; n < 3; n++) {
      if (n > 0) parts.push('<li class="step-line" aria-hidden="true"></li>');
      const done = beat > n + 1 || beat === 3;
      const active = beat === n + 1 && beat !== 3;
      parts.push('<li class="step-item' + (done ? ' done' : active ? ' active' : '') + '">' +
        '<span class="step-pip">' + (done ? '✓' : n + 1) + '</span>' +
        '<span class="step-name">' + labels[n] + '</span>' +
        '</li>');
    }
    return '<ol class="step-track" aria-hidden="true">' + parts.join('') + '</ol>';
  }

  function unlockHtml(i, c, ui) {
    const nextLabel = i < 2 ? c.next : ui.seeGrad;
    return '<div class="unlock-panel">' +
        '<div class="unlock-medal">' + medalSvg() + '</div>' +
        '<div class="unlock-copy">' +
          '<span class="kicker">' + c.badgeKicker + '</span>' +
          '<h3>' + c.badge + '</h3>' +
          '<div class="term-reveal"><code>' + c.term + '</code><span>' + c.termHuman + '</span></div>' +
          '<p class="takeaway"><span class="takeaway-label">' + ui.takeawayLabel + '</span>' + c.takeaway + '</p>' +
        '</div>' +
      '</div>' +
      '<div class="unlock-actions">' +
        '<button type="button" class="btn primary wide" data-action="next">' + nextLabel + '<span aria-hidden="true">→</span></button>' +
        '<button type="button" class="btn ghost" data-action="replay">' + ui.replay + '</button>' +
      '</div>';
  }

  function feedbackHtml(feedback, c) {
    const ui = L().ui;
    return '<div class="feedback bad" role="status">' +
      '<span class="feedback-icon" aria-hidden="true">!</span>' +
      '<div><strong>' + ui.retryTitle + '</strong><p>' + (c[feedback.key] || '') + '</p></div>' +
      '</div>';
  }

  function renderBeat() {
    const area = el('beatArea');
    if (!area) return;
    const i = state.view;
    if (typeof i !== 'number') return;
    const q = QUESTS[i];
    const qs = state.qs[i];
    const c = L()[q.id];
    const ui = L().ui;
    let html = stepTrackHtml(qs.beat);

    if (qs.beat === 1) {
      html += '<div class="beat-block">' +
        '<div class="beat-head"><span class="beat-num">1</span><span>' + ui.step1 + '</span></div>' +
        '<p class="beat-prompt">' + c.b1prompt + '</p>' +
        '<button type="button" class="action-card trigger-card" data-action="beat1"' + (qs.busy ? ' disabled' : '') + '>' +
          '<span class="action-icon">' + icon('spark') + '</span>' +
          '<span class="action-text">' + c.b1card + '</span>' +
          '<span class="action-arrow" aria-hidden="true">→</span>' +
        '</button>' +
        '</div>';
    } else if (qs.beat === 2) {
      const wrong = qs.feedback && qs.feedback.choice === 'decoy';
      html += '<div class="beat-block">' +
        '<div class="beat-head"><span class="beat-num">2</span><span>' + ui.step2 + '</span></div>' +
        '<p class="beat-prompt">' + c.b2prompt + '</p>' +
        '<div class="card-grid' + (qs.busy ? ' is-busy' : '') + '">' +
          '<button type="button" class="action-card' + (wrong ? ' is-wrong' : '') + '" data-action="card" data-card="decoy"' + (qs.busy ? ' disabled' : '') + '>' +
            '<span class="action-icon">' + icon(q.decoyIcon) + '</span>' +
            '<span class="action-text">' + c.decoy + '</span>' +
          '</button>' +
          '<button type="button" class="action-card" data-action="card" data-card="fix"' + (qs.busy ? ' disabled' : '') + '>' +
            '<span class="action-icon">' + icon(q.fixIcon) + '</span>' +
            '<span class="action-text">' + c.fix + '</span>' +
          '</button>' +
        '</div>' +
        (qs.feedback ? feedbackHtml(qs.feedback, c) : '') +
        '</div>';
    } else {
      html += unlockHtml(i, c, ui);
    }
    area.innerHTML = html;
  }

  function gradHtml() {
    const g = L().grad;
    const medals = g.badges.map(function (b, i) {
      return '<div class="grad-medal">' + medalSvg() + '<strong>' + b + '</strong><em>Lv.' + (i + 1) + '</em></div>';
    }).join('');
    return '<section class="grad-card">' +
      '<div class="grad-mascot">' + standaloneMascotSvg() + '</div>' +
      '<span class="kicker">' + g.kicker + '</span>' +
      '<h2>' + g.title + '</h2>' +
      '<p class="grad-sub">' + g.sub + '</p>' +
      '<div class="grad-medals">' + medals + '</div>' +
      '<div class="grad-actions">' +
        '<button type="button" class="btn primary wide" data-action="grad-cheat">' + g.cheatBtn + '</button>' +
        '<button type="button" class="btn ghost" data-action="grad-replay">' + g.replay + '</button>' +
      '</div>' +
      '<p class="grad-note">' + g.note + '</p>' +
      '</section>';
  }

  function renderCheat() {
    const main = el('main');
    if (!main) return;
    const c = L().cheat;
    main.innerHTML = '<section class="cheat">' +
      '<div class="cheat-head"><h2>' + c.title + '</h2><p>' + c.sub + '</p></div>' +
      '<div class="cheat-grid">' +
      c.items.map(function (it, idx) {
        return '<article class="cheat-card tone-' + (idx % 4) + '">' +
          '<div class="cheat-top"><code class="cheat-term">' + it.term + '</code><h3>' + it.human + '</h3></div>' +
          '<p class="cheat-desc">' + it.desc + '</p>' +
          '<p class="cheat-where"><span class="where-label">' + c.where + '</span>' + it.where + '</p>' +
          '</article>';
      }).join('') +
      '</div></section>';
  }

  // ---------------------------------------------------------------- state transitions

  function updateDynamicBits(phase) {
    const pct = el('clutterPct');
    if (pct) {
      const map = { idle: '18%', chaos: '99%', drain: '99%', fix: '8%' };
      pct.textContent = map[phase] || '18%';
    }
    syncDock();
  }

  function syncDock() {
    const btn = el('approveBtn');
    if (!btn) return;
    const active = state.view === 2 && state.qs[2] && state.qs[2].phase === 'awaiting';
    btn.disabled = !active;
  }

  function setPhase(phase, mood) {
    if (typeof state.view !== 'number') return;
    const qs = state.qs[state.view];
    if (!qs) return;
    qs.phase = phase;
    if (mood) qs.mood = mood;
    const stage = el('stage');
    if (stage) {
      stage.dataset.phase = phase;
      stage.dataset.mood = qs.mood;
    }
    const shell = el('stageShell');
    if (shell) shell.dataset.phase = phase;
    updateDynamicBits(phase);
  }

  function setCaption(key) {
    if (typeof state.view !== 'number') return;
    const qs = state.qs[state.view];
    if (!qs) return;
    qs.captionKey = key;
    const cap = el('stageCaption');
    if (cap) {
      const c = L()[QUESTS[state.view].id];
      cap.textContent = (c && c[key]) || '';
    }
  }

  function triggerBeat1() {
    const i = state.view;
    if (typeof i !== 'number') return;
    const qs = state.qs[i];
    if (!qs || qs.beat !== 1 || qs.busy) return;
    qs.busy = true;
    setPhase('chaos', 'dizzy');
    setCaption('chaosCap');
    renderBeat();
    schedule(function () {
      if (state.qs[i] !== qs) return;
      qs.busy = false;
      qs.beat = 2;
      qs.feedback = null;
      if (state.view === i && state.tab === 'quests') renderBeat();
    }, 1500);
  }

  function chooseCard(which) {
    const i = state.view;
    if (typeof i !== 'number') return;
    const qs = state.qs[i];
    if (!qs || qs.beat !== 2 || qs.busy) return;

    if (which === 'decoy') {
      qs.busy = true;
      qs.feedback = null;
      if (i === 0) {
        setPhase('calm', 'working');
        setCaption('calmCap');
        renderBeat();
        schedule(function () {
          if (state.qs[i] !== qs) return;
          setPhase('chaos', 'dizzy');
          setCaption('decoyFail');
          qs.feedback = { tone: 'bad', key: 'decoyFail', choice: 'decoy' };
          qs.busy = false;
          if (state.view === i && state.tab === 'quests') renderBeat();
        }, 950);
      } else {
        if (i === 1) {
          setPhase('drain', 'tired');
        } else {
          setPhase('danger', 'dizzy');
        }
        setCaption('decoyCap');
        qs.feedback = { tone: 'bad', key: 'decoyCap', choice: 'decoy' };
        renderBeat();
        schedule(function () {
          if (state.qs[i] !== qs) return;
          qs.busy = false;
          if (state.view === i && state.tab === 'quests') renderBeat();
        }, i === 1 ? 1300 : 1200);
      }
      return;
    }

    // correct card
    qs.busy = true;
    qs.feedback = null;
    if (i === 0) {
      setPhase('fix', 'happy');
      setCaption('fixCap');
      renderBeat();
      schedule(function () {
        if (state.qs[i] !== qs) return;
        completeQuest(0);
      }, 2400);
    } else if (i === 1) {
      setPhase('fix', 'happy');
      setCaption('fixCap');
      renderBeat();
      schedule(function () {
        if (state.qs[i] !== qs) return;
        completeQuest(1);
      }, 2700);
    } else {
      setPhase('sleep', 'sleep');
      setCaption('sleepCap');
      renderBeat();
      schedule(function () {
        if (state.qs[2] !== qs) return;
        setPhase('waking', 'working');
        setCaption('wakeCap');
      }, 1300);
      schedule(function () {
        if (state.qs[2] !== qs) return;
        setPhase('awaiting', 'working');
        setCaption('needsCap');
      }, 2600);
    }
  }

  function approveNeeds() {
    if (state.view !== 2) return;
    const qs = state.qs[2];
    if (!qs || !qs.busy || qs.phase !== 'awaiting') return;
    setPhase('approved', 'happy');
    setCaption('approvedCap');
    schedule(function () {
      if (state.qs[2] !== qs) return;
      completeQuest(2);
    }, 2400);
  }

  function completeQuest(i) {
    const qs = state.qs[i];
    if (!qs) return;
    qs.beat = 3;
    qs.busy = false;
    qs.feedback = null;
    qs.mood = 'happy';
    if (i === 0 || i === 1) qs.phase = 'fix';
    state.completed[i] = true;
    saveProgress();
    if (state.view === i && state.tab === 'quests') {
      const stage = el('stage');
      if (stage) {
        stage.dataset.phase = qs.phase;
        stage.dataset.mood = 'happy';
      }
      renderLevelStrip();
      renderBeat();
      updateDynamicBits(qs.phase);
    }
  }

  function replayQuest() {
    const i = state.view;
    if (typeof i !== 'number') return;
    clearTimers();
    state.qs[i] = freshQuest();
    renderQuestsView();
  }

  function replayAll() {
    clearTimers();
    state.completed = [false, false, false];
    state.qs = [freshQuest(), freshQuest(), freshQuest()];
    state.view = 0;
    state.tab = 'quests';
    saveProgress();
    renderTabs();
    renderQuestsView();
    scrollTop();
  }

  function nextQuest() {
    const i = state.view;
    if (typeof i !== 'number' || i >= 2) {
      state.view = 'grad';
      state.tab = 'quests';
      renderTabs();
      renderQuestsView();
      scrollTop();
      return;
    }
    state.view = i + 1;
    renderQuestsView();
    scrollTop();
  }

  function scrollTop() {
    try {
      window.scrollTo(0, 0);
    } catch (error) {
      // ignore
    }
  }

  function setTab(tab) {
    if (tab !== 'quests' && tab !== 'cheat') return;
    if (state.tab === tab) return;
    state.tab = tab;
    renderTabs();
    renderMain();
  }

  function toggleLang() {
    state.lang = state.lang === 'zh' ? 'en' : 'zh';
    saveProgress();
    renderAll();
  }

  function toggleTheme() {
    state.theme = state.theme === 'light' ? 'dark' : 'light';
    saveProgress();
    applyTheme();
  }

  // ---------------------------------------------------------------- events & boot

  document.addEventListener('click', function (event) {
    const tabBtn = event.target.closest('[data-tab]');
    if (tabBtn) {
      setTab(tabBtn.dataset.tab);
      return;
    }
    const actionEl = event.target.closest('[data-action]');
    if (!actionEl) return;
    const action = actionEl.dataset.action;
    if (action === 'chip') {
      const q = actionEl.dataset.quest;
      if (q === 'grad') {
        if (state.completed.every(Boolean)) {
          state.view = 'grad';
          renderQuestsView();
          scrollTop();
        }
        return;
      }
      const idx = Number(q);
      if (idx === state.view) return;
      if (idx > 0 && !state.completed[idx - 1]) return;
      if (typeof state.view === 'number') {
        const prev = state.qs[state.view];
        if (prev.busy && !state.completed[state.view]) state.qs[state.view] = freshQuest();
      }
      clearTimers();
      state.view = idx;
      renderQuestsView();
      scrollTop();
    } else if (action === 'replay') {
      replayQuest();
    } else if (action === 'beat1') {
      triggerBeat1();
    } else if (action === 'card') {
      chooseCard(actionEl.dataset.card);
    } else if (action === 'next') {
      nextQuest();
    } else if (action === 'approve') {
      approveNeeds();
    } else if (action === 'grad-replay') {
      replayAll();
    } else if (action === 'grad-cheat') {
      setTab('cheat');
    }
  });

  const langBtn = el('langBtn');
  if (langBtn) langBtn.addEventListener('click', toggleLang);
  const themeBtn = el('themeBtn');
  if (themeBtn) themeBtn.addEventListener('click', toggleTheme);

  renderAll();
})();
