(function () {
  'use strict';

  const STORAGE_KEY = 'learn-orca:v2';
  const STORAGE_VERSION = 2;
  const LEGACY_STORAGE_KEYS = ['learn-orca-v1'];

  const I18N = {
    zh: {
      ui: {
        docTitle: 'Orca 新手村 · Learn Orca',
        brandTag: 'Learn Orca',
        brand: 'Orca 新手村',
        sub: '6 个小关卡，3 分钟玩懂 Orca 怎么干活',
        tabQuests: '闯关',
        tabCheat: '人话速查卡',
        gradChip: '查看毕业证',
        gradProgress: '毕业证进度',
        gradLeft: '再过 {n} 关解锁可分享的毕业证',
        short: ['开箱', '分桌', '记忆', '组队', '省心', '遥控'],
        linkCopied: '链接已复制，粘到浏览器里打开就行',
        linkCancelled: '已取消打开链接',
        storageBlocked: '当前环境禁用了本地存储，进度只在本次打开期间保留。',
        replay: '重玩本关',
        stepShort: ['翻车', '选牌', '升级'],
        step1: '第 1 步 · 先看它怎么翻车',
        step2: '第 2 步 · 挑一张牌',
        retryTitle: '这招没成，再挑一张',
        seeGrad: '领取毕业证',
        takeawayLabel: '人话总结',
        foot: '离线可玩',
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
        next: '下一关：记忆 · 怎么天天都要从头教',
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
        next: '下一关：组队 · 别把所有活塞进一个聊天框',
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
        next: '下一关：遥控 · 人不在电脑前也能点拍板',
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
      chat: {
        title: '告别黑框，额度撞墙也不慌',
        unlock: '解锁 Chat UI + 切模型 / 看额度换号',
        sceneCap: '一个黑乎乎的命令行窗口，一篇写到一半的长稿。',
        b1prompt: '你第一次打开 AI 助手，迎面一个黑框；稿子写到一半，额度条还亮了红灯。',
        b1card: '硬着头皮在黑框里硬敲，撞额度干等',
        chaosCap: '黑框报错一片红，额度冲到 100% 上锁，稿子卡在半路。',
        b2prompt: '黑框看不懂，额度又见底，稿子还想接着写，怎么办？',
        decoy: '干脆关掉重来，换个网页把上下文重贴一遍',
        decoyCap: '进度条直接归零：前面聊的半小时全白干了！',
        fix: '切进 Chat UI + 瞄一眼额度条，原地切模型 / 换账号续跑',
        fixCap: '黑框变成清爽的聊天气泡，额度从红色模型 A 切到绿色模型 B，稿子接着写完，上下文一句没丢。',
        badgeKicker: '获得徽章',
        badge: '开箱顺手',
        term: 'Chat UI · Model & Quota Switch',
        termHuman: '聊天界面 + 切模型看额度',
        takeaway: '不用背命令，像聊天一样下指令；额度见底就原地换模型或换号，进度接着跑。',
        next: '下一关：分桌 · 两份稿子撞车了',
        svg: {
          term: '命令行',
          err: 'Error: rate limit',
          chat: 'Chat UI',
          you: '帮我把周报写完',
          bot: '好的，接着第 3 段写',
          quota: '额度条',
          modelA: '模型 A',
          modelB: '模型 B · 备用号',
          locked: '100% 额度耗尽',
          draft: '长稿进度',
          reset: '上下文清零'
        }
      },
      fleet: {
        title: '别把所有活塞进一个聊天框',
        unlock: '解锁 Bot + Worker + Agent Mail',
        sceneCap: '写稿、查资料、排版三件事，都等着同一个聊天框。',
        b1prompt: '这周要同时搞定：写一篇稿子、查一堆资料、把格式排漂亮。',
        b1card: '把所有杂活全塞进同一个聊天窗',
        chaosCap: '三条话题缠成一团毛线：上下文串台警告！',
        b2prompt: '一个聊天框扛不住三件事，怎么分？',
        decoy: '自己同时开 8 个聊天窗来回复制粘贴',
        decoyCap: '8 个窗口一起抖，人先被自己累晕了！',
        fix: '养一个常驻大管家 Bot，重活装信封（Agent Mail）派给后台 Worker',
        fixCap: '你只跟大管家说话；它把调研和排版装进信封派给两个安静的 Worker，完工回执一封封飞回来。',
        badgeKicker: '获得徽章',
        badge: '大管家',
        term: 'Bot · Worker · Agent Mail',
        termHuman: '常驻管家 + 后台帮手 + 派活信封',
        takeaway: '你只跟一个常驻管家说话，重活装进信封派给后台帮手，各干各的不串台。',
        next: '下一关：省心 · 别吵我，也别卡死',
        svg: {
          oneChat: '一个聊天框',
          write: '写稿',
          research: '调研',
          format: '排版',
          warn: '上下文串台警告',
          tabs: '8 个窗口',
          you: '你',
          bot: '大管家 Bot',
          w1: 'Worker 1 · 调研',
          w2: 'Worker 2 · 排版',
          mail: 'Agent Mail',
          done: '回执'
        }
      },
      mobile: {
        title: '人不在电脑前也能点拍板',
        unlock: '解锁 Orca Mobile + 端到端加密配对',
        sceneCap: '你窝在沙发上，家里电脑的助手停在一张「等你拍板」卡前。',
        b1prompt: '你出门散步了，家里电脑上的助手要发群通知，正等你点头。',
        b1card: '尝试自己配复杂内网穿透 / VPN',
        chaosCap: '网线缠成一团红，连接超时，拍板卡还在原地等。',
        b2prompt: '人不在电脑前，又想马上点拍板，选哪张？',
        decoy: '赶紧打车回家开电脑点一下确定',
        decoyCap: '为了点个按钮跑一趟，40 分钟没了，太折腾了！',
        fix: '扫码连上 Orca Mobile（端到端加密遥控）',
        pairCap: '扫一下码，手机和家里电脑配对成功，中继上了锁，只负责转交看不见内容。',
        phoneCap: '拍板卡出现在手机上了，就在手机屏幕上点「批准发送」。',
        approvedCap: '加密小包穿过中继飞回家，电脑立刻收工变绿。',
        approve: '批准发送',
        badgeKicker: '获得徽章',
        badge: '躺赢遥控',
        term: 'Orca Mobile · E2EE Relay',
        termHuman: '手机遥控 + 端到端加密中继',
        takeaway: '手机扫码配对就能远程拍板，中继只转交加密小包，看不见你的内容。',
        svg: {
          phone: '你的手机',
          relay: '中继看不见内容',
          e2ee: 'E2EE',
          pc: '家里电脑',
          needs: '等你拍板',
          notice: '发群通知？',
          timeout: '连接超时',
          taxi: '打车回家 · 40 分钟',
          scan: '扫码配对',
          done: '已发送'
        }
      },
      cheat: {
        title: '人话速查卡',
        sub: '6 个核心机关，一张图看懂，点一下就能回去再练一遍。',
        where: '在 Orca 哪里看得到',
        done: '已掌握',
        open: '待挑战',
        practice: '去练这关',
        zoom: '点击看位置',
        zoomAria: '放大看位置',
        close: '关闭',
        items: [
          { terms: ['Chat UI', 'Model & Quota'], human: '聊天界面 + 切模型看额度', desc: '像聊天一样下指令；额度快用完就原地换模型或换号，上下文不丢。', where: '主窗口顶部的 Chat 切换和模型 / 额度胶囊', steps: ['看主窗口顶部：点「Chat」切到聊天界面，告别黑框终端。', '旁边的模型 / 额度胶囊显示当前模型和剩余额度，快见底就点它换模型或换号。'] },
          { terms: ['Worktree'], human: '独立桌面', desc: '每个并行任务独占一张桌面，互不覆盖、绝不串台。', where: '左侧栏项目下面的 Worktree 行', steps: ['左侧栏的项目下面，每个并行任务各占一行，这一行就是它自己的桌面。', '每行右边的小圆点是它自己的状态灯，一个在忙一个完工，互不影响。'] },
          { terms: ['SOUL.md', 'MEMORY.md', 'Items'], human: '岗位手册 + 一页索引 + 任务白板', desc: '长期规矩写进手册，偏好留一页索引，临时任务只在白板放指针。', where: '助手主页的 SOUL.md / MEMORY.md 和 Items 列', steps: ['打开助手主页，顶部就是 SOUL.md（岗位手册）和 MEMORY.md（一页索引）。', '右边的 Items 列是任务白板，临时的活只在这里放一张卡。'] },
          { terms: ['Bot', 'Worker', 'Agent Mail'], human: '常驻管家 + 后台帮手 + 派活信封', desc: '你只跟一个管家说话，重活装信封派给后台帮手，完工自动回执。', where: '左侧栏 Bots 和挂在下面的 Worker', steps: ['左侧栏 Bots 里的常驻管家，就是你平时聊天的那一个。', '它下面挂着后台 Worker，派活和回执都装在 Agent Mail 信封里来回走。'] },
          { terms: ['Automations', 'Needs you', 'NO_REPLY'], human: '定时闹钟 + 等你拍板 + 没事闭嘴', desc: '到点自己醒，高危动作挂卡等你点头不卡队列，没新情况就安静退场。', where: '左侧栏 Automations 和琥珀色 Needs you 卡', steps: ['左侧栏 Automations 里是定时任务：几点醒、多久跟进一次，都在这一行。', '需要你点头时会冒出琥珀色的 Needs you 卡，其余没事的任务安静不出声。'] },
          { terms: ['Orca Mobile', 'E2EE'], human: '手机遥控 + 端到端加密', desc: '扫码把手机和电脑配对，在外面也能点拍板，中继看不见内容。', where: '桌面端右上角的配对图标 + 手机 App', steps: ['点桌面端右上角的配对图标，弹出一张二维码。', '用手机上的 Orca Mobile 扫一下就配好了，中继全程加密，看不见内容。'] }
        ]
      },
      grad: {
        kicker: 'Orca 新手村毕业证',
        title: '六关全通，你已经是人话 Orca 玩家了',
        sub: '把这张毕业证存下来晒一晒，顺手给 Orca 点个 Star，让更多人 3 分钟玩懂它。',
        badges: ['开箱顺手', '分桌大师', '清爽管家', '大管家', '淡定总控', '躺赢遥控'],
        terms: ['Chat UI', 'Worktree', 'SOUL · MEMORY', 'Bot · Worker', 'Needs you', 'Orca Mobile'],
        titles: { natural: '天生大管家', hunter: '防坑排雷王', calm: '淡定总控官' },
        titleLabel: '获得称号',
        stats: '6 关全通 · 踩坑 {n} 次',
        nameLabel: '写上你的名字或 @ID，印在毕业证上',
        namePh: 'Orca 新手村毕业生',
        defaultName: 'Orca 新手村毕业生',
        cardKicker: 'ORCA 新手村 · 毕业证',
        cardFoot: 'Learn Orca · 3 分钟玩懂 Orca',
        save: '保存毕业图',
        copy: '复制分享文案',
        copied: '已复制',
        saved: '毕业图已生成，正在下载',
        savedNative: '毕业图已保存',
        saveCancelled: '已取消保存，毕业图没有写入',
        saveFail: '毕业图生成失败，可以直接用下面的文字总结',
        saveHint: '没弹出下载？在网页版打开再存，或右键预览图另存为。',
        badgeListLabel: '已获得的 6 枚徽章',
        fallbackLabel: '文字版毕业证',
        starLead: '顺手点个 Star：',
        shareText: '我在 Orca 新手村 6 关全通，拿到「{title}」称号！3 分钟玩懂分桌、记忆、组队和手机遥控，你也来试试：',
        shareTextNamed: '我是 {name}，在 Orca 新手村 6 关全通，拿到「{title}」称号！3 分钟玩懂分桌、记忆、组队和手机遥控，你也来试试：',
        replay: '重新开始新手村',
        cheatBtn: '打开人话速查卡',
        lockedTitle: '毕业证还差几关',
        lockedSub: '通关全部 6 关，就能领取印着你名字的毕业分享图。',
        note: '进度只存在这台设备的浏览器里，放心随便点。'
      }
    },
    en: {
      ui: {
        docTitle: 'Learn Orca',
        brandTag: 'Newbie Village',
        brand: 'Learn Orca',
        sub: '6 tiny quests, 3 minutes, real Orca ideas',
        tabQuests: 'Quests',
        tabCheat: 'Plain Cheat Sheet',
        gradChip: 'Share Card',
        gradProgress: 'Graduation card',
        gradLeft: '{n} more to unlock your shareable card',
        short: ['Start', 'Desks', 'Memory', 'Crew', 'Quiet', 'Remote'],
        linkCopied: 'Link copied. Paste it into your browser.',
        linkCancelled: 'Link opening cancelled',
        storageBlocked: 'This environment blocks local storage, so progress lasts for this session only.',
        replay: 'Replay',
        stepShort: ['Break', 'Fix', 'Unlock'],
        step1: 'Step 1 · Watch it break',
        step2: 'Step 2 · Pick a card',
        retryTitle: 'That one did not work. Pick another card.',
        seeGrad: 'Claim graduation card',
        takeawayLabel: 'In plain words',
        foot: 'Offline ready',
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
        next: 'Next: Memory · Groundhog Day Amnesia',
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
        next: 'Next: Crew · One Captain, Quiet Crew',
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
        next: 'Next: Remote · Approve from the Couch',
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
      chat: {
        title: 'Ditch the Black Box & Swap Models',
        unlock: 'Unlocks Chat UI + model & quota switch',
        sceneCap: 'A scary black command window and a long draft, half written.',
        b1prompt: 'You open an AI helper for the first time and get a black box. Halfway through your draft, the quota bar turns red.',
        b1card: 'Grit your teeth, type in the black box, and wait out the quota wall',
        chaosCap: 'Red errors everywhere, quota locks at 100%, and the draft is stuck mid-sentence.',
        b2prompt: 'The black box makes no sense and the quota is gone. How do you keep writing?',
        decoy: 'Close it all, open a new web page, and paste the context again',
        decoyCap: 'Progress drops to zero. Half an hour of chatting, gone!',
        fix: 'Switch to Chat UI, glance at the quota bar, swap model or account in place',
        fixCap: 'The black box turns into clean chat bubbles, quota hops from red Model A to green Model B, and the draft finishes with every bit of context intact.',
        badgeKicker: 'Badge unlocked',
        badge: 'Smooth Starter',
        term: 'Chat UI · Model & Quota Switch',
        termHuman: 'chat window + model and quota swap',
        takeaway: 'No commands to memorize: just chat. When quota runs dry, swap the model or account in place and keep going.',
        next: 'Next: Desks · Two Drafts Collide',
        svg: {
          term: 'Terminal',
          err: 'Error: rate limit',
          chat: 'Chat UI',
          you: 'Finish my weekly report',
          bot: 'Sure, picking up at part 3',
          quota: 'Quota',
          modelA: 'Model A',
          modelB: 'Model B · backup',
          locked: '100% quota used',
          draft: 'Long draft',
          reset: 'Context wiped'
        }
      },
      fleet: {
        title: 'One Captain, Quiet Crew',
        unlock: 'Unlocks Bot + Worker + Agent Mail',
        sceneCap: 'Writing, research, and formatting, all waiting on one chat box.',
        b1prompt: 'This week you need a draft written, a pile of research done, and the layout polished.',
        b1card: 'Cram every chore into the same chat window',
        chaosCap: 'Three topics tangle into a hairball: context crossover warning!',
        b2prompt: 'One chat box cannot carry three jobs. How do you split them?',
        decoy: 'Open 8 chat windows yourself and copy-paste between them',
        decoyCap: '8 windows shaking at once. You wear yourself out first!',
        fix: 'Keep one resident Bot and mail heavy jobs (Agent Mail) to background Workers',
        fixCap: 'You only talk to the captain. It seals research and formatting into envelopes for two quiet Workers, and receipts fly back one by one.',
        badgeKicker: 'Badge unlocked',
        badge: 'Fleet Captain',
        term: 'Bot · Worker · Agent Mail',
        termHuman: 'resident captain + background crew + job envelopes',
        takeaway: 'Talk to one resident captain, mail heavy jobs to background helpers, and nobody mixes up their notes.',
        next: 'Next: Quiet · Quiet & Unblocked',
        svg: {
          oneChat: 'One chat box',
          write: 'Write',
          research: 'Research',
          format: 'Format',
          warn: 'Context crossover',
          tabs: '8 windows',
          you: 'You',
          bot: 'Captain Bot',
          w1: 'Worker 1 · Research',
          w2: 'Worker 2 · Format',
          mail: 'Agent Mail',
          done: 'Receipt'
        }
      },
      mobile: {
        title: 'Approve from the Couch',
        unlock: 'Unlocks Orca Mobile + end-to-end encrypted pairing',
        sceneCap: 'You are on the couch. The helper on your home PC waits on a Needs you card.',
        b1prompt: 'You went out for a walk. The helper at home wants to send a group notice and needs your yes.',
        b1card: 'Try to set up your own port forwarding or VPN',
        chaosCap: 'Red wires everywhere, the connection times out, and the card is still waiting.',
        b2prompt: 'You are away from the PC and want to approve right now. Which card?',
        decoy: 'Grab a taxi home and click OK on the PC',
        decoyCap: 'A 40-minute round trip to press one button. Way too much hassle!',
        fix: 'Scan to pair Orca Mobile (end-to-end encrypted remote)',
        pairCap: 'One scan pairs your phone with the home PC. The relay locks up: it only passes sealed packets and cannot read them.',
        phoneCap: 'The Needs you card is on your phone now. Tap Approve right on the phone screen.',
        approvedCap: 'A sealed packet zips through the relay, and the home PC finishes green.',
        approve: 'Approve',
        badgeKicker: 'Badge unlocked',
        badge: 'Couch Commander',
        term: 'Orca Mobile · E2EE Relay',
        termHuman: 'phone remote + end-to-end encrypted relay',
        takeaway: 'Pair your phone with one scan and approve from anywhere. The relay only carries sealed packets it cannot read.',
        svg: {
          phone: 'Your phone',
          relay: 'Relay cannot read it',
          e2ee: 'E2EE',
          pc: 'Home PC',
          needs: 'Needs you',
          notice: 'Send notice?',
          timeout: 'Connection timeout',
          taxi: 'Taxi home · 40 min',
          scan: 'Scan to pair',
          done: 'Sent'
        }
      },
      cheat: {
        title: 'Plain-language cheat sheet',
        sub: 'Six core levers, one picture each. Tap to practice any of them again.',
        where: 'Where in Orca',
        done: 'Mastered',
        open: 'Ready',
        practice: 'Practice',
        zoom: 'Zoom',
        zoomAria: 'Zoom in on where it lives in Orca',
        close: 'Close',
        items: [
          { terms: ['Chat UI', 'Model & Quota'], human: 'Chat window + model and quota swap', desc: 'Give instructions like a chat. When quota runs low, swap model or account in place without losing context.', where: 'The Chat switch and model / quota pill at the top', steps: ['Look at the top of the main window and pick "Chat" to leave the black terminal behind.', 'The model / quota pill next to it shows the current model and what is left. Running low? Click it to swap model or account.'] },
          { terms: ['Worktree'], human: 'A desk of its own', desc: 'Each parallel task gets its own desk, so nothing overwrites or mixes.', where: 'Worktree rows under your project in the left sidebar', steps: ['In the left sidebar, every parallel task gets its own row under your project. That row is its own desk.', 'The dot on each row is its own status light. One can be busy while the other is already done.'] },
          { terms: ['SOUL.md', 'MEMORY.md', 'Items'], human: 'Handbook + one-page index + task board', desc: 'Long-term rules go in the handbook, preferences in a one-page index, one-off tasks as pointers on the board.', where: 'SOUL.md / MEMORY.md and the Items column on a helper home', steps: ['Open the helper home. SOUL.md (the handbook) and MEMORY.md (the one-page index) sit right at the top.', 'The Items column on the right is the task board. One-off jobs live there as cards.'] },
          { terms: ['Bot', 'Worker', 'Agent Mail'], human: 'Resident captain + background crew + job envelopes', desc: 'You talk to one captain. Heavy jobs go out by envelope to background helpers and come back with receipts.', where: 'Bots in the left sidebar and the Workers under them', steps: ['The resident Bot under Bots in the left sidebar is the one you chat with.', 'Background Workers hang underneath it. Jobs and receipts travel back and forth as Agent Mail.'] },
          { terms: ['Automations', 'Needs you', 'NO_REPLY'], human: 'Alarm clock + approval card + quiet exit', desc: 'Wakes on schedule, pauses risky steps for your yes without blocking the queue, and bows out quietly when idle.', where: 'Automations in the left sidebar and the amber Needs you card', steps: ['Automations in the left sidebar hold the schedules: when to wake and how often to follow up.', 'When a step needs your yes, an amber Needs you card shows up. Tasks with nothing new stay quiet.'] },
          { terms: ['Orca Mobile', 'E2EE'], human: 'Phone remote + end-to-end encryption', desc: 'Pair your phone with one scan and approve from anywhere. The relay cannot read your content.', where: 'The pairing icon at the top right, plus the phone app', steps: ['Click the pairing icon in the top-right corner of the desktop app to show a QR code.', 'Scan it with Orca Mobile on your phone. The relay is end-to-end encrypted and cannot read anything.'] }
        ]
      },
      grad: {
        kicker: 'Orca Newbie Village Diploma',
        title: 'All six quests cleared. You speak fluent human Orca.',
        sub: 'Save this card and show it off, then give Orca a star so more people can get it in 3 minutes.',
        badges: ['Smooth Starter', 'Desk Splitter', 'Tidy Mind', 'Fleet Captain', 'Calm Captain', 'Couch Commander'],
        terms: ['Chat UI', 'Worktree', 'SOUL · MEMORY', 'Bot · Worker', 'Needs you', 'Orca Mobile'],
        titles: { natural: 'Natural Captain', hunter: 'Pitfall Hunter', calm: 'Calm Operator' },
        titleLabel: 'Title earned',
        stats: '6 of 6 cleared · {n} pitfalls hit',
        nameLabel: 'Your name or @handle, printed on the card',
        namePh: 'Orca Graduate',
        defaultName: 'Orca Graduate',
        cardKicker: 'LEARN ORCA · GRADUATION',
        cardFoot: 'Learn Orca · Get Orca in 3 minutes',
        save: 'Save card (PNG)',
        copy: 'Copy share text',
        copied: 'Copied',
        saved: 'Card ready, downloading now',
        savedNative: 'Card saved',
        saveCancelled: 'Save cancelled. Nothing was written.',
        saveFail: 'Could not generate the card image. You can still use the text summary below.',
        saveHint: 'No download? Open the web version to save, or right-click the preview.',
        badgeListLabel: 'Six badges earned',
        fallbackLabel: 'Text diploma',
        starLead: 'Like it? Star it:',
        shareText: 'I cleared all 6 quests in Orca Newbie Village and earned the "{title}" title! Desks, memory, crews and phone approvals in 3 minutes. Try it:',
        shareTextNamed: 'I\'m {name}. I cleared all 6 quests in Orca Newbie Village and earned the "{title}" title! Desks, memory, crews and phone approvals in 3 minutes. Try it:',
        replay: 'Replay the village',
        cheatBtn: 'Open the cheat sheet',
        lockedTitle: 'A few quests to go',
        lockedSub: 'Clear all 6 quests to claim a share card with your name on it.',
        note: 'Progress stays in this browser only. Click around freely.'
      }
    }
  };

  // Scene ids q1/q2/q3 are the original MVP scenes (now Lv.2, Lv.3, Lv.5).
  // decoy: 'calm' plays a fake-calm beat first; otherwise { phase, mood, ms }.
  // fix: 'needs' / 'phone' run an interactive approve sequence; else fixMs.
  const QUESTS = [
    { id: 'chat', decoyIcon: 'replay', fixIcon: 'chat', decoy: { phase: 'reset', mood: 'tired', ms: 1300 }, fixMs: 2800 },
    { id: 'q1', decoyIcon: 'chat', fixIcon: 'split', decoy: 'calm', fixMs: 2400 },
    { id: 'q2', decoyIcon: 'clipboard', fixIcon: 'layers', decoy: { phase: 'drain', mood: 'tired', ms: 1300 }, fixMs: 2700 },
    { id: 'fleet', decoyIcon: 'tabs', fixIcon: 'mail', decoy: { phase: 'tabs', mood: 'dizzy', ms: 1300 }, fixMs: 3000 },
    { id: 'q3', decoyIcon: 'send', fixIcon: 'clock', decoy: { phase: 'danger', mood: 'dizzy', ms: 1200 }, fix: 'needs' },
    { id: 'mobile', decoyIcon: 'car', fixIcon: 'phone', decoy: { phase: 'taxi', mood: 'tired', ms: 1400 }, fix: 'phone' }
  ];
  const N = QUESTS.length;
  const STAR_ORCA = 'https://github.com/stablyai/orca';
  const STAR_PLUGIN = 'https://github.com/Pr1p/learn-orca';
  const SHARE_URL_DEFAULT = 'https://pr1p.github.io/learn-orca/';

  const inOrca = (function () {
    try {
      return typeof orca !== 'undefined' && !!orca && !!orca.host;
    } catch (error) {
      return false;
    }
  })();

  function hostMethod(method) {
    try {
      return inOrca && typeof orca.host.has === 'function' && !!orca.host.has(method);
    } catch (error) {
      return false;
    }
  }

  function el(id) {
    return document.getElementById(id);
  }

  function freshQuest() {
    return { beat: 1, phase: 'idle', mood: 'working', captionKey: 'sceneCap', feedback: null, busy: false };
  }

  let memorySaved = null;
  let storageBlocked = false;
  let storageNoticeShown = false;
  let migratedLegacy = false;

  function readStoredKey(key) {
    try {
      return localStorage.getItem(key);
    } catch (error) {
      storageBlocked = true;
      return null;
    }
  }

  function parseSaved(raw) {
    if (!raw) return null;
    try {
      const data = JSON.parse(raw);
      return data && typeof data === 'object' ? data : null;
    } catch (error) {
      return null;
    }
  }

  function loadSaved() {
    const current = parseSaved(readStoredKey(STORAGE_KEY));
    if (current) return current;
    for (let i = 0; i < LEGACY_STORAGE_KEYS.length; i++) {
      const legacy = parseSaved(readStoredKey(LEGACY_STORAGE_KEYS[i]));
      if (legacy) {
        migratedLegacy = true;
        memorySaved = legacy;
        return legacy;
      }
    }
    return memorySaved || {};
  }

  function probeStorage() {
    if (storageBlocked) return;
    try {
      const probe = 'learn-orca:probe';
      localStorage.setItem(probe, '1');
      localStorage.removeItem(probe);
    } catch (error) {
      storageBlocked = true;
    }
  }

  function showStorageNotice() {
    if (!storageBlocked) return;
    let note = el('storageNotice');
    if (!note) {
      if (storageNoticeShown) return;
      storageNoticeShown = true;
      note = document.createElement('p');
      note.id = 'storageNotice';
      note.className = 'storage-note';
      note.setAttribute('role', 'status');
      const foot = el('foot');
      if (foot && foot.parentNode) foot.parentNode.insertBefore(note, foot);
      else document.body.appendChild(note);
    }
    note.textContent = L().ui.storageBlocked;
  }

  const saved = loadSaved();
  probeStorage();
  const prefersDark = !!(window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches);
  const state = {
    lang: saved.lang === 'en' ? 'en' : 'zh',
    theme: saved.theme === 'dark' || saved.theme === 'light' ? saved.theme : prefersDark ? 'dark' : 'light',
    tab: 'quests',
    view: 0,
    completed: QUESTS.map(function () { return false; }),
    qs: [],
    decoyHits: Number.isFinite(saved.decoyHits) && saved.decoyHits > 0 ? Math.floor(saved.decoyHits) : 0,
    nickname: typeof saved.nickname === 'string' ? Array.from(saved.nickname).slice(0, 24).join('') : ''
  };

  // ponytail: progress saved by the 3-quest build has a different shape; it is ignored (lang/theme kept).
  if (Array.isArray(saved.completed) && saved.completed.length === N) {
    for (let i = 0; i < N; i++) state.completed[i] = !!saved.completed[i];
  }
  if (state.completed.every(Boolean)) {
    state.view = 'grad';
  } else {
    state.view = state.completed.findIndex(function (done) { return !done; });
    if (state.view < 0) state.view = 0;
  }
  state.qs = QUESTS.map(function (q, i) {
    if (!state.completed[i]) return freshQuest();
    return doneQuest(q);
  });

  function doneQuest(q) {
    return { beat: 3, phase: q.fix ? 'approved' : 'fix', mood: 'happy', captionKey: q.fix ? 'approvedCap' : 'fixCap', feedback: null, busy: false };
  }

  function isQuestIndex(i) {
    return Number.isInteger(i) && i >= 0 && i < N;
  }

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
    const payload = {
      version: STORAGE_VERSION,
      completed: state.completed,
      lang: state.lang,
      theme: state.theme,
      decoyHits: state.decoyHits,
      nickname: state.nickname
    };
    memorySaved = payload;
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(payload));
    } catch (error) {
      storageBlocked = true;
      showStorageNotice();
    }
  }

  if (migratedLegacy) saveProgress();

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
      tabs: '<rect x="1.5" y="5" width="9" height="8" rx="1.2" fill="none" stroke="currentColor" stroke-width="1.4"/><path d="M4 5V3.5h8.5V11H10.5" fill="none" stroke="currentColor" stroke-width="1.4" stroke-linejoin="round"/><path d="M6.5 3.5V2h8v7.5h-2" fill="none" stroke="currentColor" stroke-width="1.2" stroke-linejoin="round"/>',
      mail: '<rect x="1.8" y="3.5" width="12.4" height="9" rx="1.4" fill="none" stroke="currentColor" stroke-width="1.5"/><path d="m2.4 4.4 5.6 4.4 5.6-4.4" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linejoin="round"/>',
      car: '<path d="M2 10.5V8.2l1.6-3.4a1 1 0 0 1 .9-.6h7a1 1 0 0 1 .9.6L14 8.2v2.3a.8.8 0 0 1-.8.8H2.8a.8.8 0 0 1-.8-.8ZM2.4 8h11.2" fill="none" stroke="currentColor" stroke-width="1.4" stroke-linejoin="round"/><circle cx="4.8" cy="11.6" r="1.4" fill="currentColor"/><circle cx="11.2" cy="11.6" r="1.4" fill="currentColor"/>',
      phone: '<rect x="4" y="1.5" width="8" height="13" rx="1.8" fill="none" stroke="currentColor" stroke-width="1.5"/><path d="M7 12.3h2" stroke="currentColor" stroke-width="1.5" stroke-linecap="round"/><path d="M6.4 6.8V5.6a1.6 1.6 0 0 1 3.2 0v1.2M6 6.8h4v3H6z" fill="none" stroke="currentColor" stroke-width="1.1" stroke-linejoin="round"/>',
      download: '<path d="M8 2v8M4.8 7 8 10.2 11.2 7M2.5 13.5h11" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"/>',
      copy: '<rect x="5" y="5" width="8.5" height="9" rx="1.4" fill="none" stroke="currentColor" stroke-width="1.5"/><path d="M3 10.5V3a1 1 0 0 1 1-1h6.5" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round"/>',
      star: '<path d="m8 2.2 1.75 3.55 3.9.57-2.83 2.76.67 3.89L8 11.13l-3.49 1.84.67-3.89-2.83-2.76 3.9-.57L8 2.2Z" fill="none" stroke="currentColor" stroke-width="1.3" stroke-linejoin="round"/>',
      zoom: '<circle cx="7" cy="7" r="4.4" fill="none" stroke="currentColor" stroke-width="1.6"/><path d="m10.3 10.3 3.6 3.6M5.1 7h3.8M7 5.1v3.8" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round"/>',
      close: '<path d="m4 4 8 8M12 4l-8 8" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round"/>',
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

  // ---------------------------------------------------------------- scene: Lv.1 chat UI + quota

  function sceneChat() {
    const s = L().chat.svg;
    return '<svg viewBox="0 0 600 300" aria-hidden="true">' +
      '<g class="term-box">' +
        '<rect x="24" y="22" width="300" height="206" rx="14" class="term-body"/>' +
        '<path d="M24 50V36a14 14 0 0 1 14-14h272a14 14 0 0 1 14 14v14Z" class="term-bar"/>' +
        '<circle cx="44" cy="36" r="5" class="term-dot d1"/><circle cx="60" cy="36" r="5" class="term-dot d2"/><circle cx="76" cy="36" r="5" class="term-dot d3"/>' +
        '<text x="308" y="41" text-anchor="end" class="term-title">' + s.term + '</text>' +
        '<text x="42" y="82" class="term-line">$ agent --run weekly.md</text>' +
        '<text x="42" y="106" class="term-line">&gt; loading context...</text>' +
        '<text x="42" y="130" class="term-line">&gt; writing part 3 ...</text>' +
        '<text x="42" y="162" class="term-err">x ' + s.err + '</text>' +
        '<rect x="42" y="178" width="10" height="16" class="term-cursor"/>' +
      '</g>' +
      '<g class="chat-box">' +
        '<rect x="24" y="22" width="300" height="206" rx="14" class="chat-body"/>' +
        '<text x="42" y="46" class="svg-label">' + s.chat + '</text>' +
        '<line x1="24" y1="58" x2="324" y2="58" class="doc-rule"/>' +
        '<g class="cb cb1"><rect x="120" y="70" width="190" height="34" rx="14" class="bubble-you"/><text x="296" y="92" text-anchor="end" class="bubble-txt you-txt">' + s.you + '</text></g>' +
        '<g class="cb cb2"><rect x="38" y="114" width="210" height="34" rx="14" class="bubble-bot"/><text x="52" y="136" class="bubble-txt">' + s.bot + '</text></g>' +
        '<g class="cb cb3"><rect x="38" y="162" width="170" height="9" rx="4.5" class="doc-line ok-line"/><rect x="38" y="180" width="128" height="9" rx="4.5" class="doc-line ok-line"/><rect x="38" y="198" width="150" height="9" rx="4.5" class="doc-line ok-line"/></g>' +
      '</g>' +
      '<g class="reset-plate"><rect x="74" y="102" width="200" height="46" rx="14" class="bad-plate"/><text x="174" y="131" text-anchor="middle" class="bad-txt">' + s.reset + '</text></g>' +
      '<rect x="344" y="22" width="232" height="132" rx="14" class="quota-panel"/>' +
      '<text x="360" y="46" class="svg-label">' + s.quota + '</text>' +
      '<g class="qa">' +
        '<text x="360" y="74" class="svg-mini">' + s.modelA + '</text>' +
        '<g class="qa-lock"><text x="560" y="74" text-anchor="end" class="svg-mini bad-mini">' + s.locked + '</text></g>' +
        '<rect x="360" y="82" width="200" height="12" rx="6" class="bar-track"/>' +
        '<rect x="360" y="82" width="200" height="12" rx="6" class="bar-fill qa-fill"/>' +
      '</g>' +
      '<g class="qb">' +
        '<text x="360" y="120" class="svg-mini">' + s.modelB + '</text>' +
        '<g class="qb-check"><circle cx="552" cy="116" r="8" class="check-bg"/><path d="m548 116 3 3 5-6" class="check-path" style="stroke-width:2"/></g>' +
        '<rect x="360" y="128" width="200" height="12" rx="6" class="bar-track"/>' +
        '<rect x="360" y="128" width="200" height="12" rx="6" class="bar-fill qb-fill"/>' +
      '</g>' +
      '<g transform="translate(476 160) scale(0.8)">' + mascotSvg() + '</g>' +
      '<text x="24" y="259" class="svg-mini">' + s.draft + '</text>' +
      '<rect x="112" y="249" width="396" height="12" rx="6" class="bar-track"/>' +
      '<rect x="112" y="249" width="396" height="12" rx="6" class="bar-fill draft-fill"/>' +
      '<text id="draftPct" x="576" y="260" text-anchor="end" class="svg-mini">40%</text>' +
      '</svg>';
  }

  // ---------------------------------------------------------------- scene: Lv.4 bot + workers + mail

  function humanSvg(x, y) {
    return '<g transform="translate(' + x + ' ' + y + ')"><circle cy="-22" r="12" class="human-head"/><path d="M-21 22q0-27 21-27t21 27Z" class="human-body"/></g>';
  }

  function workerSvg(x, y) {
    return '<g transform="translate(' + x + ' ' + y + ')"><path d="M0-15v-6" class="worker-antenna"/><circle cy="-23" r="2.8" class="worker-dot"/>' +
      '<rect x="-17" y="-15" width="34" height="30" rx="9" class="worker-body"/>' +
      '<circle cx="-6" cy="-2" r="2.8" class="worker-eye"/><circle cx="6" cy="-2" r="2.8" class="worker-eye"/><path d="M-5 7h10" class="worker-mouth"/></g>';
  }

  function sceneFleet() {
    const s = L().fleet.svg;
    function topic(cls, y, label) {
      return '<g class="topic ' + cls + '"><rect x="168" y="' + y + '" width="160" height="32" rx="10" class="topic-chip"/>' +
        '<circle cx="186" cy="' + (y + 16) + '" r="5" class="topic-dot"/><text x="200" y="' + (y + 21) + '" class="topic-txt">' + label + '</text></g>';
    }
    let tabs = '';
    [[24, 30], [160, 22], [300, 38], [450, 26], [52, 160], [192, 172], [330, 156], [470, 168]].forEach(function (p, i) {
      tabs += '<g transform="translate(' + p[0] + ' ' + p[1] + ')"><g class="tab-win" style="--i:' + i + '">' +
        '<rect width="104" height="72" rx="9" class="tab-paper"/>' +
        '<path d="M0 9a9 9 0 0 1 9-9h86a9 9 0 0 1 9 9v7H0Z" class="tab-head"/>' +
        '<rect x="12" y="28" width="64" height="6" rx="3" class="doc-line"/><rect x="12" y="42" width="46" height="6" rx="3" class="doc-line"/><rect x="12" y="56" width="56" height="6" rx="3" class="doc-line"/>' +
        '</g></g>';
    });
    function env(cls) {
      return '<g transform="translate(214 150)"><g class="env ' + cls + '"><rect x="-15" y="-10" width="30" height="20" rx="3" class="env-paper"/><path d="m-14-9 14 10 14-10" class="env-flap"/></g></g>';
    }
    function lane(y, label, cls) {
      return '<rect x="336" y="' + y + '" width="242" height="104" rx="14" class="w-lane"/>' +
        '<text x="352" y="' + (y + 22) + '" class="svg-label">' + label + '</text>' +
        workerSvg(372, y + 66) +
        '<rect x="404" y="' + (y + 64) + '" width="156" height="9" rx="4.5" class="bar-track"/>' +
        '<rect x="404" y="' + (y + 64) + '" width="156" height="9" rx="4.5" class="bar-fill w-fill ' + cls + '"/>' +
        '<g class="w-check ' + cls + '"><circle cx="556" cy="' + (y + 40) + '" r="11" class="check-bg"/><path d="m550 ' + (y + 40) + ' 4 4 8-9" class="check-path" style="stroke-width:2.4"/></g>';
    }
    return '<svg viewBox="0 0 600 300" aria-hidden="true">' +
      '<g class="one-chat">' +
        humanSvg(76, 156) +
        '<rect x="150" y="24" width="300" height="214" rx="16" class="chat-body"/>' +
        '<text x="168" y="50" class="svg-label">' + s.oneChat + '</text>' +
        '<line x1="150" y1="62" x2="450" y2="62" class="doc-rule"/>' +
        '<g class="topics">' + topic('t1', 76, s.write) + topic('t2', 118, s.research) + topic('t3', 160, s.format) + '</g>' +
        '<g class="knot">' +
          '<path d="M172 100c60-30 120 70 160 20s-90-40-110 30 80 70 120 30" class="knot-a"/>' +
          '<path d="M172 140c40 40 110-70 150-20s-60 80-120 40 40-90 140-50" class="knot-b"/>' +
          '<path d="M172 180c70-10 60-90 130-60s-30 90-90 60 20-70 120-30" class="knot-c"/>' +
        '</g>' +
        '<g transform="translate(352 74) scale(0.95)">' + mascotSvg() + '</g>' +
        '<g class="warn-plate"><rect x="184" y="196" width="232" height="34" rx="11" class="bad-plate"/><text x="300" y="219" text-anchor="middle" class="bad-txt">' + s.warn + '</text></g>' +
      '</g>' +
      '<g class="tabs-storm">' + tabs +
        '<rect x="226" y="254" width="148" height="34" rx="11" class="bad-plate"/><text x="300" y="277" text-anchor="middle" class="bad-txt">' + s.tabs + '</text>' +
      '</g>' +
      '<g class="topo">' +
        humanSvg(48, 162) +
        '<text x="48" y="208" text-anchor="middle" class="svg-mini">' + s.you + '</text>' +
        '<path d="M74 156h52" class="route"/>' +
        '<g transform="translate(132 106)">' + mascotSvg() + '</g>' +
        '<text x="172" y="212" text-anchor="middle" class="svg-label">' + s.bot + '</text>' +
        '<path d="M212 140q56-62 124-64" class="route dashed"/>' +
        '<path d="M212 162q56 58 124 62" class="route dashed"/>' +
        '<text x="268" y="155" text-anchor="middle" class="svg-mini mail-label">' + s.mail + '</text>' +
        lane(24, s.w1, 'w1') +
        lane(170, s.w2, 'w2') +
        env('env1') + env('env2') +
        '<g class="receipt"><rect x="118" y="44" width="108" height="30" rx="10" class="ok-plate"/><text x="172" y="64" text-anchor="middle" class="ok-txt">✓ ✓ ' + s.done + '</text></g>' +
      '</g>' +
      '</svg>';
  }

  // ---------------------------------------------------------------- scene: Lv.6 mobile + E2EE relay

  function sceneMobile() {
    const s = L().mobile.svg;
    const c = L().mobile;
    let qr = '';
    ['1110111', '1010101', '1110111', '0001000', '1101011', '0110110', '1011101'].forEach(function (row, r) {
      row.split('').forEach(function (bit, col) {
        if (bit === '1') qr += '<rect x="' + (64 + col * 10) + '" y="' + (100 + r * 10) + '" width="9" height="9" rx="1.5" class="qr-bit"/>';
      });
    });
    return '<svg viewBox="0 0 600 300" aria-hidden="true">' +
      '<path d="M176 150Q214 112 250 118" class="link-line"/>' +
      '<path d="M350 118Q392 110 428 112" class="link-line"/>' +
      '<rect x="24" y="22" width="150" height="264" rx="24" class="phone-frame"/>' +
      '<rect x="34" y="40" width="130" height="232" rx="14" class="phone-screen"/>' +
      '<rect x="78" y="28" width="42" height="6" rx="3" class="phone-notch"/>' +
      '<text x="99" y="64" text-anchor="middle" class="svg-mini">' + s.phone + '</text>' +
      '<g class="ph-idle"><path d="M108 128a24 24 0 1 1-22-30 18 18 0 0 0 22 30Z" class="ph-moon"/><text x="99" y="182" text-anchor="middle" class="ph-clock">21:30</text></g>' +
      '<g class="ph-err"><circle cx="99" cy="140" r="22" class="ph-err-ring"/><path d="m90 131 18 18M108 131l-18 18" class="ph-err-x"/><text x="99" y="190" text-anchor="middle" class="svg-mini bad-mini">' + s.timeout + '</text></g>' +
      '<g class="ph-qr">' + qr + '<text x="99" y="192" text-anchor="middle" class="svg-mini">' + s.scan + '</text></g>' +
      '<g class="ph-needs"><rect x="44" y="86" width="110" height="104" rx="12" class="needs-plate"/>' +
        '<circle cx="99" cy="108" r="5" class="pulse-dot"/>' +
        '<text x="99" y="138" text-anchor="middle" class="needs-svg-title">' + s.needs + '</text>' +
        '<text x="99" y="164" text-anchor="middle" class="needs-svg-body">' + s.notice + '</text></g>' +
      '<g class="ph-done"><circle cx="99" cy="140" r="24" class="check-bg"/><path d="m88 140 8 8 15-17" class="check-path"/><text x="99" y="190" text-anchor="middle" class="svg-mini ok-mini">' + s.done + '</text></g>' +
      '<g class="relay">' +
        '<path d="M262 138h76a22 22 0 0 0 0-44 30 30 0 0 0-56-10 24 24 0 0 0-20 54Z" class="cloud"/>' +
        '<path d="M293 104v-7a7 7 0 0 1 14 0v7" class="shackle shackle-closed"/>' +
        '<path d="M293 98v-7a7 7 0 0 1 14 0" class="shackle shackle-open"/>' +
        '<rect x="288" y="104" width="24" height="20" rx="4" class="padlock-body"/>' +
        '<text x="300" y="164" text-anchor="middle" class="svg-mini">' + s.relay + '</text>' +
        '<rect x="276" y="172" width="48" height="20" rx="10" class="e2ee-pill"/><text x="300" y="186" text-anchor="middle" class="e2ee-txt">' + s.e2ee + '</text>' +
      '</g>' +
      '<g class="wires">' +
        '<path d="M176 140c40-60 60 80 100 10s50-70 70 30 40-50 80-20" class="wire"/>' +
        '<path d="M176 170c50 30 40-90 90-40s30 80 80 20 30-40 80-50" class="wire"/>' +
        '<path d="M176 120c30 50 90 40 110-20s40 40 60 70 60-60 80-30" class="wire"/>' +
        '<rect x="222" y="214" width="156" height="34" rx="11" class="bad-plate"/><text x="300" y="237" text-anchor="middle" class="bad-txt">' + s.timeout + '</text>' +
      '</g>' +
      '<g class="taxi-run">' +
        '<line x1="196" y1="274" x2="414" y2="274" class="road"/>' +
        '<text x="305" y="236" text-anchor="middle" class="svg-label">' + s.taxi + '</text>' +
        '<g transform="translate(210 228)"><circle r="11" class="clock-face"/><path d="M0 0v-7" class="clock-hand taxi-hand"/></g>' +
        '<g class="taxi"><path d="M196 268v-8l8-12h34l10 12h6v8Z" class="taxi-body"/><circle cx="208" cy="270" r="5" class="taxi-wheel"/><circle cx="240" cy="270" r="5" class="taxi-wheel"/></g>' +
      '</g>' +
      '<rect x="428" y="50" width="148" height="112" rx="12" class="pc-frame"/>' +
      '<rect x="438" y="60" width="128" height="88" rx="6" class="pc-screen"/>' +
      '<path d="M490 162h24l6 20h-36Z" class="pc-stand"/><rect x="470" y="182" width="64" height="7" rx="3.5" class="pc-stand"/>' +
      '<text x="502" y="210" text-anchor="middle" class="svg-mini">' + s.pc + '</text>' +
      '<g class="pc-wait"><rect x="448" y="70" width="108" height="68" rx="9" class="needs-plate"/><text x="502" y="98" text-anchor="middle" class="needs-svg-title sm">' + s.needs + '</text><text x="502" y="120" text-anchor="middle" class="needs-svg-body sm">' + s.notice + '</text></g>' +
      '<g class="pc-done"><circle cx="502" cy="104" r="22" class="check-bg"/><path d="m491 104 8 8 15-17" class="check-path"/></g>' +
      '<g transform="translate(476 222) scale(0.7)">' + mascotSvg() + '</g>' +
      '<g class="packet"><rect x="-14" y="-10" width="28" height="22" rx="5" class="packet-body"/><path d="M-5-10v-4a5 5 0 0 1 10 0v4" class="packet-shackle"/></g>' +
      '</svg>' +
      '<button type="button" class="phone-approve" id="phoneApproveBtn" data-action="approve-phone" disabled>' + c.approve + '</button>';
  }

  const SCENES = { chat: sceneChat, q1: sceneQ1, q2: sceneQ2, fleet: sceneFleet, q3: sceneQ3, mobile: sceneMobile };

  function sceneSvg(id) {
    return SCENES[id]();
  }

  // ---------------------------------------------------------------- cheat sheet mini diagrams

  function cheatDiagram(id) {
    const open = '<svg viewBox="0 0 240 92" class="mini-diagram" aria-hidden="true">';
    const arrow = function (x1, y1, x2, y2) {
      return '<path d="M' + x1 + ' ' + y1 + 'L' + x2 + ' ' + y2 + '" class="md-arrow"/>';
    };
    if (id === 'chat') {
      return open +
        '<rect x="8" y="8" width="112" height="76" rx="10" class="md-box"/>' +
        '<rect x="50" y="18" width="62" height="16" rx="8" class="md-accent"/>' +
        '<rect x="16" y="40" width="70" height="16" rx="8" class="md-soft"/>' +
        '<rect x="16" y="64" width="54" height="6" rx="3" class="md-line"/>' +
        '<text x="134" y="22" class="md-txt">A</text><rect x="146" y="14" width="86" height="10" rx="5" class="md-bad"/>' +
        '<text x="134" y="62" class="md-txt">B</text><rect x="146" y="54" width="86" height="10" rx="5" class="md-track"/><rect x="146" y="54" width="34" height="10" rx="5" class="md-ok"/>' +
        '<path d="M224 30q10 10 0 20" class="md-arrow"/>' +
        '<text x="146" y="84" class="md-txt">Model / Quota</text>' +
        '</svg>';
    }
    if (id === 'q1') {
      const deskLane = function (x, label) {
        return '<rect x="' + x + '" y="8" width="106" height="76" rx="10" class="md-box"/>' +
          '<text x="' + (x + 10) + '" y="24" class="md-txt">' + label + '</text>' +
          '<rect x="' + (x + 12) + '" y="32" width="40" height="34" rx="5" class="md-paper"/>' +
          '<rect x="' + (x + 18) + '" y="42" width="26" height="4" rx="2" class="md-line"/><rect x="' + (x + 18) + '" y="51" width="20" height="4" rx="2" class="md-line"/>' +
          '<circle cx="' + (x + 82) + '" cy="48" r="10" class="md-ok"/><path d="m' + (x + 77) + ' 48 3.5 3.5 6-7" class="md-check"/>' +
          '<rect x="' + (x + 12) + '" y="72" width="82" height="5" rx="2.5" class="md-ok"/>';
      };
      return open + deskLane(8, 'Desk A') + deskLane(126, 'Desk B') + '</svg>';
    }
    if (id === 'q2') {
      const tray = function (x, label, cls) {
        return '<rect x="' + x + '" y="26" width="70" height="58" rx="9" class="md-box"/>' +
          '<path d="M' + x + ' 38v-3a9 9 0 0 1 9-9h52a9 9 0 0 1 9 9v3Z" class="' + cls + '"/>' +
          '<text x="' + (x + 35) + '" y="20" text-anchor="middle" class="md-txt">' + label + '</text>' +
          '<rect x="' + (x + 10) + '" y="46" width="22" height="14" rx="3" class="md-note"/><rect x="' + (x + 38) + '" y="46" width="22" height="14" rx="3" class="md-note n2"/>' +
          '<rect x="' + (x + 10) + '" y="66" width="22" height="12" rx="3" class="md-note n3"/>';
      };
      return open + tray(6, 'SOUL', 'md-accent') + tray(85, 'MEMORY', 'md-gold') + tray(164, 'Items', 'md-coral') + '</svg>';
    }
    if (id === 'fleet') {
      return open +
        '<circle cx="18" cy="38" r="8" class="md-ink"/><path d="M5 62q0-16 13-16t13 16Z" class="md-ink"/>' +
        arrow(36, 50, 60, 50) +
        '<circle cx="82" cy="50" r="20" class="md-accent"/><text x="82" y="54" text-anchor="middle" class="md-txt md-on">Bot</text>' +
        '<path d="M104 42q24-24 52-26" class="md-dash"/><path d="M104 58q24 24 52 26" class="md-dash"/>' +
        '<g transform="translate(124 26)"><rect x="-8" y="-6" width="16" height="12" rx="2" class="md-paper"/><path d="m-7-5 7 5 7-5" class="md-flap"/></g>' +
        '<g transform="translate(124 74)"><rect x="-8" y="-6" width="16" height="12" rx="2" class="md-paper"/><path d="m-7-5 7 5 7-5" class="md-flap"/></g>' +
        '<rect x="158" y="4" width="76" height="28" rx="8" class="md-box"/><text x="196" y="22" text-anchor="middle" class="md-txt">Worker</text>' +
        '<rect x="158" y="60" width="76" height="28" rx="8" class="md-box"/><text x="196" y="78" text-anchor="middle" class="md-txt">Worker</text>' +
        '<text x="128" y="54" text-anchor="middle" class="md-txt sm">Mail</text>' +
        '</svg>';
    }
    if (id === 'q3') {
      return open +
        '<path d="M40 32a16 16 0 1 1-14-20 12 12 0 0 0 14 20Z" class="md-ink"/>' +
        '<text x="40" y="18" class="md-txt">z Z</text>' +
        '<text x="10" y="72" class="md-txt">Automations</text>' +
        arrow(70, 44, 86, 44) +
        '<rect x="90" y="22" width="68" height="44" rx="9" class="md-warn"/>' +
        '<circle cx="104" cy="36" r="4" class="md-warn-dot"/><text x="124" y="58" text-anchor="middle" class="md-txt md-strong">Needs you</text>' +
        arrow(162, 44, 176, 44) +
        '<rect x="180" y="32" width="54" height="24" rx="12" class="md-dim"/><text x="207" y="48" text-anchor="middle" class="md-txt sm">NO_REPLY</text>' +
        '</svg>';
    }
    return open +
      '<rect x="10" y="8" width="38" height="76" rx="8" class="md-ink"/><rect x="15" y="16" width="28" height="56" rx="4" class="md-paper"/>' +
      '<rect x="19" y="44" width="20" height="10" rx="3" class="md-accent"/>' +
      '<path d="M50 46h50" class="md-dash"/><path d="M140 46h44" class="md-dash"/>' +
      '<path d="M104 58h32a12 12 0 0 0 0-24 16 16 0 0 0-30-4 12 12 0 0 0-2 28Z" class="md-box"/>' +
      '<path d="M115 44v-4a5 5 0 0 1 10 0v4" class="md-shackle"/><rect x="112" y="44" width="16" height="11" rx="2.5" class="md-gold"/>' +
      '<text x="120" y="76" text-anchor="middle" class="md-txt">E2EE</text>' +
      '<rect x="186" y="18" width="48" height="36" rx="5" class="md-box"/><rect x="192" y="24" width="36" height="24" rx="3" class="md-ok-soft"/>' +
      '<path d="M204 54h12l3 10h-18Z" class="md-ink"/>' +
      '<text x="210" y="82" text-anchor="middle" class="md-txt">PC</text>' +
      '</svg>';
  }

  // ---------------------------------------------------------------- cheat sheet "where in Orca" locator maps

  // One 260x145 wireframe of the Orca desktop window (sidebar, chat, cards pane).
  // Each quest swaps a few panes and rings the zone to look at; numbered pins
  // only appear in the zoomed dialog. pins: [pinX, pinY, targetX, targetY].
  const LOCATOR = {
    chat: { rings: [[69, 16.5, 40, 10], [132, 16.5, 57, 10]], beacon: [176, 21.5], pins: [[88, 36, 88, 26.5], [160, 36, 160, 26.5]] },
    q1: { rings: [[3, 34, 62, 19]], beacon: [60, 39], pins: [[78, 38, 65, 39], [78, 54, 61, 48]] },
    q2: { rings: [[70, 39.5, 88, 13], [193, 17, 64, 82]], beacon: [113, 46], pins: [[113, 62, 113, 52.5], [225, 106, 225, 99]] },
    fleet: { rings: [[3, 63, 62, 19.5]], beacon: [9, 68], pins: [[78, 66, 65, 68], [78, 80, 65, 77]] },
    q3: { rings: [[3, 86, 62, 28], [193, 48, 64, 22]], beacon: [252, 52], pins: [[78, 100, 65, 100], [184, 59, 193, 59]] },
    mobile: { rings: [[219.5, 2.5, 14, 11], [94, 26, 96, 92]], beacon: [226.5, 8], pins: [[210, 8, 219.5, 8], [94, 26, 94, 26]] }
  };

  function locatorSvg(i, big) {
    const id = QUESTS[i].id;
    const spec = LOCATOR[id];
    const T = function (x, y, str, cls, mid) {
      return '<text x="' + x + '" y="' + y + '" class="' + (cls || 'lw-t') + '"' + (mid ? ' text-anchor="middle"' : '') + '>' + str + '</text>';
    };
    const R = function (x, y, w, h, rx, cls) {
      return '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" rx="' + rx + '" class="' + cls + '"/>';
    };
    const card = function (y, title, dot, extra) {
      return '<g' + (extra ? ' class="' + extra + '"' : '') + '>' + R(195, y, 60, 18, 3.5, 'lw-card') +
        '<circle cx="200" cy="' + (y + 5.5) + '" r="1.5" class="' + dot + '"/>' + T(204, y + 7.2, title, 'lw-t xs b') +
        R(199, y + 11, 44, 2.4, 1.2, 'lw-line') + '</g>';
    };
    let out = '<svg viewBox="0 0 260 145" class="loc-map"' +
      (big ? ' role="img" aria-label="' + L().cheat.items[i].where + '"' : ' aria-hidden="true"') + '>';

    // window, title bar, pairing + settings controls (top right)
    out += R(1, 1, 258, 143, 8, 'lw-win') +
      '<path d="M1 15V9a8 8 0 0 1 8-8h242a8 8 0 0 1 8 8v6Z" class="lw-bar"/>' +
      '<circle cx="9" cy="8" r="2" class="lw-dot d1"/><circle cx="16" cy="8" r="2" class="lw-dot d2"/><circle cx="23" cy="8" r="2" class="lw-dot d3"/>' +
      T(130, 10, 'Orca', 'lw-title', true) +
      R(222, 3.5, 9, 9, 1.6, 'lw-ico') + R(223.8, 5.3, 2.4, 2.4, 0.4, 'lw-ink') + R(226.8, 5.3, 2.4, 2.4, 0.4, 'lw-ink') +
      R(223.8, 8.3, 2.4, 2.4, 0.4, 'lw-ink') + R(227.4, 8.9, 1.4, 1.4, 0.2, 'lw-ink') +
      '<circle cx="246" cy="8" r="3.2" class="lw-ico"/><circle cx="246" cy="8" r="1.1" class="lw-ink"/>';

    // left sidebar: projects / worktrees, bots, automations
    out += '<path d="M1 15h65v129H9a8 8 0 0 1-8-8Z" class="lw-side"/>' +
      '<path d="M1 15h258M66 15v129M191 15v129M66 27h125" class="lw-sep"/>' +
      T(6, 23, 'PROJECTS', 'lw-h') +
      '<path d="M6 26.8h2.8l1 1H14v4H6Z" class="lw-ico"/>' + T(17, 31, 'team-docs', 'lw-t b') +
      '<path d="M9 33.5V48M9 39h2.5M9 48h2.5" class="lw-tree"/>' +
      T(13, 40.7, 'weekly-report') + '<circle cx="60" cy="39" r="1.7" class="lw-ok"/>' +
      T(13, 49.7, 'event-plan') + '<circle cx="60" cy="48" r="1.7" class="lw-busy"/>' +
      T(6, 61, 'BOTS', 'lw-h') +
      '<circle cx="8.5" cy="68" r="2.4" class="lw-ink"/>' + T(13, 69.7, 'Home', 'lw-t b') +
      '<path d="M8.5 70.5V77h3" class="lw-tree"/>' + T(13, 78.7, 'Worker') +
      (id === 'fleet' ? R(36, 74, 27, 6.4, 3.2, 'lw-file') + T(49.5, 78.4, 'Agent Mail', 'lw-t xs b', true) : '') +
      T(6, 92, 'AUTOMATIONS', 'lw-h') +
      '<circle cx="8" cy="99" r="2.2" class="lw-ico"/><path d="M8 97.6V99l1 .7" class="lw-ico"/>' + T(13, 100.7, 'Daily 09:00') +
      '<path d="M6 108h4M8.4 106.4 10 108l-1.6 1.6" class="lw-ico"/>' + T(13, 109.7, 'Follow-up') +
      '<circle cx="9" cy="135" r="3" class="lw-bub"/>' + T(15, 136.7, 'You', 'lw-t mu');

    // center top bar: Chat / CLI switch + model & quota pill
    out += R(71, 18, 36, 7, 3.5, 'lw-seg') + R(71.6, 18.6, 18, 5.8, 2.9, 'lw-on') +
      T(80.6, 22.9, 'Chat', 'lw-t xs on', true) + T(98.3, 22.9, 'CLI', 'lw-t xs mu', true) +
      R(134, 18, 53, 7, 3.5, 'lw-pill') + '<circle cx="138.4" cy="21.5" r="1.5" class="lw-ok"/>' +
      T(141.5, 22.9, 'Model B', 'lw-t xs b') + R(167, 20, 16, 3, 1.5, 'lw-track') + R(167, 20, 10, 3, 1.5, 'lw-ok');

    // center body
    if (id === 'q2') {
      out += T(72, 36, 'Bot Home', 'lw-t b lg') +
        R(72, 42, 34, 9, 4.5, 'lw-file') + T(89, 48, 'SOUL.md', 'lw-t xs b', true) +
        R(109, 42, 46, 9, 4.5, 'lw-file') + T(132, 48, 'MEMORY.md', 'lw-t xs b', true) +
        R(72, 59, 100, 2.6, 1.3, 'lw-line') + R(72, 65, 84, 2.6, 1.3, 'lw-line') +
        R(72, 71, 92, 2.6, 1.3, 'lw-line') + R(72, 81, 60, 2.6, 1.3, 'lw-line');
    } else {
      out += R(128, 33, 58, 11, 5, 'lw-me') + R(133, 37.3, 44, 2.4, 1.2, 'lw-line') +
        R(71, 49, 82, 18, 5, 'lw-bub') + R(76, 54, 66, 2.4, 1.2, 'lw-line') + R(76, 59.5, 50, 2.4, 1.2, 'lw-line') +
        R(140, 72, 46, 11, 5, 'lw-me') + R(145, 76.3, 32, 2.4, 1.2, 'lw-line');
      out += id === 'fleet'
        ? R(71, 88, 82, 12, 6, 'lw-file') + '<path d="M76 91.5h6v5h-6Zm0 0 3 2.4 3-2.4" class="lw-ico"/>' + T(85, 95.6, 'Agent Mail → Worker', 'lw-t xs b')
        : R(71, 88, 70, 14, 5, 'lw-bub') + R(76, 92.5, 54, 2.4, 1.2, 'lw-line') + R(76, 97, 36, 2.4, 1.2, 'lw-line');
    }

    // composer with its own model pill
    out += R(71, 116, 116, 22, 5, 'lw-comp') + R(76, 121, 46, 2.6, 1.3, 'lw-line') +
      R(76, 129, 28, 6, 3, 'lw-pill') + '<circle cx="79" cy="132" r="1.2" class="lw-ok"/>' + T(82, 133.4, 'Model B', 'lw-t xs') +
      '<circle cx="180" cy="131" r="4" class="lw-on"/><path d="M178.2 131h3.6M180.4 129.6l1.4 1.4-1.4 1.4" class="lw-send"/>';

    // right pane: cards, or the Items board on the helper home
    if (id === 'q2') {
      out += T(196, 23, 'ITEMS', 'lw-h');
      [['Draft weekly', 'n1'], ['Book venue', 'n2'], ['Send recap', 'n3']].forEach(function (it, k) {
        const y = 28 + k * 19;
        out += R(195, y, 60, 16, 3, 'lw-card') + R(195, y, 3, 16, 1.5, 'lw-stripe ' + it[1]) +
          T(201, y + 6.5, it[0], 'lw-t xs b') + R(201, y + 10, 36, 2.2, 1.1, 'lw-line');
      });
      out += R(195, 85, 60, 10, 3, 'lw-dashbox') + T(225, 91.6, '+', 'lw-t mu', true);
    } else if (id === 'q3') {
      out += T(196, 23, 'CARDS', 'lw-h') +
        '<g class="lw-quiet">' + R(195, 28, 60, 18, 3.5, 'lw-card') + '<circle cx="200" cy="33.5" r="1.5" class="lw-ok"/>' +
        T(204, 35.2, 'Daily check', 'lw-t xs b') + T(199, 42.4, 'NO_REPLY', 'lw-t xs mu') + '</g>' +
        R(195, 50, 60, 18, 3.5, 'lw-needs') + '<circle cx="200" cy="55.5" r="1.5" class="lw-warn-dot"/>' +
        T(204, 57.2, 'Needs you', 'lw-t xs b warn') + T(199, 64.2, 'Send notice', 'lw-t xs') +
        R(236, 59.5, 15, 6, 3, 'lw-on') + T(243.5, 63.6, 'OK', 'lw-t xs on', true) +
        card(72, 'Weekly report', 'lw-ok', 'lw-quiet');
    } else {
      out += T(196, 23, 'CARDS', 'lw-h') + card(28, 'Weekly report', 'lw-ok') + card(50, 'Event plan', 'lw-busy') + card(72, 'Daily check', 'lw-ok');
    }

    // pairing sheet opened from the top-right icon
    if (id === 'mobile') {
      out += '<path d="M66 15h193v121a8 8 0 0 1-8 8H66Z" class="lw-scrim"/>' +
        R(97, 29, 90, 86, 6, 'lw-sheet') + T(103, 38, 'Pair Orca Mobile', 'lw-t b') +
        R(103, 43, 30, 30, 2, 'lw-qrbg');
      [[103, 43], [124, 43], [103, 64]].forEach(function (f) {
        out += R(f[0] + 1, f[1] + 1, 7, 7, 1, 'lw-qrf') + R(f[0] + 3, f[1] + 3, 3, 3, 0.5, 'lw-qr');
      });
      [[113, 45], [117, 47], [113, 50], [119, 52], [115, 54], [111, 57], [117, 57], [121, 59], [125, 55], [129, 56],
        [113, 62], [117, 64], [121, 66], [125, 62], [129, 66], [125, 70], [119, 70], [113, 69]].forEach(function (m) {
        out += R(m[0], m[1], 2.2, 2.2, 0.3, 'lw-qr');
      });
      out += '<path d="M136 58h10" class="lw-dash"/>' +
        R(149, 43, 18, 30, 3, 'lw-phone') + R(151.5, 47, 13, 20, 1.5, 'lw-phone-screen') +
        '<path d="m154.5 57 2.5 2.5 4.5-5" class="lw-check"/>' + R(155, 69.5, 6, 1.2, 0.6, 'lw-ink') +
        '<path d="M104.3 83v-1.6a1.7 1.7 0 0 1 3.4 0V83" class="lw-shackle"/>' + R(103, 83, 6, 5, 1, 'lw-lock') +
        T(112, 87.6, 'End-to-end encrypted', 'lw-t xs b') + T(112, 93.6, 'Relay cannot read it', 'lw-t xs mu') +
        R(103, 100, 78, 9, 4.5, 'lw-pill') + T(142, 105.8, 'Waiting for scan…', 'lw-t xs mu', true) +
        '<path d="M226.5 13.5V22q0 7-7 7H187" class="lw-dash"/>';
    }

    // highlight rings, pulsing beacon, then numbered pins (zoomed view only)
    spec.rings.forEach(function (r) {
      out += R(r[0], r[1], r[2], r[3], 3.5, 'lw-ring-glow') + R(r[0], r[1], r[2], r[3], 3.5, 'lw-ring');
    });
    out += '<circle cx="' + spec.beacon[0] + '" cy="' + spec.beacon[1] + '" r="2.6" class="lw-pulse"/>' +
      '<circle cx="' + spec.beacon[0] + '" cy="' + spec.beacon[1] + '" r="1.8" class="lw-beacon"/>';
    if (big) {
      spec.pins.forEach(function (pin, k) {
        out += '<path d="M' + pin[0] + ' ' + pin[1] + 'L' + pin[2] + ' ' + pin[3] + '" class="lw-lead"/>' +
          '<g class="lw-pin" data-pin="' + (k + 1) + '"><circle cx="' + pin[0] + '" cy="' + pin[1] + '" r="5.2"/>' +
          '<text x="' + pin[0] + '" y="' + (pin[1] + 2.1) + '" text-anchor="middle">' + (k + 1) + '</text></g>';
      });
    }
    return out + '</svg>';
  }

  let locReturnFocus = null;

  function openLocator(i) {
    if (!(i >= 0 && i < N)) return;
    closeLocator(true);
    const c = L().cheat;
    const it = c.items[i];
    const wrap = document.createElement('div');
    wrap.className = 'loc-modal';
    wrap.id = 'locModal';
    wrap.innerHTML = '<div class="loc-dialog" role="dialog" aria-modal="true" aria-labelledby="locTitle" aria-describedby="locSteps">' +
      '<div class="loc-head"><div class="loc-head-text"><span class="where-label">' + c.where + '</span>' +
        '<h2 id="locTitle"><span class="lv-tag">Lv.' + (i + 1) + '</span>' + it.human + '</h2></div>' +
        '<button type="button" class="loc-close" data-action="loc-close" aria-label="' + c.close + '" title="' + c.close + '">' + icon('close') + '</button></div>' +
      '<div class="loc-big">' + locatorSvg(i, true) + '</div>' +
      '<ol class="loc-steps" id="locSteps">' + it.steps.map(function (step, k) {
        return '<li><span class="loc-num" aria-hidden="true">' + (k + 1) + '</span><span>' + step + '</span></li>';
      }).join('') + '</ol>' +
      '<div class="loc-foot"><button type="button" class="btn primary loc-practice" data-action="practice" data-quest="' + i + '">' +
        c.practice + ' <span aria-hidden="true">→</span></button></div>' +
      '</div>';
    locReturnFocus = document.activeElement;
    document.body.appendChild(wrap);
    document.documentElement.classList.add('loc-open');
    const app = el('app');
    if (app) {
      app.inert = true;
      app.setAttribute('inert', '');
    }
    const closeBtn = wrap.querySelector('.loc-close');
    if (closeBtn) closeBtn.focus();
  }

  function closeLocator(silent) {
    const modal = el('locModal');
    if (!modal) return;
    modal.remove();
    document.documentElement.classList.remove('loc-open');
    const app = el('app');
    if (app) {
      app.inert = false;
      app.removeAttribute('inert');
    }
    const back = locReturnFocus;
    locReturnFocus = null;
    if (!silent && back && document.contains(back)) back.focus();
  }

  // ---------------------------------------------------------------- chrome & views

  function starLinksHtml(cls) {
    return [[STAR_ORCA, 'stablyai/orca'], [STAR_PLUGIN, 'Pr1p/learn-orca']].map(function (link) {
      return '<span class="dot" aria-hidden="true">·</span><a class="' + cls + '" href="' + link[0] + '" target="_blank" rel="noopener noreferrer" data-action="star">' + icon('star') + link[1] + '</a>';
    }).join('');
  }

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
    showStorageNotice();
    const langBtn = el('langBtn');
    if (langBtn) {
      langBtn.textContent = ui.langBtn;
      langBtn.setAttribute('aria-label', ui.langLabel);
      langBtn.title = ui.langLabel;
    }
    const foot = el('foot');
    if (foot) {
      foot.innerHTML = '<span>' + ui.foot + '</span>' + starLinksHtml('foot-link');
    }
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
      return '<button type="button" role="tab" id="tab-' + item[0] + '" class="tab' + (active ? ' active' : '') + '" data-tab="' + item[0] + '" aria-controls="main" aria-selected="' + active + '" tabindex="' + (active ? '0' : '-1') + '">' + item[1] + '</button>';
    }).join('');
  }

  function renderAll() {
    renderChrome();
    renderTabs();
    renderMain();
  }

  function renderMain() {
    const main = el('main');
    if (main) {
      main.setAttribute('role', 'tabpanel');
      main.setAttribute('aria-labelledby', 'tab-' + state.tab);
    }
    if (state.tab === 'cheat') renderCheat();
    else renderQuestsView();
  }

  function levelChipsHtml() {
    const ui = L().ui;
    const doneCount = state.completed.filter(Boolean).length;
    let html = QUESTS.map(function (q, i) {
      const done = state.completed[i];
      const active = state.view === i;
      return '<button type="button" class="level-chip' + (active ? ' active' : '') + (done ? ' done' : '') +
        '" data-action="chip" data-quest="' + i + '" title="' + L()[q.id].title + '" aria-pressed="' + active + '" aria-current="' + (active ? 'true' : 'false') + '">' +
        '<span class="lv-row"><span class="lv-num">Lv.' + (i + 1) + '</span>' +
        (done ? '<span class="chip-check" aria-hidden="true">✓</span>' : '') +
        '</span>' +
        '<span class="lv-name">' + ui.short[i] + '</span>' +
        '</button>';
    }).join('');
    if (doneCount === N) {
      const active = state.view === 'grad';
      html += '<button type="button" class="level-chip grad-chip' + (active ? ' active' : '') + '" data-action="chip" data-quest="grad" aria-pressed="' + active + '" aria-current="' + (active ? 'true' : 'false') + '">' +
        '<span class="lv-num">★</span><span class="lv-name">' + ui.gradChip + '</span></button>';
    } else {
      html += '<div class="grad-progress">' +
        '<span class="gp-label">★ ' + ui.gradProgress + ' ' + doneCount + '/' + N + '</span>' +
        '<span class="gp-bar" aria-hidden="true"><span style="width:' + Math.round((doneCount / N) * 100) + '%"></span></span>' +
        '<span class="gp-left">' + ui.gradLeft.replace('{n}', String(N - doneCount)) + '</span>' +
        '</div>';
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
        (q.fix === 'needs' ? needsDockHtml() : '') +
        '<p class="stage-caption" id="stageCaption" aria-live="polite">' + (c[qs.captionKey] || '') + '</p>' +
      '</div>' +
      '<div class="beat-area" id="beatArea"></div>' +
      '</section>';
  }

  function renderQuestsView() {
    const main = el('main');
    if (!main) return;
    main.innerHTML = '<div class="quest-map" id="levelStrip"></div><div id="questBody"></div>';
    renderLevelStrip();
    const body = el('questBody');
    if (state.view === 'grad') {
      body.innerHTML = gradHtml();
      afterGradRender();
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
    const nextLabel = i < N - 1 ? c.next : ui.seeGrad;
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

  // ---------------------------------------------------------------- graduation & share card

  function funTitle() {
    const t = L().grad.titles;
    if (state.decoyHits === 0) return t.natural;
    return state.decoyHits >= 2 ? t.hunter : t.calm;
  }

  function displayName() {
    const n = state.nickname.trim();
    return n || L().grad.defaultName;
  }

  function shareUrl() {
    try {
      if (/\.github\.io$/i.test(location.hostname)) return location.origin + location.pathname.replace(/index\.html$/, '');
    } catch (error) {
      // fall through
    }
    return SHARE_URL_DEFAULT;
  }

  function escapeHtml(text) {
    return String(text).replace(/[&<>"']/g, function (ch) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[ch];
    });
  }

  function gradBadgeSummaryHtml() {
    const g = L().grad;
    return g.badges.map(function (badge, i) {
      return '<li class="gbs-item"><span class="gbs-lv">Lv.' + (i + 1) + '</span>' +
        '<strong>' + escapeHtml(badge) + '</strong><code>' + escapeHtml(g.terms[i]) + '</code></li>';
    }).join('');
  }

  function cardFallbackHtml() {
    const g = L().grad;
    return '<div class="card-fallback-inner">' +
      '<span class="kicker">' + g.fallbackLabel + '</span>' +
      '<strong class="cb-name">' + escapeHtml(displayName()) + '</strong>' +
      '<span class="cb-title">★ ' + escapeHtml(funTitle()) + '</span>' +
      '<span class="cb-stats">' + escapeHtml(g.stats.replace('{n}', String(state.decoyHits))) + '</span>' +
      '<ul class="cb-badges">' + gradBadgeSummaryHtml() + '</ul>' +
      '<span class="cb-url">' + escapeHtml(shareUrl()) + '</span>' +
      '</div>';
  }

  function gradHtml() {
    const g = L().grad;
    return '<section class="grad-card">' +
      '<div class="grad-mascot">' + standaloneMascotSvg() + '</div>' +
      '<span class="kicker">' + g.kicker + '</span>' +
      '<h2>' + g.title + '</h2>' +
      '<p class="grad-sub">' + g.sub + '</p>' +
      '<div class="grad-title-row">' +
        '<span class="title-label">' + g.titleLabel + '</span>' +
        '<strong class="fun-title" id="funTitle">' + funTitle() + '</strong>' +
        '<span class="grad-stats">' + g.stats.replace('{n}', String(state.decoyHits)) + '</span>' +
      '</div>' +
      '<label class="name-field"><span>' + g.nameLabel + '</span>' +
        '<input id="nickInput" type="text" maxlength="24" autocomplete="off" spellcheck="false" placeholder="' + g.namePh + '" />' +
      '</label>' +
      '<div class="share-preview">' +
        '<canvas id="shareCanvas" width="1200" height="900" role="img" aria-label="' + g.kicker + '"></canvas>' +
        '<div class="card-fallback" id="cardFallback" hidden></div>' +
      '</div>' +
      '<div class="grad-badge-summary" aria-label="' + g.badgeListLabel + '">' +
        '<ul class="grad-badge-list">' + gradBadgeSummaryHtml() + '</ul>' +
      '</div>' +
      '<div class="share-actions">' +
        '<button type="button" class="btn primary" data-action="save-png">' + icon('download') + '<span>' + g.save + '</span></button>' +
        '<button type="button" class="btn secondary" id="copyShareBtn" data-action="copy-share">' + icon('copy') + '<span>' + g.copy + '</span></button>' +
      '</div>' +
      '<p class="star-strip"><span>' + g.starLead + '</span>' + starLinksHtml('star-link') + '</p>' +
      '<p class="share-hint" id="shareHint" aria-live="polite"></p>' +
      '<div class="grad-actions">' +
        '<button type="button" class="btn ghost" data-action="grad-cheat">' + g.cheatBtn + '</button>' +
        '<button type="button" class="btn ghost" data-action="grad-replay">' + g.replay + '</button>' +
      '</div>' +
      '<p class="grad-note">' + g.note + '</p>' +
      '</section>';
  }

  function afterGradRender() {
    const input = el('nickInput');
    if (input) input.value = state.nickname;
    drawShareCard(el('shareCanvas'));
  }

  function showCardFallback() {
    const canvas = el('shareCanvas');
    const fallback = el('cardFallback');
    if (canvas) canvas.hidden = true;
    if (fallback) {
      fallback.hidden = false;
      fallback.innerHTML = cardFallbackHtml();
    }
  }

  function hideCardFallback() {
    const canvas = el('shareCanvas');
    const fallback = el('cardFallback');
    if (canvas) canvas.hidden = false;
    if (fallback) fallback.hidden = true;
  }

  function chars(text) {
    return Array.from(text);
  }

  // Trim by whole code points so emoji and CJK never split mid-character.
  function fitText(ctx, text, maxW) {
    if (ctx.measureText(text).width <= maxW) return text;
    const cp = chars(text);
    while (cp.length > 1 && ctx.measureText(cp.join('') + '…').width > maxW) cp.pop();
    return cp.join('') + '…';
  }

  function rr(ctx, x, y, w, h, r) {
    ctx.beginPath();
    ctx.moveTo(x + r, y);
    ctx.arcTo(x + w, y, x + w, y + h, r);
    ctx.arcTo(x + w, y + h, x, y + h, r);
    ctx.arcTo(x, y + h, x, y, r);
    ctx.arcTo(x, y, x + w, y, r);
    ctx.closePath();
  }

  function spacing(ctx, px) {
    if ('letterSpacing' in ctx) ctx.letterSpacing = px + 'px';
  }

  function drawMascot(ctx, C) {
    ctx.fillStyle = '#d9ecf0';
    ctx.beginPath(); ctx.arc(40, 44, 37, 0, Math.PI * 2); ctx.fill();
    ctx.strokeStyle = C.teal; ctx.lineWidth = 2.4; ctx.lineCap = 'round';
    ctx.stroke(new Path2D('M45 14q-2-8 4-10M50 16q0-9 8-9M55 18q4-6 10-2'));
    ctx.fillStyle = C.teal;
    ctx.beginPath(); ctx.arc(39, 9, 2.4, 0, Math.PI * 2); ctx.arc(58, 6, 2, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = '#1b2a33';
    ctx.fill(new Path2D('M34 26q5-16 16-15-3 10-1 19Z'));
    ctx.beginPath(); ctx.ellipse(40, 46, 28, 23, 0, 0, Math.PI * 2); ctx.fill();
    ctx.fill(new Path2D('M58 54q10 4 9 13-8-1-13-6Z'));
    ctx.fillStyle = '#fdf8ec';
    ctx.beginPath(); ctx.ellipse(36, 58, 17, 10.5, 0, 0, Math.PI * 2); ctx.fill();
    ctx.strokeStyle = '#fdf8ec'; ctx.lineWidth = 2.6;
    ctx.stroke(new Path2D('M48 42q4-5 8 0'));
    ctx.fillStyle = 'rgba(224,101,60,0.6)';
    ctx.beginPath(); ctx.arc(61, 49, 4, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = C.gold;
    ctx.fill(new Path2D('m14 16 2.5 5 5 2.5-5 2.5L14 31l-2.5-5-5-2.5 5-2.5Z'));
    ctx.fill(new Path2D('m70 12 2 4 4 2-4 2-2 4-2-4-4-2 4-2Z'));
  }

  function drawShareCard(canvas) {
    if (!canvas || typeof canvas.getContext !== 'function') {
      showCardFallback();
      return false;
    }
    let ctx = null;
    try {
      ctx = canvas.getContext('2d');
    } catch (error) {
      ctx = null;
    }
    if (!ctx) {
      showCardFallback();
      return false;
    }
    ctx.save();
    try {
      if (typeof Path2D === 'undefined') throw new Error('Path2D unavailable');
      drawShareCardOn(ctx);
      hideCardFallback();
      return true;
    } catch (error) {
      showCardFallback();
      return false;
    } finally {
      try {
        ctx.restore();
      } catch (error) {
        // Ignore a context that cannot be restored.
      }
    }
  }

  function drawShareCardOn(ctx) {
    const g = L().grad;
    const W = 1200;
    const H = 900;
    const FONT = '"PingFang SC", "Hiragino Sans GB", "Microsoft YaHei", "Noto Sans SC", "Segoe UI", system-ui, sans-serif';
    const MONO = '"SF Mono", "Cascadia Mono", Consolas, monospace';
    const C = { paper: '#f6efe1', card: '#fffaf0', ink: '#1d242c', muted: '#6d675a', line: '#dccfb6', dot: '#dccfb3', coral: '#e0653c', teal: '#0f7a88', gold: '#dca640', green: '#2f9e72' };

    ctx.clearRect(0, 0, W, H);
    ctx.fillStyle = C.paper;
    ctx.fillRect(0, 0, W, H);
    let wash = ctx.createRadialGradient(140, 80, 0, 140, 80, 620);
    wash.addColorStop(0, 'rgba(15,122,136,0.16)');
    wash.addColorStop(1, 'rgba(15,122,136,0)');
    ctx.fillStyle = wash;
    ctx.fillRect(0, 0, W, H);
    wash = ctx.createRadialGradient(1100, 860, 0, 1100, 860, 640);
    wash.addColorStop(0, 'rgba(224,101,60,0.16)');
    wash.addColorStop(1, 'rgba(224,101,60,0)');
    ctx.fillStyle = wash;
    ctx.fillRect(0, 0, W, H);

    rr(ctx, 48, 48, W - 96, H - 96, 36);
    ctx.fillStyle = 'rgba(255,250,240,0.92)';
    ctx.fill();
    ctx.lineWidth = 3;
    ctx.strokeStyle = C.line;
    ctx.stroke();
    ctx.save();
    rr(ctx, 48, 48, W - 96, H - 96, 36);
    ctx.clip();
    ctx.fillStyle = C.dot;
    for (let y = 70; y < H - 40; y += 28) {
      for (let x = 70; x < W - 40; x += 28) {
        ctx.beginPath();
        ctx.arc(x, y, 1.6, 0, Math.PI * 2);
        ctx.fill();
      }
    }
    ctx.restore();
    ctx.setLineDash([10, 9]);
    ctx.lineWidth = 2;
    ctx.strokeStyle = 'rgba(15,122,136,0.35)';
    rr(ctx, 66, 66, W - 132, H - 132, 26);
    ctx.stroke();
    ctx.setLineDash([]);

    // mascot badge
    ctx.save();
    ctx.translate(92, 92);
    ctx.scale(2.3, 2.3);
    drawMascot(ctx, C);
    ctx.restore();

    ctx.textBaseline = 'alphabetic';
    ctx.textAlign = 'left';
    ctx.fillStyle = C.teal;
    ctx.font = '800 26px ' + FONT;
    spacing(ctx, 4);
    ctx.fillText(g.cardKicker, 302, 134);
    spacing(ctx, 0);

    ctx.fillStyle = C.ink;
    ctx.font = '900 74px ' + FONT;
    ctx.fillText(fitText(ctx, displayName(), 590), 300, 216);

    const title = funTitle();
    ctx.font = '900 38px ' + FONT;
    const tw = ctx.measureText('★ ' + title).width;
    rr(ctx, 300, 246, tw + 48, 64, 32);
    ctx.fillStyle = C.coral;
    ctx.fill();
    ctx.fillStyle = '#ffffff';
    ctx.fillText('★ ' + title, 324, 291);
    ctx.fillStyle = C.muted;
    ctx.font = '700 24px ' + FONT;
    ctx.fillText(fitText(ctx, g.stats.replace('{n}', String(state.decoyHits)), 1040 - (tw + 372)), tw + 372, 288);

    // stamp
    ctx.save();
    ctx.translate(1018, 168);
    ctx.rotate(-0.2);
    ctx.strokeStyle = C.coral;
    ctx.lineWidth = 5;
    ctx.beginPath(); ctx.arc(0, 0, 78, 0, Math.PI * 2); ctx.stroke();
    ctx.lineWidth = 2;
    ctx.beginPath(); ctx.arc(0, 0, 66, 0, Math.PI * 2); ctx.stroke();
    ctx.fillStyle = C.coral;
    ctx.textAlign = 'center';
    ctx.font = '900 50px ' + FONT;
    ctx.fillText('6/6', 0, 14);
    ctx.font = '800 17px ' + FONT;
    spacing(ctx, 3);
    ctx.fillText('LEARN ORCA', 0, -30);
    ctx.fillText('PASS', 0, 44);
    spacing(ctx, 0);
    ctx.restore();

    // six badge chips, 3 x 2
    const badgeW = 320;
    const badgeH = 132;
    for (let i = 0; i < N; i++) {
      const x = 96 + (i % 3) * (badgeW + 24);
      const y = 368 + Math.floor(i / 3) * (badgeH + 22);
      rr(ctx, x, y, badgeW, badgeH, 22);
      ctx.fillStyle = '#fffdf7';
      ctx.fill();
      ctx.lineWidth = 2;
      ctx.strokeStyle = C.line;
      ctx.stroke();
      ctx.fillStyle = i % 2 ? C.teal : C.gold;
      ctx.beginPath(); ctx.arc(x + 58, y + 66, 34, 0, Math.PI * 2); ctx.fill();
      ctx.fillStyle = '#fffaf0';
      ctx.save();
      ctx.translate(x + 58, y + 66);
      ctx.scale(1.5, 1.5);
      ctx.translate(-8, -8);
      ctx.fill(new Path2D('m8 1.8 1.9 3.9 4.3.6-3.1 3 .7 4.3L8 11.6l-3.8 2 .7-4.3-3.1-3 4.3-.6L8 1.8Z'));
      ctx.restore();
      ctx.textAlign = 'left';
      ctx.fillStyle = C.teal;
      ctx.font = '800 19px ' + FONT;
      ctx.fillText('Lv.' + (i + 1) + '  ✓', x + 108, y + 42);
      ctx.fillStyle = C.ink;
      ctx.font = '900 29px ' + FONT;
      ctx.fillText(fitText(ctx, g.badges[i], badgeW - 124), x + 108, y + 82);
      ctx.fillStyle = C.muted;
      ctx.font = '600 18px ' + MONO;
      ctx.fillText(fitText(ctx, g.terms[i], badgeW - 124), x + 108, y + 112);
    }

    // footer
    ctx.strokeStyle = C.line;
    ctx.lineWidth = 2;
    ctx.beginPath(); ctx.moveTo(96, 724); ctx.lineTo(W - 96, 724); ctx.stroke();
    ctx.textAlign = 'left';
    ctx.fillStyle = C.ink;
    ctx.font = '900 30px ' + FONT;
    ctx.fillText(g.cardFoot, 96, 782);
    ctx.textAlign = 'right';
    ctx.fillStyle = C.teal;
    ctx.font = '800 28px ' + FONT;
    ctx.fillText(shareUrl().replace(/^https?:\/\//, '').replace(/\/$/, ''), W - 96, 782);
    ctx.fillStyle = C.muted;
    ctx.font = '600 19px ' + FONT;
    ctx.fillText('github.com/stablyai/orca  ·  github.com/Pr1p/learn-orca', W - 96, 816);
  }

  function setShareHint(text) {
    const hint = el('shareHint');
    if (hint) hint.textContent = text;
  }

  function copyText(text) {
    function fallback() {
      try {
        const ta = document.createElement('textarea');
        ta.value = text;
        ta.setAttribute('readonly', '');
        ta.style.cssText = 'position:fixed;top:0;left:0;opacity:0;pointer-events:none;';
        document.body.appendChild(ta);
        ta.select();
        const ok = document.execCommand('copy');
        ta.remove();
        return ok;
      } catch (error) {
        return false;
      }
    }
    try {
      if (navigator.clipboard && navigator.clipboard.writeText) {
        return navigator.clipboard.writeText(text).then(function () { return true; }, fallback);
      }
    } catch (error) {
      // clipboard API blocked by the sandbox
    }
    return Promise.resolve(fallback());
  }

  let toastTimer = 0;
  function showToast(msg) {
    let t = el('toast');
    if (!t) {
      t = document.createElement('div');
      t.id = 'toast';
      t.className = 'toast';
      t.setAttribute('role', 'status');
      document.body.appendChild(t);
    }
    t.textContent = msg;
    t.classList.add('show');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(function () { t.classList.remove('show'); }, 2600);
  }

  function dataUrlToArrayBuffer(dataUrl) {
    const comma = dataUrl.indexOf(',');
    if (comma < 0) throw new Error('Invalid data URL');
    const binary = atob(dataUrl.slice(comma + 1));
    const bytes = new Uint8Array(binary.length);
    for (let i = 0; i < binary.length; i++) bytes[i] = binary.charCodeAt(i);
    return bytes.buffer;
  }

  function savePng() {
    const g = L().grad;
    const canvas = el('shareCanvas');
    if (!canvas) return;
    if (!drawShareCard(canvas)) {
      setShareHint(g.saveFail);
      return;
    }
    let url;
    try {
      url = canvas.toDataURL('image/png');
      if (typeof url !== 'string' || url.indexOf('data:image/png') !== 0 || url.length < 100) {
        throw new Error('Empty PNG');
      }
    } catch (error) {
      showCardFallback();
      setShareHint(g.saveFail);
      return;
    }
    if (hostMethod('files.saveAs') && orca.files && typeof orca.files.saveAs === 'function') {
      let data = url;
      try {
        data = dataUrlToArrayBuffer(url);
      } catch (error) {
        data = url;
      }
      let pending;
      try {
        pending = orca.files.saveAs({ suggestedName: 'learn-orca-graduate.png', mimeType: 'image/png', data: data });
      } catch (error) {
        setShareHint(g.saveFail);
        return;
      }
      Promise.resolve(pending).then(function (result) {
        if (result && result.status === 'saved') setShareHint(g.savedNative);
        else if (result && result.status === 'cancelled') setShareHint(g.saveCancelled);
        else setShareHint(g.saveFail);
      }, function () {
        setShareHint(g.saveFail);
      });
      return;
    }
    try {
      const a = document.createElement('a');
      a.href = url;
      a.download = 'learn-orca-graduate.png';
      document.body.appendChild(a);
      a.click();
      a.remove();
      setShareHint(g.saved);
    } catch (error) {
      setShareHint(g.saveFail);
    }
  }

  function shareText() {
    const g = L().grad;
    const name = state.nickname.trim();
    const template = name ? g.shareTextNamed : g.shareText;
    return template.replace('{title}', funTitle()).replace('{name}', name) + '\n' + shareUrl();
  }

  function copyShare() {
    const g = L().grad;
    const text = shareText();
    copyText(text).then(function (ok) {
      const btn = el('copyShareBtn');
      if (ok) {
        if (btn) {
          btn.classList.add('is-done');
          btn.querySelector('span').textContent = g.copied;
        }
        setShareHint('');
      } else {
        setShareHint(text);
      }
    });
  }

  // ---------------------------------------------------------------- cheat sheet

  function renderCheat() {
    const main = el('main');
    if (!main) return;
    const c = L().cheat;
    main.innerHTML = '<section class="cheat">' +
      '<div class="cheat-head"><h2>' + c.title + '</h2><p>' + c.sub + '</p></div>' +
      '<div class="cheat-grid">' +
      c.items.map(function (it, i) {
        const status = state.completed[i] ? 'done' : 'open';
        return '<article class="cheat-card tone-' + (i % 4) + '">' +
          '<div class="cheat-diagram">' + cheatDiagram(QUESTS[i].id) + '</div>' +
          '<div class="cheat-top"><span class="lv-tag">Lv.' + (i + 1) + '</span><h3>' + it.human + '</h3><span class="status-pill ' + status + '">' + c[status] + '</span></div>' +
          '<div class="cheat-terms">' + it.terms.map(function (t) { return '<code class="cheat-term">' + t + '</code>'; }).join('') + '</div>' +
          '<p class="cheat-desc">' + it.desc + '</p>' +
          '<p class="cheat-where"><span class="where-label">' + c.where + '</span>' + it.where + '</p>' +
          '<button type="button" class="loc-thumb" data-action="locate" data-quest="' + i + '" aria-haspopup="dialog" aria-label="Lv.' + (i + 1) + ' · ' + c.zoomAria + '">' +
            locatorSvg(i, false) + '<span class="loc-zoom" aria-hidden="true">' + icon('zoom') + c.zoom + '</span>' +
          '</button>' +
          '<button type="button" class="btn practice-btn" data-action="practice" data-quest="' + i + '">' +
            c.practice + ' <span aria-hidden="true">→</span>' +
          '</button>' +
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
    const draft = el('draftPct');
    if (draft) {
      const map = { idle: '40%', chaos: '62%', reset: '0%', fix: '100%' };
      draft.textContent = map[phase] || '40%';
    }
    syncDock();
  }

  function syncDock() {
    const i = state.view;
    const qs = typeof i === 'number' ? state.qs[i] : null;
    const awaiting = !!qs && qs.phase === 'awaiting';
    ['approveBtn', 'phoneApproveBtn'].forEach(function (id) {
      const btn = el(id);
      if (btn) btn.disabled = !awaiting;
    });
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
    const q = QUESTS[i];
    const qs = state.qs[i];
    if (!qs || qs.beat !== 2 || qs.busy) return;
    const alive = function () { return state.qs[i] === qs; };
    const rerender = function () {
      if (state.view === i && state.tab === 'quests') renderBeat();
    };
    qs.busy = true;
    qs.feedback = null;

    if (which === 'decoy') {
      // Practice runs on cleared quests do not change the share-card title.
      if (!state.completed[i]) {
        state.decoyHits += 1;
        saveProgress();
      }
      if (q.decoy === 'calm') {
        setPhase('calm', 'working');
        setCaption('calmCap');
        renderBeat();
        schedule(function () {
          if (!alive()) return;
          setPhase('chaos', 'dizzy');
          setCaption('decoyFail');
          qs.feedback = { key: 'decoyFail', choice: 'decoy' };
          qs.busy = false;
          rerender();
        }, 950);
      } else {
        setPhase(q.decoy.phase, q.decoy.mood);
        setCaption('decoyCap');
        qs.feedback = { key: 'decoyCap', choice: 'decoy' };
        renderBeat();
        schedule(function () {
          if (!alive()) return;
          qs.busy = false;
          rerender();
        }, q.decoy.ms);
      }
      return;
    }

    if (q.fix === 'needs') {
      setPhase('sleep', 'sleep');
      setCaption('sleepCap');
      renderBeat();
      schedule(function () {
        if (!alive()) return;
        setPhase('waking', 'working');
        setCaption('wakeCap');
      }, 1300);
      schedule(function () {
        if (!alive()) return;
        setPhase('awaiting', 'working');
        setCaption('needsCap');
      }, 2600);
    } else if (q.fix === 'phone') {
      setPhase('pairing', 'working');
      setCaption('pairCap');
      renderBeat();
      schedule(function () {
        if (!alive()) return;
        setPhase('awaiting', 'working');
        setCaption('phoneCap');
      }, 1700);
    } else {
      setPhase('fix', 'happy');
      setCaption('fixCap');
      renderBeat();
      schedule(function () {
        if (!alive()) return;
        completeQuest(i);
      }, q.fixMs);
    }
  }

  function approve(kind) {
    const i = state.view;
    if (typeof i !== 'number') return;
    const q = QUESTS[i];
    const qs = state.qs[i];
    if (q.fix !== kind || !qs || !qs.busy || qs.phase !== 'awaiting') return;
    setPhase('approved', 'happy');
    setCaption('approvedCap');
    schedule(function () {
      if (state.qs[i] !== qs) return;
      completeQuest(i);
    }, kind === 'phone' ? 2300 : 2400);
  }

  function completeQuest(i) {
    const q = QUESTS[i];
    const qs = state.qs[i];
    if (!qs) return;
    qs.beat = 3;
    qs.busy = false;
    qs.feedback = null;
    qs.mood = 'happy';
    if (!q.fix) qs.phase = 'fix';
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

  // Leaving a quest mid-animation resets it so it never sticks in a busy state.
  function leaveCurrent() {
    clearTimers();
    const i = state.view;
    if (typeof i !== 'number') return;
    const qs = state.qs[i];
    if (qs && qs.busy) state.qs[i] = state.completed[i] ? doneQuest(QUESTS[i]) : freshQuest();
  }

  function goTo(view) {
    leaveCurrent();
    state.view = view;
    state.tab = 'quests';
    renderTabs();
    renderQuestsView();
    scrollTop();
  }

  function replayQuest() {
    const i = state.view;
    if (typeof i !== 'number') return;
    clearTimers();
    state.qs[i] = freshQuest();
    renderQuestsView();
  }

  function practiceQuest(i) {
    closeLocator(true);
    if (!isQuestIndex(i)) return;
    leaveCurrent();
    state.qs[i] = freshQuest();
    goTo(i);
  }

  function replayAll() {
    leaveCurrent();
    state.completed = QUESTS.map(function () { return false; });
    state.qs = QUESTS.map(freshQuest);
    state.decoyHits = 0;
    saveProgress();
    goTo(0);
  }

  function nextQuest() {
    const i = state.view;
    goTo(typeof i !== 'number' || i >= N - 1 ? 'grad' : i + 1);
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
    if (event.target.id === 'locModal') {
      closeLocator();
      return;
    }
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
        if (state.completed.every(Boolean) && state.view !== 'grad') goTo('grad');
        return;
      }
      const idx = Number(q);
      if (idx === state.view || !isQuestIndex(idx)) return;
      goTo(idx);
    } else if (action === 'replay') {
      replayQuest();
    } else if (action === 'beat1') {
      triggerBeat1();
    } else if (action === 'card') {
      chooseCard(actionEl.dataset.card);
    } else if (action === 'next') {
      nextQuest();
    } else if (action === 'approve') {
      approve('needs');
    } else if (action === 'approve-phone') {
      approve('phone');
    } else if (action === 'practice') {
      practiceQuest(Number(actionEl.dataset.quest));
    } else if (action === 'save-png') {
      savePng();
    } else if (action === 'copy-share') {
      copyShare();
    } else if (action === 'star') {
      const href = actionEl.getAttribute('href');
      if (!href) return;
      if (hostMethod('shell.openExternal') && orca.shell && typeof orca.shell.openExternal === 'function') {
        event.preventDefault();
        let pending;
        try {
          pending = orca.shell.openExternal(href);
        } catch (error) {
          pending = Promise.reject(error);
        }
        Promise.resolve(pending).then(function (result) {
          if (result && result.opened) return;
          if (result && result.reason === 'cancelled') {
            showToast(L().ui.linkCancelled);
            return;
          }
          return copyText(href).then(function (ok) {
            showToast(ok ? L().ui.linkCopied : href);
          });
        }, function () {
          return copyText(href).then(function (ok) {
            showToast(ok ? L().ui.linkCopied : href);
          });
        });
      } else if (inOrca) {
        event.preventDefault();
        copyText(href).then(function (ok) {
          showToast(ok ? L().ui.linkCopied : href);
        });
      }
    } else if (action === 'grad-replay') {
      replayAll();
    } else if (action === 'grad-cheat') {
      setTab('cheat');
    } else if (action === 'locate') {
      openLocator(Number(actionEl.dataset.quest));
    } else if (action === 'loc-close') {
      closeLocator();
    }
  });

  document.addEventListener('keydown', function (event) {
    const modal = el('locModal');
    if (modal) {
      if (event.key === 'Escape') {
        event.preventDefault();
        closeLocator();
      } else if (event.key === 'Tab') {
        // Keep focus inside the dialog while it is open.
        const items = Array.prototype.filter.call(modal.querySelectorAll('button'), function (b) { return !b.disabled; });
        if (!items.length) return;
        const first = items[0];
        const last = items[items.length - 1];
        if (event.shiftKey && (document.activeElement === first || !modal.contains(document.activeElement))) {
          event.preventDefault();
          last.focus();
        } else if (!event.shiftKey && (document.activeElement === last || !modal.contains(document.activeElement))) {
          event.preventDefault();
          first.focus();
        }
      }
      return;
    }
    const tab = event.target && event.target.closest ? event.target.closest('[role="tab"]') : null;
    if (!tab || ['ArrowLeft', 'ArrowRight', 'Home', 'End'].indexOf(event.key) < 0) return;
    const tabs = el('tabs');
    if (!tabs) return;
    const tabList = Array.prototype.slice.call(tabs.querySelectorAll('[role="tab"]'));
    const current = tabList.indexOf(tab);
    if (current < 0 || !tabList.length) return;
    let next = current;
    if (event.key === 'ArrowLeft') next = (current - 1 + tabList.length) % tabList.length;
    else if (event.key === 'ArrowRight') next = (current + 1) % tabList.length;
    else if (event.key === 'Home') next = 0;
    else if (event.key === 'End') next = tabList.length - 1;
    event.preventDefault();
    const targetTab = tabList[next].dataset.tab;
    setTab(targetTab);
    const freshTab = el('tabs').querySelector('[data-tab="' + targetTab + '"]');
    if (freshTab) freshTab.focus();
  });

  document.addEventListener('input', function (event) {
    if (event.target.id !== 'nickInput') return;
    state.nickname = chars(event.target.value).slice(0, 24).join('');
    saveProgress();
    drawShareCard(el('shareCanvas'));
  });

  const langBtn = el('langBtn');
  if (langBtn) langBtn.addEventListener('click', toggleLang);
  const themeBtn = el('themeBtn');
  if (themeBtn) themeBtn.addEventListener('click', toggleTheme);

  renderAll();
})();
