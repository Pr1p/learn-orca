import assert from 'node:assert/strict';
import { spawn, spawnSync } from 'node:child_process';
import { createHash } from 'node:crypto';
import { existsSync, readFileSync } from 'node:fs';
import { mkdtemp, readdir, readFile, rm } from 'node:fs/promises';
import http from 'node:http';
import os from 'node:os';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const panelDir = path.join(root, 'panel');
const docsDir = path.join(root, 'docs');
const SPEED = 0.08;

const failures = [];
let passedCount = 0;

function logSection(title) {
  console.log('\n' + title);
}

async function check(name, fn) {
  try {
    await fn();
    passedCount += 1;
    console.log('  ok - ' + name);
  } catch (error) {
    failures.push({ name, error });
    console.error('  FAIL - ' + name);
    console.error('    ' + String((error && error.stack) || error).split('\n').join('\n    '));
  }
}

function sleep(ms) {
  return new Promise(function (resolve) { setTimeout(resolve, ms); });
}

async function listTextFiles(dir) {
  const out = [];
  let entries;
  try {
    entries = await readdir(dir, { withFileTypes: true });
  } catch (error) {
    return out;
  }
  for (const entry of entries) {
    if (entry.name === '.git' || entry.name === 'node_modules' || entry.name === '.orca' || entry.name === '.code-review-graph') continue;
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) out.push(...(await listTextFiles(full)));
    else if (entry.isFile() && /\.(js|mjs|html|css|md|json|txt)$/i.test(entry.name)) out.push(full);
  }
  return out;
}

function pngSize(buf) {
  if (buf.length < 24 || buf.readUInt32BE(0) !== 0x89504e47 || buf.readUInt32BE(4) !== 0x0d0a1a0a) return null;
  return { width: buf.readUInt32BE(16), height: buf.readUInt32BE(20) };
}

function sha(buf) {
  return createHash('sha256').update(buf).digest('hex');
}

// ---------------------------------------------------------------- static checks

logSection('Static, sync & policy checks');

await check('sync-web.mjs --check passes (panel/ and docs/ hashes match)', async () => {
  const result = spawnSync(process.execPath, [path.join(root, 'scripts', 'sync-web.mjs'), '--check'], { cwd: root, encoding: 'utf8' });
  assert.equal(result.status, 0, (result.stdout || '') + (result.stderr || ''));
});

await check('zero banned strings and local/private paths in repo text files', async () => {
  const legacy = '\u6b27\u5361';
  const doubleDash = '\u2014\u2014';
  const starEmoji = '\u2b50';
  const backslash = String.fromCharCode(92);
  const localPath = new RegExp('[A-Za-z]:' + backslash + 'Users' + backslash + '|' + '/' + 'Users' + '/' + '[^/\\s]+');
  const privateNames = new RegExp([['orca', 'workspace'].join('-'), ['orca', '101'].join(''), ['bot', 'father'].join('')].join('|'), 'i');
  const files = await listTextFiles(root);
  const hits = [];
  for (const file of files) {
    const rel = path.relative(root, file).split(path.sep).join('/');
    if (rel === 'tests/smoke.mjs') continue;
    const text = await readFile(file, 'utf8');
    const checks = [
      ['legacy product spelling', text.includes(legacy)],
      ['double em dash', text.includes(doubleDash)],
      ['yellow star emoji', text.includes(starEmoji)],
      ['local user path', localPath.test(text)],
      ['private project name', privateNames.test(text)]
    ];
    checks.forEach(function (entry) {
      if (entry[1]) hits.push(rel + ': ' + entry[0]);
    });
  }
  assert.deepEqual(hits, []);
});

await check('manifest v0.4.2 hygiene keeps sandboxed-ui, zero capabilities, and valid cover/screenshots', () => {
  const manifest = JSON.parse(readFileSync(path.join(root, 'orca-plugin.json'), 'utf8'));
  assert.equal(manifest.version, '0.4.2');
  assert.equal(manifest.license, 'MIT');
  assert.equal(manifest.repository, 'https://github.com/Pr1p/learn-orca');
  assert.equal(manifest.execution, 'sandboxed-ui');
  assert.deepEqual(manifest.capabilities, []);
  assert.ok(manifest.cover && existsSync(path.join(root, manifest.cover.path)), 'missing cover image');
  const coverSize = pngSize(readFileSync(path.join(root, manifest.cover.path)));
  assert.ok(coverSize && coverSize.width >= 800 && coverSize.height >= 500, 'cover too small');
  assert.ok(Array.isArray(manifest.screenshots) && manifest.screenshots.length === 3, 'expected 3 screenshots');
  for (const s of manifest.screenshots) {
    const sBuf = readFileSync(path.join(root, s.path));
    const sSize = pngSize(sBuf);
    assert.ok(sSize && sSize.width >= 1280 && sSize.height >= 800, 'screenshot too small: ' + s.path);
  }
});

await check('og-card.png is a static 1200x630 PNG mirrored identically in panel/ and docs/', async () => {
  const panelBuf = await readFile(path.join(panelDir, 'og-card.png'));
  const docsBuf = await readFile(path.join(docsDir, 'og-card.png'));
  const size = pngSize(panelBuf);
  assert.deepEqual(size, { width: 1200, height: 630 });
  assert.equal(sha(panelBuf), sha(docsBuf));
});

await check('index.html has Open Graph and Twitter card metadata', async () => {
  const html = await readFile(path.join(panelDir, 'index.html'), 'utf8');
  for (const needle of [
    'property="og:title"',
    'property="og:description"',
    'property="og:type"',
    'property="og:image" content="https://pr1p.github.io/learn-orca/og-card.png"',
    'name="twitter:card" content="summary_large_image"',
    'name="twitter:image" content="https://pr1p.github.io/learn-orca/og-card.png"'
  ]) {
    assert.ok(html.includes(needle), 'missing ' + needle);
  }
});

