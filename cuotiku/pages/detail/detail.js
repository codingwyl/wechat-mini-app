const cards=require("../../data/cards.js");const store=require("../../utils/store.js");
Page({data:{c:null,fav:false,checks:{}},
 onLoad(o){const c=cards.find(x=>x.id===o.id)||cards[0];store.pushRecent(c.id);
  this.setData({c,fav:store.isFav(c.id),checks:store.checks()[c.id]||{}});
  wx.setNavigationBarTitle({title:c.title})},
 toggleFav(){this.setData({fav:store.toggleFav(this.data.c.id)})},
 toggleCheck(e){const i=e.currentTarget.dataset.i;const v=!this.data.checks[i];
  store.setCheck(this.data.c.id,i,v);this.setData({["checks."+i]:v})},
 onShareAppMessage(){const c=this.data.c;return{title:"错题速查："+c.title,path:"/pages/detail/detail?id="+c.id}}
});
