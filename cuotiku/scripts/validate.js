// 加卡后运行：node scripts/validate.js
const cards=require('../data/cards.js');const ids=new Set();let err=0;
const MECH=['知识缺口','条件识别','选路','执行','表达','时间管理'];
cards.forEach(c=>{if(ids.has(c.id)){console.log('重复id',c.id);err++}ids.add(c.id);
['id','title','grade','chapter','mechanism','signal','action'].forEach(k=>{if(!c[k]){console.log(c.id,'缺',k);err++}});
if(!MECH.includes(c.mechanism)){console.log(c.id,'机制不合法',c.mechanism);err++}
if(!c.see||!c.route||!c.check||!c.check.checklist){console.log(c.id,'三层字段不全');err++}});
console.log('共',cards.length,'张卡，错误',err);process.exit(err?1:0);
