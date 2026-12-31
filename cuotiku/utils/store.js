/**
 * 本地持久化与学习成长记录引擎（v1.4.0 · 面向家长与学生的大白话映射）
 */

const KEYS = {
  FAV: "favIds",
  REC: "recentIds",
  CHK: "checkState",
  IDT: "identity",
  GRADE: "userGrade",
  SETUP: "setupDone",
  FONT: "fontLevel",
  LEGACY_FONT: "fontScale",
  MISTAKES: "myMistakes",
  WEAK: "weakIds",
  STATS: "selfCheckStats",
  PARENT_MODE: "parentViewMode"
};

const MISTAKE_TAGS = ["作业错", "周测错", "期中期末"];

const MECH_ORDER = ["知识缺口", "条件识别", "选路", "执行", "表达", "时间管理"];

const MECH_META = {
  "知识缺口": {
    cls: "mech-gap",
    label: "概念没懂",
    tip: "别急着刷综合题，先把出错卡对应的概念定义、限制条件和一个简单反例脱稿讲明白。"
  },
  "条件识别": {
    cls: "mech-cond",
    label: "漏看条件",
    tip: "动笔前先慢 20 秒，把题目明给的条件圈出来，再把定义背后藏着的条件补齐，不凭第一眼感觉直接算。"
  },
  "选路": {
    cls: "mech-route",
    label: "没有思路",
    tip: "这是中等生最常见的卡点：订正时别光抄步骤，合上答案只练说出“第一步从哪下手、为什么这么想”。"
  },
  "执行": {
    cls: "mech-exec",
    label: "算错跳步",
    tip: "算错大多不是粗心，而是脑子里同时想太多步“端不住盘子”。大草稿纸对折分栏，宁可多写一行过渡也别心算跳步。"
  },
  "表达": {
    cls: "mech-expr",
    label: "书写丢分",
    tip: "想得对却被扣步骤分最可惜。写完对照卡片里的交卷清单，逐行核对定理理由、对应顺序和分类是否完整。"
  },
  "时间管理": {
    cls: "mech-time",
    label: "时间不够",
    tip: "给难题提前定好止损线，卡住超过几分钟先做记号跳过，先把会做的分稳稳拿全，留出最后检查的时间。"
  }
};

function mechLabel(mech) {
  return (MECH_META[mech] && MECH_META[mech].label) || mech || "";
}

function safeGet(key, fallback) {
  try {
    const val = wx.getStorageSync(key);
    if (val === "" || val === undefined || val === null) return fallback;
    return val;
  } catch (err) {
    console.warn("[store] read failed:", key, err);
    return fallback;
  }
}

function safeSet(key, value) {
  try {
    wx.setStorageSync(key, value);
    return true;
  } catch (err) {
    console.warn("[store] write failed:", key, err);
    return false;
  }
}

function todayStr() {
  const d = new Date();
  const y = d.getFullYear();
  const m = String(d.getMonth() + 1).padStart(2, "0");
  const day = String(d.getDate()).padStart(2, "0");
  return `${y}-${m}-${day}`;
}

/* ========== 身份 / 年级 / 字号 ========== */

function identity() {
  return safeGet(KEYS.IDT, "");
}

function setIdentity(val) {
  safeSet(KEYS.IDT, val || "");
}

function userGrade() {
  return safeGet(KEYS.GRADE, "");
}

function setUserGrade(val) {
  safeSet(KEYS.GRADE, val || "");
}

function isSetupDone() {
  return Boolean(safeGet(KEYS.SETUP, false)) || Boolean(identity());
}

function finishSetup(idt, grade) {
  if (idt !== undefined) setIdentity(idt);
  if (grade !== undefined) setUserGrade(grade);
  safeSet(KEYS.SETUP, true);
}

function fontLevel() {
  const cur = safeGet(KEYS.FONT, 0);
  if (cur === 1 || cur === 2 || cur === 3) return cur;
  const legacy = Number(safeGet(KEYS.LEGACY_FONT, 1));
  if (legacy >= 1.25) return 3;
  if (legacy >= 1.1) return 2;
  return 1;
}

function setFontLevel(level) {
  const lv = level === 3 ? 3 : level === 2 ? 2 : 1;
  safeSet(KEYS.FONT, lv);
  return lv;
}

function fontLevelLabel(lv) {
  if (lv === 3) return "特大字";
  if (lv === 2) return "护眼大字";
  return "标准字号";
}

function parentViewMode() {
  return safeGet(KEYS.PARENT_MODE, "card");
}

function setParentViewMode(mode) {
  safeSet(KEYS.PARENT_MODE, mode === "list" ? "list" : "card");
}

/* ========== 收藏与最近浏览 ========== */

function favs() {
  const list = safeGet(KEYS.FAV, []);
  return Array.isArray(list) ? list : [];
}

function isFav(id) {
  return favs().includes(id);
}

