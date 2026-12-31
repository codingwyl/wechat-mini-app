const cards=require("../../data/cards.js");const store=require("../../utils/store.js");
const GRADES=["全部","初一","初二","初三","高一","高二","高三"];
const MECHS=["全部","知识缺口","条件识别","选路","执行","表达","时间管理"];
Page({data:{q:"",grades:GRADES,mechs:MECHS,grade:"全部",mech:"全部",list:cards,total:cards.length,identity:"",fontScale:1},
 onLoad(){this.setData({identity:store.identity(),fontScale:store.fontScale()});this.apply()},onShow(){this.setData({identity:store.identity()});this.apply()},chooseId(e){const v=e.currentTarget.dataset.v;store.setIdentity(v);this.setData({identity:v})},switchId(){store.setIdentity("");this.setData({identity:""})},cycleFont(){const v=this.data.fontScale>=1.3?1:+(this.data.fontScale+0.15).toFixed(2);store.setFontScale(v);this.setData({fontScale:v})},goParent(){wx.switchTab({url:"/pages/parent/parent"})},goSelf(){wx.switchTab({url:"/pages/selfcheck/selfcheck"})},
 input(e){this.setData({q:e.detail.value});this.apply()},
 pickGrade(e){this.setData({grade:e.currentTarget.dataset.v});this.apply()},
 pickMech(e){this.setData({mech:e.currentTarget.dataset.v});this.apply()},
 apply(){const{q,grade,mech}=this.data;const list=cards.filter(c=>(grade==="全部"||c.grade===grade)&&(mech==="全部"||c.mechanism===mech)&&(!q||(c.title+c.chapter+c.signal+c.mechanism).includes(q)));this.setData({list})},
 open(e){wx.navigateTo({url:"/pages/detail/detail?id="+e.currentTarget.dataset.id})},
 goRecent(){wx.navigateTo({url:"/pages/recent/recent"})},
 onShareAppMessage(){return{title:"学数学不错题速查库",path:"/pages/index/index"}},onShareTimeline(){return{title:"初中数学错题速查：先找第一次断点"}}
});
