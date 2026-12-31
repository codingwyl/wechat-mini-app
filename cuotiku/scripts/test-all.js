/**
 * cuotiku v1.5.0 自动化全量体检与运行时冒烟测试
 * 运行：node scripts/test-all.js
 */
const assert = require("assert");
const fs = require("fs");
const path = require("path");
const { execFileSync } = require("child_process");

const ROOT = path.resolve(__dirname, "..");

function rel(p) {
  return path.relative(ROOT, p).replace(/\\/g, "/");
}

console.log("=== 1. 92张错题卡结构、教研与全量 LaTeX 校验 (validate.js) ===");
execFileSync(process.execPath, [path.join(__dirname, "validate.js")], { stdio: "inherit" });

console.log("\n=== 2. 配置、页面、组件、theme.json 与图标完整性校验 ===");
const appJson = JSON.parse(fs.readFileSync(path.join(ROOT, "app.json"), "utf8"));
const themeJson = JSON.parse(fs.readFileSync(path.join(ROOT, "theme.json"), "utf8"));
const projJson = JSON.parse(fs.readFileSync(path.join(ROOT, "project.config.json"), "utf8"));

assert.strictEqual(projJson.appid, "wxf3c6a61d6e78cbc2", "AppID 不可被意外改动");
assert.strictEqual(appJson.tabBar.list.length, 4, "TabBar 应为 4 项");
assert.strictEqual(appJson.tabBar.list[0].pagePath, "pages/index/index", "首页路径需保持兼容公众号菜单");
assert.ok(appJson.pages.includes("pages/guide/guide"), "应包含使用指南页");

appJson.pages.forEach((p) => {
  [".js", ".json", ".wxml", ".wxss"].forEach((ext) => {
    const fp = path.join(ROOT, p + ext);
    assert.ok(fs.existsSync(fp), `缺少页面文件: ${rel(fp)}`);
    if (ext === ".json") JSON.parse(fs.readFileSync(fp, "utf8"));
  });
});

// 校验全局自定义组件（math-text / math-node / wechat-guide）
["components/math-text/math-text", "components/math-node/math-node", "components/wechat-guide/wechat-guide"].forEach((c) => {
  [".js", ".json", ".wxml", ".wxss"].forEach((ext) => {
    const fp = path.join(ROOT, c + ext);
    assert.ok(fs.existsSync(fp), `缺少组件文件: ${rel(fp)}`);
    if (ext === ".json") JSON.parse(fs.readFileSync(fp, "utf8"));
  });
});

const appJsonStr = JSON.stringify(appJson);
const themeRefs = [...new Set((appJsonStr.match(/@[A-Za-z0-9_]+/g) || []).map((s) => s.slice(1)))];
assert.ok(themeRefs.length >= 10, "app.json 应通过 @变量绑定 theme.json");

themeRefs.forEach((key) => {
  assert.ok(themeJson.light[key], `theme.json.light 缺少 ${key}`);
  assert.ok(themeJson.dark[key], `theme.json.dark 缺少 ${key}`);
  if (key.startsWith("icon")) {
    ["light", "dark"].forEach((mode) => {
      const iconPath = path.join(ROOT, themeJson[mode][key]);
      assert.ok(fs.existsSync(iconPath), `缺少图标文件: ${themeJson[mode][key]}`);
      const buf = fs.readFileSync(iconPath);
      assert.strictEqual(buf.slice(0, 4).toString("hex"), "89504e47", `非合法 PNG: ${themeJson[mode][key]}`);
    });
  }
});
console.log(`页面(${appJson.pages.length})、组件(3)、theme变量(${themeRefs.length})、PNG图标(16) 全部校验通过`);

console.log("\n=== 3. 全量 JS 语法检查、合规红线 & 前端去黑话防漏扫描 ===");
function walk(dir, out = []) {
  for (const ent of fs.readdirSync(dir, { withFileTypes: true })) {
    if (ent.name === "node_modules" || ent.name === ".git") continue;
    const fp = path.join(dir, ent.name);
    if (ent.isDirectory()) walk(fp, out);
    else out.push(fp);
  }
  return out;
}

const allFiles = walk(ROOT);
const runtimeFiles = allFiles.filter((fp) => {
  const r = rel(fp);
  return !r.startsWith("docs/") && !r.startsWith("import/") && !r.startsWith("scripts/") && !r.endsWith(".md");
});

runtimeFiles.filter((fp) => fp.endsWith(".js")).forEach((fp) => {
  execFileSync(process.execPath, ["--check", fp]);
});