function toggleFav(id) {
  let list = favs();
  const exists = list.includes(id);
  list = exists ? list.filter((x) => x !== id) : [id, ...list];
  safeSet(KEYS.FAV, list);
  return !exists;
}

function recents() {
  const list = safeGet(KEYS.REC, []);
  return Array.isArray(list) ? list : [];
}

function pushRecent(id) {
  const list = [id, ...recents().filter((x) => x !== id)].slice(0, 30);
  safeSet(KEYS.REC, list);
}

/* ========== 检查清单打钩 ========== */

function checks() {
  const map = safeGet(KEYS.CHK, {});
  return map && typeof map === "object" ? map : {};
}

function setCheck(id, index, value) {
  const all = checks();
  const item = Object.assign({}, all[id] || {});
  item[index] = Boolean(value);
  all[id] = item;
  safeSet(KEYS.CHK, all);
  return item;
}

function resetChecks(id) {
  const all = checks();
  delete all[id];
  safeSet(KEYS.CHK, all);
}

/* ========== 我的错题本（一键标记 + 场景标签 + 3次掌握） ========== */

function mistakesMap() {
  const m = safeGet(KEYS.MISTAKES, {});
  return m && typeof m === "object" ? m : {};
}

function getMistake(id) {
  const m = mistakesMap();
  return m[id] || null;
}

function addMistake(id, tag) {
  const m = mistakesMap();
  const existing = m[id];
  const validTag = MISTAKE_TAGS.includes(tag) ? tag : (existing && existing.tag) || MISTAKE_TAGS[0];
  const now = Date.now();
  if (existing && !existing.mastered) {
    m[id] = Object.assign({}, existing, { tag: validTag, updatedAt: now });
  } else {
    m[id] = {
      id,
      tag: validTag,
      strikes: 0,
      mastered: false,
      failCount: existing ? existing.failCount || 0 : 0,
      addedAt: existing ? existing.addedAt || now : now,
      updatedAt: now
    };
  }
  safeSet(KEYS.MISTAKES, m);
  return m[id];
}

function removeMistake(id) {
  const m = mistakesMap();
  if (m[id]) {
    delete m[id];
    safeSet(KEYS.MISTAKES, m);
  }
}

function setMistakeTag(id, tag) {
  if (!MISTAKE_TAGS.includes(tag)) return null;
  const m = mistakesMap();
  if (!m[id]) return addMistake(id, tag);
  m[id] = Object.assign({}, m[id], { tag, updatedAt: Date.now() });
  safeSet(KEYS.MISTAKES, m);
  return m[id];
}

function resetMistakeProgress(id) {
  const m = mistakesMap();
  if (!m[id]) return null;
  m[id] = Object.assign({}, m[id], {
    strikes: 0,
    mastered: false,
    updatedAt: Date.now()
  });
  safeSet(KEYS.MISTAKES, m);
  return m[id];
}

function mistakeIds(filterMode) {
  const m = mistakesMap();
  const entries = Object.values(m).sort((a, b) => (b.updatedAt || 0) - (a.updatedAt || 0));
  if (filterMode === "active") return entries.filter((x) => !x.mastered).map((x) => x.id);
  if (filterMode === "mastered") return entries.filter((x) => x.mastered).map((x) => x.id);
  return entries.map((x) => x.id);
}

function strikeStatusLabel(record) {
  if (!record) return "";
  if (record.mastered || (record.strikes || 0) >= 3) return "已掌握 ✓";
  const s = record.strikes || 0;
  if (s === 0) return "待巩固 0/3";
  if (s === 1) return "巩固中 1/3";
  return "快掌握 2/3";
}

/* ========== 薄弱复习池 & 考前自测记录 ========== */

function weakIds() {
  const list = safeGet(KEYS.WEAK, []);
  return Array.isArray(list) ? list : [];
}

function isWeak(id) {
  return weakIds().includes(id);
}

function addWeak(id) {
  const list = [id, ...weakIds().filter((x) => x !== id)];
  safeSet(KEYS.WEAK, list);
  return list;
}

function removeWeak(id) {
  const list = weakIds().filter((x) => x !== id);
  safeSet(KEYS.WEAK, list);
  return list;
}

function selfCheckStats() {
  const raw = safeGet(KEYS.STATS, {
    totalChecked: 0,
    totalKnown: 0,
    todayDate: todayStr(),
    todayChecked: 0
  });
  const today = todayStr();
  if (raw.todayDate !== today) {
    return Object.assign({}, raw, { todayDate: today, todayChecked: 0 });
  }
  return raw;
}

