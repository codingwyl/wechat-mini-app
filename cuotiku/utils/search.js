/**
 * 全文检索引擎（兼容 $...$ LaTeX 与普通中文关键词、大白话卡点筛选、关联推荐）
 */

const { MECH_META, MECH_ORDER, mechLabel } = require("./store.js");
const { stripLatex } = require("./latex.js");

const GRADES = ["全部", "初一", "初二", "初三", "高一", "高二", "高三"];
const GRADE_CHOICES = ["初一", "初二", "初三", "高一", "高二", "高三"];
const MECHS = ["全部", ...MECH_ORDER];
const MECH_OPTIONS = [
  { key: "全部", label: "全部" },
  ...MECH_ORDER.map((k) => ({ key: k, label: MECH_META[k].label }))
];

const HOT_KEYWORDS_BY_GRADE = {
  "全部": ["一次函数", "绝对值", "全等", "导数", "韦达"],
  "初一": ["符号", "绝对值", "去括号", "移项", "中点"],
  "初二": ["一次函数", "因式分解", "全等", "勾股", "分式方程"],
  "初三": ["二次函数", "判别式", "切线", "相似", "将军饮马"],
  "高一": ["集合", "充分必要", "基本不等式", "定义域", "单调性"],
  "高二": ["等差数列", "错位相减", "裂项", "指对同构", "二面角"],
  "高三": ["导数", "分离参数", "韦达", "分布列", "条件概率"]
};

function getHotKeywords(grade) {
  return HOT_KEYWORDS_BY_GRADE[grade] || HOT_KEYWORDS_BY_GRADE["全部"];
}

function getMechClass(mech) {
  return (MECH_META[mech] && MECH_META[mech].cls) || "mech-route";
}

function normalizeQuery(q) {
  return String(q || "")
    .trim()
    .toLowerCase()
    .replace(/\s+/g, " ");
}

function scoreCard(card, tokens) {
  if (!tokens.length) return { matched: true, score: 0 };

  const fields = [
    { weight: 12, text: card.title || "" },
    { weight: 9, text: card.chapter || "" },
    { weight: 8, text: stripLatex(card.signal || "") },
    { weight: 7, text: `${card.mechanism || ""} ${mechLabel(card.mechanism)}` },
    { weight: 6, text: stripLatex((card.route && card.route.breakpoint) || "") },
    { weight: 4, text: card.see ? stripLatex(`${card.see.explicit} ${card.see.implicit} ${card.see.goal}`) : "" },
    { weight: 4, text: card.route ? stripLatex(`${card.route.basis} ${card.route.wrong}`) : "" },
    { weight: 3, text: card.check ? stripLatex(`${(card.check.steps || []).join(" ")} ${card.check.verify || ""} ${(card.check.checklist || []).join(" ")} ${card.check.boundary || ""}`) : "" },
    { weight: 2, text: stripLatex(`${card.question || ""} ${card.action || ""}`) }
  ];

  let totalScore = 0;
  for (const token of tokens) {
    let tokenMatched = false;
    for (const f of fields) {
      if (f.text.toLowerCase().includes(token)) {
        tokenMatched = true;
        totalScore += f.weight;
      }
    }
    if (!tokenMatched) return { matched: false, score: 0 };
  }
  return { matched: true, score: totalScore };
}

function searchCards(allCards, { q = "", grade = "全部", mech = "全部", chapter = "全部" } = {}) {
  const norm = normalizeQuery(q);
  const tokens = norm ? norm.split(" ").filter(Boolean) : [];

  const matched = [];
  for (let idx = 0; idx < allCards.length; idx++) {
    const card = allCards[idx];
    if (grade && grade !== "全部" && card.grade !== grade) continue;
    if (mech && mech !== "全部" && card.mechanism !== mech) continue;
    if (chapter && chapter !== "全部" && card.chapter !== chapter) continue;

    const res = scoreCard(card, tokens);
    if (!res.matched) continue;
    matched.push({ card, idx, score: res.score });
  }

  if (tokens.length) {
    matched.sort((a, b) => b.score - a.score || a.idx - b.idx);
  }

  return matched.map((item) =>
    Object.assign({}, item.card, {
      mechCls: getMechClass(item.card.mechanism),
      mechLabel: mechLabel(item.card.mechanism)
    })
  );
}

function getRelatedCards(allCards, currentCard, limit = 3) {
  if (!currentCard) return [];
  const sameChapter = [];
  const sameMech = [];
  const sameGrade = [];

  for (const c of allCards) {
    if (c.id === currentCard.id) continue;
    if (c.grade === currentCard.grade && c.chapter === currentCard.chapter) {
      sameChapter.push(c);
    } else if (c.grade === currentCard.grade && c.mechanism === currentCard.mechanism) {
      sameMech.push(c);
    } else if (c.grade === currentCard.grade) {
      sameGrade.push(c);
    }
  }

  return [...sameChapter, ...sameMech, ...sameGrade].slice(0, limit).map((c) => ({
    id: c.id,
    title: c.title,
    grade: c.grade,
    chapter: c.chapter,
    mechanism: c.mechanism,
    mechLabel: mechLabel(c.mechanism),
    mechCls: getMechClass(c.mechanism),
    signal: c.signal
  }));
}

function getChaptersForGrade(allCards, grade) {
  const seen = new Set();
  const chapters = ["全部"];
  allCards.forEach((c) => {
    if (grade && grade !== "全部" && c.grade !== grade) return;
    if (c.chapter && !seen.has(c.chapter)) {
      seen.add(c.chapter);
      chapters.push(c.chapter);
    }
  });
  return chapters;
}

function shuffle(list) {
  const arr = list.slice();
  for (let i = arr.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    const tmp = arr[i];
    arr[i] = arr[j];
    arr[j] = tmp;
  }
  return arr;
}

module.exports = {
  GRADES,
  GRADE_CHOICES,
  MECHS,
  MECH_OPTIONS,
  getHotKeywords,
  getMechClass,
  searchCards,
  getRelatedCards,
  getChaptersForGrade,
  shuffle
};