await check('panel has zero external CDN scripts, styles, fonts or images', async () => {
  const html = await readFile(path.join(panelDir, 'index.html'), 'utf8');
  const css = await readFile(path.join(panelDir, 'styles.css'), 'utf8');
  assert.ok(!/<script[^>]+src="https?:/i.test(html));
  assert.ok(!/<link[^>]+href="https?:/i.test(html));
  assert.ok(!/<img[^>]+src="https?:/i.test(html));
  assert.ok(!/@import/i.test(css));
  assert.ok(!/url\(\s*['"]?https?:/i.test(css));
});

// ---------------------------------------------------------------- browser discovery & harness

function findBrowser() {
  const candidates = [
    process.env.CHROME_PATH,
    process.env.EDGE_PATH,
    'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe',
    'C:\\Program Files (x86)\\Google\\Chrome\\Application\\chrome.exe',
    'C:\\Program Files (x86)\\Microsoft\\Edge\\Application\\msedge.exe',
    'C:\\Program Files\\Microsoft\\Edge\\Application\\msedge.exe',
    '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome',
    '/usr/bin/google-chrome',
    '/usr/bin/chromium',
    '/usr/bin/chromium-browser',
    '/usr/bin/microsoft-edge'
  ].filter(Boolean);
  for (const candidate of candidates) {
    if (existsSync(candidate)) return candidate;
  }
  return null;
}

class CDP {
  constructor(wsUrl) {
    this.ws = new WebSocket(wsUrl);
    this.nextId = 1;
    this.pending = new Map();
    this.errors = [];
    this.ready = new Promise((resolve, reject) => {
      this.ws.addEventListener('open', resolve);
      this.ws.addEventListener('error', () => reject(new Error('CDP WebSocket error')));
    });
    this.ws.addEventListener('message', (event) => {
      const msg = JSON.parse(String(event.data));
      if (msg.id) {
        const pending = this.pending.get(msg.id);
        if (!pending) return;
        this.pending.delete(msg.id);
        if (msg.error) pending.reject(new Error(msg.error.message || JSON.stringify(msg.error)));
        else pending.resolve(msg.result);
        return;
      }
      if (msg.method === 'Runtime.exceptionThrown') {
        const details = msg.params.exceptionDetails || {};
        const desc = details.exception && details.exception.description ? details.exception.description : details.text;
        this.errors.push('uncaught exception: ' + (desc || 'unknown'));
      } else if (msg.method === 'Runtime.consoleAPICalled' && msg.params.type === 'error') {
        const text = msg.params.args.map((a) => (a.value !== undefined ? String(a.value) : a.description || '')).join(' ');
        this.errors.push('console.error: ' + text);
      } else if (msg.method === 'Log.entryAdded' && msg.params.entry && msg.params.entry.level === 'error') {
        this.errors.push('log error: ' + msg.params.entry.text);
      }
    });
  }

  send(method, params = {}) {
    const id = this.nextId++;
    return new Promise((resolve, reject) => {
      this.pending.set(id, { resolve, reject });
      this.ws.send(JSON.stringify({ id, method, params }));
    });
  }

  async eval(expression) {
    const result = await this.send('Runtime.evaluate', { expression, awaitPromise: true, returnByValue: true });
    if (result.exceptionDetails) {
      const details = result.exceptionDetails;
      const text = details.exception && details.exception.description ? details.exception.description : details.text;
      throw new Error('page eval failed: ' + text + '\n  expr: ' + expression.slice(0, 240));
    }
    return result.result ? result.result.value : undefined;
  }

  close() {
    try {
      this.ws.close();
    } catch (error) {
      // ignore
    }
  }
}

async function waitFor(cdp, expression, label, timeoutMs = 7000) {
  const started = Date.now();
  let lastError = null;
  while (Date.now() - started < timeoutMs) {
    try {
      const value = await cdp.eval(expression);
      if (value) return value;
    } catch (error) {
      lastError = error;
    }
    await sleep(40);
  }
  throw new Error('Timed out waiting for ' + (label || expression) + (lastError ? ' (' + lastError.message.split('\n')[0] + ')' : ''));
}

const FAST_TIMERS = '(function(){var orig=window.setTimeout;window.setTimeout=function(fn,ms){var rest=Array.prototype.slice.call(arguments,2);var delay=Math.max(4,Math.round((Number(ms)||0)*' + SPEED + '));return orig.apply(window,[fn,delay].concat(rest));};})();';
const CLEAR_STORAGE = 'try{localStorage.clear();}catch(e){}';
const APP_BOOT = 'document.readyState === "complete" && !!document.getElementById("brandTitle") && document.getElementById("brandTitle").textContent.length > 0 && document.querySelectorAll("#tabs [role=tab]").length === 2';

const browserPath = findBrowser();
if (!browserPath) {
  console.log('\nNo Chrome or Edge found; skipping headless browser checks.');
  finish();
} else {
  await runBrowserChecks();
  finish();
}

async function runBrowserChecks() {
  logSection('Headless browser checks (' + path.basename(browserPath) + ')');

  const server = http.createServer(async (req, res) => {
    try {
      const urlPath = decodeURIComponent(new URL(req.url, 'http://127.0.0.1').pathname);
      if (urlPath === '/favicon.ico') {
        res.writeHead(204);
        res.end();
        return;
      }
      const rel = urlPath === '/' ? 'index.html' : urlPath.replace(/^\/+/, '');
      const file = path.resolve(docsDir, rel);
      if (file !== docsDir && !file.startsWith(docsDir + path.sep)) {
        res.writeHead(403);
        res.end('forbidden');
        return;
      }
      const data = await readFile(file);
      const ext = path.extname(file).toLowerCase();
      const type = ext === '.html' ? 'text/html; charset=utf-8' : ext === '.css' ? 'text/css; charset=utf-8' : ext === '.js' ? 'text/javascript; charset=utf-8' : ext === '.png' ? 'image/png' : 'application/octet-stream';
      res.writeHead(200, { 'content-type': type, 'cache-control': 'no-store' });
      res.end(data);
    } catch (error) {
      res.writeHead(404);
      res.end('not found');
    }
  });
  await new Promise((resolve) => server.listen(0, '127.0.0.1', resolve));
  const baseUrl = 'http://127.0.0.1:' + server.address().port + '/';

  const profileRoot = await mkdtemp(path.join(os.tmpdir(), 'learn-orca-smoke-'));
  const userDataDir = path.join(profileRoot, 'profile');
  const browser = spawn(browserPath, [
    '--headless=new',
    '--disable-gpu',
    '--hide-scrollbars',
    '--no-first-run',
    '--no-default-browser-check',
    '--disable-extensions',
    '--disable-background-networking',
    '--remote-debugging-port=0',
    '--user-data-dir=' + userDataDir,
    '--window-size=920,900',
    'about:blank'
  ], { stdio: 'ignore' });

  const pages = [];
  let port = 0;

  async function waitForPort() {
    const started = Date.now();
    while (Date.now() - started < 15000) {
      try {
        const text = await readFile(path.join(userDataDir, 'DevToolsActivePort'), 'utf8');
        const parsed = parseInt(text.split('\n')[0], 10);
        if (parsed) return parsed;
      } catch (error) {
        // not written yet
      }
      await sleep(100);
    }
    throw new Error('Headless browser did not open a debugging port');
  }

  async function newTarget() {
    const url = 'http://127.0.0.1:' + port + '/json/new?about:blank';
    let response = await fetch(url, { method: 'PUT' });
    if (!response.ok) response = await fetch(url);
    if (!response.ok) throw new Error('Could not create browser target: HTTP ' + response.status);
    return response.json();
  }

  async function openPage(initScripts = []) {
    const target = await newTarget();
    const cdp = new CDP(target.webSocketDebuggerUrl);
    await cdp.ready;
    pages.push(cdp);
    await cdp.send('Runtime.enable');
    await cdp.send('Page.enable');
    await cdp.send('Log.enable');
    for (const source of initScripts) {
      await cdp.send('Page.addScriptToEvaluateOnNewDocument', { source });
    }
    await cdp.send('Page.navigate', { url: baseUrl });
    await waitFor(cdp, APP_BOOT, 'app boot');
    return cdp;
  }

  try {
    port = await waitForPort();

    // ------------------------------------------------ main functional walkthrough
    const page = await openPage([FAST_TIMERS, CLEAR_STORAGE]);

    await check('fresh boot: tabs a11y wiring and 6 quest chips', async () => {
      const info = await page.eval(`(() => {
        const tabs = Array.from(document.querySelectorAll('#tabs [role="tab"]'));
        const chips = document.querySelectorAll('[data-action="chip"][data-quest]');
        const main = document.getElementById('main');
        return {
          tabs: tabs.length,
          controls0: tabs[0].getAttribute('aria-controls'),
          selected0: tabs[0].getAttribute('aria-selected'),
          tabindex0: tabs[0].getAttribute('tabindex'),
          tabindex1: tabs[1].getAttribute('tabindex'),
          mainRole: main.getAttribute('role'),
          mainLabelledBy: main.getAttribute('aria-labelledby'),
          chips: chips.length,
          pressed: document.querySelector('[data-action="chip"][data-quest="0"]').getAttribute('aria-pressed')
        };
      })()`);
      assert.equal(info.tabs, 2);
      assert.equal(info.controls0, 'main');
      assert.equal(info.selected0, 'true');
      assert.equal(info.tabindex0, '0');
      assert.equal(info.tabindex1, '-1');
      assert.equal(info.mainRole, 'tabpanel');
      assert.equal(info.mainLabelledBy, 'tab-quests');
      assert.equal(info.chips, 6);
      assert.equal(info.pressed, 'true');
    });

    await check('fresh boot: tabs, controls and hands-on default state', async () => {
      const info = await page.eval(`(() => ({
        chaos: document.documentElement.dataset.chaos,
        chaosText: document.getElementById('chaosBtn').textContent,
        chaosPressed: document.getElementById('chaosBtn').getAttribute('aria-pressed'),
        soundPressed: document.getElementById('soundBtn').getAttribute('aria-pressed'),
        hasSoundIcon: !!document.querySelector('#soundBtn svg'),
        startCard: !!document.querySelector('[data-action="chat-start"]'),
        stageScene: document.getElementById('stage').dataset.scene
      }))()`);
      assert.equal(info.chaos, 'off');
      assert.equal(info.chaosText, '正常');
      assert.equal(info.chaosPressed, 'false');
      assert.equal(info.soundPressed, 'true');
      assert.equal(info.hasSoundIcon, true);
      assert.equal(info.startCard, true);
      assert.equal(info.stageScene, 'chat');
    });

    await check('rapid clicks and leaving mid-animation cancel timers cleanly', async () => {
      await page.eval(`(() => {
        const b = document.querySelector('[data-action="chat-start"]');
        b.click();
        b.click();
        document.querySelector('[data-action="chip"][data-quest="1"]').click();
        document.querySelector('[data-action="chip"][data-quest="0"]').click();
        return true;
      })()`);
      await waitFor(page, '!!document.querySelector(\'[data-action="chat-start"]:not([disabled])\')', 'Lv.1 reset after mid-run leave');
      await sleep(150);
      const state = await page.eval(`(() => ({
        phase: document.getElementById('stage').dataset.phase,
        startCard: !!document.querySelector('[data-action="chat-start"]'),
        pct: document.getElementById('draftPct') ? document.getElementById('draftPct').textContent : ''
      }))()`);
      assert.equal(state.phase, 'idle');
      assert.equal(state.startCard, true);
      assert.equal(state.pct, '0%');
      await page.send('Page.reload');
      await waitFor(page, APP_BOOT, 'fresh reload before quest-order run');
    });

    await check('chaos toggle + sound toggle persist and update chrome', async () => {
      await page.eval('document.getElementById("chaosBtn").click(); true');
      const chaos = await page.eval(`(() => ({
        attr: document.documentElement.dataset.chaos,
        text: document.getElementById('chaosBtn').textContent,
        pressed: document.getElementById('chaosBtn').getAttribute('aria-pressed')
      }))()`);
      assert.equal(chaos.attr, 'on');
      assert.equal(chaos.text, '咆哮');
      assert.equal(chaos.pressed, 'true');
      await page.eval('document.getElementById("soundBtn").click(); true');
      assert.equal(await page.eval('document.getElementById("soundBtn").getAttribute("aria-pressed")'), 'false');
      await page.eval('document.getElementById("soundBtn").click(); true');
      assert.equal(await page.eval('document.getElementById("soundBtn").getAttribute("aria-pressed")'), 'true');
    });

    await check('all 6 quests playable in arbitrary order with intentional mistakes, recovery and juice', async () => {
      const order = [3, 5, 0, 4, 1, 2];
      for (const i of order) {
        await page.eval('document.querySelector(\'[data-action="chip"][data-quest="' + i + '"]\').click(); true');
        if (i === 3) {
          // Lv.4 fleet: wrong worker on task 1, then correct main; wrong main on task 2, then workers
          await waitFor(page, '!!document.querySelector(\'[data-action="delegate"][data-target="worker"]:not([disabled])\')', 'Lv.4 task 1');
          await page.eval('document.querySelector(\'[data-action="delegate"][data-target="worker"]\').click(); true');
          assert.equal(await page.eval('document.getElementById("stage").dataset.mood'), 'angry');
          assert.ok((await page.eval('document.getElementById("stageCaption").textContent')).length > 0);
          assert.equal(await page.eval('document.querySelectorAll(".danmaku-item").length > 0'), true);
          await page.eval('document.querySelector(\'[data-action="delegate"][data-target="main"]\').click(); true');
          await waitFor(page, 'document.getElementById("delegationTask").textContent.includes("竞品")', 'Lv.4 task 2');
          await page.eval('document.querySelector(\'[data-action="delegate"][data-target="main"]\').click(); true');
          await waitFor(page, '!!document.getElementById("fleetOverflow")', 'Lv.4 overflow warning');
          await page.eval('document.querySelector(\'[data-action="delegate"][data-target="worker"]\').click(); true');
          await waitFor(page, 'document.getElementById("delegationTask").textContent.includes("30 页")', 'Lv.4 task 3');
          await page.eval('document.querySelector(\'[data-action="delegate"][data-target="worker"]\').click(); true');
        } else if (i === 5) {
          // Lv.6 mobile: VPN tangle, QR pairing, padlock ciphertext, phone approve
          await waitFor(page, '!!document.querySelector(\'[data-action="connect"][data-method="qr"]\')', 'Lv.6 connect cards');
          await page.eval('document.querySelector(\'[data-action="connect"][data-method="vpn"]\').click(); true');
          assert.equal(await page.eval('document.getElementById("stage").dataset.mood'), 'angry');
          await page.eval('document.querySelector(\'[data-action="connect"][data-method="qr"]\').click(); true');
          await waitFor(page, '!!document.getElementById("phoneApproveBtn")', 'Lv.6 phone rendered');
          await page.eval('document.getElementById("padlockBtn").click(); true');
          const cipher = await waitFor(page, 'document.getElementById("cipherBubble") && document.getElementById("cipherBubble").textContent', 'Lv.6 ciphertext');
          assert.ok(cipher.includes('0x9fA3'), 'cipher bubble missing payload: ' + cipher);
          await waitFor(page, '!!document.querySelector("#phoneApproveBtn:not([disabled])")', 'Lv.6 approve enabled');
          assert.equal(await page.eval('document.getElementById("stage").dataset.phase'), 'awaiting');
          await page.eval('document.getElementById("phoneApproveBtn").click(); true');
        } else if (i === 0) {
          // Lv.1 chat: quota hits 100, halt red flash, swap to model B and finish
          await waitFor(page, '!!document.querySelector(\'[data-action="chat-start"]:not([disabled])\')', 'Lv.1 start card');
          await page.eval('document.querySelector(\'[data-action="chat-start"]\').click(); true');
          await waitFor(page, 'document.getElementById("stage").dataset.phase === "halted"', 'Lv.1 quota halt');
          assert.equal(await page.eval('document.getElementById("stage").dataset.mood'), 'angry');
          assert.ok((await page.eval('document.getElementById("quotaPct").textContent')).includes('100'));
          await page.eval('document.getElementById("modelPill").click(); true');
          await waitFor(page, '!!document.querySelector(\'[data-action="model-pick"][data-model="B"]\')', 'Lv.1 model switcher');
          await page.eval('document.querySelector(\'[data-action="model-pick"][data-model="B"]\').click(); true');
        } else if (i === 4) {
          // Lv.5 2 AM triage: wrong NO_REPLY/message paths, needs card, boss approval
          await waitFor(page, '!!document.querySelector(\'[data-action="triage"][data-choice="noreply"]\')', 'Lv.5 event 1');
          await page.eval('document.querySelector(\'[data-action="triage"][data-choice="msg"]\').click(); true');
          assert.ok((await page.eval('document.getElementById("stageCaption").textContent')).includes('两点'));
          await page.eval('document.querySelector(\'[data-action="triage"][data-choice="noreply"]\').click(); true');
          await waitFor(page, 'document.getElementById("eventProgress").textContent.includes("2/4")', 'Lv.5 event 2');
          await page.eval('document.querySelector(\'[data-action="triage"][data-choice="msg"]\').click(); true');
          await waitFor(page, '!!document.querySelector(".q3-alert")', 'Lv.5 dangerous send warning');
          await page.eval('document.querySelector(\'[data-action="triage"][data-choice="noreply"]\').click(); true');
          await page.eval('document.querySelector(\'[data-action="triage"][data-choice="needs"]\').click(); true');
          await waitFor(page, '!!document.getElementById("needsCard") && document.getElementById("eventProgress").textContent.includes("3/4")', 'Lv.5 needs card');
          await page.eval('document.querySelector(\'[data-action="triage"][data-choice="noreply"]\').click(); true');
          await page.eval('document.querySelector(\'[data-action="triage"][data-choice="msg"]\').click(); true');
          await waitFor(page, '!!document.querySelector("#approveNeedsBtn:not([disabled])")', 'Lv.5 needs approve enabled');
          await page.eval('document.getElementById("approveNeedsBtn").click(); true');
        } else if (i === 1) {
          // Lv.2 desks: collide on desk 1, open desk 2, split tasks and race
          await waitFor(page, '!!document.querySelector(\'[data-action="assign"][data-task="A"][data-desk="0"]\')', 'Lv.2 start');
          await page.eval('document.querySelector(\'[data-action="assign"][data-task="A"][data-desk="0"]\').click(); true');
          await page.eval('document.querySelector(\'[data-action="assign"][data-task="B"][data-desk="0"]\').click(); true');
          const corrupt = await waitFor(page, 'document.getElementById("corruptFile") && document.getElementById("corruptFile").textContent', 'Lv.2 corrupt file');
          assert.ok(corrupt.includes('周报活动方案_冲突.doc'), 'corrupt filename missing: ' + corrupt);
          await waitFor(page, '!!document.querySelector(\'[data-action="desk-add"]:not([disabled])\')', 'Lv.2 add desk');
          await page.eval('document.querySelector(\'[data-action="desk-add"]\').click(); true');
          await waitFor(page, '!!document.querySelector(\'[data-desk-card="2"]\')', 'Lv.2 desk 2');
          await page.eval('document.querySelector(\'[data-action="assign"][data-task="B"][data-desk="1"]\').click(); true');
        } else if (i === 2) {
          // Lv.3 sticky notes: wrong bins bounce, right bins sort, report appears
          await waitFor(page, '!!document.querySelector(\'[data-action="sort"][data-bin="soul"]:not([disabled])\')', 'Lv.3 note 1');
          await page.eval('document.querySelector(\'[data-action="sort"][data-bin="memory"]\').click(); true');
          assert.equal(await page.eval('!!document.querySelector(".sticky-note.is-bounce")'), true);
          await waitFor(page, '!!document.querySelector(\'[data-action="sort"][data-bin="soul"]:not([disabled])\')', 'Lv.3 note 1 retry');
          await page.eval('document.querySelector(\'[data-action="sort"][data-bin="soul"]\').click(); true');
          await waitFor(page, 'document.getElementById("activeNote") && document.getElementById("activeNote").textContent.includes("破折号")', 'Lv.3 note 2');
          await waitFor(page, '!!document.querySelector(\'[data-action="sort"][data-bin="memory"]:not([disabled])\')', 'Lv.3 note 2 ready');
          await page.eval('document.querySelector(\'[data-action="sort"][data-bin="memory"]\').click(); true');
          await waitFor(page, 'document.getElementById("activeNote") && document.getElementById("activeNote").textContent.includes("活动 PPT")', 'Lv.3 note 3');
          await waitFor(page, '!!document.getElementById("comboPill") && !document.getElementById("comboPill").hidden', 'Lv.3 combo pill');
          await waitFor(page, '!!document.querySelector(\'[data-action="sort"][data-bin="memory"]:not([disabled])\')', 'Lv.3 note 3 ready');
          await page.eval('document.querySelector(\'[data-action="sort"][data-bin="memory"]\').click(); true');
          const wrong3 = await waitFor(page, 'document.getElementById("stageCaption").textContent', 'Lv.3 wrong note 3');
          assert.ok(wrong3.length > 0, 'missing wrong note caption');
          await waitFor(page, '!!document.querySelector(\'[data-action="sort"][data-bin="items"]:not([disabled])\')', 'Lv.3 note 3 retry');
          await page.eval('document.querySelector(\'[data-action="sort"][data-bin="items"]\').click(); true');
          await waitFor(page, 'document.getElementById("activeNote") && document.getElementById("activeNote").textContent.includes("聚餐")', 'Lv.3 note 4');
          await waitFor(page, '!!document.querySelector(\'[data-action="sort"][data-bin="soul"]:not([disabled])\')', 'Lv.3 note 4 ready');
          await page.eval('document.querySelector(\'[data-action="sort"][data-bin="soul"]\').click(); true');
          await waitFor(page, '!!document.querySelector(\'[data-action="sort"][data-bin="trash"]:not([disabled])\')', 'Lv.3 note 4 retry');
          await page.eval('document.querySelector(\'[data-action="sort"][data-bin="trash"]\').click(); true');
          await waitFor(page, '!!document.querySelector(".q2-report") && document.getElementById("clutterPct").textContent === "8%"', 'Lv.3 sorted report');
        }
        await waitFor(page, '!!document.querySelector(\'[data-action="next"]\')', 'Lv.' + (i + 1) + ' unlocked');
        const chipDone = await page.eval('document.querySelector(\'[data-action="chip"][data-quest="' + i + '"]\').classList.contains("done")');
        assert.equal(chipDone, true, 'Lv.' + (i + 1) + ' chip marked done');
      }
      await waitFor(page, '!!document.querySelector(\'[data-action="chip"][data-quest="grad"]\')', 'grad chip appears');
      await page.eval('document.querySelector(\'[data-action="chip"][data-quest="grad"]\').click(); true');
      await waitFor(page, '!!document.querySelector(".grad-card")', 'graduation view');
    });

    await check('graduation: earned stats/title, Canvas PNG export, badge text summary, personalized share copy', async () => {
      const grad = await page.eval(`(() => {
        const c = document.getElementById('shareCanvas');
        const raw = JSON.parse(localStorage.getItem('learn-orca:v3'));
        return {
          title: document.getElementById('funTitle').textContent,
          stats: document.getElementById('gradStats').textContent,
          namePh: document.getElementById('nickInput').getAttribute('placeholder'),
          canvasHidden: c.hidden,
          len: c.toDataURL('image/png').length,
          head: c.toDataURL('image/png').slice(0, 22),
          width: c.width,
          height: c.height,
          version: raw.version,
          chaos: raw.chaos,
          sound: raw.sound,
          statsSaved: raw.stats
        };
      })()`);
      assert.equal(grad.title, '凌晨两点叫醒老板专业户');
      assert.ok(grad.stats.includes('6 关全通'), 'stats missing cleared: ' + grad.stats);
      assert.ok(grad.stats.includes('失误 12 次'), 'stats missing mistakes: ' + grad.stats);
      assert.ok(grad.stats.includes('吵醒老板 1 次'), 'stats missing boss count: ' + grad.stats);
      assert.equal(grad.namePh, 'Orca 毕业生');
      assert.equal(grad.canvasHidden, false);
      assert.equal(grad.width, 1200);
      assert.equal(grad.height, 900);
      assert.equal(grad.head, 'data:image/png;base64,');
      assert.ok(grad.len > 5000, 'PNG export too small: ' + grad.len);
      assert.equal(grad.version, 3);
      assert.equal(grad.chaos, true);
      assert.equal(grad.sound, true);
      assert.equal(grad.statsSaved.totalMistakes, 12);
      assert.equal(grad.statsSaved.quotaHits, 1);
      assert.equal(grad.statsSaved.crashes, 1);
      assert.equal(grad.statsSaved.chaosCrashes, 1);
      assert.equal(grad.statsSaved.misfiledNotes, 3);
      assert.equal(grad.statsSaved.delegationMistakes, 2);
      assert.equal(grad.statsSaved.wokeBoss, 1);
      assert.equal(grad.statsSaved.vpnTangles, 1);
      assert.ok(typeof grad.statsSaved.startedAt === 'number' && typeof grad.statsSaved.finishedAt === 'number');
      assert.ok(grad.statsSaved.finishedAt >= grad.statsSaved.startedAt);

      const summary = await page.eval(`(() => ({
        items: document.querySelectorAll('.grad-badge-list .gbs-item').length,
        text: document.querySelector('.grad-badge-list').textContent
      }))()`);
      assert.equal(summary.items, 6);
      for (const term of ['续命大师', '分桌高手', '整理达人', '派活总管', '淡定值班', '远程拍板']) {
        assert.ok(summary.text.includes(term), 'summary missing ' + term);
      }

      await page.eval(`(() => {
        Object.defineProperty(navigator, 'clipboard', {
          configurable: true,
          value: { writeText: function (text) { window.__copied = text; return Promise.resolve(); } }
        });
        const input = document.getElementById('nickInput');
        input.value = '小鲸';
        input.dispatchEvent(new Event('input', { bubbles: true }));
        return true;
      })()`);
      await sleep(100);
      await page.eval('window.__copied = ""; document.getElementById("copyShareBtn").click(); true');
      const named = await waitFor(page, 'window.__copied || false', 'named share copy');
      assert.ok(named.includes('小鲸'), 'share copy missing nickname: ' + named);
      assert.ok(named.includes('凌晨两点叫醒老板专业户'), 'share copy missing title: ' + named);
      assert.ok(named.includes('6 关全通'), 'share copy missing stats: ' + named);
      assert.ok(named.includes('失误 12 次'), 'share copy missing mistake count: ' + named);
      assert.ok(named.includes('https://pr1p.github.io/learn-orca/'), 'share copy missing URL');

      await page.eval(`(() => {
        const input = document.getElementById('nickInput');
        input.value = '';
        input.dispatchEvent(new Event('input', { bubbles: true }));
        window.__copied = '';
        return true;
      })()`);
      await sleep(100);
      await page.eval('document.getElementById("copyShareBtn").click(); true');
      const unnamed = await waitFor(page, 'window.__copied || false', 'unnamed share copy');
      assert.ok(!unnamed.includes('小鲸'), 'unnamed copy still includes nickname');
      assert.ok(!unnamed.includes('我是 '), 'unnamed copy has named prefix');
      assert.ok(unnamed.includes('我在 Orca 新手村 6 关全通'), 'unnamed copy template wrong');
      assert.ok(unnamed.includes('凌晨两点叫醒老板专业户'), 'unnamed copy missing title');
    });

    await check('canvas failure degrades to text diploma without throwing', async () => {
      const result = await page.eval(`(() => {
        window.__origGetContext = HTMLCanvasElement.prototype.getContext;
        HTMLCanvasElement.prototype.getContext = function () { return null; };
        const input = document.getElementById('nickInput');
        input.value = '兜底';
        input.dispatchEvent(new Event('input', { bubbles: true }));
        const fb = document.getElementById('cardFallback');
        const canvas = document.getElementById('shareCanvas');
        return {
          fallbackVisible: fb && !fb.hidden,
          canvasHidden: canvas.hidden,
          text: fb ? fb.textContent : ''
        };
      })()`);
      assert.equal(result.fallbackVisible, true);
      assert.equal(result.canvasHidden, true);
      assert.ok(result.text.includes('兜底'), 'fallback missing nickname');
      assert.ok(result.text.includes('文字版毕业证'), 'fallback missing label');
      assert.equal(await page.eval('document.querySelectorAll("#cardFallback .gbs-item").length'), 6);
      await page.eval(`(() => {
        HTMLCanvasElement.prototype.getContext = window.__origGetContext;
        document.getElementById('nickInput').dispatchEvent(new Event('input', { bubbles: true }));
        return true;
      })()`);
      await sleep(80);
      assert.equal(await page.eval('document.getElementById("cardFallback").hidden && !document.getElementById("shareCanvas").hidden'), true);
    });

    await check('keyboard tab navigation (ArrowRight, Home, End) and roving tabindex', async () => {
      const result = await page.eval(`(() => {
        function press(id, key) {
          const el = document.getElementById(id);
          el.focus();
          el.dispatchEvent(new KeyboardEvent('keydown', { key: key, bubbles: true, cancelable: true }));
        }
        press('tab-quests', 'ArrowRight');
        const afterRight = {
          active: document.activeElement && document.activeElement.id,
          selected: document.getElementById('tab-cheat').getAttribute('aria-selected'),
          tabindex: document.getElementById('tab-cheat').getAttribute('tabindex'),
          labelledBy: document.getElementById('main').getAttribute('aria-labelledby'),
          cards: document.querySelectorAll('.cheat-card').length
        };
        press('tab-cheat', 'Home');
        const afterHome = {
          active: document.activeElement && document.activeElement.id,
          selected: document.getElementById('tab-quests').getAttribute('aria-selected')
        };
        press('tab-quests', 'End');
        const afterEnd = {
          active: document.activeElement && document.activeElement.id,
          selected: document.getElementById('tab-cheat').getAttribute('aria-selected'),
          tabindex0: document.getElementById('tab-quests').getAttribute('tabindex')
        };
        return { afterRight, afterHome, afterEnd };
      })()`);
      assert.equal(result.afterRight.active, 'tab-cheat');
      assert.equal(result.afterRight.selected, 'true');
      assert.equal(result.afterRight.tabindex, '0');
      assert.equal(result.afterRight.labelledBy, 'tab-cheat');
      assert.equal(result.afterRight.cards, 6);
      assert.equal(result.afterHome.active, 'tab-quests');
      assert.equal(result.afterHome.selected, 'true');
      assert.equal(result.afterEnd.active, 'tab-cheat');
      assert.equal(result.afterEnd.selected, 'true');
      assert.equal(result.afterEnd.tabindex0, '-1');
    });

    await check('cheat sheet Practice drops into the chosen quest', async () => {
      await page.eval(`(() => {
        if (document.getElementById('tab-cheat').getAttribute('aria-selected') !== 'true') {
          document.getElementById('tab-cheat').click();
        }
        document.querySelectorAll('.cheat-card')[2].querySelector('[data-action="practice"]').click();
        return true;
      })()`);
      await waitFor(page, 'document.getElementById("tab-quests").getAttribute("aria-selected") === "true" && !!document.querySelector(\'[data-action="sort"]\')', 'practice into Lv.3');
      const info = await page.eval(`(() => ({
        title: document.querySelector('.quest h2').textContent,
        pressed: document.querySelector('[data-action="chip"][data-quest="2"]').getAttribute('aria-pressed'),
        current: document.querySelector('[data-action="chip"][data-quest="2"]').getAttribute('aria-current')
      }))()`);
      assert.equal(info.pressed, 'true');
      assert.equal(info.current, 'true');
      assert.ok(info.title.includes('从头教'), 'unexpected Lv.3 title: ' + info.title);
    });

    await check('locator modal: aria-describedby, inert background, Escape close, Practice action', async () => {
      await page.eval('document.getElementById("tab-cheat").click(); true');
      await waitFor(page, 'document.querySelectorAll(".loc-thumb").length === 6', 'cheat cards');
      const opened = await page.eval(`(() => {
        const thumb = document.querySelector('.loc-thumb[data-quest="1"]');
        thumb.focus();
        thumb.click();
        const dialog = document.querySelector('#locModal [role="dialog"]');
        const app = document.getElementById('app');
        return {
          hasModal: !!document.getElementById('locModal'),
          describedBy: dialog && dialog.getAttribute('aria-describedby'),
          stepsId: !!document.getElementById('locSteps'),
          steps: document.querySelectorAll('#locSteps li').length,
          inertAttr: app.hasAttribute('inert'),
          inertProp: app.inert === true,
          focused: document.activeElement && document.activeElement.className
        };
      })()`);
      assert.equal(opened.hasModal, true);
      assert.equal(opened.describedBy, 'locSteps');
      assert.equal(opened.stepsId, true);
      assert.equal(opened.steps, 2);
      assert.equal(opened.inertAttr, true);
      assert.equal(opened.inertProp, true);
      assert.ok(String(opened.focused).includes('loc-close'));
      await page.eval('document.dispatchEvent(new KeyboardEvent("keydown", { key: "Escape", bubbles: true, cancelable: true })); true');
      await waitFor(page, '!document.getElementById("locModal")', 'modal closed by Escape');
      const closed = await page.eval(`(() => ({
        inertAttr: document.getElementById('app').hasAttribute('inert'),
        inertProp: document.getElementById('app').inert === true,
        focusedIsThumb: document.activeElement === document.querySelector('.loc-thumb[data-quest="1"]')
      }))()`);
      assert.equal(closed.inertAttr, false);
      assert.equal(closed.inertProp, false);
      assert.equal(closed.focusedIsThumb, true);
      await page.eval('document.querySelector(\'.loc-thumb[data-quest="1"]\').click(); true');
      await waitFor(page, '!!document.querySelector("#locModal .loc-practice")', 'reopen locator');
      await page.eval('document.querySelector("#locModal .loc-practice").click(); true');
      await waitFor(page, '!document.getElementById("locModal") && document.getElementById("tab-quests").getAttribute("aria-selected") === "true" && !!document.querySelector(\'[data-action="desk-add"]\')', 'practice from locator');
      assert.equal(await page.eval('document.getElementById("app").hasAttribute("inert")'), false);
    });

    await check('zero horizontal overflow at 340 / 380 / 390 / 420 / 920px (quests, grad, cheat views)', async () => {
      const widths = [340, 380, 390, 420, 920];
      async function overflowAt() {
        return page.eval(`new Promise((resolve) => requestAnimationFrame(() => {
          const root = document.documentElement;
          const offenders = [];
          const vw = window.innerWidth;
          if (root.scrollWidth > vw + 1) offenders.push('documentElement scrollWidth=' + root.scrollWidth);
          document.querySelectorAll('#app, .topbar, .top-controls, .grad-card, .cheat-grid, .cheat-card, .quest, .stage-shell, .stage, .stage-tray, .share-preview').forEach((el) => {
            const rect = el.getBoundingClientRect();
            if (rect.right > vw + 1) offenders.push((el.id || el.className) + ' right=' + Math.round(rect.right));
          });
          resolve({ width: vw, scrollWidth: root.scrollWidth, offenders });
        }))`);
      }
      async function setWidth(w) {
        await page.send('Emulation.setDeviceMetricsOverride', { width: w, height: 900, deviceScaleFactor: 1, mobile: false });
        await sleep(60);
      }
      for (let qi = 0; qi < 6; qi++) {
        await setWidth(920);
        await page.eval('document.querySelector(\'[data-action="chip"][data-quest="' + qi + '"]\').click(); true');
        await waitFor(page, 'document.getElementById("stage") && document.getElementById("stage").dataset.scene === "' + ['chat', 'q1', 'q2', 'fleet', 'q3', 'mobile'][qi] + '"', 'quest ' + qi + ' view');
        for (const w of widths) {
          await setWidth(w);
          const info = await overflowAt();
          assert.equal(info.width, w);
          assert.deepEqual(info.offenders, [], 'quest ' + qi + ' view overflow at ' + w + 'px');
        }
      }
      await setWidth(920);
      // grad view
      await page.eval('document.querySelector(\'[data-action="chip"][data-quest="grad"]\').click(); true');
      await waitFor(page, '!!document.querySelector(".grad-card")', 'grad view again');
      for (const w of widths) {
        await setWidth(w);
        const info = await overflowAt();
        assert.deepEqual(info.offenders, [], 'grad view overflow at ' + w + 'px');
      }
      await setWidth(920);
      // cheat view
      await page.eval('document.getElementById("tab-cheat").click(); true');
      await waitFor(page, 'document.querySelectorAll(".cheat-card").length === 6', 'cheat view');
      for (const w of widths) {
        await setWidth(w);
        const info = await overflowAt();
        assert.deepEqual(info.offenders, [], 'cheat view overflow at ' + w + 'px');
      }
      await setWidth(920);
    });

    await check('main flow produced zero console errors or uncaught exceptions', async () => {
      assert.deepEqual(page.errors, []);
    });
    page.close();

    // ------------------------------------------------ language/theme toggles
    const togglePage = await openPage([FAST_TIMERS, CLEAR_STORAGE]);
    await check('EN/ZH and light/dark toggles persist without errors', async () => {
      const before = await togglePage.eval(`(() => ({
        lang: document.documentElement.lang,
        brand: document.getElementById('brandTitle').textContent,
        theme: document.documentElement.dataset.theme
      }))()`);
      assert.equal(before.lang, 'zh-CN');
      await togglePage.eval('document.getElementById("langBtn").click(); true');
      const en = await togglePage.eval(`(() => ({
        lang: document.documentElement.lang,
        brand: document.getElementById('brandTitle').textContent,
        tabs: Array.from(document.querySelectorAll('#tabs [role="tab"]')).map((t) => t.textContent),
        docTitle: document.title
      }))()`);
      assert.equal(en.lang, 'en');
      assert.equal(en.brand, 'Learn Orca');
      assert.deepEqual(en.tabs, ['Quests', 'Plain Cheat Sheet']);
      assert.equal(en.docTitle, 'Learn Orca');
      await togglePage.eval('document.getElementById("langBtn").click(); true');
      assert.equal(await togglePage.eval('document.documentElement.lang'), 'zh-CN');
      const expectedTheme = before.theme === 'light' ? 'dark' : 'light';
      await togglePage.eval('document.getElementById("themeBtn").click(); true');
      const afterTheme = await togglePage.eval('document.documentElement.dataset.theme');
      assert.equal(afterTheme, expectedTheme);
      const saved = await togglePage.eval(`(() => {
        const raw = localStorage.getItem('learn-orca:v3');
        const data = JSON.parse(raw);
        return { version: data.version, theme: data.theme, lang: data.lang, hasNick: typeof data.nickname === 'string', chaos: data.chaos, sound: data.sound };
      })()`);
      assert.equal(saved.version, 3);
      assert.equal(saved.theme, expectedTheme);
      assert.equal(saved.lang, 'zh');
      assert.equal(saved.hasNick, true);
      assert.equal(saved.chaos, false);
      assert.equal(saved.sound, true);
      await togglePage.eval('document.getElementById("themeBtn").click(); true');
      assert.equal(await togglePage.eval('document.documentElement.dataset.theme'), before.theme);
      assert.deepEqual(togglePage.errors, []);
    });

    await check('early model swap is silky zero-interruption and sound engine fails safe', async () => {
      const caption = await togglePage.eval(`(() => {
        document.querySelector('[data-action="chip"][data-quest="0"]').click();
        document.querySelector('[data-action="chat-start"]').click();
        document.getElementById('modelPill').click();
        document.querySelector('[data-action="model-pick"][data-model="B"]').click();
        return document.getElementById('stageCaption').textContent;
      })()`);
      assert.ok(caption.includes('丝滑零中断'), 'early switch caption wrong: ' + caption);
      await waitFor(togglePage, '!!document.querySelector(\'[data-action="next"]\')', 'early swap finishes Lv.1');
      const after = await togglePage.eval(`(() => {
        const raw = JSON.parse(localStorage.getItem('learn-orca:v3'));
        return { quotaHits: raw.stats.quotaHits, totalMistakes: raw.stats.totalMistakes };
      })()`);
      assert.equal(after.quotaHits, 0);
      assert.equal(after.totalMistakes, 0);
      await togglePage.eval(`(() => {
        window.AudioContext = function () { throw new Error('audio blocked'); };
        window.webkitAudioContext = undefined;
        document.getElementById('soundBtn').click();
        document.getElementById('soundBtn').click();
        document.querySelector('[data-action="replay"]').click();
        document.querySelector('[data-action="chat-start"]').click();
        return true;
      })()`);
      await sleep(120);
      assert.deepEqual(togglePage.errors, []);
    });
    togglePage.close();

    // ------------------------------------------------ legacy migration
    const legacyInit = FAST_TIMERS + ';try{localStorage.clear();localStorage.setItem(\'learn-orca-v1\',JSON.stringify({completed:[true,true,true,true,true,true],lang:"en",theme:"dark",decoyHits:2,nickname:"Old"}));}catch(e){}';
    const legacyPage = await openPage([legacyInit]);
    await check('legacy learn-orca-v1 progress migrates to versioned learn-orca:v3 stats', async () => {
      const info = await legacyPage.eval(`(() => {
        const raw = localStorage.getItem('learn-orca:v3');
        const data = raw ? JSON.parse(raw) : null;
        return {
          lang: document.documentElement.lang,
          hasGrad: !!document.querySelector('.grad-card'),
          title: document.getElementById('funTitle') ? document.getElementById('funTitle').textContent : '',
          version: data && data.version,
          nickname: data && data.nickname,
          totalMistakes: data && data.stats && data.stats.totalMistakes,
          hasStats: !!(data && data.stats && data.stats.quotaHits === 0)
        };
      })()`);
      assert.equal(info.lang, 'en');
      assert.equal(info.hasGrad, true);
      assert.equal(info.title, 'Calm Operator');
      assert.equal(info.version, 3);
      assert.equal(info.nickname, 'Old');
      assert.equal(info.totalMistakes, 2);
      assert.equal(info.hasStats, true);
      assert.deepEqual(legacyPage.errors, []);
    });
    legacyPage.close();

    // ------------------------------------------------ earned title priority / chaos spice
    const titlePage = await openPage([FAST_TIMERS]);
    await check('earned titles follow priority rules incl. chaos crash spice', async () => {
      async function titleFor(patch) {
        const stats = Object.assign({
          totalMistakes: 0, quotaHits: 0, crashes: 0, chaosCrashes: 0, misfiledNotes: 0,
          delegationMistakes: 0, wokeBoss: 0, vpnTangles: 0,
          startedAt: Date.now() - 62000, finishedAt: Date.now()
        }, patch.stats || {});
        const payload = {
          version: 3,
          completed: [true, true, true, true, true, true],
          lang: patch.lang || 'zh',
          theme: 'light',
          chaos: !!patch.chaos,
          sound: false,
          stats: stats,
          nickname: ''
        };
        await titlePage.eval(`window.__willReload = true; localStorage.setItem('learn-orca:v3', ${JSON.stringify(JSON.stringify(payload))}); location.reload(); true`);
        await waitFor(titlePage, APP_BOOT + ' && !window.__willReload', 'title case reload');
        await waitFor(titlePage, '!!document.querySelector(".grad-card")', 'title case grad');
        return titlePage.eval(`(() => ({
          title: document.getElementById('funTitle').textContent,
          stats: document.getElementById('gradStats').textContent,
          canvas: document.getElementById('shareCanvas').toDataURL('image/png').length
        }))()`);
      }
      let info = await titleFor({ stats: { totalMistakes: 0 } });
      assert.equal(info.title, '天生大管家');
      assert.ok(info.stats.includes('零失误'), 'zero stat missing: ' + info.stats);
      assert.ok(info.stats.includes('1 分 2 秒'), 'duration missing: ' + info.stats);
      assert.ok(info.canvas > 5000);
      info = await titleFor({ stats: { totalMistakes: 4, wokeBoss: 1, crashes: 3 } });
      assert.equal(info.title, '凌晨两点叫醒老板专业户');
      info = await titleFor({ stats: { totalMistakes: 1, crashes: 1 }, chaos: false });
      assert.equal(info.title, '文件撞车见证者');
      const toggled = await titlePage.eval(`(() => {
        document.getElementById('chaosBtn').click();
        document.getElementById('langBtn').click();
        document.getElementById('langBtn').click();
        const raw = JSON.parse(localStorage.getItem('learn-orca:v3'));
        return {
          chaos: document.documentElement.dataset.chaos,
          title: document.getElementById('funTitle').textContent,
          savedChaos: raw.chaos
        };
      })()`);
      assert.equal(toggled.chaos, 'on');
      assert.equal(toggled.savedChaos, true);
      assert.equal(toggled.title, '文件撞车见证者');
      info = await titleFor({ stats: { totalMistakes: 1, crashes: 1 }, chaos: true });
      assert.equal(info.title, '文件撞车见证者');
      info = await titleFor({ stats: { totalMistakes: 1, crashes: 1, chaosCrashes: 1 }, chaos: false });
      assert.equal(info.title, '红温拍桌幸存者');
      info = await titleFor({ stats: { totalMistakes: 1, crashes: 1, chaosCrashes: 1 }, chaos: true });
      assert.equal(info.title, '红温拍桌幸存者');
      info = await titleFor({ stats: { totalMistakes: 2, misfiledNotes: 2 } });
      assert.equal(info.title, '便签墙考古学家');
      info = await titleFor({ stats: { totalMistakes: 1, quotaHits: 1 } });
      assert.equal(info.title, '卡点续命大师');
      info = await titleFor({ stats: { totalMistakes: 3, delegationMistakes: 3 } });
      assert.equal(info.title, '淡定总控官');
      assert.ok(info.stats.includes('失误 3 次'), 'mistake stat missing: ' + info.stats);
      assert.deepEqual(titlePage.errors, []);
    });
    titlePage.close();

    // ------------------------------------------------ mid-flight navigation
    const navPage = await openPage([FAST_TIMERS, CLEAR_STORAGE]);
    await check('leaving Lv.3 and Lv.4 mid-flight clears busy and keeps completed steps', async () => {
      const q2Mid = await navPage.eval(`(() => {
        document.querySelector('[data-action="chip"][data-quest="2"]').click();
        const binsBefore = Array.from(document.querySelectorAll('[data-action="sort"]')).map((b) => b.disabled);
        document.querySelector('[data-action="sort"][data-bin="soul"]').click();
        document.querySelector('[data-action="chip"][data-quest="3"]').click();
        document.querySelector('[data-action="chip"][data-quest="2"]').click();
        return {
          binsBefore,
          scene: document.getElementById('stage').dataset.scene,
          progress: document.getElementById('noteProgress').textContent,
          note: document.getElementById('activeNote').textContent,
          disabled: Array.from(document.querySelectorAll('[data-action="sort"]')).map((b) => b.disabled)
        };
      })()`);
      assert.equal(q2Mid.binsBefore.every(Boolean), false);
      assert.equal(q2Mid.scene, 'q2');
      assert.ok(q2Mid.progress.includes('2/4'), 'Lv.3 progress lost: ' + q2Mid.progress);
      assert.ok(q2Mid.note.includes('破折号'), 'Lv.3 note 2 lost: ' + q2Mid.note);
      assert.deepEqual(q2Mid.disabled, [false, false, false, false]);
      await navPage.eval('document.querySelector(\'[data-action="sort"][data-bin="memory"]\').click(); true');
      await waitFor(navPage, 'document.getElementById("activeNote") && document.getElementById("activeNote").textContent.includes("活动 PPT") && !!document.querySelector(\'[data-action="sort"][data-bin="items"]:not([disabled])\')', 'Lv.3 note 3 after return');
      await navPage.eval('document.querySelector(\'[data-action="sort"][data-bin="items"]\').click(); true');
      await waitFor(navPage, 'document.getElementById("activeNote") && document.getElementById("activeNote").textContent.includes("聚餐") && !!document.querySelector(\'[data-action="sort"][data-bin="trash"]:not([disabled])\')', 'Lv.3 note 4 after return');
      await navPage.eval('document.querySelector(\'[data-action="sort"][data-bin="trash"]\').click(); true');
      await waitFor(navPage, '!!document.querySelector(\'[data-action="next"]\') && document.querySelector(\'[data-action="chip"][data-quest="2"]\').classList.contains("done")', 'Lv.3 finishes after mid-flight nav');

      await navPage.eval('document.querySelector(\'[data-action="chip"][data-quest="3"]\').click(); true');
      await waitFor(navPage, '!!document.querySelector(\'[data-action="delegate"][data-target="main"]:not([disabled])\')', 'Lv.4 task 1 ready');
      await navPage.eval('document.querySelector(\'[data-action="delegate"][data-target="main"]\').click(); true');
      await waitFor(navPage, 'document.getElementById("delegationTask").textContent.includes("竞品") && !!document.querySelector(\'[data-action="delegate"][data-target="worker"]:not([disabled])\')', 'Lv.4 task 2 ready');
      const fleetMid = await navPage.eval(`(() => {
        document.querySelector('[data-action="delegate"][data-target="worker"]').click();
        document.querySelector('[data-action="chip"][data-quest="2"]').click();
        document.querySelector('[data-action="chip"][data-quest="3"]').click();
        return {
          scene: document.getElementById('stage').dataset.scene,
          task: document.getElementById('delegationTask').textContent,
          disabled: Array.from(document.querySelectorAll('[data-action="delegate"]')).map((b) => b.disabled),
          working: document.querySelectorAll('.worker-card.is-working').length
        };
      })()`);
      assert.equal(fleetMid.scene, 'fleet');
      assert.ok(fleetMid.task.includes('竞品'), 'Lv.4 task 2 lost: ' + fleetMid.task);
      assert.deepEqual(fleetMid.disabled, [false, false]);
      assert.equal(fleetMid.working, 0);
      await navPage.eval('document.querySelector(\'[data-action="delegate"][data-target="worker"]\').click(); true');
      await waitFor(navPage, 'document.getElementById("delegationTask").textContent.includes("30 页") && !!document.querySelector(\'[data-action="delegate"][data-target="worker"]:not([disabled])\')', 'Lv.4 task 3 after return');
      await navPage.eval('document.querySelector(\'[data-action="delegate"][data-target="worker"]\').click(); true');
      await waitFor(navPage, '!!document.querySelector(\'[data-action="next"]\') && document.querySelector(\'[data-action="chip"][data-quest="3"]\').classList.contains("done")', 'Lv.4 finishes after mid-flight nav');
      assert.deepEqual(navPage.errors, []);
    });
    navPage.close();

    // ------------------------------------------------ chaos facecam
    const facecamPage = await openPage([FAST_TIMERS, CLEAR_STORAGE]);
    await check('facecam: hidden in Chill, visible in Chaos, angry/zen moods, poke danmaku keeps stats untouched', async () => {
      const chill = await facecamPage.eval(`(() => {
        const fc = document.getElementById('facecam');
        return {
          exists: !!fc,
          chaos: document.documentElement.dataset.chaos,
          display: fc ? getComputedStyle(fc).display : '',
          aria: fc ? fc.getAttribute('aria-label') : ''
        };
      })()`);
      assert.equal(chill.exists, true);
      assert.equal(chill.chaos, 'off');
      assert.equal(chill.display, 'none');
      assert.ok(chill.aria.includes('摄像头'), 'facecam aria-label missing: ' + chill.aria);

      await facecamPage.eval('document.getElementById("chaosBtn").click(); true');
      const shown = await facecamPage.eval(`(() => {
        const fc = document.getElementById('facecam');
        const r = fc.getBoundingClientRect();
        return {
          chaos: document.documentElement.dataset.chaos,
          display: getComputedStyle(fc).display,
          w: r.width,
          h: r.height,
          mood: fc.dataset.mood
        };
      })()`);
      assert.equal(shown.chaos, 'on');
      assert.notEqual(shown.display, 'none');
      assert.ok(shown.w > 40 && shown.h > 30, 'facecam collapsed: ' + shown.w + 'x' + shown.h);
      assert.ok(['idle', 'working'].includes(shown.mood), 'unexpected idle mood: ' + shown.mood);

      const poke = await facecamPage.eval(`(() => {
        const before = JSON.parse(localStorage.getItem('learn-orca:v3')).stats.totalMistakes;
        const fc = document.getElementById('facecam');
        const beforeCount = document.querySelectorAll('.danmaku-item').length;
        fc.click();
        const items = Array.from(document.querySelectorAll('.danmaku-item'));
        const after = JSON.parse(localStorage.getItem('learn-orca:v3')).stats.totalMistakes;
        return {
          before,
          after,
          added: items.length - beforeCount,
          isPoke: items.some((i) => i.classList.contains('is-poke')),
          texts: items.map((i) => i.textContent),
          phase: document.getElementById('stage').dataset.phase
        };
      })()`);
      assert.equal(poke.after, poke.before);
      assert.ok(poke.added >= 1, 'poke did not spawn danmaku');
      assert.equal(poke.isPoke, true);
      const pokePool = ['别戳摄像头', '镜头歪了！', '专注打游戏！'];
      assert.ok(poke.texts.some((t) => pokePool.includes(t)), 'unexpected poke danmaku: ' + poke.texts.join('|'));
      assert.equal(poke.phase, 'idle');

      // Lv.2 desk crash -> angry zoomed facecam
      await facecamPage.eval(`(() => {
        document.querySelector('[data-action="chip"][data-quest="1"]').click();
        return true;
      })()`);
      await waitFor(facecamPage, '!!document.querySelector(\'[data-action="assign"][data-task="A"][data-desk="0"]\')', 'Lv.2 assign ready');
      await facecamPage.eval(`(() => {
        document.querySelector('[data-action="assign"][data-task="A"][data-desk="0"]').click();
        document.querySelector('[data-action="assign"][data-task="B"][data-desk="0"]').click();
        return true;
      })()`);
      await waitFor(facecamPage, '!!document.getElementById("corruptFile")', 'Lv.2 crash corrupt file');
      const angry = await facecamPage.eval(`(() => ({
        stageMood: document.getElementById('stage').dataset.mood,
        fcMood: document.getElementById('facecam').dataset.mood,
        cap: document.getElementById('stageCaption').textContent
      }))()`);
      assert.equal(angry.stageMood, 'angry');
      assert.equal(angry.fcMood, 'angry');
      assert.ok(angry.cap.length > 0, 'angry caption missing');

      // clear Lv.2 -> zen sunglasses facecam
      await facecamPage.eval(`(() => {
        document.querySelector('[data-action="desk-add"]').click();
        return true;
      })()`);
      await waitFor(facecamPage, '!!document.querySelector(\'[data-action="assign"][data-task="B"][data-desk="1"]\')', 'Lv.2 desk 2 ready');
      await facecamPage.eval('document.querySelector(\'[data-action="assign"][data-task="B"][data-desk="1"]\').click(); true');
      await waitFor(facecamPage, '!!document.querySelector(\'[data-action="next"]\')', 'Lv.2 cleared');
      const zen = await facecamPage.eval(`(() => ({
        fcMood: document.getElementById('facecam').dataset.mood,
        cap: document.getElementById('stageCaption').textContent
      }))()`);
      assert.equal(zen.fcMood, 'zen');
      assert.ok(zen.cap.length > 0, 'clear caption missing');

      // switching into the cleared quest again still shows zen
      await facecamPage.eval('document.querySelector(\'[data-action="chip"][data-quest="0"]\').click(); true');
      await waitFor(facecamPage, 'document.getElementById("stage").dataset.scene === "chat"', 'Lv.1 switch');
      await facecamPage.eval('document.querySelector(\'[data-action="chip"][data-quest="1"]\').click(); true');
      await waitFor(facecamPage, 'document.getElementById("stage").dataset.scene === "q1"', 'Lv.2 return');
      assert.equal(await facecamPage.eval('document.getElementById("facecam").dataset.mood'), 'zen');
      assert.deepEqual(facecamPage.errors, []);
    });

    await check('facecam: zero overflow and zero stage-button overlap at 340-920px in Chill and Chaos', async () => {
      const widths = [340, 380, 390, 420, 920];
      const scenes = ['chat', 'q1', 'q2', 'fleet', 'q3', 'mobile'];
      async function setWidth(w) {
        await facecamPage.send('Emulation.setDeviceMetricsOverride', { width: w, height: 900, deviceScaleFactor: 1, mobile: false });
        await sleep(60);
      }
      async function setChaos(on) {
        const cur = await facecamPage.eval('document.documentElement.dataset.chaos');
        if ((cur === 'on') !== on) await facecamPage.eval('document.getElementById("chaosBtn").click(); true');
      }
      async function snapshot() {
        return facecamPage.eval(`new Promise((resolve) => requestAnimationFrame(() => {
          const root = document.documentElement;
          const vw = window.innerWidth;
          const fc = document.getElementById('facecam');
          const fcr = fc ? fc.getBoundingClientRect() : null;
          const fcVisible = !!fc && getComputedStyle(fc).display !== 'none' && fcr.width > 0 && fcr.height > 0;
          const overlaps = [];
          if (fcVisible) {
            document.querySelectorAll('#stage button, #stage [data-action], #stage a[href], #stage input').forEach((b) => {
              const r = b.getBoundingClientRect();
              if (r.width === 0 || r.height === 0) return;
              const ox = Math.min(fcr.right, r.right) - Math.max(fcr.left, r.left);
              const oy = Math.min(fcr.bottom, r.bottom) - Math.max(fcr.top, r.top);
              if (ox > 0.5 && oy > 0.5) overlaps.push((b.id || b.className || b.tagName) + ' overlap ' + ox.toFixed(1) + 'x' + oy.toFixed(1));
            });
          }
          resolve({
            vw,
            scrollWidth: root.scrollWidth,
            fcVisible,
            fcRight: fcr ? Math.round(fcr.right) : 0,
            overlaps
          });
        }))`);
      }

      await setWidth(920);
      for (let qi = 0; qi < 6; qi++) {
        await setChaos(true);
        await facecamPage.eval('document.querySelector(\'[data-action="chip"][data-quest="' + qi + '"]\').click(); true');
        await waitFor(facecamPage, 'document.getElementById("stage") && document.getElementById("stage").dataset.scene === "' + scenes[qi] + '"', 'facecam scene ' + scenes[qi]);
        for (const chaosOn of [false, true]) {
          await setChaos(chaosOn);
          for (const w of widths) {
            await setWidth(w);
            const info = await snapshot();
            assert.equal(info.vw, w);
            assert.ok(info.scrollWidth <= info.vw + 1, scenes[qi] + ' chaos=' + chaosOn + ' overflow at ' + w + ': scrollWidth=' + info.scrollWidth);
            if (chaosOn) {
              assert.equal(info.fcVisible, true, 'facecam not visible at ' + w + ' on ' + scenes[qi]);
              assert.ok(info.fcRight <= info.vw + 1, 'facecam overflows right at ' + w + ' on ' + scenes[qi] + ': ' + info.fcRight);
              assert.deepEqual(info.overlaps, [], scenes[qi] + ' chaos facecam overlaps stage buttons at ' + w);
            }
          }
        }
        await setWidth(920);
      }
      await setChaos(true);
      assert.deepEqual(facecamPage.errors, []);
    });
    facecamPage.close();

    // ------------------------------------------------ storage denied
    const deniedInit = FAST_TIMERS + ';Object.defineProperty(window,"localStorage",{configurable:true,get:function(){throw new DOMException("blocked","SecurityError");}});';
    const deniedPage = await openPage([deniedInit]);
    await check('storage-denied boot renders, shows one subtle notice, and keeps playing', async () => {
      const boot = await deniedPage.eval(`(() => {
        const note = document.getElementById('storageNotice');
        return {
          chips: document.querySelectorAll('[data-action="chip"][data-quest]').length,
          noteCount: document.querySelectorAll('#storageNotice').length,
          noteVisible: !!note && note.offsetParent !== null,
          noteText: note ? note.textContent : '',
          role: note ? note.getAttribute('role') : ''
        };
      })()`);
      assert.equal(boot.chips, 6);
      assert.equal(boot.noteCount, 1);
      assert.equal(boot.noteVisible, true);
      assert.ok(boot.noteText.includes('本地存储'));
      assert.equal(boot.role, 'status');
      await deniedPage.eval('document.getElementById("langBtn").click(); true');
      const after = await deniedPage.eval(`(() => {
        const note = document.getElementById('storageNotice');
        return { count: document.querySelectorAll('#storageNotice').length, text: note ? note.textContent : '', lang: document.documentElement.lang };
      })()`);
      assert.equal(after.count, 1);
      assert.equal(after.lang, 'en');
      assert.ok(after.text.includes('local storage'));
      // game still works without storage
      await deniedPage.eval(`(() => {
        document.querySelector('[data-action="chip"][data-quest="1"]').click();
        document.querySelector('[data-action="desk-add"]').click();
        return true;
      })()`);
      await waitFor(deniedPage, '!!document.querySelector(\'[data-desk-card="2"]\')', 'hands-on quest with blocked storage');
      assert.deepEqual(deniedPage.errors, []);
    });
    deniedPage.close();

    // ------------------------------------------------ Orca host mock
    const hostInit = FAST_TIMERS + ';try{localStorage.clear();localStorage.setItem(\'learn-orca:v3\',JSON.stringify({version:3,completed:[true,true,true,true,true,true],lang:"zh",theme:"light",chaos:false,sound:false,stats:{totalMistakes:0,quotaHits:0,crashes:0,misfiledNotes:0,delegationMistakes:0,wokeBoss:0,vpnTangles:0,startedAt:1700000000000,finishedAt:1700000060000},nickname:"HostUser"}));}catch(e){}' +
      ';window.__hostCalls=[];window.orca={host:{has:function(m){return m==="shell.openExternal"||m==="files.saveAs";}},shell:{openExternal:function(url){window.__hostCalls.push({type:"open",url:url});return Promise.resolve({opened:true});}},files:{saveAs:function(opts){var bytes=opts.data instanceof ArrayBuffer?new Uint8Array(opts.data):null;window.__hostCalls.push({type:"save",suggestedName:opts.suggestedName,mimeType:opts.mimeType,isBuffer:!!bytes,byteLength:bytes?bytes.byteLength:-1,sig:bytes?Array.from(bytes.slice(0,8)):null});return Promise.resolve({status:"saved"});}}};';
    const hostPage = await openPage([hostInit]);
    await check('Orca host APIs: openExternal for Star links and files.saveAs for PNG export', async () => {
      await waitFor(hostPage, '!!document.querySelector(".grad-card")', 'host grad view');
      const star = await hostPage.eval(`(() => {
        const a = document.querySelector('[data-action="star"]');
        const ev = new MouseEvent('click', { bubbles: true, cancelable: true, view: window });
        a.dispatchEvent(ev);
        return { prevented: ev.defaultPrevented, href: a.getAttribute('href'), calls: window.__hostCalls.slice() };
      })()`);
      assert.equal(star.prevented, true);
      assert.equal(star.href, 'https://github.com/stablyai/orca');
      const openCall = star.calls.find((c) => c.type === 'open');
      assert.ok(openCall, 'openExternal was not called');
      assert.equal(openCall.url, 'https://github.com/stablyai/orca');

      const savePromise = hostPage.eval(`(() => {
        document.querySelector('[data-action="save-png"]').click();
        return true;
      })()`);
      await savePromise;
      await waitFor(hostPage, 'document.getElementById("shareHint").textContent === "毕业图已保存"', 'native saved hint');
      const saveCall = await hostPage.eval('window.__hostCalls.find(function (c) { return c.type === "save"; })');
      assert.equal(saveCall.suggestedName, 'learn-orca-graduate.png');
      assert.equal(saveCall.mimeType, 'image/png');
      assert.equal(saveCall.isBuffer, true);
      assert.ok(saveCall.byteLength > 1000, 'saved PNG buffer too small: ' + saveCall.byteLength);
      assert.deepEqual(saveCall.sig, [137, 80, 78, 71, 13, 10, 26, 10]);

      await hostPage.eval('window.orca.files.saveAs = function () { return Promise.resolve({ status: "cancelled" }); }; document.querySelector(\'[data-action="save-png"]\').click(); true');
      await waitFor(hostPage, 'document.getElementById("shareHint").textContent === "已取消保存，毕业图没有写入"', 'cancelled hint');
      const cancelHint = await hostPage.eval('document.getElementById("shareHint").textContent');
      assert.ok(!cancelHint.includes('下载'));

      await hostPage.eval('window.orca.files.saveAs = function () { return Promise.reject(new Error("boom")); }; document.querySelector(\'[data-action="save-png"]\').click(); true');
      await waitFor(hostPage, 'document.getElementById("shareHint").textContent === "毕业图生成失败，可以直接用下面的文字总结"', 'failed hint');

      await hostPage.eval(`(() => {
        Object.defineProperty(navigator, 'clipboard', {
          configurable: true,
          value: { writeText: function (text) { window.__copied = text; return Promise.resolve(); } }
        });
        window.orca.shell.openExternal = function () { return Promise.reject(new Error('nope')); };
        document.querySelector('[data-action="star"]').click();
        return true;
      })()`);
      const copied = await waitFor(hostPage, 'window.__copied || false', 'clipboard fallback on openExternal failure');
      assert.equal(copied, 'https://github.com/stablyai/orca');
      await waitFor(hostPage, 'document.getElementById("toast") && document.getElementById("toast").textContent.length > 0', 'fallback toast');
      assert.equal(await hostPage.eval('document.getElementById("toast").textContent'), '链接已复制，粘到浏览器里打开就行');

      await hostPage.eval('window.orca.shell.openExternal = function () { return Promise.resolve({ opened: false, reason: "cancelled" }); }; document.querySelector(\'[data-action="star"]\').click(); true');
      await waitFor(hostPage, 'document.getElementById("toast").textContent === "已取消打开链接"', 'cancelled open toast');
      assert.deepEqual(hostPage.errors, []);
    });
    hostPage.close();
  } finally {
    for (const p of pages) p.close();
    try {
      browser.kill();
    } catch (error) {
      // ignore
    }
    server.close();
    await sleep(150);
    await rm(profileRoot, { recursive: true, force: true }).catch(function () {});
  }
}

function finish() {
  console.log('\n' + passedCount + ' passed, ' + failures.length + ' failed');
  if (failures.length) {
    console.error('\nFailures:');
    failures.forEach(function (f) {
      console.error(' - ' + f.name);
    });
    process.exit(1);
  }
  console.log('ALL SMOKE CHECKS PASSED');
  process.exit(0);
}