function recordSelfCheck(id, ok) {
  const stats = selfCheckStats();
  stats.totalChecked = (stats.totalChecked || 0) + 1;
  stats.todayChecked = (stats.todayChecked || 0) + 1;
  if (ok) stats.totalKnown = (stats.totalKnown || 0) + 1;
  safeSet(KEYS.STATS, stats);

  const m = mistakesMap();
  const rec = m[id];
  const now = Date.now();

  if (!ok) {
    addWeak(id);
    if (rec) {
      m[id] = Object.assign({}, rec, {
        strikes: 0,
        mastered: false,
        failCount: (rec.failCount || 0) + 1,
        lastReviewAt: now,
        updatedAt: now
      });
      safeSet(KEYS.MISTAKES, m);
    }
    return {
      ok: false,
      inWeak: true,
      hasMistake: Boolean(rec),
      strikes: rec ? 0 : null,
      masteredNow: false
    };
  }

  const wasWeak = isWeak(id);
  if (wasWeak) removeWeak(id);

  let masteredNow = false;
  let strikes = null;
  if (rec) {
    const nextStrikes = Math.min(3, (rec.strikes || 0) + 1);
    const nextMastered = nextStrikes >= 3;
    masteredNow = !rec.mastered && nextMastered;
    strikes = nextStrikes;
    m[id] = Object.assign({}, rec, {
      strikes: nextStrikes,
      mastered: nextMastered,
      lastReviewAt: now,
      updatedAt: now
    });
    safeSet(KEYS.MISTAKES, m);
  }

  return {
    ok: true,
    clearedWeak: wasWeak,
    hasMistake: Boolean(rec),
    strikes,
    masteredNow
  };
}

/* ========== 薄弱原因分布分析 ========== */

function getMechanismProfile(allCards) {
  const activeMistakeSet = new Set(mistakeIds("active"));
  const weakSet = new Set(weakIds());
  const unionIds = new Set([...activeMistakeSet, ...weakSet]);

  const counts = {};
  MECH_ORDER.forEach((m) => {
    counts[m] = 0;
  });

  const cardById = {};
  allCards.forEach((c) => {
    cardById[c.id] = c;
  });

  unionIds.forEach((id) => {
    const c = cardById[id];
    if (c && counts[c.mechanism] !== undefined) {
      counts[c.mechanism] += 1;
    }
  });

  const total = unionIds.size;
  const maxCount = Math.max(1, ...Object.values(counts));
  const rows = MECH_ORDER.map((mech) => {
    const count = counts[mech];
    const pct = total > 0 ? Math.round((count / total) * 100) : 0;
    const barPct = total > 0 ? Math.max(count > 0 ? 12 : 0, Math.round((count / maxCount) * 100)) : 0;
    return {
      mech,
      label: MECH_META[mech].label,
      cls: MECH_META[mech].cls,
      count,
      pct,
      barPct
    };
  });

  const sorted = rows.slice().sort((a, b) => b.count - a.count);
  const top = total > 0 && sorted[0].count > 0 ? sorted[0] : null;

  return {
    total,
    rows,
    topMech: top ? top.mech : "",
    topLabel: top ? top.label : "",
    topCount: top ? top.count : 0,
    topTip: top ? MECH_META[top.mech].tip : "在错题卡里标记「加入错题本」，或做一轮考前自测后，这里会自动帮你找出最容易丢分的原因。"
  };
}

function getOverviewCounts() {
  const activeMistakes = mistakeIds("active").length;
  const masteredMistakes = mistakeIds("mastered").length;
  const weakCount = weakIds().length;
  const favCount = favs().length;
  const recentCount = recents().length;
  return {
    activeMistakes,
    masteredMistakes,
    totalMistakes: activeMistakes + masteredMistakes,
    weakCount,
    favCount,
    recentCount
  };
}

function snapshotSelfCheck() {
  return {
    mistakes: JSON.parse(JSON.stringify(mistakesMap())),
    weak: weakIds().slice(),
    stats: JSON.parse(JSON.stringify(selfCheckStats()))
  };
}

function restoreSelfCheckSnapshot(snap) {
  if (!snap) return;
  if (snap.mistakes) safeSet(KEYS.MISTAKES, snap.mistakes);
  if (Array.isArray(snap.weak)) safeSet(KEYS.WEAK, snap.weak);
  if (snap.stats) safeSet(KEYS.STATS, snap.stats);
}

module.exports = {
  MISTAKE_TAGS,
  MECH_ORDER,
  MECH_META,
  mechLabel,
  identity,
  setIdentity,
  userGrade,
  setUserGrade,
  isSetupDone,
  finishSetup,
  fontLevel,
  setFontLevel,
  fontLevelLabel,
  parentViewMode,
  setParentViewMode,
  favs,
  isFav,
  toggleFav,
  recents,
  pushRecent,
  checks,
  setCheck,
  resetChecks,
  mistakesMap,
  getMistake,
  addMistake,
  removeMistake,
  setMistakeTag,
  resetMistakeProgress,
  mistakeIds,
  strikeStatusLabel,
  weakIds,
  isWeak,
  addWeak,
  removeWeak,
  selfCheckStats,
  recordSelfCheck,
  snapshotSelfCheck,
  restoreSelfCheckSnapshot,
  getMechanismProfile,
  getOverviewCounts
};
