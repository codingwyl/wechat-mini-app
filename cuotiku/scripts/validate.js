// 加卡或精修后运行：node scripts/validate.js
const cards = require('../data/cards.js');
const { validateLatex } = require('../utils/latex.js');

const ids = new Set();
let err = 0;
const MECH = ['知识缺口', '条件识别', '选路', '执行', '表达', '时间管理'];
const GRADES = ['初一', '初二', '初三', '高一', '高二', '高三'];

function checkLatexField(cardId, fieldName, val) {
  if (typeof val === 'string') {
    const errs = validateLatex(val);
    errs.forEach((e) => {
      console.log(cardId, fieldName, 'LaTeX错误:', e, '=>', val);
      err++;
    });
    const outside = val.replace(/\$[^$]*\$/g, '');
    if (/[²³⁰¹⁴⁵⁶⁷⁸⁹ⁿᵐⁱᵃᵇᶜˣʸᵅ₀₁₂₃₄₅₆₇₈₉√½⅓∁̄̂∑ΣΔπθφαβγλρ∞∈∀⊂⊄∥⊥△∽∠]/.test(outside)) {
      console.log(cardId, fieldName, '存在未包入 $...$ 的数学符号:', val);
      err++;
    }
  } else if (Array.isArray(val)) {
    val.forEach((x, idx) => checkLatexField(cardId, `${fieldName}[${idx}]`, x));
  } else if (val && typeof val === 'object') {
    Object.keys(val).forEach((k) => checkLatexField(cardId, `${fieldName}.${k}`, val[k]));
  }
}

cards.forEach((c) => {
  if (ids.has(c.id)) {
    console.log('重复id:', c.id);
    err++;
  }
  ids.add(c.id);

  ['id', 'title', 'grade', 'chapter', 'mechanism', 'signal', 'action', 'question'].forEach((k) => {
    if (!c[k] || !String(c[k]).trim()) {
      console.log(c.id, '缺字段:', k);
      err++;
    }
  });

  if (!GRADES.includes(c.grade)) {
    console.log(c.id, '年级不合法:', c.grade);
    err++;
  }
  if (!MECH.includes(c.mechanism)) {
    console.log(c.id, '机制不合法:', c.mechanism);
    err++;
  }
  if (!c.see || !c.see.explicit || !c.see.implicit || !c.see.goal) {
    console.log(c.id, '第一层(see)字段不全');
    err++;
  }
  if (!c.route || !c.route.basis || !c.route.wrong || !c.route.breakpoint) {
    console.log(c.id, '第二层(route)字段不全');
    err++;
  }
  if (c.route && (c.route.basis === c.route.wrong || c.route.basis === c.route.breakpoint)) {
    console.log(c.id, '选路依据与误路/断点重复');
    err++;
  }
  if (!c.check || !Array.isArray(c.check.steps) || !c.check.steps.length || !c.check.verify || !Array.isArray(c.check.checklist) || !c.check.checklist.length || !c.check.boundary) {
    console.log(c.id, '第三层(check)字段不全');
    err++;
  }
  if (/^(问孩子|问自己|问)[：:]/.test(c.question || '')) {
    console.log(c.id, 'question含冗余前缀:', c.question);
    err++;
  }
  if (!/[？?]/.test(c.question || '')) {
    console.log(c.id, 'question不是问句:', c.question);
    err++;
  }

  checkLatexField(c.id, 'card', c);
});

console.log(`校验完成：共 ${cards.length} 张卡，错误 ${err}`);
process.exit(err ? 1 : 0);