// 前端不可漏出的工程词、后台教研术语与自媒体禁用词
const UI_JARGON_BAN = [
  "纯本机存储",
  "纯本机零上传",
  "纯本地运行",
  "母卡",
  "失分机制",
  "翻译供料",
  "搭桥破局",
  "待一刷",
  "待二刷",
  "待三刷",
  "待回炉",
  "断点图鉴",
  "教研建议",
  "自查工坊"
];

let wechatGuidePages = [];
runtimeFiles.forEach((fp) => {
  if (!/\.(js|wxml|wxss|json)$/.test(fp)) return;
  const r = rel(fp);
  const txt = fs.readFileSync(fp, "utf8");
  if (fp.endsWith(".wxml")) {
    assert.ok(!/<textarea\b/i.test(txt), `发现 <textarea> UGC 风险: ${r}`);
    assert.ok(!/bindtap="\{\{/.test(txt), `避免 WXML 动态表达式 bindtap: ${r}`);
    assert.ok(!/\benable-flex\b/.test(txt), `避免无高度 scroll-view 使用 enable-flex: ${r}`);
    if (/<wechat-guide\b/.test(txt)) wechatGuidePages.push(r);
    if (!r.includes("privacy") && !r.includes("terms")) {
      UI_JARGON_BAN.forEach((word) => {
        assert.ok(!txt.includes(word), `前端 WXML 漏出后台/工程词 "${word}" 于 ${r}`);
      });
    }
  }
  if (fp.endsWith(".js")) {
    assert.ok(!txt.startsWith("#!"), `微信开发者工具不接受 JS 文件头 #!: ${r}`);
    assert.ok(!/traceUser\s*:\s*true/.test(txt), `发现 traceUser: true 隐私冲突: ${r}`);
    assert.ok(!/\?\.|\?\?/.test(txt), `避免未开 enhance 时的 ES2020 语法: ${r}`);
  }
  ["名师", "0.5秒", "秒杀", "绝杀"].forEach((ban) => {
    assert.ok(!txt.includes(ban), `发现禁用自媒体词 "${ban}" 于 ${r}`);
  });
});

assert.deepStrictEqual(wechatGuidePages, ["pages/me/me.wxml"], `公众号引流入口全站应仅在 pages/me 保留 1 处，实际: ${wechatGuidePages.join(", ")}`);

const totalBytes = runtimeFiles.reduce((acc, fp) => acc + fs.statSync(fp).size, 0);
const totalKB = (totalBytes / 1024).toFixed(1);
assert.ok(totalBytes < 1024 * 1024, `运行时体积过大: ${totalKB} KB`);
console.log(`JS 语法、合规红线、去黑话扫描全部通过 · 小程序运行时净体积: ${totalKB} KB（微信主包上限 2048 KB）`);

console.log("\n=== 4. LaTeX 引擎 + 模拟微信运行时全 11 页冒烟测试 ===");
const latex = require(path.join(ROOT, "utils/latex.js"));
const parsedFrac = latex.parseMathText("用 $\\frac{1}{n(n+1)}=\\frac{1}{n}-\\frac{1}{n+1}$ 裂项");
assert.strictEqual(parsedFrac.length, 3);
assert.strictEqual(parsedFrac[1].nodes[0].k, "frac");

const parsedSqrt = latex.parseMathText("模长 $|z|=\\sqrt{a^2+b^2}$ 与 $\\sqrt[n]{a}$");
assert.ok(parsedSqrt.some((s) => s.type === "math" && s.nodes.some((n) => n.k === "sqrt")));

const parsedAccent = latex.parseMathText("$\\hat{b}=\\frac{\\sum(x_i-\\bar{x})(y_i-\\bar{y})}{\\sum(x_i-\\bar{x})^2}$");
assert.strictEqual(parsedAccent[0].nodes[0].k, "accent");

const readable = latex.latexToReadable("先看 $\\Delta\\ge 0$，再用 $x_1+x_2=-\\frac{b}{a}$");
assert.ok(!readable.includes("$") && !readable.includes("\\frac"), `可读化失败: ${readable}`);

const memStorage = new Map();
let cloudInitCalled = false;
let lastClipboard = "";
global.wx = {
  getStorageSync(k) { return memStorage.has(k) ? memStorage.get(k) : ""; },
  setStorageSync(k, v) { memStorage.set(k, v); },
  getAppBaseInfo() { return { theme: "light" }; },
  getSystemInfoSync() { return { theme: "light" }; },
  setNavigationBarTitle() {},
  showToast() {},
  vibrateShort() {},
  setClipboardData(opts) {
    lastClipboard = (opts && opts.data) || "";
    if (opts && opts.success) opts.success();
  },
  navigateTo() {},
  switchTab() {},
  pageScrollTo() {},
  cloud: { init() { cloudInitCalled = true; } }
};

let appConfig = null;
global.App = (cfg) => { appConfig = cfg; };
global.getApp = () => appConfig;

require(path.join(ROOT, "app.js"));
appConfig.onLaunch();
assert.strictEqual(cloudInitCalled, false, "纯本地版绝不能触发 wx.cloud.init");

const cards = require(path.join(ROOT, "data/cards.js"));
const store = require(path.join(ROOT, "utils/store.js"));
const search = require(path.join(ROOT, "utils/search.js"));

assert.strictEqual(store.mechLabel("选路"), "没有思路");
assert.strictEqual(store.mechLabel("执行"), "算错跳步");

store.finishSetup("parent", "初二");
store.addMistake("c16", "作业错");
store.recordSelfCheck("c16", true);
store.recordSelfCheck("c16", true);
store.recordSelfCheck("c16", false);
assert.strictEqual(store.getMistake("c16").strikes, 0);
assert.strictEqual(store.isWeak("c16"), true);
store.recordSelfCheck("c16", true);
store.recordSelfCheck("c16", true);
const r3 = store.recordSelfCheck("c16", true);
assert.strictEqual(r3.masteredNow, true);
assert.strictEqual(store.strikeStatusLabel(store.getMistake("c16")), "已掌握 ✓");

// 搜索必须能穿透 $...$ LaTeX
assert.ok(search.searchCards(cards, { q: "增根" }).some((c) => c.id === "c27"));
assert.ok(search.searchCards(cards, { q: "x+1/x" }).some((c) => c.id === "c50"));
assert.ok(search.searchCards(cards, { q: "没有思路" }).length > 10);

function mountPage(pagePath) {
  let pageDef = null;
  global.Page = (cfg) => { pageDef = cfg; };
  const full = path.join(ROOT, pagePath + ".js");
  delete require.cache[require.resolve(full)];
  require(full);
  assert.ok(pageDef, `未注册 Page: ${pagePath}`);
  return Object.assign({}, pageDef, {
    data: JSON.parse(JSON.stringify(pageDef.data || {})),
    setData(patch) {
      Object.keys(patch).forEach((k) => { this.data[k] = patch[k]; });
    }
  });
}

appJson.pages.forEach((p) => {
  const inst = mountPage(p);
  if (inst.onLoad) inst.onLoad({ id: "c85" });
  if (inst.onShow) inst.onShow();
  if (inst.onShareAppMessage) {
    const share = inst.onShareAppMessage();
    assert.ok(share && share.title && share.path, `${p} 分享配置异常`);
  }
});

// 验证自测 3D 翻面、直接评级与撤回快照完全恢复
const sc = mountPage("pages/selfcheck/selfcheck");
sc.onLoad();
sc.onShow();
assert.ok(sc.data.deck.length > 0);
sc.toggleFlip();
assert.strictEqual(sc.data.flipped, true);
const firstId = sc.data.currentCard.id;
sc.commitGrade(false);
assert.strictEqual(store.isWeak(firstId), true);
assert.strictEqual(sc.data.canUndo, true);
sc.undoLast();
assert.strictEqual(sc.data.currentCard.id, firstId);
assert.strictEqual(store.isWeak(firstId), false);

// 验证详情页全勾质检通过印章与复制无原始 LaTeX
const det = mountPage("pages/detail/detail");
det.onLoad({ id: "c43" });
det.scrollToLayer({ currentTarget: { dataset: { target: "layer-2" } } });
det.copyQuestion();
assert.ok(lastClipboard.length > 5 && !lastClipboard.includes("$") && !lastClipboard.includes("\\"), `复制文本含原始LaTeX: ${lastClipboard}`);
for (let ci = 0; ci < det.data.checkTotal; ci++) {
  det.toggleCheck({ currentTarget: { dataset: { i: ci } } });
}
assert.strictEqual(det.data.allChecked, true);

// 验证家长提词卡滑动切卡
const par = mountPage("pages/parent/parent");
par.onLoad();
const p0 = par.data.cur.id;
par.onTeleTouchStart({ touches: [{ clientX: 200, clientY: 200 }] });
par.onTeleTouchMove({ touches: [{ clientX: 110, clientY: 202 }] });
par.onTeleTouchEnd();
if (par.data.list.length > 1) assert.notStrictEqual(par.data.cur.id, p0);

// 验证 wechat-guide 组件复制公众号名
let compDef = null;
global.Component = (cfg) => { compDef = cfg; };
require(path.join(ROOT, "components/wechat-guide/wechat-guide.js"));
compDef.methods.copyAccount();
assert.strictEqual(lastClipboard, "学数学不");

console.log("单入口门禁、LaTeX AST、3D 翻卡/撤回、质检印章、滑卡与全 11 页冒烟测试 100% 通过！");
