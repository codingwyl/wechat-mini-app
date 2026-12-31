// 批量导入错题卡：node scripts/import-cards.js <文件.json|文件.csv|文件.md> [--dry]
// JSON: 卡片对象数组（字段同 data/cards.js）
// CSV: 首行表头 id,title,grade,chapter,mechanism,signal,explicit,implicit,goal,basis,wrong,breakpoint,steps,verify,checklist,boundary,action,question（steps/checklist 用 | 分隔）
// Markdown: 每卡以 ## 标题 开头，字段行 "- 字段: 值"（字段名同CSV表头）
// 校验+去重（id或同年级同标题）后追加到 data/cards.js 末尾 push 块；--dry 只校验不写入
const fs=require('fs'),path=require('path');
const MECH=['知识缺口','条件识别','选路','执行','表达','时间管理'];
const GRADES=['初一','初二','初三','高一','高二','高三'];
const file=process.argv[2],dry=process.argv.includes('--dry');
if(!file){console.log('用法: node scripts/import-cards.js <文件> [--dry]');process.exit(1)}
const raw=fs.readFileSync(file,'utf8');let rows=[];
if(file.endsWith('.json'))rows=JSON.parse(raw);
else if(file.endsWith('.csv')){const lines=raw.trim().split(/\r?\n/),head=lines[0].split(',').map(s=>s.trim());
 rows=lines.slice(1).map(l=>{const v=l.split(',');const o={};head.forEach((h,i)=>o[h]=(v[i]||'').trim());return flat(o)})}
else if(file.endsWith('.md')){raw.split(/^## /m).slice(1).forEach(b=>{const o={title:b.split('\n')[0].trim()};
 b.split('\n').forEach(l=>{const m=l.match(/^-\s*(\w+):\s*(.*)$/);if(m)o[m[1]]=m[2].trim()});rows.push(flat(o))})}
else{console.log('只支持 .json/.csv/.md');process.exit(1)}
function flat(o){return{id:o.id,title:o.title,grade:o.grade,chapter:o.chapter,mechanism:o.mechanism,signal:o.signal,
 see:{explicit:o.explicit,implicit:o.implicit,goal:o.goal},route:{basis:o.basis,wrong:o.wrong,breakpoint:o.breakpoint},
 check:{steps:(o.steps||'').split('|').filter(Boolean),verify:o.verify,checklist:(o.checklist||'').split('|').filter(Boolean),boundary:o.boundary},
 action:o.action,question:o.question||o.action}}
const existing=require('../data/cards.js');
const ids=new Set(existing.map(c=>c.id)),keys=new Set(existing.map(c=>c.grade+'|'+c.title));
let err=0;const fresh=[];
rows.forEach((c,i)=>{const tag=c.id||('第'+(i+1)+'条');
 ['id','title','grade','chapter','mechanism','signal','action'].forEach(k=>{if(!c[k]){console.log(tag,'缺',k);err++}});
 if(c.grade&&!GRADES.includes(c.grade)){console.log(tag,'年级不合法',c.grade);err++}
 if(c.mechanism&&!MECH.includes(c.mechanism)){console.log(tag,'机制不合法',c.mechanism);err++}
 if(!c.see||!c.see.explicit||!c.route||!c.route.basis||!c.check||!c.check.checklist||!c.check.checklist.length){console.log(tag,'三层字段不全');err++}
 if(ids.has(c.id)||keys.has(c.grade+'|'+c.title)){console.log(tag,'重复跳过',c.title);return}
 ids.add(c.id);keys.add(c.grade+'|'+c.title);fresh.push(c)});
console.log('待导入',rows.length,'条，新卡',fresh.length,'条，错误',err);
if(err){console.log('有错误，未写入');process.exit(1)}
if(dry||!fresh.length){console.log(dry?'--dry 未写入':'无新卡');process.exit(0)}
const p=path.join(__dirname,'../data/cards.js');let src=fs.readFileSync(p,'utf8');
const block='\n// 批量导入 '+new Date().toISOString().slice(0,10)+'（'+path.basename(file)+'）\ncards.push(\n'+fresh.map(c=>JSON.stringify(c)).join(',\n')+'\n);\n';
src=src.replace('module.exports = cards;',block+'module.exports = cards;');
fs.writeFileSync(p,src);console.log('已追加',fresh.length,'卡到 data/cards.js，请跑 node scripts/validate.js 复核');
